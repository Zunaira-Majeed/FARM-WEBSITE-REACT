from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, ProductViewSet, OrderViewSet, AdminProductViewSet,
    CategoryViewSet, CartViewSet, CartItemViewSet, AdminOrderViewSet,
    AdminUserViewSet,CollectionViewSet, SiteConfigViewSet
)
from django.conf import settings
from django.conf.urls.static import static


router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'products', ProductViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'cart', CartViewSet, basename='cart')
router.register(r'cart-items', CartItemViewSet)
router.register(r'orders', OrderViewSet)
router.register(r'collections', CollectionViewSet)

# Admin routes
router.register(r'admin/users', AdminUserViewSet, basename='admin-users')
router.register(r'admin/products', AdminProductViewSet, basename='admin-products')
router.register(r'admin/orders', AdminOrderViewSet, basename='admin-orders')
router.register(r'site-config', SiteConfigViewSet, basename='site-config')

urlpatterns = [
    path('', include(router.urls)),
    path('login/', UserViewSet.as_view({'post': 'login'}), name='user_login'),
    path('signup/', UserViewSet.as_view({'post': 'create'}), name='user_signup'),
    path('logout/', UserViewSet.as_view({'post': 'logout'}), name='user_logout'),
] 

if settings.DEBUG:
     urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)