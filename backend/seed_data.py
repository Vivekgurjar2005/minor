import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Skill, UserProfile, Review

def seed():
    print("Seeding initial 10 jobs/skills...")
    skills_data = [
        {
            "name": "Carpenter",
            "category": "Home Repair & Furniture",
            "icon": "Hammer",
            "description": "Custom furniture making, modular kitchen, door/window fitting, and wood polish repair.",
            "image": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Plumber",
            "category": "Sanitary & Water",
            "icon": "Wrench",
            "description": "Pipe leakage fixing, tap installation, bathroom fittings, water tank and drainage repair.",
            "image": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Electrician",
            "category": "Electrical & Power",
            "icon": "Zap",
            "description": "House wiring, switchboard fix, inverter setup, fan & light installation, short circuit fix.",
            "image": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Painter",
            "category": "Wall & Interior",
            "icon": "Paintbrush",
            "description": "Interior & exterior wall painting, waterproof putty, texture design, and wood polish.",
            "image": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Labour & Helper",
            "category": "Physical Support",
            "icon": "HardHat",
            "description": "House shifting, heavy loading/unloading, construction helper, and garden soil work.",
            "image": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Caterer & Halwai",
            "category": "Food & Events",
            "icon": "Utensils",
            "description": "Wedding food catering, birthday party halwai, traditional sweets, snacks, and full party buffet.",
            "image": "https://images.unsplash.com/photo-1555244162-803834f70033?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Mehndi Artist",
            "category": "Beauty & Wedding",
            "icon": "Sparkles",
            "description": "Bridal mehndi, Arabic design, baby shower, Karva Chauth, and family function henna art.",
            "image": "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Cleaning Service",
            "category": "Housekeeping",
            "icon": "Sparkle",
            "description": "Deep home cleaning, bathroom scrubbing, sofa shampooing, kitchen chimney and floor polishing.",
            "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "Event Decorator & Tent",
            "category": "Events & Functions",
            "icon": "PartyPopper",
            "description": "Balloon decoration, wedding stage flower setup, lights, tent house, and sound system.",
            "image": "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=60"
        },
        {
            "name": "AC & Appliance Repair",
            "category": "Electronics & AC",
            "icon": "Cpu",
            "description": "AC gas refill & deep service, washing machine, refrigerator, and microwave maintenance.",
            "image": "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=500&auto=format&fit=crop&q=60"
        }
    ]

    skill_map = {}
    for item in skills_data:
        skill, _ = Skill.objects.get_or_create(
            name=item["name"],
            defaults=item
        )
        skill_map[item["name"]] = skill
        print(f"  + Skill: {skill.name}")

    # Seed Service Providers
    providers_data = [
        {
            "username": "ramesh_carpenter",
            "full_name": "Ramesh Kumar Sharma",
            "mobile_number": "9826012345",
            "address": "Shop #12, Subhash Chowk, Main Market",
            "city": "Bhopal",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
            "skills": ["Carpenter", "Event Decorator & Tent"],
            "experience_years": 8,
            "about": "Expert in modular kitchen, wooden door frame fittings, bespoke double beds, polishing, and antique furniture repairs. Over 8 years of trusted craftsmanship.",
            "hourly_rate": 350.0,
            "rating": 4.9,
            "reviews_count": 24,
            "reviews": [
                {"customer_name": "Amit Saxena", "rating": 5, "comment": "Ramesh ji repaired our bedroom wardrobe within 2 hours. Very clean work and punctual!"},
                {"customer_name": "Sunita Verma", "rating": 5, "comment": "Best carpenter in Bhopal! Affordable rates and top quality finishing."}
            ]
        },
        {
            "username": "manoj_plumber",
            "full_name": "Manoj Singh Lodhi",
            "mobile_number": "9893045678",
            "address": "Plot 45, Near Railway Station",
            "city": "Indore",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
            "skills": ["Plumber", "AC & Appliance Repair"],
            "experience_years": 6,
            "about": "Specialist in concealed water pipeline leakage detection, motorized pump repair, bathroom sanitary installations, and geyser pipeline fitting.",
            "hourly_rate": 250.0,
            "rating": 4.8,
            "reviews_count": 18,
            "reviews": [
                {"customer_name": "Vikas Patel", "rating": 5, "comment": "Quick emergency repair for bathroom leakage. Highly recommended!"}
            ]
        },
        {
            "username": "priya_mehndi",
            "full_name": "Priya Sen",
            "mobile_number": "9407089123",
            "address": "B-102, Shivalik Residency, New Market",
            "city": "Bhopal",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
            "skills": ["Mehndi Artist", "Event Decorator & Tent"],
            "experience_years": 5,
            "about": "Award-winning bridal Mehndi artist. Specializes in intricate Rajasthani, Arabic, Indo-Western designs with 100% natural organic dark-stain henna cones.",
            "hourly_rate": 800.0,
            "rating": 5.0,
            "reviews_count": 32,
            "reviews": [
                {"customer_name": "Neha Joshi", "rating": 5, "comment": "Priya did my bridal mehndi and the dark red color was incredible. Everybody praised it!"}
            ]
        },
        {
            "username": "suresh_electrician",
            "full_name": "Suresh Kushwaha",
            "mobile_number": "9111223344",
            "address": "Near Hanuman Mandir, Kolar Road",
            "city": "Bhopal",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
            "skills": ["Electrician", "AC & Appliance Repair"],
            "experience_years": 10,
            "about": "Licensed wireman & master electrician. Home automation, 3-phase wiring, MCB tripping resolution, inverter backup wiring, and LED lighting setup.",
            "hourly_rate": 299.0,
            "rating": 4.9,
            "reviews_count": 45,
            "reviews": [
                {"customer_name": "Deepak Dubey", "rating": 5, "comment": "Fixed the tripping circuit breaker in 30 minutes. Very professional."}
            ]
        },
        {
            "username": "arun_painter",
            "full_name": "Arun Kumar Prajapati",
            "mobile_number": "9827112233",
            "address": "Civil Lines, Near Clock Tower",
            "city": "Jabalpur",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
            "skills": ["Painter", "Labour & Helper"],
            "experience_years": 7,
            "about": "Asian Paints certified contractor. Royal luxury interior emulsions, exterior weather-proof coating, wall stencil art, and water seepage proofing.",
            "hourly_rate": 400.0,
            "rating": 4.7,
            "reviews_count": 15,
            "reviews": [
                {"customer_name": "Kavita Sharma", "rating": 5, "comment": "Full 3BHK flat painted in 4 days with supreme perfection."}
            ]
        },
        {
            "username": "shyam_catering",
            "full_name": "Shyam Sundar Halwai",
            "mobile_number": "9981234567",
            "address": "Old City, Gali No. 4",
            "city": "Ujjain",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80",
            "skills": ["Caterer & Halwai", "Event Decorator & Tent"],
            "experience_years": 15,
            "about": "Renowned pure vegetarian catering for marriages, receptions, and religious ceremonies. Famous for pure ghee sweets, live chaat stalls, and Rajasthani Dal Baati.",
            "hourly_rate": 1200.0,
            "rating": 4.9,
            "reviews_count": 50,
            "reviews": [
                {"customer_name": "Rohan Gupta", "rating": 5, "comment": "Delicious food at my sister's wedding! All 400 guests were raving about the gulab jamuns."}
            ]
        },
        {
            "username": "pooja_cleaning",
            "full_name": "Pooja Deep Clean Services",
            "mobile_number": "9755443322",
            "address": "Sector C, Indrapuri",
            "city": "Bhopal",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
            "skills": ["Cleaning Service", "Labour & Helper"],
            "experience_years": 4,
            "about": "Equipped with commercial vacuum machines and eco-friendly chemicals for complete deep home cleaning, sofa sanitization, tile scrubbing, and kitchen grease removal.",
            "hourly_rate": 350.0,
            "rating": 4.8,
            "reviews_count": 21,
            "reviews": [
                {"customer_name": "Preeti Jain", "rating": 5, "comment": "My house looks brand new after Diwali cleaning. Excellent team!"}
            ]
        }
    ]

    for pdata in providers_data:
        user, _ = User.objects.get_or_create(
            username=pdata["username"],
            defaults={"email": f"{pdata['username']}@v2cskillkart.com"}
        )
        user.set_password("admin123")
        user.save()

        profile, _ = UserProfile.objects.get_or_create(
            user=user,
            defaults={
                "role": "service_provider",
                "full_name": pdata["full_name"],
                "mobile_number": pdata["mobile_number"],
                "address": pdata["address"],
                "city": pdata["city"],
                "state": pdata["state"],
                "image_url": pdata["image_url"],
                "experience_years": pdata["experience_years"],
                "about": pdata["about"],
                "hourly_rate": pdata["hourly_rate"],
                "rating": pdata["rating"],
                "reviews_count": pdata["reviews_count"],
                "is_verified": True
            }
        )

        # Attach skills
        for sk_name in pdata["skills"]:
            if sk_name in skill_map:
                profile.skills.add(skill_map[sk_name])
        profile.save()

        # Add reviews
        for rev in pdata.get("reviews", []):
            Review.objects.get_or_create(
                provider=profile,
                customer_name=rev["customer_name"],
                defaults={"rating": rev["rating"], "comment": rev["comment"]}
            )

        print(f"  + Service Provider: {profile.full_name} ({pdata['username']}) - Skills: {', '.join(pdata['skills'])}")

    # Seed Simple Customer User
    customer_user, _ = User.objects.get_or_create(
        username="rahul_user",
        defaults={"email": "rahul@example.com"}
    )
    customer_user.set_password("admin123")
    customer_user.save()

    customer_profile, _ = UserProfile.objects.get_or_create(
        user=customer_user,
        defaults={
            "role": "simple_user",
            "full_name": "Rahul Verma",
            "mobile_number": "9876543210",
            "address": "Flat 304, Green Heights, Arera Colony",
            "city": "Bhopal",
            "state": "Madhya Pradesh",
            "image_url": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80"
        }
    )
    print(f"  + Simple User (Customer): {customer_profile.full_name} (username: rahul_user / pwd: admin123)")
    print("\nDatabase seeding completed successfully!")

if __name__ == '__main__':
    seed()
