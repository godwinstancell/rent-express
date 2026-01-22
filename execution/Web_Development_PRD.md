
## **1) Objective and success criteria (make it measurable)**

* **Primary goal:** **Rent Express** aims to make renting a room as fast and frictionless as booking a hotel. It serves as a 24/7 modern digital leasing office, removing manual bottlenecks (phone tag, scheduling, paper apps). The goal is to allow prospective tenants to land, find a property with high-definition "show, don't tell" visuals, and secure a lease in clicks, not weeks.
* **KPIs:**
    *   **Time-to-Lease:** Reduce average time from "landing" to "lease signed" to under [X] hours (Target: < 24 hours).
    *   **Digital Completion Rate:** 100% of the leasing process (Application -> Lease -> Payment) must be achievable online without offline intervention.
    *   **User Trust/Engagement:** High engagement with "immersive" features (Virtual tours, video walkthroughs).
    *   **Performance:** Page load speed < 2s to respect user time.
* **Definition of done:**
    *   Shippable when a user can complete the full flow: **Search -> View (Virtual) -> Apply -> Sign Lease -> Pay Deposit** without hitting a "Call us" dead end.
    *   Analytics events firing for each step of the funnel.
    *   Lighthouse Performance score > 90.

## **2) Audience, use cases, and user flows**

## **2) Audience, use cases, and user flows**

* **Target personas:**
    *   **The "Now" Renter (Primary):** Busy professionals, students, or relocators who value time over tradition. They want to see it, book it, and move in without talking to a human if they don't have to. Intent: "Ready to lease immediately."
    *   **The "Remote" Renter:** People moving from out of state/country who cannot visit in person. They rely heavily on high-def visuals and virtual tours to trust the property. Intent: "Need certainty before booking."
* **Primary flows:**
    *   **The "Express" Lease:** Landing -> Search/Filter -> Property Detail (Virtual Tour) -> "Rent Now" -> Account Creation/Auth -> Digital Application -> Auto-Approval/Lease Scroll -> E-Signature -> Payment -> "Welcome Home" Dashboard.
* **Edge flows:**
    *   **Abandoned Application:** User starts app -> drops off -> receives email reminder with "magic link" to resume.
    *   **Payment Failure:** Card declined during deposit -> "Hold" status for 1 hour -> Retry prompt.
    *   **Unavailable Unit:** Unit booked by another user while browsing -> Show "Just Rented" overlay -> Suggest similar units.


## **3) Scope: pages, components, and content inventory**

* **Site map:**
    1.  **Public Marketing & Discovery (The "Front Door"):**
        *   `/` (Home: Search, Featured, Value Prop)
        *   `/explore` (Map-based Search & Advanced Filters)
        *   `/property/[slug]` (Property Detail: Virtual Tour, Amenities, Neighborhood)
        *   `/about` (Our Mission: "Frictionless Living")
        *   `/neighborhoods` (SEO Hub: City/Area Guides)
        *   `/neighborhoods/[city]` (Specific City Landing Page)
        *   `/faq` (Renter Help Center)
        *   `/contact` (Support Form)
    2.  **Legal & Compliance:**
        *   `/terms` (Terms of Service)
        *   `/privacy` (Privacy Policy)
        *   `/accessibility` (ADA Statement)
    3.  **Auth & Onboarding:**
        *   `/login` (Unified Login)
        *   `/signup` (Tenant Registration)
        *   `/reset-password`
        *   `/apply/[propertyId]` (Lease Application Wizard - Multi-step)
    4.  **Tenant Portal (Post-Lease Experience):**
        *   `/dashboard` (Overview: Payment status, Lease summary)
        *   `/dashboard/applications` (Track statuses of pending apps)
        *   `/dashboard/lease` (View/Download signed lease)
        *   `/dashboard/payments` (Payment history, Add payment method, Auto-pay)
        *   `/dashboard/maintenance` (Submit/Track maintenance tickets)
        *   `/dashboard/settings` (Profile, Notifications)
        *   `/dashboard/favorites` (Saved homes)
    5.  **Admin Portal (Business Operations):**
        *   `/admin/dashboard` (KPIs: Occupancy rate, Revenue, Pending Apps)
        *   `/admin/properties` (Inventory Management)
        *   `/admin/properties/new` & `[id]` (CRUD Properties)
        *   `/admin/applications` (Review Process: Approve/Deny/Request Info)
        *   `/admin/tenants` (User database & Lease management)
        *   `/admin/maintenance` (Ticket Triage)
        *   `/admin/financials` (Basic Ledger/Payouts)

* **Page-by-page requirements (Key High-Value Pages):**
    *   **Home (`/`):**
        *   Hero with Video Background (Lifestyle), "Quick Search" Bar (Date/Location), Trust Signals, "Featured Neighborhoods" Carousel.
    *   **Explore (`/explore`):**
        *   Split view: Interactive Map (Left) + Property Cards (Right). Advanced filters (Pet friendly, Parking, Price).
    *   **Tenant Dashboard (`/dashboard`):**
        *   "Welcome Home" header. Cards for: "Next Rent Due", "Active Maintenance", "Messages".
    *   **Application Wizard (`/apply/...`):**
        *   Step 1: Identity, Step 2: Income/Employment, Step 3: Background Check Consent, Step 4: Review & Sign.
    *   **Maintenance (`/dashboard/maintenance`):**
        *   Simple form: "What's broken?", Photo upload, Priority level. List of past requests.

* **Assets:**
    *   **Images:** High-res lifestyle shots, optimized property photos.
    *   **Icons:** Lucide React (consistency).
    *   **Copy:** Needs "Guide" tone—helpful, transparent, modern.

## **4) Functional requirements (what must work)**

*   **Authentication & Roles:**
    *   **Unified Auth (Supabase):** Support for Email/Password and Magic Link.
    *   **Role-Based Access Control (RBAC):**
        *   `Guest`: Can search, view details, start application.
        *   `Tenant`: Can view own dashboard, pay rent, submit maintenance tickets.
        *   `Admin`: Can CRUD properties, manage all tenants, review applications.
    *   **Password Reset:** Standard flow via email link.

*   **Search & Filtering:**
    *   **Advanced Logic:** Filter by City, Price Range, Move-in Date, Bedroom Count, Amenities (Pet Friendly, Parking).
    *   **Map Integration:** Dynamic markers showing property locations (Explore page).
    *   **Empty States:** "No properties found in [City]. Try expanding your search."

*   **Rental Application Flow:**
    *   **Validation:** Multi-step wizard with Zod validation (e.g., Income > 2.5x Rent, minimal credit score check input).
    *   **Auto-Save:** Draft applications saved to local storage or DB if logged in.
    *   **Submission:** Triggers status change to "Pending Review" and notifies Admin.

*   **Admin Property Management:**
    *   **Image Upload:** Drag-and-drop interface uploading to Supabase Storage buckets with image optimization.
    *   **Rich Text Editor:** For property descriptions (Bullet points, bold text).
    *   **Status Toggles:** Immediate "Publish/Unpublish" or "Mark as Rented" capabilities.

*   **Payments & Maintenance:**
    *   **Mock Payments:** (If Stripe not yet integrated) UI simulation of payment processing with "Success" webhooks.
    *   **Maintenance Tickets:** Image upload capability for tenants to show issues.

## **5) Non-functional requirements (agents need these or they’ll guess)**

*   **Performance:**
    *   **Core Web Vitals:** LCP < 2.5s, CLS < 0.1, FID < 100ms.
    *   **Images:** All property images must use Next.js `<Image>` component with automatic WebP conversion and lazy loading.
    *   **Caching:** Heavy use of `stale-while-revalidate` for property listings to ensure fast page loads.

*   **Accessibility:**
    *   **Standard:** WCAG 2.1 AA compliant.
    *   **Key Checks:** All images must have alt text; all forms must be keyboard navigable; color contrast must pass (especially white text on headers).

*   **SEO:**
    *   **Metadata:** Dynamic `title` and `description` for every property page (`[slug]`).
    *   **Structured Data:** JSON-LD schema for `RealEstateListing`.
    *   **Sitemap:** Auto-generated `sitemap.xml` for all active listings.

*   **Security:**
    *   **Auth:** Supabase RLS (Row Level Security) enabled on ALL tables.
    *   **Inputs:** All form inputs sanitized to prevent XSS.
    *   **Rate Limiting:** On API routes to prevent abuse.

## **6) Design direction and UI system**

Agents build faster with constraints:

* **Brand tokens:**
    *   **Colors:**
        *   **Blueprint Blue (`#2C5F78`):** Primary Headers / Icons. (Business, planning, trust).
        *   **Warm Oak (`#A67B5B`):** Primary Buttons / CTAs. (Inviting, warm action).
        *   **Sandstone (`#E6DDC6`):** Secondary Backgrounds / Accents. (Soft contrast for features).
        *   **Timber Dark (`#5D4037`):** Footer / Text. (Softer alternative to black).
        *   **Cream White (`#FAFAF5`):** Main Background. (High-end, residential feel).
    *   **Typography:**
        *   **Headings:** **Playfair Display** (Serif). Adds that "Hotel/Luxury" feel. Use for H1, H2, and distinct pull quotes.
        *   **Body:** **Inter** or **Lato** (Sans-Serif). Clean, high legibility for long descriptions and lease terms.
        *   **Monospace:** Geist Mono (for lease IDs or tabular data).
    *   **Spacing/Radius:**
        *   **Radius:** `rounded-md` (0.375rem) for a standard, professional look. Not fully rounded pill shapes.
        *   **Spacing:** Generous whitespace (`gap-6`, `py-12`) to communicate luxury and calm.
* **Component library:**
    *   **Core:** **shadcn/ui** (Radix UI + Tailwind) for robust, accessible base components (Inputs, Modals, Cards, Popovers).
    *   **Visual Flair:** **Magic UI** for high-end micro-interactions and "wow" moments (Animated lists, bento grids, shiny buttons).
    *   **Specialty:** **David UI** (Creative Tim) for specific pre-designed blocks if needed.
    *   **Icons:** Lucide React (standard with shadcn).
* **Interaction rules:**
    *   **Hover:** "Lift" effects on cards (shadow-lg), subtle scale (scale-105) on images.
    *   **Transitions:** Smooth entry animations (fade-in-up) for page content.
    *   **Scroll:** Sticky filters on search page; smooth scroll for anchor links.


Even for a "website", clarify:

*   **Framework:** **Next.js** (App Router).
*   **Language:** **TypeScript** (Strict mode).
*   **Styling:** **Tailwind CSS**.
*   **UI Libraries:** **shadcn/ui**, **Magic UI**, **David UI**.
*   **Backend / Database / Auth:** **Supabase** (PostgreSQL, Auth, Realtime).
*   **Hosting:** Vercel (recommended for Next.js).
*   **Folder structure conventions:**
    *   `app/` (Routes)
    *   `components/ui/` (shadcn)
    *   `components/shared/` (Custom blocks)
    *   `lib/` (Supabase client, utils)
    *   `hooks/` (Custom hooks)
*   **Environment Variables:**
    *   `NEXT_PUBLIC_SUPABASE_URL`
    *   `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    *   `SUPABASE_SERVICE_ROLE_KEY` (Server-side only)

## **8) Analytics + tracking plan (often missing)**

## **8) Analytics + tracking plan (often missing)**

*   **Tools:**
    *   **Google Analytics (GA4):** Sole source of truth.
*   **Tracking Plan (Key Events):**
    *   **Discovery (Public):**
        *   `view_listing`: { property_id, price, city } - When user views details.
        *   `virtual_tour_start`: { property_id } - Engagement with 3D elements.
        *   `map_interaction`: { type: 'pan' | 'zoom' } - Engagement with Explore map.
        *   `filter_use`: { filter_type, value } - Search behavior tracking.
    *   **Conversion (Application):**
        *   `start_application`: { property_id } - Click "Rent Now".
        *   `application_step_complete`: { step_number, step_name } - Funnel drop-off tracking.
        *   `submit_application`: { property_id } - Successful conversion.
    *   **Tenant Portal (Retention):**
        *   `portal_login`: { method } - Usage frequency.
        *   `pay_rent_click`: { amount } - Intent to pay.
        *   `maintenance_submit`: { category } - Ticket tracking.
*   **Dashboards:**
    *   Create a "Funnel Exploration" in GA4: `start_application` -> `submit_application`.

## **9) Delivery plan and guardrails**

*   **Phase 1: Minimum Lovable Product (MLP) - "The Digital Brochure"**
    *   **Goal:** Public launch to market properties.
    *   **Scope:** Home, Explore (Map), Property Details, Contact Form, About Pages.
    *   **No Auth:** Admin manually uploads to DB; users see static (dynamic) content.
    *   **Timeline:** Weeks 1-2.

*   **Phase 2: The "Express" Engine - "Rent Online"**
    *   **Goal:** Enable the digital leasing flow.
    *   **Scope:** Tenant Auth (`/signup`), Application Wizard (`/apply`), Admin Application Review.
    *   **Timeline:** Weeks 3-5.

*   **Phase 3: Full Ecosystem - "Tenant Portal"**
    *   **Goal:** Retention and self-service.
    *   **Scope:** Tenant Dashboard (Maintenance, lease docs), Admin Financials.
    *   **Timeline:** Weeks 6-8.

*   **Guardrails:**
    *   **Design:** When in doubt, strictly follow **shadcn/ui** patterns. Do not invent new UI paradigms.
    *   **Mobile First:** 70% of traffic will be mobile. Test all headers and maps on small screens.
    *   **Content:** Use placeholder "Lorem Ipsum" for blog/articles, but REAL data structures for Properties.

---

# **The "AI-friendly PRD" extras that make Antigravity WAY better**

Include these and you’ll notice a big jump in build quality:

### **A) A single "Build Spec" section**

A compact block Antigravity can follow like instructions:

* Tech stack
* Pages list
* Global components list
* Design tokens
* Integrations
* Must-hit acceptance criteria

### **B) Examples of inputs/outputs**

* Form payload JSON example
* Email confirmation template text
* CRM field mapping table
* URL structure examples

### **C) Error states + empty states**

Agents often forget these unless you specify:

* "No search results" UI
* "Loading" skeletons
* API failure message patterns
