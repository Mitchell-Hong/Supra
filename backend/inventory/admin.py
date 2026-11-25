from django.contrib import admin
from inventory.models import Item
from django.contrib.auth.admin import UserAdmin
UserAdmin.list_display = ("id", "username", "first_name", "last_name")

# Register your models here.
admin.site.register(Item)