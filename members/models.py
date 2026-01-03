# members/models.py
from django.db import models
from django.utils import timezone

# User model
class User(models.Model):
    ROLE_CHOICES = [
        ('user', 'User'),
        ('admin', 'Admin'),
    ]

    name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=255)  # Increased length for hashed passwords
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='user')
    joined_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.role})"

    @property
    def is_authenticated(self):
        return True


class Category(models.Model):
    name = models.CharField(max_length=255, unique=True)
    category_description = models.TextField(blank=True, null=True)
    parent_category = models.ForeignKey('self', null=True, blank=True, on_delete=models.CASCADE, related_name='subcategories')
    image = models.ImageField(upload_to='product_images/', blank=True, null=True)

    def _str_(self):
        return self.name

# Product model

class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField()
    product_description = models.TextField(blank=True, null=True, help_text="Description of the product")
    created_at = models.DateTimeField(auto_now_add=True)
    is_bestseller = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='product_images/')

    def __str__(self):
        return f"Image for {self.product.name}"


# Cart model
class Cart(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Cart for {self.user.name}"


# CartItem model
class CartItem(models.Model):
    cart = models.ForeignKey(Cart, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('cart', 'product')

    def __str__(self):
        return f"{self.quantity} x {self.product.name} in {self.cart}"


# Order model
class Order(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('shipped', 'Shipped'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    products = models.ManyToManyField(Product, through='OrderItem')
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    delivery_address = models.TextField()
    phone_number = models.CharField(max_length=15, null=True, blank=True)  # New field for phone number
    city = models.CharField(max_length=100, null=True, blank=True)  # New field for city
    order_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    order_date = models.DateTimeField(auto_now_add=True)
    payment_status = models.BooleanField(default=False)

    def __str__(self):
        return f"Order #{self.id} by {self.user.name}"


# OrderItem model for many-to-many relationship between Order and Product
class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='order_items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)  # Price at time of order

    def __str__(self):
        return f"{self.quantity} x {self.product.name} in Order #{self.order.id}"

class Collection(models.Model):
    name = models.CharField(max_length=255)
    products = models.ManyToManyField(Product, related_name='collections')
    image = models.ImageField(upload_to='product_images/', blank=True, null=True)


    def calculate_total_price(self):
        return sum(product.price for product in self.products.all())

    def _str_(self):
        return self.name



class SiteConfig(models.Model):
    home_page_title = models.CharField(max_length=255, blank=True, null=True)
    home_page_description = models.TextField(blank=True, null=True)
    about_page_title = models.CharField(max_length=255, blank=True, null=True)
    about_page_description = models.TextField(blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.pk and SiteConfig.objects.exists():
            # if you'll not use this line below,
            # then delete the older one
            SiteConfig.objects.first().delete()
        super().save(*args, **kwargs)

    def __str__(self):
        return "Site Configuration"