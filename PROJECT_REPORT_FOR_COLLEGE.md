# MINOR PROJECT REPORT

## PROJECT TITLE:
# **v2cskillkart**
### *An On-Demand Local Skilled Trades & Services Marketplace Platform*

---

## 1. RATIONALE AND PROCESS

### 1.1 Project Rationale & Problem Statement
In developing and semi-urban economies (Tier 2, Tier 3 cities, and towns), accessing trusted, skilled blue-collar professionals—such as carpenters, plumbers, electricians, painters, halwais (caterers), and mehndi artists—remains an informal, fragmented, and inefficient process.
* **Lack of Digital Identity:** Skilled artisans and tradesmen (karigars) rely solely on word-of-mouth. They possess no digital presence or authentic credential portfolio.
* **Exploitative Middlemen:** Traditional contracting intermediaries and high-commission aggregator platforms often take 20%–30% cuts from daily-wage workers while imposing high fees on customers.
* **Customer Search Friction:** Customers urgently requiring immediate domestic repairs or event services struggle to compare skills, verify phone numbers, or assess local reliability.
* **Multi-Skill Disregard:** In reality, local workers often possess multiple complementary skills (e.g., a Carpenter who also does Painting and Furniture Polishing, or an Electrician who also repairs ACs). Existing platforms force workers into rigid, single-job silos.

### 1.2 Project Objectives
1. **Direct Marketplace:** Establish a zero-commission, direct communication bridge connecting local customers with verified skilled professionals.
2. **Dual-Role Architecture:** Provide dedicated, role-specific onboarding for **Service Providers** and **Customers (Simple Users)** with distinct data collection constraints.
3. **Multi-Skill Portfolio:** Enable service providers to tag, showcase, and edit multiple skills simultaneously.
4. **Digital Professional Visiting Card (Pro Card):** Generate a standardized, verified digital identity card for every provider, complete with photo, rating, skills, contact details, and print/export capability for offline local marketing.
5. **Multi-Faceted Search Engine:** Implement an instantaneous discovery pipeline enabling queries by job category, specific skill, username, description keywords, and geographical city.
6. **Direct Hire & Feedback Mechanism:** Facilitate direct job inquiries without middlemen, backed by authentic star ratings and customer reviews to establish trust.

### 1.3 How to Reach Project Objectives (Process & Methodology)
The project followed a structured engineering lifecycle:
* **Step 1: Domain Research & Service Selection:** Surveyed local domestic service demands and prioritized the top 10 foundational trades (Carpenter, Plumber, Electrician, Painter, Labour & Helper, Caterer/Halwai, Mehndi Artist, Cleaning Service, Event Decorator/Tent, AC & Appliance Repair).
* **Step 2: Role-Based Requirement Segregation:** Formulated strict schema rules—simple users must only register basic contact and location data, while providers provide skill arrays, hourly rates, experience, and service portfolios.
* **Step 3: Decoupled RESTful Architectural Design:** Selected **Django REST Framework (DRF)** for robust data validation, relational persistence, and token security; paired with **ReactJS (Vite)** for a lightning-fast, reactive Single Page Application (SPA).
* **Step 4: Backend Implementation & Database Seeding:** Created relational models, unique username constraints, token-based session handlers, and pre-seeded realistic industry datasets.
* **Step 5: Frontend UI/UX & Card Generation:** Built interactive components, dynamic filter tags, responsive grids, and CSS print media layouts for printable professional cards.
* **Step 6: Verification & Automated API Testing:** Created an automated test suite verifying all 9 core REST endpoints, ensuring zero regression.

---

## 2. SYSTEM ANALYSIS OVERVIEW & REQUIREMENT ANALYSIS

### 2.1 Software Development Life Cycle (SDLC) Model Adopted: Agile Iterative Model
The **Agile Iterative Model** was adopted for the development of `v2cskillkart`.

#### Why Agile Iterative Model?
1. **Incremental Feature Delivery:** Development was divided into logical sprints:
   * *Sprint 1:* User authentication, role segregation, and database schema.
   * *Sprint 2:* Catalog of 10 primary trades and multi-parameter search engine.
   * *Sprint 3:* Digital Professional Visiting Card design and printable rendering.
   * *Sprint 4:* Hire dispatching module, reviews/ratings engine, and UI polishing.
2. **Adaptability to Evolving Requirements:** As seen in initial field sketches, requirements evolved from simple listings to dynamic multi-skill selection and downloadable ID cards. Agile accommodated these modifications without architectural rework.
3. **Continuous Verification:** Each sprint concluded with automated API tests and UI component validation.

### 2.2 Feasibility Study
* **Technical Feasibility:** Python 3, Django 6, Django REST Framework, React 19, and Vite are mature, open-source, and battle-tested technologies with strong cross-platform support.
* **Operational Feasibility:** The interface is designed with high visual affordance (icons, badges, phone links) so that local blue-collar workers with minimal digital literacy can easily utilize their digital cards.
* **Economic Feasibility:** Built entirely with open-source frameworks and tools, requiring zero initial software licensing expenditure.

---

## 3. FUNCTIONAL & NON-FUNCTIONAL REQUIREMENTS & USE CASE DIAGRAM

### 3.1 Functional Requirements (FRs)

#### Module 1: User & Authentication Management
* **FR-1.1:** System shall support dual-role registration: `service_provider` and `simple_user`.
* **FR-1.2:** System shall enforce unique username validation across all users.
* **FR-1.3:** For Service Providers, registration requires: Full Name, Username, Password, Mobile Number, Multiple Skills/Jobs, Address, City, State, Experience, Hourly Rate, and Bio.
* **FR-1.4:** For Simple Users, registration requires: Full Name, Username, Password, Mobile Number, Address, City, State. No skill fields shall be presented or stored.
* **FR-1.5:** System shall issue token-based authentication upon successful login.

#### Module 2: Skill Catalog & Management
* **FR-2.1:** System shall maintain a pre-defined catalog of 10 primary domestic trades.
* **FR-2.2:** Service Providers shall be capable of linking multiple skills to their profile.
* **FR-2.3:** System shall permit dynamic addition of custom skills (e.g., "Sofa Polishing").

#### Module 3: Search & Discovery Engine
* **FR-3.1:** System shall permit search queries across skill name, username, trade description, and provider full name.
* **FR-3.2:** System shall allow filtering providers by city and specific trade categories.
* **FR-3.3:** Search results shall update dynamically and support active filter dismissal.

#### Module 4: Digital Professional Card (Pro Card)
* **FR-4.1:** System shall render a dedicated visiting card for every service provider.
* **FR-4.2:** Pro Card shall display: Full Name, `@username`, Verified Badge, Skill Chips, Mobile Number, Location, Rating, and Experience.
* **FR-4.3:** System shall provide print/export styling that isolates the visiting card for paper printing or screenshot sharing.

#### Module 5: Hire & Inquiry Workflow
* **FR-5.1:** Authenticated simple users can dispatch a hire request to any provider.
* **FR-5.2:** Providers can view incoming hire requests in their profile inbox containing the client's name, phone, address, and job requirements.

#### Module 6: Rating & Review Engine
* **FR-6.1:** Customers can submit a 1 to 5-star rating with written feedback.
* **FR-6.2:** System shall recalculate the provider's overall rating dynamically.

---

### 3.2 Non-Functional Requirements (NFRs)
* **NFR-1 (Performance):** REST API endpoints shall respond in under 200 milliseconds under standard database load. Vite frontend bundles shall load in under 1 second.
* **NFR-2 (Security):** Passwords must be hashed using Django's PBKDF2 with SHA-256 algorithm. Unauthenticated requests to private endpoints (`/api/auth/me/`, `/api/hires/`) shall be blocked with 401/403 status codes.
* **NFR-3 (Usability & Responsiveness):** Responsive design functioning smoothly on mobile viewports (360px+) up to high-definition desktop screens (1920px+).
* **NFR-4 (Reliability & Integrity):** Relational database constraints (foreign keys, cascading deletions, uniqueness indexes) prevent orphaned or corrupt records.
* **NFR-5 (Maintainability):** Complete architectural separation of frontend presentation from backend business logic.

---

### 3.3 Use Case Diagram

```mermaid
flowchart LR
    Customer["Customer / Simple User"]
    Provider["Service Provider"]
    System["System / Admin"]

    subgraph "v2cskillkart System Boundary"
        UC1(["Register as Customer"])
        UC2(["Register as Service Provider (Multiple Skills)"])
        UC3(["Login & Authenticate"])
        UC4(["Search Providers (Skill, Username, City)"])
        UC5(["View Professional Visiting Card"])
        UC6(["Print / Save Pro Card"])
        UC7(["Send Hire Request"])
        UC8(["Manage Skills & Profile"])
        UC9(["View Incoming Hire Inquiries"])
        UC10(["Submit Star Rating & Review"])
        UC11(["Manage Trades & Skills Catalog"])
    end

    Customer --> UC1
    Customer --> UC3
    Customer --> UC4
    Customer --> UC5
    Customer --> UC7
    Customer --> UC10

    Provider --> UC2
    Provider --> UC3
    Provider --> UC5
    Provider --> UC6
    Provider --> UC8
    Provider --> UC9

    System --> UC11
    System --> UC3
```

---

## 4. SYSTEM DESIGN OVERVIEW

### 4.1 Class Diagram

```mermaid
classDiagram
    class User {
        +Integer id
        +String username
        +String email
        +String password
        +Boolean is_active
        +set_password(pwd)
        +check_password(pwd)
    }

    class UserProfile {
        +Integer id
        +String role
        +String full_name
        +String mobile_number
        +String address
        +String city
        +String state
        +String image_url
        +Integer experience_years
        +String about
        +Decimal hourly_rate
        +Decimal rating
        +Integer reviews_count
        +Boolean is_verified
        +DateTime created_at
        +get_skills_names() List
        +get_profile_image() String
    }

    class Skill {
        +Integer id
        +String name
        +String category
        +String icon
        +String description
        +String image
        +get_providers_count() Integer
    }

    class HireRequest {
        +Integer id
        +String service_needed
        +String customer_name
        +String phone
        +String address
        +String notes
        +String status
        +DateTime created_at
    }

    class Review {
        +Integer id
        +String customer_name
        +Integer rating
        +String comment
        +DateTime created_at
    }

    User "1" *-- "1" UserProfile : owns
    UserProfile "0..*" o-- "0..*" Skill : possesses
    User "1" --> "0..*" HireRequest : initiates
    UserProfile "1" <-- "0..*" HireRequest : receives
    UserProfile "1" *-- "0..*" Review : receives
```

---

### 4.2 Data Flow Diagram (DFD)

#### Level 0: Context Diagram
```mermaid
flowchart TD
    Customer["Customer / Simple User"]
    Provider["Service Provider"]
    System(["v2cskillkart System"])

    Customer -- "Search query, Login details, Hire requests, Reviews" --> System
    System -- "Search results, Pro Cards, Request confirmations" --> Customer

    Provider -- "Registration data, Multiple skills, Profile updates" --> System
    System -- "Digital Pro Card, Incoming job inquiries" --> Provider
```

#### Level 1: Functional DFD
```mermaid
flowchart TD
    Customer["Customer"]
    Provider["Service Provider"]

    subgraph Processes
        P1["1.0 Authentication & Role Setup"]
        P2["2.0 Catalog & Multi-Skill Mapping"]
        P3["3.0 Search & Filtering Engine"]
        P4["4.0 Pro Card Generation"]
        P5["5.0 Hire Request Dispatcher"]
        P6["6.0 Rating & Feedback Processor"]
    end

    subgraph DataStores["Data Stores"]
        D1[("D1: Users & Profiles")]
        D2[("D2: Skills Catalog")]
        D3[("D3: Hire Requests")]
        D4[("D4: Reviews & Ratings")]
    end

    Customer -- "Register/Login" --> P1
    Provider -- "Register/Login" --> P1
    P1 <--> D1

    Provider -- "Pick/Add Skills" --> P2
    P2 <--> D2
    P2 <--> D1

    Customer -- "Search (skill, username, city)" --> P3
    D1 --> P3
    D2 --> P3
    P3 --> Customer

    D1 --> P4
    D2 --> P4
    P4 -- "Render Digital Visiting Card" --> Provider
    P4 -- "Inspect Pro Card" --> Customer

    Customer -- "Send Hire Order" --> P5
    P5 --> D3
    D3 -- "Notify Inquiry" --> Provider

    Customer -- "Submit 1-5 Star & Feedback" --> P6
    P6 --> D4
    P6 -- "Recalculate Average" --> D1
```

---

### 4.3 Extended Entity-Relationship (E-R) Diagram

```mermaid
erDiagram
    AUTH_USER ||--|| USER_PROFILE : "extends (1:1)"
    USER_PROFILE }|--|{ SKILL : "possesses (M:N)"
    AUTH_USER ||--o{ HIRE_REQUEST : "initiates (1:N)"
    USER_PROFILE ||--o{ HIRE_REQUEST : "receives (1:N)"
    USER_PROFILE ||--o{ REVIEW : "evaluated_by (1:N)"

    AUTH_USER {
        int id PK
        string username "UNIQUE"
        string password "HASHED"
        string email
        boolean is_active
    }

    USER_PROFILE {
        int id PK
        int user_id FK "UNIQUE"
        string role "service_provider | simple_user"
        string full_name
        string mobile_number
        string address
        string city
        string state
        string image_url
        int experience_years
        string about
        decimal hourly_rate
        decimal rating
        int reviews_count
        boolean is_verified
        datetime created_at
    }

    SKILL {
        int id PK
        string name "UNIQUE"
        string category
        string icon
        string description
        string image
    }

    HIRE_REQUEST {
        int id PK
        int customer_id FK
        int provider_id FK
        string service_needed
        string customer_name
        string phone
        string address
        string notes
        string status
        datetime created_at
    }

    REVIEW {
        int id PK
        int provider_id FK
        string customer_name
        int rating "1 to 5"
        string comment
        datetime created_at
    }
```

---

## 5. DEMONSTRATION OF PROJECT PRESENTATION (VIVA GUIDE)

### 5.1 Presentation Slide Deck Outline

* **Slide 1: Title Slide**
  * Project: `v2cskillkart` – On-Demand Local Skilled Trades Marketplace
  * Technology: ReactJS + Python Django REST Framework
  * Student Name, Roll No., Department, Supervisor Name
* **Slide 2: Background & Problem Statement**
  * The dilemma of local blue-collar workers in India.
  * Absence of digital presence and commission exploitation by large aggregators.
  * Customer struggle in finding authentic local specialists.
* **Slide 3: Project Vision & Objectives**
  * Direct zero-commission discovery.
  * Role separation: Service Provider vs. Customer.
  * Digital Professional Visiting Card generation.
  * Support for multiple skills per worker.
* **Slide 4: Technology Stack Justification**
  * Backend: Django (ORM, security, fast REST API building).
  * Frontend: React with Vite (component modularity, reactivity, instant search).
  * Storage: SQLite for relational integrity.
* **Slide 5: Software Engineering Methodology**
  * Agile Iterative Model: Sprints, prototype-first approach, modular growth.
* **Slide 6: System Requirements & Use Cases**
  * Functional and Non-Functional specifications.
  * Actor interactions (Customer, Provider, System).
* **Slide 7: Architectural Design (DFD, Class, ER)**
  * Presentation of Context DFD, Level 1 DFD, Class diagram, and E-R Diagram.
* **Slide 8: Feature Highlights & Live Demo**
  * Dual-registration demonstration.
  * Multiple skills selection.
  * Real-time search by trade and username.
  * Live Professional Visiting Card view and printing.
  * Direct hire inquiry dispatch and feedback submission.
* **Slide 9: Solved Challenges**
  * Addressing commission issues, contact verification, trust barriers, and offline marketing through printable cards.
* **Slide 10: Conclusion & Future Scope**
  * Future addition of GPS location tracking, OTP work verification, and integrated payment escrow.

---

### 5.2 Step-by-Step Live Demonstration Script

1. **Step 1: Homepage & Trade Grid**
   * *Say to Teacher:* "Respected sir/madam, this is the homepage of v2cskillkart. As you can see, we highlight the top 10 foundational local trades: Carpenter, Plumber, Electrician, Painter, Labour, Halwai, Mehndi Artist, Cleaner, Tent Decorator, and AC Repair."
   * *Action:* Click on the **"Carpenter"** card. Show how the system instantly filters providers possessing carpentry skills.
2. **Step 2: Instant Multi-Parameter Search**
   * *Say to Teacher:* "Our search engine can find providers by skill, by username, or by description of work."
   * *Action:* Type `priya_mehndi` in the search bar. Show how Priya Sen’s profile appears immediately. Then search for `leakage` or a city name like `Bhopal`.
3. **Step 3: Dual-Mode Registration**
   * *Say to Teacher:* "A core requirement was separating simple customers from skilled providers. In our registration modal, when a user selects 'Customer', only personal contact and address fields are shown—no skill fields. When they switch to 'Service Provider', the form dynamically introduces multi-skill selection, experience, rate, and bio fields."
   * *Action:* Toggle between the two radio buttons in the registration modal to visually demonstrate the dynamic schema adaptation. Show the multi-skill chips where multiple trades can be selected and custom trades can be added.
4. **Step 4: The Digital Professional Visiting Card**
   * *Say to Teacher:* "Once a service provider logs in and opens their Profile, they receive their official Digital Professional Card. It displays their verified badge, multiple skill chips, phone number, location, and rating. It also features a 'Print Card' button designed specifically for offline paper printing and local distribution."
   * *Action:* Click "Quick Demo: Ramesh (Carpenter)". Navigate to "My Pro Card & Profile". Show the sleek ID Card. Click the **"Print Card"** button to show the print preview dialog where only the visiting card is isolated!
5. **Step 5: Direct Hire Inquiry**
   * *Say to Teacher:* "To eliminate middlemen, customers can directly click 'Hire Now'. They specify the needed job and location. The provider immediately receives this in their profile inquiries inbox."
   * *Action:* Click "Hire Now", fill a brief note, and submit. Log in as the provider to demonstrate the incoming hire record.
6. **Step 6: Review & Dynamic Rating Calculation**
   * *Say to Teacher:* "Customers can submit star ratings and detailed feedback. The backend automatically recalculates the provider's overall score."
   * *Action:* Open "Rate & Review", submit a 5-star rating, and show the updated score.

---

### 5.3 Top 10 Viva / Defense Questions & Model Answers

1. **Q: Why did you choose Django and React together instead of a monolithic Django template or MERN?**
   * **Answer:** "A decoupled architecture provides clear separation of concerns. Django REST Framework provides powerful relational database handling, automatic token authentication, and built-in security against SQL injection and CSRF. React allows us to build a lightning-fast Single Page Application (SPA) where search and filtering happen with zero full-page reloads, providing a smooth user experience."
2. **Q: How are multiple skills stored and handled in the database for a provider?**
   * **Answer:** "We utilized a relational **Many-to-Many (M:N)** relationship between the `UserProfile` model and the `Skill` model. A through-table links provider IDs with skill IDs. This allows a provider to have 1, 5, or 10 skills without data redundancy, and enables relational queries to find all providers who share a given skill."
3. **Q: How did you ensure usernames are unique across both user types?**
   * **Answer:** "We linked all profiles to Django's core `User` model, which enforces a database-level `UNIQUE` constraint on the `username` field. Furthermore, our DRF `RegisterSerializer` runs a case-insensitive pre-validation check (`User.objects.filter(username__iexact=value).exists()`) returning a clear HTTP 400 validation error if a duplicate is attempted."
4. **Q: Why are skill fields omitted from the customer registration?**
   * **Answer:** "From a requirement analysis standpoint, customers are service seekers, not service providers. Forcing them to enter or see trade fields introduces confusion and pollutes our provider directory. Role segregation keeps the data model clean and the UX intuitive."
5. **Q: How does the search engine function?**
   * **Answer:** "On the backend, our `ServiceProviderListView` employs Django `Q` objects to perform SQL `LIKE` queries across `full_name`, `user__username`, `about`, `skills__name`, and `city`. On the frontend, state changes in the search input trigger queries to `/api/providers/?search=...`."
6. **Q: How is authentication state maintained between React and Django?**
   * **Answer:** "We use Django REST Framework's `TokenAuthentication`. Upon login or registration, the backend issues a 40-character hexadecimal token. React stores this in `localStorage` and automatically injects it into the HTTP `Authorization: Token <key>` header on all authenticated requests."
7. **Q: How did you implement the Professional Card printing feature?**
   * **Answer:** "We utilized CSS `@media print` stylesheets. When the user clicks 'Print Card', all non-essential navigation, headers, and footer elements are hidden (`visibility: hidden; display: none`), while the `.pro-visiting-card` is positioned at the top of the print canvas, resulting in a clean physical card."
8. **Q: How does the Hire request work without online payment?**
   * **Answer:** "In local domestic services, prices vary widely upon physical inspection. The biggest bottleneck identified in our study was communication—getting in touch directly without middlemen taking 30% cuts. The Hire request dispatches job requirements and contact details directly to the provider. Payment can then occur on-site via cash or UPI."
9. **Q: Which database is used and is it scalable?**
   * **Answer:** "Currently, the project uses SQLite for zero-configuration local development. However, because Django abstracts the database layer via its Object-Relational Mapper (ORM), migrating to PostgreSQL or MySQL for production requires changing only the `DATABASES` dictionary in `settings.py`."
10. **Q: What is the future scope of this project?**
    * **Answer:** "The future roadmap includes: 1) Geolocation and distance-based filtering using Google Maps API; 2) Work completion verification using OTP before releasing ratings; 3) An integrated multilingual interface (Hindi/English) for wider local adoption."
