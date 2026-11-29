# Master Prompts for Project: v2cskillkart (SKILLKART)

This document contains ready-to-use prompts for AI coding assistants (ChatGPT, Claude, Gemini, Antigravity, Copilot, etc.) to generate or extend the **v2cskillkart** project from scratch.

---

## 🌟 1. The Complete Master Prompt (All-in-One)

Copy and paste the text below into any AI coding assistant:

```text
Act as an expert full-stack developer. Build an on-demand local skilled trades marketplace web application called "v2cskillkart" (SKILLKART).

### 🛠️ TECH STACK:
- Backend: Python Django with Django REST Framework (DRF), django-cors-headers, Token Authentication, and SQLite (or PostgreSQL).
- Frontend: ReactJS (using Vite), modern responsive CSS, and Lucide-React icons.

---

### 👥 DUAL USER ROLES & REGISTRATION SPECIFICATIONS:
The platform has two distinct types of users:

1. **Service Provider (Karigar / Professional):**
   - Registration fields:
     * Full Name (e.g. Ramesh Kumar Sharma)
     * Unique Username (must be unique across all users)
     * Password
     * Mobile Number (10 digits)
     * Multiple Skills / Jobs (CRITICAL: A service provider can have and select multiple skills simultaneously, e.g., ["Carpenter", "Painter", "Wood Polish"]. Support picking from predefined trades and typing custom skill tags.)
     * Address
     * City
     * State
     * Profile Image (URL or file upload)
     * Years of Experience (numeric)
     * Hourly / Service Rate (₹)
     * About / Bio ("What they do" / detailed service description)

2. **Simple User (Customer / Service Seeker):**
   - Registration fields:
     * Full Name
     * Unique Username (must be unique across all users)
     * Password
     * Mobile Number
     * Address
     * City
     * State
     * Profile Image (optional)
   - CRITICAL CONSTRAINT: The Simple User form and model MUST NOT have any job or skill fields.

---

### 🔨 10 SPECIFIED FOUNDATIONAL TRADES / JOBS:
Pre-seed and support the following 10 local trades:
1. Carpenter (बढ़ई)
2. Plumber (प्लंबर)
3. Electrician (इलेक्ट्रीशियन)
4. Painter (पेंटर)
5. Labour & Helper (मजदूर / लेबर)
6. Caterer & Halwai (हलवाई / केटरिंग)
7. Mehndi Artist (मेहंदी आर्टिस्ट)
8. Cleaning Service (सफाई सेवा)
9. Event Decorator & Tent House (डेकोरेटर / टेंट हाउस)
10. AC & Appliance Repair (तकनीशियन)

---

### 🔍 CORE FEATURES:
1. **Search & Filter Engine:**
   - Allow searching service providers by:
     * Job / Skill name (e.g. "Carpenter", "Plumber")
     * Username (e.g. "ramesh_carpenter")
     * Description / What they do keywords (e.g. "leakage", "furniture")
     * City / Location (e.g. "Bhopal", "Indore")
   - Clicking any of the 10 trade category cards filters providers instantly.

2. **Digital Professional Visiting Card (Pro Card):**
   - When a service provider registers, logs in, and visits their Profile, render a high-quality Digital Visiting Card (ID Badge).
   - Card contents:
     * Profile image / avatar with verified badge
     * Full Name and @username
     * Multiple Skill badges
     * Direct Mobile Number (with tel: call link)
     * City, State, Address
     * Experience and Star Rating
     * "Print Card" button: uses CSS @media print to isolate the card so providers can print physical visiting cards for local offline marketing!

3. **Direct Hire & Inquiry Flow:**
   - Customers can click "Hire Now" on any provider's card.
   - Submits a job request specifying service required, customer phone, address, and notes.
   - Providers receive these requests in their profile dashboard inbox.

4. **Reviews & Rating System:**
   - Customers can rate providers from 1 to 5 stars and leave written feedback.
   - The backend dynamically recalculates the provider's average star rating.

5. **Profile Editing:**
   - Service providers can update their contact details and dynamically add or remove multiple skills.

---

### 💻 DELIVERABLES REQUIRED:
1. Django backend models (`Skill`, `UserProfile` with ManyToMany skills, `HireRequest`, `Review`), serializers with validation, views, and URL routing.
2. Database seeding script (`seed_data.py`) with the 10 trades and realistic sample providers and customers.
3. React frontend components:
   - Navbar with role badge & auth toggle
   - Hero section with live search and location input
   - 10 Trades category grid
   - Provider cards grid
   - The Signature Digital Professional Visiting Card with print styling
   - Profile page for managing details and viewing incoming hire inquiries
   - Modal for dual-mode Registration and Login (with fast demo test logins)
   - Hire Request Modal & Review Submission Modal
4. Complete, modern, responsive CSS layout.
```

---

## 🧩 2. Step-by-Step Modular Prompts

If you want an AI to write the project in clean, focused steps:

### Prompt A: Django Backend Architecture
```text
Create a Python Django project called 'backend' using Django REST Framework for 'v2cskillkart':
1. Configure settings with CORS (corsheaders), TokenAuthentication, media files, and an 'api' app.
2. In 'api/models.py', create:
   - Skill: name (unique), category, icon, description, image.
   - UserProfile (linked 1-to-1 to auth User):
     * role: 'service_provider' or 'simple_user'
     * full_name, mobile_number, address, city, state, image_url, image
     * For providers only: skills (ManyToMany to Skill), experience_years, about, hourly_rate, rating, reviews_count, is_verified.
   - HireRequest: customer (FK to User), provider (FK to UserProfile), service_needed, customer_name, phone, address, notes, status ('pending', 'accepted', 'completed').
   - Review: provider (FK to UserProfile), customer_name, rating (1-5), comment, created_at.
3. Create serializers with unique username validation and handling of multiple skills for providers (and ensuring simple users have NO skills).
4. Create API views for:
   - /api/auth/register/ (issues token)
   - /api/auth/login/
   - /api/auth/me/ (GET and PUT profile)
   - /api/skills/
   - /api/providers/ (supports ?search=..., ?skill=..., ?city=...)
   - /api/providers/<id>/reviews/
   - /api/hires/ (GET and POST hire requests)
5. Include a seed_data.py script that creates the 10 popular domestic trades and realistic sample providers.
```

### Prompt B: React Frontend UI & Components
```text
Create a modern React Single Page Application using Vite for 'v2cskillkart':
1. Setup an API client in src/services/api.js that connects to http://127.0.0.1:8000/api/ and manages auth tokens in localStorage.
2. Build components:
   - Navbar: Logo 'v2cskillkart', navigation buttons, user avatar with role badge (Provider vs Customer), and Login/Register buttons.
   - Hero: Main headline, search bar with job/skill/username input, city input, and quick trade pills.
   - SkillCategories: Interactive grid showcasing the top 10 trades with photos and provider counts. Clicking any trade filters the provider list.
   - ProviderCard: Card displaying photo, full name, @username, multiple skill badges, phone number, rating, and 'Pro Card' + 'Hire Now' buttons.
   - ProfessionalCard: A digital visiting card displaying provider details with a 'Print Card' feature using @media print.
   - ProfilePage: Displays the live Professional Card, profile edit form, multi-skill tag manager, and hire requests inbox.
   - AuthModal: Tabbed modal for Login and Registration. Registration must have a role toggle ('Service Provider' vs 'Customer') that dynamically shows multiple skill tags and bio for providers, and strictly hides all skill fields for customers. Add fast 1-click demo login buttons.
   - HireModal: Form for customers to send job requests to a provider.
   - ReviewModal: 5-star rating selector and feedback comment form.
3. Provide clean, responsive, modern CSS.
```

---

## ⚡ 3. Short Prompt (For Quick AI Chatbots)

```text
Build a complete prototype of "v2cskillkart" with React and Django:
- Two user roles: "Service Provider" and "Customer".
- Service Provider registers with: full name, unique username, password, phone, multiple skills, address, city, state, image, and bio.
- Customer registers with: full name, unique username, password, phone, address, city, state (NO skill fields).
- Feature 1: Search providers by skill, username, what they do, and city across 10 initial trades (Carpenter, Plumber, Electrician, Painter, Labour, Halwai, Mehndi Artist, Cleaner, Decorator, AC Repair).
- Feature 2: A stylish digital "Professional Visiting Card" on the provider's profile with a "Print Card" button.
- Feature 3: Direct "Hire Now" request modal and 1-5 star review system.
Provide backend models, API views, seed script, and React components with responsive styling.
```
