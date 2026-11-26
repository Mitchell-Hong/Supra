#https://www.geeksforgeeks.org/python/django-url-patterns-python/
#https://www.django-rest-framework.org/api-guide/routers/

from django.contrib import admin
from django.urls import path, include
from .views import ItemViewSet, RegisterView, LoginView
from rest_framework import routers

router = routers.DefaultRouter()
router.register("items", ItemViewSet)

urlpatterns = [
  path("register/", RegisterView.as_view()),
  path("login/", LoginView.as_view()),
  path("", include(router.urls))
] + router.urls