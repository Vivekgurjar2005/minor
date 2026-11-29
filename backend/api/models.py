import random
from django.db import models
from django.contrib.auth.models import User

DEFAULT_2HR_SLOTS = [
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 02:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM',
]

def default_available_slots():
    return list(DEFAULT_2HR_SLOTS)

def generate_completion_otp():
    return f"{random.randint(1000, 9999)}"

class Skill(models.Model):
    name = models.CharField(max_length=100, unique=True)
    category = models.CharField(max_length=100, blank=True, default='')
    icon = models.CharField(max_length=50, blank=True, default='Wrench')
    description = models.TextField(blank=True, default='')
    image = models.URLField(blank=True, default='')

    def __str__(self):
        return self.name

class UserProfile(models.Model):
    ROLE_CHOICES = (
        ('service_provider', 'Service Provider'),
        ('simple_user', 'Simple User'),
    )
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='simple_user')
    full_name = models.CharField(max_length=150)
    mobile_number = models.CharField(max_length=20)
    address = models.TextField(blank=True, default='')
    city = models.CharField(max_length=100, blank=True, default='')
    state = models.CharField(max_length=100, blank=True, default='')
    image = models.ImageField(upload_to='profiles/', blank=True, null=True)
    image_url = models.URLField(blank=True, default='')
    
    # Specific to Service Providers:
    skills = models.ManyToManyField(Skill, blank=True, related_name='providers')
    experience_years = models.PositiveIntegerField(default=1, blank=True)
    about = models.TextField(blank=True, default='', help_text="What they do / detailed services")
    hourly_rate = models.DecimalField(max_digits=8, decimal_places=2, default=299.0, blank=True)
    available_slots = models.JSONField(default=default_available_slots, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.8)
    reviews_count = models.PositiveIntegerField(default=8)
    is_verified = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} ({self.get_role_display()}) - {self.user.username}"

    @property
    def skills_names(self):
        return [s.name for s in self.skills.all()]

    @property
    def profile_image_display(self):
        if self.image:
            return self.image.url
        if self.image_url:
            return self.image_url
        # Fallback SVG/avatar
        return f"https://api.dicebear.com/7.x/initials/svg?seed={self.full_name or self.user.username}"

class Review(models.Model):
    provider = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='reviews')
    customer_name = models.CharField(max_length=100)
    rating = models.IntegerField(default=5)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Review by {self.customer_name} for {self.provider.full_name} ({self.rating}★)"

class HireRequest(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    )
    customer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_hires')
    provider = models.ForeignKey(UserProfile, on_delete=models.CASCADE, related_name='received_hires')
    service_needed = models.CharField(max_length=100)
    time_slot = models.CharField(max_length=60, blank=True, default='')
    customer_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    address = models.TextField()
    notes = models.TextField(blank=True, default='')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    completion_otp = models.CharField(max_length=6, default=generate_completion_otp)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Hire Request from {self.customer_name} to {self.provider.full_name} ({self.service_needed})"
