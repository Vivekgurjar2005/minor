from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile, Skill, Review, HireRequest

class SkillSerializer(serializers.ModelSerializer):
    providers_count = serializers.SerializerMethodField()

    class Meta:
        model = Skill
        fields = ['id', 'name', 'category', 'icon', 'description', 'image', 'providers_count']

    def get_providers_count(self, obj):
        return obj.providers.count()

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'customer_name', 'rating', 'comment', 'created_at']

class HireRequestSerializer(serializers.ModelSerializer):
    provider_name = serializers.CharField(source='provider.full_name', read_only=True)
    provider_username = serializers.CharField(source='provider.user.username', read_only=True)
    completion_otp = serializers.SerializerMethodField()

    class Meta:
        model = HireRequest
        fields = [
            'id', 'customer', 'provider', 'provider_name', 'provider_username',
            'service_needed', 'time_slot', 'customer_name', 'phone', 'address', 'notes',
            'status', 'completion_otp', 'created_at'
        ]
        read_only_fields = ['id', 'customer', 'status', 'completion_otp', 'created_at']

    def get_completion_otp(self, obj):
        request = self.context.get('request')
        # Only the customer who sent the hire request sees the OTP
        if request and hasattr(request, 'user') and request.user == obj.customer:
            return obj.completion_otp
        # Fallback if serialized right after creation without request context
        if not request:
            return obj.completion_otp
        return None

class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    skills = SkillSerializer(many=True, read_only=True)
    skills_names = serializers.SerializerMethodField()
    profile_image = serializers.SerializerMethodField()
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta:
        model = UserProfile
        fields = [
            'id', 'username', 'email', 'role', 'full_name', 'mobile_number',
            'address', 'city', 'state', 'profile_image', 'image_url',
            'skills', 'skills_names', 'experience_years', 'about', 'hourly_rate',
            'available_slots',
            'rating', 'reviews_count', 'is_verified', 'created_at', 'reviews'
        ]

    def get_skills_names(self, obj):
        return [s.name for s in obj.skills.all()]

    def get_profile_image(self, obj):
        request = self.context.get('request')
        if obj.image:
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        if obj.image_url:
            return obj.image_url
        return f"https://api.dicebear.com/7.x/initials/svg?seed={obj.full_name or obj.user.username}"

class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    password = serializers.CharField(write_only=True, min_length=4)
    email = serializers.EmailField(required=False, allow_blank=True)
    role = serializers.ChoiceField(choices=['service_provider', 'simple_user'])
    full_name = serializers.CharField(max_length=150)
    mobile_number = serializers.CharField(max_length=20)
    address = serializers.CharField(required=False, allow_blank=True, default='')
    city = serializers.CharField(required=False, allow_blank=True, default='')
    state = serializers.CharField(required=False, allow_blank=True, default='')
    
    # Specific to Service Providers:
    skills = serializers.ListField(
        child=serializers.CharField(),
        required=False,
        default=list
    )
    experience_years = serializers.IntegerField(required=False, default=1)
    about = serializers.CharField(required=False, allow_blank=True, default='')
    hourly_rate = serializers.DecimalField(max_digits=8, decimal_places=2, required=False, default=299.0)
    image_url = serializers.CharField(required=False, allow_blank=True, default='')

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("This username is already taken. Please choose another username.")
        return value

    def create(self, validated_data):
        username = validated_data['username']
        password = validated_data['password']
        email = validated_data.get('email', '')
        role = validated_data['role']
        full_name = validated_data['full_name']
        mobile_number = validated_data['mobile_number']
        address = validated_data.get('address', '')
        city = validated_data.get('city', '')
        state = validated_data.get('state', '')
        image_url = validated_data.get('image_url', '')

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        profile = UserProfile.objects.create(
            user=user,
            role=role,
            full_name=full_name,
            mobile_number=mobile_number,
            address=address,
            city=city,
            state=state,
            image_url=image_url,
            experience_years=validated_data.get('experience_years', 1) if role == 'service_provider' else 0,
            about=validated_data.get('about', '') if role == 'service_provider' else '',
            hourly_rate=validated_data.get('hourly_rate', 299.0) if role == 'service_provider' else 0
        )

        # Handle multiple skills for service provider
        if role == 'service_provider':
            skills_data = validated_data.get('skills', [])
            for skill_item in skills_data:
                name_clean = str(skill_item).strip()
                if name_clean:
                    skill_obj, _ = Skill.objects.get_or_create(
                        name__iexact=name_clean,
                        defaults={'name': name_clean, 'category': 'General'}
                    )
                    profile.skills.add(skill_obj)

        return profile
