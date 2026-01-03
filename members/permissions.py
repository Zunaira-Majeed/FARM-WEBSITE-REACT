from rest_framework.permissions import BasePermission

class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        return request.user.role == 'admin'

class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        # Admins get full access
        if request.user.is_authenticated and request.user.role == 'admin':
            return True

        # Non-admins get only read access
        return request.method in ['GET', 'HEAD', 'OPTIONS']
