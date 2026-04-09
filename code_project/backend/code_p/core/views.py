from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.core.files.base import ContentFile
import os
from .models import Snippet
from .serializers import SnippetSerializer


lang_map = {'py': 'python', 'js': 'javascript', 'jsx': 'javascript', 'html': 'html', 'css': 'css', 'ts': 'typescript'}

class SnippetViewSet(viewsets.ModelViewSet):
    queryset = Snippet.objects.all()
    serializer_class = SnippetSerializer

    def create(self, request, *args, **kwargs):
        file_obj = request.FILES.get('file')
        full_path = request.data.get('full_path', '')
        title = request.data.get('title', '')
        parent_id = request.data.get('parent_folder')

        # 1Через интерфейс
        if not file_obj and not full_path:
            data = request.data.copy()
            data['parent_folder'] = parent_id

            if not data.get('is_folder', False) and 'title' in data:
                ext = data['title'].split('.')[-1].lower() if '.' in data['title'] else ''
                data['language'] = lang_map.get(ext, 'javascript')
            
            serializer = self.get_serializer(data=data)
            serializer.is_valid(raise_exception=True)
            self.perform_create(serializer)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        
        # 2Загрузка с компа
        path_to_process = full_path if full_path else (file_obj.name if file_obj else title)
        parts = path_to_process.split('/')

        current_parent = None 
        if parent_id and len(parts) <=1:
            current_parent = Snippet.objects.get(id=parent_id)

        if len(parts) > 1:
            for folder_name in parts[:-1]:
                folder_snippet, _ = Snippet.objects.get_or_create(
                    title=folder_name, is_folder=True, parent_folder=current_parent
                )
                current_parent = folder_snippet
        
        file_title = parts[-1]
        ext = os.path.splitext(file_title)[1].lower().replace('.', '')
        snippet = Snippet.objects.create(
            title=file_title,
            file=file_obj,
            is_folder=False,
            parent_folder=current_parent,
            language=lang_map.get(ext, 'javascript')
        )
        return Response(self.get_serializer(snippet).data, status=status.HTTP_201_CREATED)
    
    @action(detail=True, methods=['post'])
    def save_content(self, request, pk=None):
        snippet = self.get_object()
        if snippet.is_folder: 
            return Response(status=400)
        content = request.data.get('content', '')
        snippet.file.save(snippet.title, ContentFile(content.encode('utf-8')), save=True)
        return Response({'status': 'saved'})
    
    @action(detail=True, methods=['post'])
    def move_file(self, request, pk=None):
        snippet = self.get_object()
        snippet.parent_folder_id = request.data.get('parent_id')
        snippet.save()
        return Response({'status': 'moved'})