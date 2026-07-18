from django.db import models


class Notification(models.Model):
    title = models.CharField(max_length=200)
    message = models.TextField()
    time = models.CharField(max_length=50)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title