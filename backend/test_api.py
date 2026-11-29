import os
import time
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from rest_framework.test import APIClient
from api.models import UserProfile, Skill, HireRequest
from django.contrib.auth.models import User

def run_tests():
    client = APIClient()
    ts = int(time.time())

    print("--- 1. Testing GET /api/skills/ ---")
    res = client.get('/api/skills/')
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    skills = res.json()
    print(f"Loaded {len(skills)} skills. Sample: {[s['name'] for s in skills[:5]]}")

    print("\n--- 2. Testing GET /api/providers/ ---")
    res = client.get('/api/providers/')
    assert res.status_code == 200
    providers = res.json()
    print(f"Loaded {len(providers)} providers.")
    for p in providers[:3]:
        print(f"  Provider: {p['full_name']} (@{p['username']}) - Skills: {p['skills_names']} - Rating: {p['rating']}★")

    print("\n--- 3. Testing Search by Skill / Username / City ---")
    res = client.get('/api/providers/?search=Carpenter')
    assert res.status_code == 200
    carp_results = res.json()
    print(f"Search 'Carpenter' found: {len(carp_results)} providers ({[p['full_name'] for p in carp_results]})")

    res = client.get('/api/providers/?search=priya_mehndi')
    assert res.status_code == 200
    user_results = res.json()
    print(f"Search username 'priya_mehndi' found: {len(user_results)} providers ({[p['username'] for p in user_results]})")

    print("\n--- 4. Testing Registration of Service Provider with MULTIPLE skills ---")
    sp_uname = f"test_provider_{ts}"
    sp_data = {
        "role": "service_provider",
        "username": sp_uname,
        "password": "password123",
        "full_name": "Kailash Chand Carpenter & Painter",
        "mobile_number": "9988776655",
        "address": "Bazaar Ward 3",
        "city": "Shujalpur",
        "state": "Madhya Pradesh",
        "skills": ["Carpenter", "Painter", "Polish Specialist"],
        "experience_years": 12,
        "hourly_rate": 350.0,
        "about": "Expert in custom dining tables, wooden lacquer polishing, and waterproof wall painting."
    }
    res = client.post('/api/auth/register/', sp_data, format='json')
    assert res.status_code == 201, f"Expected 201, got {res.status_code}: {res.json()}"
    sp_json = res.json()
    print(f"Service provider registered successfully! Token: {sp_json['token'][:10]}...")
    print(f"Skills attached: {sp_json['user']['skills_names']}")

    print("\n--- 5. Testing Registration of Simple User (NO skills field) ---")
    cust_uname = f"test_user_{ts}"
    cust_data = {
        "role": "simple_user",
        "username": cust_uname,
        "password": "password123",
        "full_name": "Anita Rathore",
        "mobile_number": "9123456780",
        "address": "Civil Hospital Road",
        "city": "Shujalpur",
        "state": "Madhya Pradesh"
    }
    res = client.post('/api/auth/register/', cust_data, format='json')
    assert res.status_code == 201, f"Expected 201, got {res.status_code}: {res.json()}"
    cust_json = res.json()
    print(f"Simple User registered successfully! Token: {cust_json['token'][:10]}...")
    assert len(cust_json['user']['skills_names']) == 0, "Simple user should have NO skills"
    print("Verified: Simple user has 0 skills attached.")

    print("\n--- 6. Testing Duplicate Username Rejection ---")
    res = client.post('/api/auth/register/', {
        "role": "simple_user",
        "username": sp_uname,
        "password": "123",
        "full_name": "Duplicate User",
        "mobile_number": "1111111111"
    }, format='json')
    assert res.status_code == 400, f"Expected 400 for duplicate username, got {res.status_code}"
    print("Verified: Duplicate username correctly rejected with 400 Bad Request.")

    print("\n--- 7. Testing Login ---")
    res = client.post('/api/auth/login/', {
        "username": sp_uname,
        "password": "password123"
    }, format='json')
    assert res.status_code == 200
    token = res.json()['token']
    print(f"Login successful! Received auth token: {token[:10]}...")

    print("\n--- 8. Testing Hire Provider ---")
    client.credentials(HTTP_AUTHORIZATION=f'Token {token}')
    target_provider = UserProfile.objects.filter(role='service_provider').first()
    hire_data = {
        "provider_id": target_provider.id,
        "service_needed": target_provider.skills_names[0] if target_provider.skills_names else "General Service",
        "customer_name": "Test Customer",
        "phone": "9876543210",
        "address": "Station Road",
        "notes": "Need urgent repair work."
    }
    res = client.post('/api/hires/', hire_data, format='json')
    assert res.status_code == 201
    print(f"Hire request created: {res.json()['message']}")

    print("\n--- 9. Testing Add Review ---")
    review_data = {
        "customer_name": "Vikram Singh",
        "rating": 5,
        "comment": "Outstanding work done with extreme skill!"
    }
    res = client.post(f'/api/providers/{target_provider.id}/reviews/', review_data, format='json')
    assert res.status_code == 201
    print(f"Review added! New provider rating: {res.json()['new_rating']}★")

    print("\n===========================================")
    print("ALL 9 BACKEND API TESTS PASSED WITH 100% SUCCESS!")
    print("===========================================")

if __name__ == '__main__':
    run_tests()
