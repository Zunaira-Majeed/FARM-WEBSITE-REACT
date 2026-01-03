from rest_framework.response import Response
from rest_framework import status, viewsets, filters
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth.hashers import make_password, check_password
from django.db.models import Q
from django.shortcuts import get_object_or_404
import jwt
from django.conf import settings
from datetime import datetime, timedelta

from .models import User, Product, Collection,Order, Category, Cart, CartItem, OrderItem, SiteConfig
from .serializers import (
    UserSerializer, ProductSerializer,CollectionSerializer, OrderSerializer, CategorySerializer,
    CartSerializer, CartItemSerializer, OrderItemSerializer, SiteConfigSerializer
)
from .permissions import IsAdminUser, IsAdminOrReadOnly

# Create token manually
def generate_token(user):
    payload = {
        'user_id': user.id,
        'exp': datetime.utcnow() + timedelta(days=1),
        'iat': datetime.utcnow()
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm='HS256')

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]  # Allow signup
    http_method_names = ['post']  # Only allow POST for signup

    # User signup
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)


        # Hash password
        validated_data = serializer.validated_data
        validated_data['role'] = 'user'
        
        # Hash the password
        validated_data['password'] = make_password(validated_data['password'])

        user = User.objects.create(**validated_data)


        # Create empty cart for user
        Cart.objects.create(user=user)

        # Generate token
        token = generate_token(user)

        # Return response with token in cookie
        response = Response(
            {"message": "User created successfully", "user": UserSerializer(user).data ,"token":token},
            status=status.HTTP_201_CREATED
        )

        response.set_cookie(
            key='access_token',
            value=token,
            httponly=True,
            max_age=60*60*24  # 1 day
        )

        return response

    # Custom login view
    @action(detail=False, methods=['post'])
    def login(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        try:
            user = User.objects.get(email=email)
            if check_password(password, user.password):
                token = generate_token(user)
                response = Response({
                    'message': 'Login successful',
                    'user': UserSerializer(user).data,
                    "token":token,
                })

                # Set token in cookies
                response.set_cookie(
                    key='access_token',
                    value=token,
                    httponly=True,
                    max_age=60*60*24  # 1 day
                )

                return response

            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

    @action(detail=False, methods=['post'])
    def logout(self, request):
        response = Response({"message": "Logged out successfully"})
        response.delete_cookie('access_token')
        return response

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]

class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['name', 'description', 'category__name']
    ordering_fields = ['price', 'created_at', 'is_bestseller']

    def get_queryset(self):
        queryset = Product.objects.all()

        # Filter by category
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category__name__icontains=category)

        # Filter by price range
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(price__gte=min_price)
        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        # Filter bestsellers
        bestseller = self.request.query_params.get('bestseller')
        if bestseller and bestseller.lower() == 'true':
            queryset = queryset.filter(is_bestseller=True)

        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search) |
                Q(category__name__icontains=search)
            )

        # Sorting
        ordering = self.request.query_params.get('ordering')
        if ordering:
            if ordering == 'newest':
                queryset = queryset.order_by('-created_at')
            elif ordering == 'price_low_high':
                queryset = queryset.order_by('price')
            elif ordering == 'price_high_low':
                queryset = queryset.order_by('-price')
            elif ordering == 'bestseller':
                queryset = queryset.order_by('-is_bestseller')

        return queryset

class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Cart.objects.filter(user=self.request.user)

    def list(self, request):
        cart, created = Cart.objects.get_or_create(user=request.user)
        serializer = self.get_serializer(cart)
        return Response(serializer.data)

class CartItemViewSet(viewsets.ModelViewSet):
    queryset = CartItem.objects.all()
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        cart = get_object_or_404(Cart, user=self.request.user)
        return CartItem.objects.filter(cart=cart)

    def create(self, request, *args, **kwargs):
        cart, created = Cart.objects.get_or_create(user=request.user)

        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))

        product = get_object_or_404(Product, id=product_id)

        # Check if product already in cart
        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            defaults={'quantity': quantity}
        )

        # If product already exists, update quantity
        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        serializer = self.get_serializer(cart_item)
        return Response(serializer.data, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)

class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]
    queryset = Order.objects.all()

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        cart = get_object_or_404(Cart, user=request.user)
        cart_items = CartItem.objects.filter(cart=cart)

        if not cart_items:
            return Response({"error": "Cart is empty"}, status=status.HTTP_400_BAD_REQUEST)

        # Calculate total price
        total_price = sum(item.product.price * item.quantity for item in cart_items)

        # Create order
        order = Order.objects.create(
            user=request.user,
            total_price=total_price,
            delivery_address=request.data.get('delivery_address', ''),
            payment_status=request.data.get('payment_status', False),
            phone_number=request.data.get('phone_number', ''),  # ✅ Add this line
            city=request.data.get('city', '')                   # ✅ And this line
        )

        # Create order items
        for cart_item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                quantity=cart_item.quantity,
                price=cart_item.product.price
            )

            # Update product stock
            product = cart_item.product
            product.stock -= cart_item.quantity
            product.save()

        # Clear cart
        cart_items.delete()

        serializer = self.get_serializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

# Admin Views
class AdminUserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

class AdminProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

class AdminOrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated, IsAdminUser]

    @action(detail=True, methods=['patch'])
    def update_status(self, request, pk=None):
        order = self.get_object()
        status = request.data.get('status')

        if status not in [choice[0] for choice in Order.STATUS_CHOICES]:
            return Response({"error": "Invalid status"}, status=status.HTTP_400_BAD_REQUEST)

        order.order_status = status
        order.save()

        serializer = self.get_serializer(order)
        return Response(serializer.data)



class CollectionViewSet(viewsets.ModelViewSet):
    queryset = Collection.objects.all()
    serializer_class = CollectionSerializer
    permission_classes = [ IsAdminOrReadOnly]
    # add permissions


class SiteConfigViewSet(viewsets.ModelViewSet):
    queryset = SiteConfig.objects.all()
    serializer_class = SiteConfigSerializer

    def get_permissions(self):
        if self.request.method in ['GET', 'HEAD', 'OPTIONS']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdminUser()]

    def create(self, request, *args, **kwargs):
        try:
            instance = SiteConfig.objects.first()
            if instance:
                serializer = self.get_serializer(instance, data=request.data, partial=True)
                serializer.is_valid(raise_exception=True)
                self.perform_update(serializer)
                return Response(serializer.data)
            else:
                return super().create(request, *args, **kwargs)
        except SiteConfig.DoesNotExist:
            return super().create(request, *args, **kwargs)