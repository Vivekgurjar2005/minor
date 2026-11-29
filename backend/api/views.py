from rest_framework import status, permissions
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate
from django.db.models import Q
from .models import UserProfile, Skill, Review, HireRequest
from .serializers import (
    UserProfileSerializer,
    RegisterSerializer,
    SkillSerializer,
    ReviewSerializer,
    HireRequestSerializer
)

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            profile = serializer.save()
            token, _ = Token.objects.get_or_create(user=profile.user)
            profile_serializer = UserProfileSerializer(profile, context={'request': request})
            return Response({
                'message': 'Registration successful! Welcome to v2cskillkart.',
                'token': token.key,
                'user': profile_serializer.data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username', '').strip()
        password = request.data.get('password', '')

        if not username or not password:
            return Response({'error': 'Please provide both username and password.'}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=username, password=password)
        if not user:
            return Response({'error': 'Invalid username or password.'}, status=status.HTTP_401_UNAUTHORIZED)

        token, _ = Token.objects.get_or_create(user=user)
        try:
            profile = user.profile
        except UserProfile.DoesNotExist:
            profile = UserProfile.objects.create(
                user=user,
                role='simple_user',
                full_name=user.get_full_name() or user.username,
                mobile_number=''
            )

        profile_serializer = UserProfileSerializer(profile, context={'request': request})
        return Response({
            'message': 'Login successful!',
            'token': token.key,
            'user': profile_serializer.data
        }, status=status.HTTP_200_OK)

class ProfileMeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        profile = request.user.profile
        serializer = UserProfileSerializer(profile, context={'request': request})
        return Response(serializer.data)

    def put(self, request):
        profile = request.user.profile
        data = request.data

        # Update basic fields
        if 'full_name' in data:
            profile.full_name = data['full_name']
        if 'mobile_number' in data:
            profile.mobile_number = data['mobile_number']
        if 'address' in data:
            profile.address = data['address']
        if 'city' in data:
            profile.city = data['city']
        if 'state' in data:
            profile.state = data['state']
        if 'image_url' in data:
            profile.image_url = data['image_url']
        if 'image' in request.FILES:
            profile.image = request.FILES['image']

        # Update provider specific fields
        if profile.role == 'service_provider':
            if 'experience_years' in data:
                try:
                    profile.experience_years = int(data['experience_years'])
                except (ValueError, TypeError):
                    pass
            if 'about' in data:
                profile.about = data['about']
            if 'hourly_rate' in data:
                try:
                    profile.hourly_rate = float(data['hourly_rate'])
                except (ValueError, TypeError):
                    pass

            # Update available slots (2-hour slots)
            if 'available_slots' in data:
                slots_input = data['available_slots']
                if isinstance(slots_input, list):
                    profile.available_slots = slots_input
                elif isinstance(slots_input, str):
                    import json
                    try:
                        profile.available_slots = json.loads(slots_input)
                    except Exception:
                        profile.available_slots = [s.strip() for s in slots_input.split(',') if s.strip()]

            # Update skills
            if 'skills' in data:
                skills_input = data.getlist('skills') if hasattr(data, 'getlist') else data['skills']
                if isinstance(skills_input, str):
                    skills_list = [s.strip() for s in skills_input.split(',') if s.strip()]
                elif isinstance(skills_input, list):
                    skills_list = [str(s).strip() for s in skills_input if str(s).strip()]
                else:
                    skills_list = []

                if skills_list:
                    profile.skills.clear()
                    for sk_name in skills_list:
                        sk_obj, _ = Skill.objects.get_or_create(
                            name__iexact=sk_name,
                            defaults={'name': sk_name, 'category': 'General'}
                        )
                        profile.skills.add(sk_obj)

        profile.save()
        serializer = UserProfileSerializer(profile, context={'request': request})
        return Response({
            'message': 'Profile updated successfully!',
            'user': serializer.data
        })

class SkillListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        skills = Skill.objects.all().order_by('name')
        serializer = SkillSerializer(skills, many=True)
        return Response(serializer.data)

    def post(self, request):
        name = request.data.get('name', '').strip()
        if not name:
            return Response({'error': 'Skill name is required.'}, status=status.HTTP_400_BAD_REQUEST)
        category = request.data.get('category', 'General')
        icon = request.data.get('icon', 'Wrench')
        description = request.data.get('description', '')
        skill, created = Skill.objects.get_or_create(
            name__iexact=name,
            defaults={'name': name, 'category': category, 'icon': icon, 'description': description}
        )
        return Response(SkillSerializer(skill).data, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)

class ServiceProviderListView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        providers = UserProfile.objects.filter(role='service_provider').prefetch_related('skills', 'reviews')

        search = request.GET.get('search', '').strip()
        skill = request.GET.get('skill', '').strip()
        city = request.GET.get('city', '').strip()

        if search:
            providers = providers.filter(
                Q(full_name__icontains=search) |
                Q(user__username__icontains=search) |
                Q(about__icontains=search) |
                Q(skills__name__icontains=search) |
                Q(city__icontains=search) |
                Q(state__icontains=search)
            )

        if skill:
            providers = providers.filter(skills__name__iexact=skill)

        if city:
            providers = providers.filter(city__icontains=city)

        providers = providers.distinct().order_by('-rating', '-created_at')
        serializer = UserProfileSerializer(providers, many=True, context={'request': request})
        return Response(serializer.data)

class ServiceProviderDetailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, pk):
        try:
            provider = UserProfile.objects.get(pk=pk, role='service_provider')
        except UserProfile.DoesNotExist:
            return Response({'error': 'Service provider not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = UserProfileSerializer(provider, context={'request': request})
        return Response(serializer.data)

class HireRequestView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        profile = getattr(user, 'profile', None)

        if profile and profile.role == 'service_provider':
            hires = HireRequest.objects.filter(provider=profile).order_by('-created_at')
        else:
            hires = HireRequest.objects.filter(customer=user).order_by('-created_at')

        serializer = HireRequestSerializer(hires, many=True, context={'request': request})
        return Response(serializer.data)

    def post(self, request):
        provider_id = request.data.get('provider_id')
        service_needed = request.data.get('service_needed', 'General Service')
        time_slot = request.data.get('time_slot', '').strip()
        customer_name = request.data.get('customer_name', request.user.profile.full_name if hasattr(request.user, 'profile') else request.user.username)
        phone = request.data.get('phone', request.user.profile.mobile_number if hasattr(request.user, 'profile') else '')
        address = request.data.get('address', request.user.profile.address if hasattr(request.user, 'profile') else '')
        notes = request.data.get('notes', '')

        try:
            provider = UserProfile.objects.get(pk=provider_id, role='service_provider')
        except UserProfile.DoesNotExist:
            return Response({'error': 'Target service provider does not exist.'}, status=status.HTTP_404_NOT_FOUND)

        from django.db import transaction
        # Ensure the requested slot is still free and atomically reserve it
        with transaction.atomic():
            provider = UserProfile.objects.select_for_update().get(pk=provider_id, role='service_provider')
            # provider.available_slots is a list; verify slot exists
            if time_slot not in provider.available_slots:
                return Response({'error': f'Time slot "{time_slot}" is no longer available.'}, status=status.HTTP_400_BAD_REQUEST)
            # Remove the slot to mark it busy
            provider.available_slots.remove(time_slot)
            provider.save()
            hire = HireRequest.objects.create(
                customer=request.user,
                provider=provider,
                service_needed=service_needed,
                time_slot=time_slot,
                customer_name=customer_name,
                phone=phone,
                address=address,
                notes=notes
            )

        return Response({
            'message': f'Hire request sent successfully to {provider.full_name}!',
            'hire': HireRequestSerializer(hire, context={'request': request}).data
        }, status=status.HTTP_201_CREATED)

class HireCompleteView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            hire = HireRequest.objects.get(pk=pk)
        except HireRequest.DoesNotExist:
            return Response({'error': 'Hire request not found.'}, status=status.HTTP_404_NOT_FOUND)

        profile = getattr(request.user, 'profile', None)
        if not profile or hire.provider != profile:
            return Response({'error': 'Only the assigned service provider can verify completion for this request.'}, status=status.HTTP_403_FORBIDDEN)

        if hire.status == 'completed':
            return Response({
                'message': 'This service request is already marked as completed.',
                'hire': HireRequestSerializer(hire, context={'request': request}).data
            }, status=status.HTTP_200_OK)

        otp_entered = str(request.data.get('otp', '')).strip()
        if not otp_entered:
            return Response({'error': 'Please provide the 4-digit completion OTP.'}, status=status.HTTP_400_BAD_REQUEST)

        if otp_entered != hire.completion_otp:
            return Response({'error': 'Invalid OTP. Please check the 4-digit code with the customer.'}, status=status.HTTP_400_BAD_REQUEST)

        hire.status = 'completed'
        hire.save()

        return Response({
            'message': 'OTP verified successfully! Work marked as Completed.',
            'hire': HireRequestSerializer(hire, context={'request': request}).data
        }, status=status.HTTP_200_OK)

class HireCancelView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            hire = HireRequest.objects.get(pk=pk)
        except HireRequest.DoesNotExist:
            return Response({'error': 'Hire request not found.'}, status=status.HTTP_404_NOT_FOUND)

        is_customer = (hire.customer == request.user)
        is_provider = (hasattr(request.user, 'profile') and hire.provider == request.user.profile)

        if not (is_customer or is_provider):
            return Response({'error': 'You do not have permission to cancel this request.'}, status=status.HTTP_403_FORBIDDEN)

        if hire.status == 'completed':
            return Response({'error': 'Cannot cancel a completed service request.'}, status=status.HTTP_400_BAD_REQUEST)

        if hire.status == 'cancelled':
            return Response({'message': 'This hire request is already cancelled.'}, status=status.HTTP_200_OK)

        hire.status = 'cancelled'
        hire.save()

        return Response({
            'message': 'Hire request cancelled successfully.',
            'hire': HireRequestSerializer(hire, context={'request': request}).data
        }, status=status.HTTP_200_OK)

class ReviewCreateView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, pk):
        try:
            provider = UserProfile.objects.get(pk=pk, role='service_provider')
        except UserProfile.DoesNotExist:
            return Response({'error': 'Service provider not found.'}, status=status.HTTP_404_NOT_FOUND)

        customer_name = request.data.get('customer_name', 'Customer').strip()
        rating = int(request.data.get('rating', 5))
        comment = request.data.get('comment', '').strip()

        if not comment:
            return Response({'error': 'Feedback comment is required.'}, status=status.HTTP_400_BAD_REQUEST)

        review = Review.objects.create(
            provider=provider,
            customer_name=customer_name,
            rating=max(1, min(5, rating)),
            comment=comment
        )

        # recalculate average rating
        all_reviews = provider.reviews.all()
        avg_rating = sum(r.rating for r in all_reviews) / len(all_reviews)
        provider.rating = round(avg_rating, 1)
        provider.reviews_count = len(all_reviews)
        provider.save()

        return Response({
            'message': 'Review submitted successfully!',
            'review': ReviewSerializer(review).data,
            'new_rating': provider.rating
        }, status=status.HTTP_201_CREATED)
