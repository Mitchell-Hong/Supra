from django.shortcuts import render
from rest_framework import viewsets, generics
# https://www.django-rest-framework.org/api-guide/viewsets/
from .serializers import ItemSerializer, RegisterSerializer
from .permissions import IsOwnerOrReadOnly
from .models import Item

# https://djangocentral.com/how-to-use-action-decorator-in-django-rest-framework/
from rest_framework.decorators import action
# to JSON
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly, AllowAny
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken


# Create your views here.
class ItemViewSet(viewsets.ModelViewSet):
  # Dont need to explicitly create get, post, etc views for endpoints.
  queryset = Item.objects.all() # Retrieve all items.
  serializer_class = ItemSerializer # Use seralizer from serializer.py to get ready to turn to JSON
  permission_classes = [IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly] # Check every list item... Only logged-in users can create/delete
  # Only owner can change item

  def perform_create(self, serializer):
    serializer.save(user=self.request.user) # For POST, saves new item associated with the owner.

  # "mine" endpoint now exposted to the API
  @action(detail=False, methods = ["get"], permission_classes=[IsAuthenticated])
  def mine(self, request):
    items = Item.objects.filter(user = request.user)
    serializer = ItemSerializer(items, many = True)
    return Response(serializer.data)

# registering
class RegisterView(generics.CreateAPIView):
  serializer_class = RegisterSerializer
  permission_classes = [AllowAny]
  authentication_classes = []

# https://www.django-rest-framework.org/api-guide/authentication/#by-exposing-an-api-endpoint
class LoginView(ObtainAuthToken):
  authentication_classes = []
  def post(self, request, *args, **kwargs):
    serializer = self.serializer_class(data = request.data, context = {'request': request})
    serializer.is_valid(raise_exception = True)
    user = serializer.validated_data['user']
    token, created = Token.objects.get_or_create(user=user)
    return Response ({
      'token': token.key,
      'user_id': user.id
    })
