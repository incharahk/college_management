from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "phone",
        "roll_no",
        "branch",
        "year",
    )

    search_fields = (
        "name",
        "email",
        "roll_no",
    )