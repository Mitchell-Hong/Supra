#https://dev.to/prabodh_tuladhar/introduction-to-serializers-in-django-rest-framework-drf-part-1-4bbg
from rest_framework import serializers
from inventory.models import Item
 from django.contrib.auth.models import User

class ItemSerializer(serializers.ModelSerializer):
  class Meta:
    model = Item
    fields = ['id', 'user', 'item_name', 'description', 'quantity']
    read_only_fields = ['user']

class PasswordSerializer(serializers.ModelSerializer):
  class Meta:
    model = User
    fields = ['id', 'first_name', 'last_name', 'username', 'password']
    extra_kwargs = {'password' :{'write_only': True}}

  def create_account(self, validated_data):
    return User.objects.create_user(**validated_data)