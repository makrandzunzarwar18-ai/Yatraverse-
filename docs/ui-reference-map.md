# Yatraverse — UI Reference Mapping

This document maps all Google Stitch design reference exports to the codified application pages and components.

| Stitch Export Directory | Primary Design Screen | Codified Frontend Route | Codified Component / Page |
|---|---|---|---|
| `yatraverse_discover_more._travel_smarter/` | `screen.png` (Landing Page) | `/` | `src/pages/HomePage.tsx` |
| `ai_trip_planner_personalized_itinerary_builder/` | `screen.png` (Trip Planner & Itinerary) | `/plan-a-trip` & `/itinerary/:id` | `src/pages/PlanTripPage.tsx` & `src/pages/ItineraryPage.tsx` |
| `explore_destinations_hidden_gems/` | `screen.png` (Explore & Filter Capsule) | `/explore` | `src/pages/ExplorePage.tsx` |
| `premium_travel_agency_website_design_modern_tourism_landing_page.png/` | `screen.png` (Editorial Hero Style) | `/` & `/destinations/:slug` | `src/components/home/HeroSection.tsx` & `src/pages/DestinationDetailPage.tsx` |
| `yatraverse_travel_discovery_and_planning_flow/` | `code.html` (Complete Discovery Architecture) | Global & `/experiences` | `src/components/layout/Navbar.tsx`, `src/pages/ExperiencesPage.tsx`, `src/components/home/LocalEcosystem.tsx` |
| `yatraverse/DESIGN.md` | Master Design Tokens | Global Styles & Tailwind | `tailwind.config.js`, `src/index.css` |

## Visual Design System Implementation
- **Palette:** Ocean Teal (`#005c55` / `#0f766e`), Abyssal Navy (`#081d2c`), Sand / Canvas (`#f6f9ff`), Turquoise highlights (`#2dd4bf` / `#62fae3`).
- **Typography:** `Plus Jakarta Sans` for editorial headlines and structural UI; `Inter` for body copy and metadata.
- **Iconography:** Google `Material Symbols Outlined` with filled accent variants.
- **Layouts:** Fluid 12-column responsive layout with rounded-3xl structural containers and soft ambient glows.
