from django.urls import path
from .views import (
    RegisterView,
    LoginView,
    ProfileMeView,
    SkillListView,
    ServiceProviderListView,
    ServiceProviderDetailView,
    HireRequestView,
    HireCompleteView,
    HireCancelView,
    ReviewCreateView
)

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/me/', ProfileMeView.as_view(), name='profile-me'),
    path('skills/', SkillListView.as_view(), name='skill-list'),
    path('providers/', ServiceProviderListView.as_view(), name='provider-list'),
    path('providers/<int:pk>/', ServiceProviderDetailView.as_view(), name='provider-detail'),
    path('providers/<int:pk>/reviews/', ReviewCreateView.as_view(), name='provider-review'),
    path('hires/', HireRequestView.as_view(), name='hire-requests'),
    path('hires/<int:pk>/verify-otp/', HireCompleteView.as_view(), name='hire-verify-otp'),
    path('hires/<int:pk>/cancel/', HireCancelView.as_view(), name='hire-cancel'),
]
