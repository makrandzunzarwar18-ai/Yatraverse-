# Yatraverse — Complete Project Specification for Antigravity

> **Purpose:** This file is the single project brief for building the Yatraverse website and application in Antigravity. Read this file together with all supplied Google Stitch UI screenshots, exported designs, logos, and assets before making implementation decisions.
>
> **Project rule:** The Stitch UI images are the primary visual source of truth. This Markdown file is the functional, technical, and product source of truth. When an image and this document appear to disagree about a visual detail, preserve the supplied Stitch design unless doing so would break accessibility or functionality. If requirements conflict, prefer explicit constraints in this file, avoid destructive assumptions, and report the conflict before making a major change.

---

## 0. Instructions to the Antigravity Agent

Act as the senior product engineer, frontend engineer, backend engineer, database designer, AI integration engineer, QA engineer, and technical writer for Yatraverse.

Build the project in the existing workspace using the supplied Stitch UI references. Do not treat this document as a request to produce another plan only: inspect the workspace, determine what already exists, then implement the project in controlled phases and verify the result.

### Required working method

1. Inspect the entire workspace before editing. Identify existing source code, Stitch exports, screenshots, images, fonts, logos, dependencies, environment files, and Git state.
2. Do not overwrite working code or delete assets without a clear reason. Reuse valid exported code where practical.
3. Create or update a concise implementation checklist in `docs/implementation-status.md`.
4. Build the app in small, testable milestones. After each milestone, run relevant checks and fix errors before continuing.
5. Use the supplied UI screenshots as references. Open and compare the running website against them, and preserve their layouts, spacing, typography, imagery, colour, card proportions, navigation, and responsive behaviour as closely as practical.
6. Keep presentation, business logic, API access, persistence, and AI provider code separate.
7. Use typed interfaces and validated API contracts. Avoid giant components and duplicated business logic.
8. Do not claim that a feature works or a test passes unless it has actually been implemented or executed.
9. Do not silently substitute demo data when a live service fails. Demo mode must be explicit and clearly labelled in the UI.
10. Keep credentials and secrets out of source control and frontend code.
11. Do not add payment processing, checkout, subscriptions, payment gateway pages, or payment-related flows. **Payment functionality is explicitly out of scope.**
12. If an external service requires credentials that are not available, complete the integration boundary, provide a helpful configuration message, and keep the app usable in explicitly enabled demo mode.
13. When a requirement is ambiguous, choose the simplest maintainable implementation consistent with this specification and the supplied designs. Document the assumption.
14. Do not stop after generating the homepage. The target is the complete connected MVP described below.
15. At the end of each phase, report: what was implemented, files changed, commands/tests run, results, blockers, and the next phase.

### First action

Before coding, inspect the workspace and UI references. Report what files and designs are present, whether Stitch exported code or only visuals, and any important conflicts or missing assets. Then begin implementation without waiting for the user to restate requirements, unless a genuine blocker requires a decision.

---

# 1. Product Overview

## 1.1 Product identity

- **Product name:** Yatraverse
- **Tagline:** Discover More. Travel Smarter.
- **Product category:** AI-powered travel planning and tourism discovery platform
- **Innovation context:** AICTE/MIC Student Innovation
- **Problem Statement ID:** 26204
- **Problem statement theme:** A solution or idea that can boost the tourism industry, including hotels, travel services, and related businesses
- **Category:** Software
- **Theme:** Travel & Tourism
- **Initial market:** India, with architecture that can accommodate international destinations later

## 1.2 Mission

Yatraverse helps travellers plan personalized, budget-conscious journeys and discover destinations, stays, routes, local experiences, regional food, local guides, and lesser-known places through one integrated experience.

It also aims to improve the discoverability of local tourism businesses and encourage exploration beyond the most obvious tourist attractions.

The intended ecosystem is:

**Traveller → Travel Preferences → Personalized Itinerary → Budget Estimate → Places and Routes → Stays and Local Experiences → Local Tourism Discovery**

## 1.3 Problem being addressed

Travel planning is fragmented across different websites and services. Travellers may have difficulty organizing destinations, schedules, accommodation options, travel budgets, routes, and local experiences in one coherent plan. Smaller tourism businesses and lesser-known destinations may also be difficult for travellers to discover.

Yatraverse aims to simplify planning and make destination and local-experience discovery easier. Do not claim that the platform guarantees the cheapest trip, verified live availability, or business growth.

## 1.4 Target users

- Solo travellers
- Couples
- Friends and groups
- Families
- Students and budget-conscious travellers
- Nature and adventure enthusiasts
- Culture, history, food, and photography explorers
- Domestic tourists and, later, international travellers
- Small hotels, local guides, restaurants, activity providers, and other tourism businesses

## 1.5 Core user inputs

The trip-planning experience must support:

- Destination
- Total budget in INR
- Duration in days
- Number of travellers
- Traveller type: solo, couple, family, friends, or group
- Interests: nature, adventure, beaches, food, culture, history, shopping, wildlife, photography, relaxation
- Travel style: budget-conscious, balanced, or premium
- Optional departure city
- Optional travel month or dates
- Optional free-text preferences, such as “prefer peaceful places” or “avoid crowded attractions”

## 1.6 Core output

The platform should produce or display a structured travel plan containing:

- Destination overview
- Trip summary
- Day-wise itinerary
- Morning, afternoon, and evening activities
- Suggested attractions and experiences
- Estimated accommodation expenses
- Estimated food expenses
- Estimated local transportation expenses
- Estimated activities and entry fees
- Contingency allowance
- Intercity travel estimate when supported, with explicit inclusion/exclusion
- Estimated total budget and comparison with the user's budget
- Suggested accommodation categories or options
- Regional food suggestions
- Hidden gems and local experiences
- Practical travel tips
- Route stops, distances, and durations only when supported by available data

Every estimate must be identified as an estimate. Never present generated suggestions as verified live facts.

---

# 2. Product Scope and Priorities

## 2.1 Priority 1 — Core MVP

1. Premium responsive homepage matching the Stitch design.
2. Global navigation and routing.
3. Explore destinations and experiences.
4. Destination detail pages.
5. Multi-step trip planner with validation.
6. Itinerary generation/loading state.
7. Itinerary results page with day-wise schedule and budget breakdown.
8. Explicit demo itinerary service.
9. Backend-ready frontend service layer.
10. FastAPI backend foundation and health endpoint.
11. MongoDB persistence for itineraries when configured.
12. Groq-based AI itinerary generation through the backend when configured.
13. Correct loading, empty, success, and error states.
14. No payment functionality.

## 2.2 Priority 2 — Important MVP features

- Saved trips
- Edit and regenerate itinerary
- Search and filters
- Destination details
- Hidden-gem and local-experience discovery
- Local business onboarding form
- Authentication and user profile, using a real configured implementation
- Print-friendly itinerary
- Responsive layouts and accessibility
- Tests and project documentation

## 2.3 Priority 3 — Future-ready integrations

- Google Maps Platform for maps and route information
- Verified tourism listings and reliable external place data
- More complete account management
- More advanced trip collaboration
- n8n automation only after the core application is stable
- Production deployment and monitoring

Do not let optional future integrations block the core MVP.

---

# 3. Source of Truth: Stitch UI References

The user will provide multiple UI images and may also provide exported code/assets from Google Stitch.

## 3.1 Reference handling

- Inspect every supplied screenshot and asset.
- Map each image to its corresponding page.
- If filenames are unclear, create `docs/ui-reference-map.md` listing the available images and the page each one appears to represent.
- Use the original logo, destination photography, icons, and fonts where available.
- Do not substitute random stock images if the correct supplied asset exists.
- If a required image is missing, use a suitable high-quality placeholder and record the missing asset.
- Never treat a screenshot alone as proof that an interaction or backend feature exists.

## 3.2 Visual implementation rules

Preserve the supplied Stitch design's:

- Brand identity
- Colour palette
- Typography and hierarchy
- Navigation dimensions and states
- Hero composition
- Image selection and cropping
- Card layout and proportions
- Spacing and alignment
- Form layout
- Button styles
- Border radius and shadows
- Footer
- Responsive behaviour

The original brief's visual direction is premium, cinematic, editorial, and modern. It uses immersive destination photography, restrained colour accents, clean typography, layered photographic compositions, and a clear separation between discovery, planning, and personal trips.

An earlier design brief suggested these colours:
- Deep ocean navy: `#0B1F33`
- Ocean teal: `#0F766E`
- Bright turquoise: `#2DD4BF`
- Soft sand: `#F6F3EC`
- White: `#FFFFFF`
- Main text: `#172B3A`
- Secondary text: `#64748B`
- Subtle borders: `#E5E7EB`

These values are a fallback only. If the supplied Stitch references clearly use a different palette, follow the supplied designs consistently rather than forcing the fallback colours.

## 3.3 Responsive design

Implement and inspect at desktop, laptop, tablet, and mobile widths. Do not simply shrink desktop layouts.

Mobile requirements:
- Collapsible navigation
- Readable headings
- Touch-friendly controls
- Single-column forms
- Adapted hero composition
- Usable filters and drawers
- Compact itinerary day cards
- No horizontal page overflow

## 3.4 UI fidelity milestone

Before integrating live APIs, run the frontend and compare every major page with the corresponding Stitch reference. Correct obvious visual differences before moving forward.

---

# 4. Recommended Technical Architecture

Use this architecture unless the workspace already contains a valid implementation that can be extended without unnecessary rewrites.

## 4.1 Frontend

- React
- TypeScript
- Vite, if compatible with the existing project
- Tailwind CSS
- React Router
- Lucide React or the icon library already used by the Stitch export
- Fetch or a lightweight HTTP client for API calls
- Typed request/response interfaces

Keep UI components reusable. Do not place API keys or secrets in the frontend. Do not use `VITE_` variables for secrets because frontend variables are exposed to the browser.

## 4.2 Backend

- Python
- FastAPI
- Pydantic for validation and typed schemas
- A compatible MongoDB driver, preferably an asynchronous driver consistent with the chosen FastAPI lifecycle and repository patterns
- Groq API client for AI itinerary generation, configured on the server
- Pytest for tests

## 4.3 Database

- MongoDB, using a local instance or MongoDB Atlas
- Environment-based connection configuration
- Repository/data-access layer
- Appropriate indexes
- No credentials committed to Git

## 4.4 AI provider

Use **Groq API** for AI itinerary generation, consistent with the current project direction, provided the user's account and selected model support the required requests.

The original design brief mentioned Gemini, but the current implementation direction is Groq. Keep the AI provider behind a dedicated service interface so it can be changed later without rewriting the frontend or itinerary domain logic.

- Read `GROQ_API_KEY` and `GROQ_MODEL` from backend environment variables.
- Do not hardcode the model name across multiple files.
- Do not expose the key to the frontend.
- Handle provider errors, timeouts, rate limits, malformed output, and missing configuration.
- Do not silently fall back to demo output when live generation fails.

## 4.5 Maps

Prepare a reusable map interface for future Google Maps Platform integration. Only show actual maps, routes, travel times, and distances when the relevant service is configured and provides that data.

If unavailable, show a polished route-stop list or map placeholder clearly identified as a placeholder.

## 4.6 Authentication

Guest users must be able to try the trip planner without creating an account.

Implement real authentication only when a compatible provider or secure backend implementation is configured. Do not create a fake login that claims to authenticate users securely.

For custom authentication, use secure password hashing, authorization checks, appropriate session/token handling, and secure cookie settings where suitable. Never store plaintext passwords.

## 4.7 Payment exclusion

**Do not implement payment processing, checkout, subscriptions, payment gateways, or payment screens.** This applies to the frontend, backend, prompts, routes, and future feature suggestions within this project.

---

# 5. Suggested Repository Structure

Adapt this structure to the existing workspace. Reuse exported code rather than creating duplicate projects.

```text
Yatraverse/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── navigation/
│   │   │   ├── destinations/
│   │   │   ├── planner/
│   │   │   ├── itinerary/
│   │   │   ├── maps/
│   │   │   ├── businesses/
│   │   │   ├── experiences/
│   │   │   └── ui/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── data/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── .env.example
│   └── ...
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── database/
│   │   └── main.py
│   ├── tests/
│   ├── requirements.txt
│   ├── .env.example
│   └── ...
├── design-reference/
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── database-schema.md
│   ├── ui-reference-map.md
│   ├── implementation-status.md
│   └── testing.md
├── .gitignore
└── README.md
```

Do not create empty files solely to match this tree. Each file should have a clear purpose.

---

# 6. Website Routes and Page Requirements

Implement the following routes with working navigation and direct URL loading. Use React Router or an equivalent routing solution.

## 6.1 Homepage

**Route:** `/`

Purpose: Introduce Yatraverse and direct users into trip planning and discovery.

Required sections:
1. Premium cinematic hero with destination photography.
2. Brand navigation.
3. Primary CTA: “Plan My Trip”.
4. Secondary CTA: “Explore Destinations”.
5. Quick trip planner.
6. Popular destination gallery.
7. Hidden-gem discovery section.
8. How Yatraverse works.
9. Product benefits.
10. Local tourism ecosystem section.
11. Travel stories or inspiration, with clearly identified demo content where appropriate.
12. Final CTA.
13. Footer.

Suggested hero copy if it matches the Stitch design:
- Headline: “Your Next Adventure Starts Here.”
- Supporting text: “Discover extraordinary places, plan smarter journeys, and experience the world your way with AI-powered travel planning.”
- Trust statement: “Personalized journeys. Smarter budgets. Local discoveries.”

Do not overwrite the supplied Stitch copy if it already contains intentional wording.

## 6.2 Explore destinations and experiences

**Route:** `/explore`

Required:
- Search field
- Destination and category navigation
- Featured destinations
- Responsive cards
- Filters for location, category, indicative budget, experience type, and travel style where data supports them
- Hidden-gem collection
- Local experiences
- Loading, error, and empty-results states

Suggested categories:
- All
- Destinations
- Hotels and Stays
- Food
- Culture and Heritage
- Adventure
- Nature
- Local Guides
- Hidden Gems

Search and filters must actually change the visible results. They must not be decorative controls.

## 6.3 Destination details

**Route:** `/destinations/:slug`

Required:
- Destination hero image
- Name and region
- Introduction
- Key highlights
- Attractions
- Hidden gems
- Local cuisine
- Suggested duration
- Indicative budget, when sample data exists
- Accommodation suggestions
- Related experiences
- Map or route placeholder
- Related destinations
- “Plan a Trip to This Destination” CTA
- Save destination action where supported

The destination CTA must prefill the trip planner with the selected destination.

Do not invent live opening hours, current safety claims, business availability, ratings, or verified prices.

## 6.4 Trip planner

**Route:** `/plan-trip`

Create a multi-step form:
1. Destination
2. Trip details
3. Interests
4. Travel preferences
5. Review and generate

Required fields:
- Destination
- Total budget in INR
- Number of days
- Number of travellers
- Traveller type
- At least one interest, if required by the form design
- Travel style

Optional:
- Departure city
- Travel month or dates
- Custom preference text

Interest options:
- Nature
- Adventure
- Beaches
- Food
- Culture
- History
- Shopping
- Wildlife
- Photography
- Relaxation

Travel style:
- Budget-conscious
- Balanced
- Premium

Validation:
- Destination must not be empty.
- Budget must be a sensible positive amount.
- Duration must be a positive integer within a reasonable application limit.
- Traveller count must be a positive integer within a reasonable application limit.
- Show helpful inline messages.
- Preserve the user's inputs while moving between steps.
- Allow users to go back and edit earlier steps.
- Display a review summary before generation.
- Prevent accidental duplicate submissions.

Guest users must be able to try the planner.

## 6.5 Itinerary generation/loading state

Use an elegant loading screen or inline state. Suggested status messages:
- Understanding your travel preferences
- Organizing your days
- Estimating your trip budget
- Preparing local recommendations

Do not show fabricated percentages or pretend to have completed processing that is not occurring. Show an error and retry action if generation fails.

## 6.6 Itinerary results

**Route:** `/itinerary/:id`

Required:
- Destination overview and trip summary
- Duration, traveller count, travel style, and interests
- Estimated total budget
- Budget breakdown
- Day-wise schedule
- Morning, afternoon, and evening activities
- Place descriptions and images where available
- Accommodation suggestions
- Regional food recommendations
- Hidden gems
- Practical travel tips
- Map/route section when supported
- Edit preferences
- Regenerate itinerary
- Save trip
- Print-friendly itinerary
- Loading, empty, and error states

Budget categories:
- Accommodation
- Food
- Local transport
- Activities and entry fees
- Contingency
- Intercity travel, with inclusion/exclusion clearly stated

Calculate totals in application code and validate that category totals and overall totals are consistent. AI-generated amounts are suggestions, not authoritative calculations.

A print-friendly layout is sufficient for the initial MVP; do not introduce payment or booking checkout.

## 6.7 Saved trips

**Route:** `/saved-trips`

Required:
- List saved trips when available
- Search/filter if appropriate
- View itinerary
- Edit trip
- Duplicate trip
- Delete trip with confirmation
- Empty state with “Plan Your First Adventure”
- Loading and error states

Guest/demo persistence must be explicitly labelled. Do not claim permanent cloud storage when a trip is only stored in temporary browser state.

## 6.8 Authentication pages

Routes:
- `/login`
- `/signup`
- `/forgot-password`

Login:
- Email
- Password
- Show/hide password
- Validation
- Login feedback
- Forgot password link
- Signup link
- Continue as Guest

Signup:
- Full name
- Email
- Password
- Confirm password
- Password guidance
- Terms/privacy acknowledgement
- Create account action
- Login link

Forgot password:
- Email input
- Submit action
- Confirmation state
- Back-to-login link

Do not show fake provider buttons or claim that an email has been sent unless the relevant integration confirms it.

## 6.9 Profile and settings

**Route:** `/profile`

Required:
- Personal information
- Name and email
- Preferred destinations
- Travel interests
- Preferred budget style
- Saved preferences
- Privacy/account settings
- Logout

Support edit, save, cancel, validation, and success/error feedback. Protect user-specific data on the backend.

## 6.10 Experiences and hidden gems

**Route:** `/experiences`

Required:
- Editorial hero
- Featured experiences
- Collections such as nature escapes, local food trails, culture and heritage, artisan markets, adventure, and weekend getaways
- Search by destination
- Category and budget filters where data supports them
- Responsive experience cards
- Related destinations
- Action to view details or add an experience to trip planning

## 6.11 Experience details

**Route:** `/experiences/:slug`

Required:
- Hero image
- Experience name and location
- Category
- Description
- What visitors may experience
- Indicative duration/cost when supported
- Practical notes
- Related experiences
- Nearby destinations
- “Add to My Trip” action

Do not invent real booking links, verified ratings, business partnerships, or availability.

## 6.12 List your business

**Route:** `/list-your-business`

Purpose: Let local tourism businesses submit their details for potential inclusion.

Required:
- Introductory hero
- Benefits of discoverability
- Business categories
- Registration form
- Validation
- Submission feedback

Fields:
- Business name
- Owner/contact person
- Category
- City/location
- Email
- Contact number
- Short description
- Optional website/social link

The form must submit to a backend endpoint when configured, or clearly indicate demo mode. Do not claim that a business is verified, published, or partnered unless an actual review/publishing workflow confirms it.

No payment or subscription flow.

## 6.13 About

**Route:** `/about`

Required:
- Mission and product story
- Travel-planning problem
- AI-assisted personalization
- Local tourism discovery
- Responsible discovery
- CTA to start planning

Do not invent company history, team size, awards, partnerships, or usage statistics.

## 6.14 Contact

**Route:** `/contact`

Required:
- Name
- Email
- Subject
- Message
- Validation
- Submission feedback

Do not invent an address, telephone number, or support email. Use placeholders until real details are provided.

## 6.15 Privacy policy

**Route:** `/privacy`

Create a readable legal-content template with a table of contents, last-updated placeholder, information collection, use, storage/security, cookies/session data, third-party services, user choices/data rights, and contact placeholder. Final legal wording requires review before public launch.

## 6.16 Terms and conditions

**Route:** `/terms`

Create a readable template covering acceptable use, travel recommendations and estimates, third-party listings, user accounts, intellectual property, limitations/disclaimers, and contact placeholder. Final legal wording requires review.

## 6.17 404 page

Use a branded page with a helpful message and links to Home, Explore, and Plan a Trip.

---

# 7. Frontend Architecture and Behaviour

## 7.1 Reusable components

Create shared components as appropriate:
- `AppLayout`
- `Navbar`
- `MobileNavigation`
- `Footer`
- `PageHeader`
- `PrimaryButton`
- `SecondaryButton`
- `DestinationCard`
- `ExperienceCard`
- `BusinessCard`
- `SearchInput`
- `FilterPanel`
- `BudgetSummary`
- `BudgetBreakdown`
- `ItineraryDay`
- `ActivityCard`
- `MapView`
- `LoadingState`
- `ErrorState`
- `EmptyState`
- `ConfirmationDialog`
- `FormField`

Adapt names and grouping to existing code. Avoid unnecessary abstraction for one-off elements.

## 7.2 Service layer

Use a central service layer so components do not directly construct API calls everywhere.

Suggested files:
- `apiClient.ts`
- `itineraryService.ts`
- `destinationService.ts`
- `placeService.ts`
- `businessService.ts`
- `authService.ts`
- `demoService.ts`

Keep demo and live implementations separate. The interface should be similar enough that the UI can use either implementation through explicit configuration.

## 7.3 Environment configuration

Frontend `.env.example` may include:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_DEMO_MODE=true
```

`VITE_DEMO_MODE` must be interpreted explicitly and documented. If the live API fails, do not switch to demo mode silently.

Only public configuration belongs in frontend environment variables.

## 7.4 UX states

Design and implement:
- Default
- Hover
- Focus
- Selected
- Disabled
- Loading
- Validation error
- Empty result
- Success
- Network/API error

All major buttons should perform their advertised action. If an integration is not available, provide an honest placeholder or explanatory state instead of a fake success.

---

# 8. Backend API Contracts

Implement APIs with consistent response models and appropriate status codes. Exact response envelopes may be selected by the implementation, but frontend and backend schemas must match.

Proposed endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health/status check |
| POST | `/api/itineraries/generate` | Generate itinerary |
| GET | `/api/itineraries` | List accessible itineraries |
| GET | `/api/itineraries/{id}` | Retrieve one itinerary |
| PUT | `/api/itineraries/{id}` | Update an itinerary |
| DELETE | `/api/itineraries/{id}` | Delete an itinerary |
| GET | `/api/destinations` | List/search destinations |
| GET | `/api/destinations/{slug}` | Retrieve destination details |
| GET | `/api/places` | List/search places and experiences |
| GET | `/api/places/{id}` | Retrieve place/experience details |
| POST | `/api/businesses` | Submit a business listing |
| GET | `/api/businesses` | Retrieve listings where permitted |
| POST | `/api/auth/register` | Register a user, if custom auth is implemented |
| POST | `/api/auth/login` | Authenticate a user, if custom auth is implemented |
| POST | `/api/auth/logout` | End a session, if applicable |
| POST | `/api/auth/forgot-password` | Start recovery, if configured |
| GET | `/api/users/me` | Retrieve current user's profile |
| PUT | `/api/users/me` | Update current user's profile |

Do not implement endpoints that are unnecessary for the chosen authentication or integration approach. Document all implemented endpoints.

## 8.1 Itinerary request schema

Conceptual fields:

```json
{
  "destination": "Goa",
  "budget_inr": 8000,
  "duration_days": 3,
  "traveller_count": 2,
  "traveller_type": "friends",
  "interests": ["beaches", "food", "nature"],
  "travel_style": "budget",
  "departure_city": "Nanded",
  "travel_month": null,
  "custom_preferences": "Prefer peaceful places"
}
```

This is an illustrative request. Implement validation, enums, and limits in Pydantic. Do not hardcode the example values.

## 8.2 Itinerary response structure

The response should include:
- Unique itinerary ID
- Destination and summary
- Trip parameters
- Estimated total cost
- Budget categories
- Whether intercity travel is included
- Day-wise activities
- Suggested places and experiences
- Suggested accommodation
- Food recommendations
- Hidden gems
- Practical tips
- Data provenance/status where useful, such as demo, AI-generated, or externally verified
- Creation/update timestamps where applicable

Use stable identifiers for saved records. Do not use display text as a database identifier.

## 8.3 Error handling

Return useful, structured errors for:
- Invalid input
- Missing record
- Unauthorized/forbidden access
- Database unavailable
- AI configuration missing
- AI provider failure or rate limit
- Malformed AI response
- External map service unavailable

Do not expose stack traces, credentials, or internal implementation details to users.

---

# 9. AI Itinerary Generation Rules

## 9.1 Service separation

Keep AI provider integration in a dedicated service, for example `app/services/ai_itinerary_service.py`. Do not call Groq directly from route handlers or frontend components.

## 9.2 Input handling

Validate destination, budget, duration, traveller count, traveller type, interests, travel style, and optional preferences before calling the model.

Limit request sizes and custom text lengths sensibly.

## 9.3 Output validation

Request structured JSON or an equivalent supported structured output. Validate the response against a schema before displaying or storing it.

If the response is invalid:
- Do not render broken data.
- Do not silently create fake output.
- Return a clear error.
- Log only safe diagnostic information.
- Allow a controlled retry.

## 9.4 Budget integrity

Calculate and validate budget totals in application code. Explain assumptions, including whether travel to the destination is included.

Do not present estimates as guaranteed prices. If costs are not supported by verified sources, mark them as indicative estimates.

## 9.5 Place and route accuracy

AI-generated place suggestions are not proof of current existence, operating hours, safety, availability, route distance, or price. Mark unverified suggestions accordingly.

Use a reliable configured source when verified current details are required.

## 9.6 Demo mode

- Demo mode must be explicitly enabled through configuration.
- Demo content must be labelled in the UI.
- Static examples must not be described as AI-generated.
- A failed live AI call must show an error rather than silently returning demo content.
- Use a clear service boundary so live generation can replace the demo service without redesigning UI components.

---

# 10. MongoDB Data Design

Create a database design document in `docs/database-schema.md`.

Potential collections:

## 10.1 `users`

Potential fields:
- `_id`
- `name`
- `email`
- `password_hash` only if custom authentication is used
- `preferences`
- `created_at`
- `updated_at`

Never store plaintext passwords. If a managed authentication provider is used, store only the appropriate provider/user reference and profile data.

## 10.2 `itineraries`

Potential fields:
- `_id`
- `owner_user_id` when authenticated
- `guest/session reference` only if needed and safely designed
- `destination`
- `trip_preferences`
- `budget_summary`
- `days`
- `generation_source`
- `is_demo`
- `created_at`
- `updated_at`

## 10.3 `destinations`

Potential fields:
- `_id`
- `slug`
- `name`
- `region`
- `description`
- `images`
- `highlights`
- `categories`
- `source/provenance`
- `created_at`
- `updated_at`

## 10.4 `places`

Potential fields:
- `_id`
- `name`
- `destination_slug`
- `category`
- `description`
- `images`
- `indicative_cost`
- `location` where available
- `source/provenance`
- `is_demo`
- `created_at`
- `updated_at`

## 10.5 `businesses`

Potential fields:
- `_id`
- `business_name`
- `contact_person`
- `category`
- `location`
- `email`
- `contact_number`
- `description`
- `website_or_social_link`
- `status` such as pending/reviewed/approved when a review workflow exists
- `created_at`
- `updated_at`

Do not imply a business is approved just because it was submitted.

## 10.6 Data integrity

- Use appropriate unique indexes, such as normalized email where applicable and destination slug.
- Validate identifiers.
- Restrict users to records they are authorized to access.
- Avoid storing unnecessary personal data.
- Document indexes and any retention assumptions.
- Keep demo fixtures separate from real records.

---

# 11. Security and Privacy Requirements

- Never commit `.env` files or credentials.
- Provide `.env.example` files with placeholders only.
- Keep Groq and MongoDB credentials on the backend.
- Use least-privilege database credentials.
- Configure CORS for known frontend origins.
- Validate all API inputs.
- Enforce authorization for user-specific records.
- Use secure password hashing if custom authentication is implemented.
- Use secure cookies and appropriate CSRF protections if cookie-based authentication requires them.
- Rate-limit sensitive or costly endpoints where appropriate.
- Avoid logging secrets or unnecessary personal data.
- Do not return raw internal stack traces.
- Validate file uploads if any are later added.
- Do not claim that the product is fully secure without an appropriate review.
- Add clear privacy and terms templates, but do not treat placeholder legal text as final legal advice.

No payment processing or payment-related data collection is required.

---

# 12. Testing Requirements

## 12.1 Frontend checks

- Install dependencies successfully.
- Run the development server.
- Confirm every required route loads directly.
- Confirm internal navigation works.
- Check browser console errors.
- Check missing images and fonts.
- Test all forms and validation.
- Test mobile and desktop layouts.
- Test demo mode and live API error states.
- Verify no horizontal overflow at common viewport sizes.

## 12.2 Backend tests

- Health endpoint.
- Pydantic validation.
- Valid and invalid itinerary requests.
- AI provider missing configuration.
- AI provider timeout/rate limit/error.
- Malformed AI response.
- Budget total validation.
- MongoDB unavailable.
- CRUD operations for itineraries.
- Authorization for private records.
- Business form validation.

## 12.3 End-to-end flow

1. Open homepage.
2. Navigate to Plan a Trip.
3. Submit valid travel preferences.
4. Observe the loading state.
5. Receive and display an itinerary.
6. Inspect budget totals.
7. Save the trip.
8. Retrieve it from Saved Trips.
9. Edit preferences and regenerate.
10. Verify errors display properly when a required service is unavailable.

## 12.4 Visual QA

Compare the implemented pages against supplied Stitch references. Prioritize:
1. Homepage
2. Explore
3. Trip planner
4. Itinerary results
5. Destination details
6. Saved trips
7. Remaining supporting pages

Record unresolved visual differences and missing assets in `docs/implementation-status.md`.

Do not report a test as passed unless it was actually run.

---

# 13. Local Development and Environment Setup

Adapt commands to the actual generated project. Do not assume files exist until inspected.

## 13.1 Frontend

A typical Vite project may use:

```bash
cd frontend
npm install
npm run dev
```

Use the scripts in `frontend/package.json` as the authority. The frontend development server commonly uses `http://localhost:5173`, but use the address actually printed by the command.

Example `frontend/.env.example`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_DEMO_MODE=true
```

Only public configuration belongs here.

## 13.2 Backend

A typical Windows PowerShell setup may use:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The Uvicorn import path must match the actual entry point and FastAPI application object. Document the correct command for the generated structure.

Example `backend/.env.example`:

```env
MONGODB_URI=replace_with_private_connection_string
MONGODB_DATABASE=yatraverse
GROQ_API_KEY=replace_with_private_api_key
GROQ_MODEL=replace_with_supported_model_identifier
FRONTEND_ORIGIN=http://localhost:5173
DEMO_MODE=true
```

These are placeholders only. Never insert real credentials into this file.

## 13.3 Local services

During development, the frontend and backend will commonly run in separate terminals. Document how to start each one, how to enable demo mode, and how to verify the health endpoint.

---

# 14. Git and Project Hygiene

- Initialize Git only if the repository is not already initialized.
- Check `.gitignore` before staging files.
- Ignore `.env`, Python virtual environments, `node_modules`, build output, caches, and local secrets.
- Never commit actual API keys or database credentials.
- Make commits at meaningful milestones.
- Preserve user-provided assets.
- Do not perform destructive Git operations without explicit need.
- Keep the README accurate and runnable.

Suggested milestone commit messages:
- `Initial Yatraverse project setup`
- `Implement Stitch-based frontend`
- `Add FastAPI backend foundation`
- `Integrate MongoDB persistence`
- `Add Groq itinerary generation`
- `Connect frontend and backend`
- `Add authentication and profile`
- `Complete QA and documentation`

These are suggestions; do not create commits automatically if Git identity or repository configuration is missing.

---

# 15. Implementation Milestones

Implement in this order.

## Milestone 0 — Workspace inspection
- Inspect files, UI references, and exported code.
- Map screenshots to pages.
- Identify existing stack and dependencies.
- Preserve existing work.
- Create implementation checklist and architecture notes.

**Exit criteria:** The agent knows what already exists and has a concrete implementation plan.

## Milestone 1 — Frontend foundation
- Set up or reuse React and TypeScript.
- Establish styles and design tokens from Stitch.
- Create shared layout, navbar, footer, and components.
- Add routes.
- Implement homepage and responsive shell.

**Exit criteria:** The app runs and the homepage matches the supplied design direction.

## Milestone 2 — All UI pages and core interactions
- Build destination discovery and detail pages.
- Build experiences and hidden gems.
- Build trip planner and validation.
- Build itinerary results and print view.
- Build saved trips and account pages.
- Build business onboarding and informational/legal pages.
- Add explicit demo service and UI states.

**Exit criteria:** Every required route exists, navigation works, and the core flow can be demonstrated using clearly labelled demo data.

## Milestone 3 — FastAPI foundation
- Create backend structure.
- Add settings/configuration.
- Add schemas and health endpoint.
- Add consistent error handling.
- Document API contracts.

**Exit criteria:** Backend starts and health endpoint responds.

## Milestone 4 — MongoDB persistence
- Configure connection and lifecycle.
- Implement repositories.
- Persist and retrieve itineraries.
- Add indexes and tests.

**Exit criteria:** Itinerary CRUD works against the configured database.

## Milestone 5 — Groq integration
- Add AI service.
- Validate inputs and outputs.
- Implement budget checks.
- Handle provider errors and missing credentials.
- Keep demo mode separate.

**Exit criteria:** A valid request produces a validated structured itinerary when the provider is configured; errors are handled honestly.

## Milestone 6 — Frontend/backend integration
- Connect API service layer.
- Wire planner and results.
- Add persistence operations.
- Test complete flow.

**Exit criteria:** The core user journey works end to end.

## Milestone 7 — Authentication and account features
- Add real authentication only when configured.
- Protect user data.
- Connect profile and saved trips.
- Keep guest mode usable.

**Exit criteria:** Authentication behaviour is genuine and authorization is tested, or unavailable features are explicitly documented.

## Milestone 8 — Maps and tourism discovery
- Add map integration boundary.
- Add verified data sources only when available.
- Complete business registration workflow.
- Improve search and filters.

**Exit criteria:** Discovery works with sample or configured real data, with accurate source/status labelling.

## Milestone 9 — Quality assurance
- Run frontend checks and backend tests.
- Compare visual output to Stitch.
- Fix routes, errors, and responsive issues.
- Review security and environment configuration.

**Exit criteria:** No known blocking errors remain; outstanding issues are documented.

## Milestone 10 — Documentation and handoff
- Complete README.
- Document architecture, API, database, setup, testing, and deployment.
- Record required secrets by name only.
- Summarize implemented functionality and limitations.

**Exit criteria:** Another developer can run the project using the documentation.

---

# 16. Definition of Done

The project is not complete merely because code has been generated. The following must be verified:

- [ ] All supplied Stitch references have been reviewed.
- [ ] Homepage closely matches its Stitch reference.
- [ ] Every required page route is implemented.
- [ ] Global navigation works.
- [ ] Destination and experience links work.
- [ ] Trip planner accepts and validates required inputs.
- [ ] Itinerary results display a structured day-wise plan.
- [ ] Budget calculations are internally consistent and labelled as estimates.
- [ ] Demo mode is explicit and clearly labelled.
- [ ] Live AI failures do not silently return fake results.
- [ ] FastAPI starts successfully.
- [ ] Health endpoint responds.
- [ ] MongoDB CRUD operations work when configured.
- [ ] Groq integration works when configured.
- [ ] Frontend and backend schemas agree.
- [ ] Saved-trip behaviour is honest about persistence.
- [ ] Authentication does not falsely claim success.
- [ ] Maps display real data only when available, otherwise an honest placeholder.
- [ ] Business registration validates and handles submissions appropriately.
- [ ] Mobile and desktop layouts are usable.
- [ ] No secrets are committed or exposed in frontend code.
- [ ] No payment processing or payment pages exist.
- [ ] Tests have been executed and results documented.
- [ ] README and environment setup instructions are accurate.
- [ ] Remaining limitations and external credentials are documented.

---

# 17. Final Instruction to Antigravity

Build Yatraverse as a complete, connected, premium travel-tech MVP—not a collection of disconnected screenshots.

Use:
- **This Markdown file** for product requirements, architecture, behaviour, constraints, and implementation priorities.
- **The supplied Google Stitch UI images and exported assets** for visual fidelity.
- **Existing valid project files** as the starting point whenever possible.

Start by inspecting the workspace and creating/updating `docs/implementation-status.md`. Then proceed milestone by milestone. Implement, run, inspect, test, and correct the application as you go.

The final product must allow a user to discover destinations, enter travel preferences, generate or explicitly demo an itinerary, review estimated costs, edit the plan, and save/retrieve trips where persistence is configured. Local tourism discovery and business onboarding must support the wider tourism mission.

Keep the code modular, the UI consistent with Stitch, the API contracts typed and validated, secrets secure, and all limitations transparent.

**Do not add payment functionality. Do not silently fabricate live data. Do not stop after the homepage. Do not claim untested features work.**

When implementation is complete, provide a final report covering:
1. Features implemented.
2. Pages/routes implemented.
3. Frontend and backend startup commands.
4. Required environment variables (names only, never values).
5. Tests actually run and their results.
6. External integrations that still need credentials.
7. Known limitations or unfinished items.
8. The next recommended development tasks.
