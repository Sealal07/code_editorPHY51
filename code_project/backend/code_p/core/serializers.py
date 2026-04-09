from rest_framework import serializers
from .models import Snippet

class SnippetSerializer(serializers.ModelSerializer):
    content = serializers.ReadOnlyField(source='get_content')
    class Meta:
        model = Snippet
        fields = ['id', 'title', 'file', 'is_folder', 'parent_folder', 'language', 'content']