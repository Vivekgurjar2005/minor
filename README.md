# v2cskillkart (SKILLKART)

> **On-Demand Local Skilled Trades & Services Marketplace**  
> Frontend: **ReactJS (Vite + Modern UI)**  
> Backend: **Python Django + Django REST Framework**

---

## 🎯 Project Overview & Features

`v2cskillkart` is an on-demand marketplace connecting skilled local craftsmen (service providers / karigars) with customers who need their services.

### 👥 Dual User Types

1. **Service Provider (Karigar / Professional):**
   - **Registration Fields:** Full Name, Unique Username, Password, Mobile Number, **Multiple Skills / Jobs**, Address, City, State, Profile Image, Years of Experience, Hourly/Service Rate, Bio / "What You Do".
   - **Multiple Skills Support:** A service provider can select from popular trades (e.g. Carpenter, Painter) or add custom skills (e.g. Sofa Polishing, Tiles Fitting).
   - **Digital Professional Card:** Upon registration & login, providers get an official **Professional Visiting Card** (ID Badge) showing their photo, verified seal, name, `@username`, multiple skills, mobile number, location, rating, and experience. It includes a **Print / Download Card** feature!
   - **Hire Inquiries Inbox:** Receives direct job requests from customers with location and phone number.

2. **Simple User (Customer / Service Seeker):**
   - **Registration Fields:** Full Name, Unique Username, Password, Mobile Number, Address, City, State, Profile Image (optional).
   - **No Skill Field:** The customer form explicitly omits any job or skill fields.
   - **Features:** Search and filter providers by skill, username, description, or city; view full professional cards; send instant "Hire Now" requests; leave star ratings and reviews.

---

## 🛠️ The 10 Initial Specified Jobs / Trades
Selected directly from your roadmap list:
1. **Carpenter (बढ़ई)** – Custom furniture, doors/windows, modular kitchen, wood polish
2. **Plumber (प्लंबर)** – Pipe leakage detection, tap installation, bathroom sanitary, water pumps
3. **Electrician (इलेक्ट्रीशियन)** – House wiring, switchboards, MCB tripping, inverter setup, fans & lights
4. **Painter (पेंटर)** – Interior & exterior wall paint, waterproof putty, texture art
5. **Labour & Helper (मजदूर / लेबर)** – House shifting, heavy loading/unloading, construction helper
6. **Caterer & Halwai (हलवाई / केटरिंग)** – Wedding buffet, pure ghee sweets, party snacks, live stalls
7. **Mehndi Artist (मेहंदी आर्टिस्ट)** – Bridal mehndi, Arabic designs, festive henna art
8. **Cleaning Service (सफाई सेवा)** – Deep home cleaning, bathroom scrubbing, sofa shampooing
9. **Event Decorator & Tent (डेकोरेटर / टेंट हाउस)** – Balloon decoration, wedding stage flower setup, lights & tent
10. **AC & Appliance Repair (तकनीशियन)** – AC gas refill & service, washing machine, refrigerator repair

---

## 🚀 How to Run the Project

### Option A: One-Click Quick Start (Windows)
Double-click:
```bash
start_all.bat
```
*(This launches both Django backend on port 8000 and React frontend on port 5173).*

---

### Option B: Manual Start

#### 1. Backend (Django)
```powershell
cd d:\v2cskillkart\backend
venv\Scripts\activate
python manage.py runserver 127.0.0.1:8000
```
- API Base URL: `http://127.0.0.1:8000/api/`
- Django Admin: `http://127.0.0.1:8000/admin/`

#### 2. Frontend (React)
```powershell
cd d:\v2cskillkart\frontend
npm run dev
```
- Open in your browser: `http://localhost:5173/`

---

## 🔑 Pre-Seeded Demo Accounts (Click & Test Immediately)

You can test logging in right from the login modal using the **Quick Demo Buttons**:

| Role | Username | Password | Trade / Skills |
| :--- | :--- | :--- | :--- |
| **Service Provider** | `ramesh_carpenter` | `admin123` | Carpenter, Event Decorator |
| **Service Provider** | `priya_mehndi` | `admin123` | Mehndi Artist, Event Decorator |
| **Service Provider** | `manoj_plumber` | `admin123` | Plumber, AC & Appliance Repair |
| **Service Provider** | `suresh_electrician` | `admin123` | Electrician, AC Repair |
| **Customer (User)** | `rahul_user` | `admin123` | *Customer (Hire & Review)* |

---

## 📋 Addressing Your Handwritten Notes & Challenges

| Handwritten Challenge (Page 1) | How v2cskillkart Solves It |
| :--- | :--- |
| **Platform too complex** | Built a simple, intuitive React + Django application with zero confusing steps. |
| **Service Provider vs Customer distinction** | Clean two-mode registration and tailored profiles. Simple user has no skill fields; providers have multiple skills. |
| **How to inform you are hired (Point 6)** | Direct **"Hire Now"** workflow where the customer submits the request; the provider instantly sees it in their **Hire Requests Inbox** with customer name, phone, and address. |
| **Taking Rating & Feedback (Point 7)** | Built-in review system where customers rate 1-5 stars with feedback comments, calculating a live dynamic rating for each provider. |
| **Trust Issues & Marketing (Points 8 & 9)** | Every provider receives a verified **Professional Visiting Card** showing their skills, rating, photo, and direct phone link, printable for offline local marketing! |

---

## 📁 Directory Structure
```
d:\v2cskillkart\
├── backend/
│   ├── api/
│   │   ├── models.py        # Skill, UserProfile, HireRequest, Review
│   │   ├── serializers.py   # Validation, Registration & Profile serializers
│   │   ├── views.py         # Auth, Search, Profiles, Hires & Reviews
│   │   └── urls.py          # API route definitions
│   ├── config/              # Django settings, CORS, URLs
│   ├── seed_data.py         # Seeds 10 trades + demo providers
│   ├── test_api.py          # 9 automated tests (all passing)
│   ├── manage.py
│   └── venv/                # Python virtual environment
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Header & user role badge
│   │   │   ├── Hero.jsx             # Search bar by skill, username, city
│   │   │   ├── SkillCategories.jsx  # 10 trade category cards with photos
│   │   │   ├── ProviderCard.jsx     # Provider grid card with skills & phone
│   │   │   ├── ProfessionalCard.jsx # The signature visiting card
│   │   │   ├── ProfilePage.jsx      # Live pro card, edit details & skills
│   │   │   ├── AuthModal.jsx        # Login & 2-mode registration
│   │   │   ├── HireModal.jsx        # Direct hire request form
│   │   │   ├── ReviewModal.jsx      # 5-star rating & feedback
│   │   │   └── Footer.jsx           # Help & feedback footer
│   │   ├── services/api.js          # REST API client
│   │   ├── App.jsx                  # Main view orchestration
│   │   ├── App.css                  # Custom styling & printable styles
│   │   └── index.css                # Base design system
│   └── package.json
├── start_all.bat            # 1-click launcher
├── start_backend.bat        # Django backend launcher
├── start_frontend.bat       # React frontend launcher
└── README.md
```
