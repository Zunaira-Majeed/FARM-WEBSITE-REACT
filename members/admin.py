from django.contrib import admin
from .models import User, Product, Category, Order, Cart, CartItem,ProductImage,OrderItem,Collection

admin.site.register(User)
admin.site.register(Product)
admin.site.register(ProductImage)
admin.site.register(Category)
admin.site.register(Collection)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(Cart)
admin.site.register(CartItem)