from django.db import models

class Snippet(models.Model):
    parent_folder = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='children'
    )

    title = models.CharField(max_length=255)
    file = models.FileField(upload_to='snippets/', null=True, blank=True)
    is_folder = models.BooleanField(default=False)
    language = models.CharField(max_length=50, blank=True, default='python')
    created_at = models.DateTimeField(auto_now_add=True)

    def get_content(self):
        if self.title and not self.is_folder:
            try:
                with self.file.open('r') as f:
                    return f.read()
            except Exception:
                return 'Ошибка чтения файла'
        return ''

    def __str__(self):
        return self.title