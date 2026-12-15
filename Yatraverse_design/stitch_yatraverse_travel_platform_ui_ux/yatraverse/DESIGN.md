---
name: Yatraverse
colors:
  surface: '#f6f9ff'
  surface-dim: '#c8dcf0'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ecf5ff'
  surface-container: '#e1f0ff'
  surface-container-high: '#d6ebff'
  surface-container-highest: '#d0e5f9'
  on-surface: '#081d2c'
  on-surface-variant: '#3e4947'
  inverse-surface: '#1f3242'
  inverse-on-surface: '#e6f2ff'
  outline: '#6e7977'
  outline-variant: '#bdc9c6'
  surface-tint: '#006a63'
  primary: '#005c55'
  on-primary: '#ffffff'
  primary-container: '#0f766e'
  on-primary-container: '#a3faef'
  inverse-primary: '#80d5cb'
  secondary: '#4e6077'
  on-secondary: '#ffffff'
  secondary-container: '#cee1fc'
  on-secondary-container: '#52647b'
  tertiary: '#005c52'
  on-tertiary: '#ffffff'
  tertiary-container: '#00776a'
  on-tertiary-container: '#84ffeb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9cf2e8'
  primary-fixed-dim: '#80d5cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#d1e4ff'
  secondary-fixed-dim: '#b5c8e3'
  on-secondary-fixed: '#081d30'
  on-secondary-fixed-variant: '#36485e'
  tertiary-fixed: '#62fae3'
  tertiary-fixed-dim: '#3cddc7'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005047'
  background: '#f6f9ff'
  on-background: '#081d2c'
  surface-variant: '#d0e5f9'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 42px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system blends high-end travel journalism aesthetics with the fluidity and intelligence of modern AI-powered consumer technology. It embodies wanderlust, trust, curation, and effortless adventure. The experience merges full-bleed cinematic travel imagery with polished, crisp software interfaces.

### Core Pillars
- **Cinematic Wanderlust:** Deep vistas, evocative compositions, and rich contrast that make destinations feel immediate and inviting.
- **Editorial Precision:** Typographic clarity, strong headline hierarchy, and rhythmic layouts inspired by luxury travel publications.
- **Intelligent Flow:** High-performance, tactile UI modules, frictionless search and booking modules, and calm, accessible information delivery.

### Visual Style
Modern Corporate meets Organic Editorial: A foundational warm sand canvas punctuated by deep oceanic contrasts, vibrant teal accents, soft ambient drop shadows, and generous structural corner radii that keep complex multi-step travel planning approachable and tactile.

## Colors

The palette derives inspiration from coastal landscapes: deep oceanic trenches, bright tropical shallows, sunlit shores, and crisp nautical air.

### Palette Breakdown
- **Primary (`#0F766E` - Ocean Teal):** Primary actions, active navigation states, primary buttons, and key interactive focal points.
- **Secondary (`#0B1F33` - Deep Ocean Navy):** Dark immersive headers, footer surfaces, testimonial bands, and high-impact hero sections.
- **Tertiary (`#2DD4BF` - Vibrant Turquoise):** Highlighting key editorial phrases, vibrant badge accents, subtle focus rings, and secondary success indicators.
- **Neutral Primary Text (`#172B3A` - Abyssal Navy):** Deep ink for primary headers, high-contrast labels, and essential data points.
- **Neutral Secondary Text (`#64748B` - Slate Fog):** Subtitles, metadata, form labels, and inactive icon states.
- **Canvas (`#F6F3EC` - Warm Sand):** Base page background providing warmth and editorial softness behind cards and images.
- **Surface (`#FFFFFF` - Pure White):** Clean elevated booking forms, destination cards, and input backgrounds.
- **Border (`#E5E7EB` - Fine Mist):** Restrained structural dividers and component outlines maintaining clean architectural boundaries.

## Typography

The type system pairs **Plus Jakarta Sans** for expressive, humanistic headings and structural UI labels with **Inter** for readable, clear metadata and body copy.

### Usage Principles
- **Eyebrow Headers:** Use `label-sm` set in uppercase with tracking (`letter-spacing: 0.05em`) in Ocean Teal (`#0F766E`) or Vibrant Turquoise (`#2DD4BF`) to introduce sections.
- **Accented Headlines:** Apply the primary or tertiary color to single key words in headlines (e.g., "Discover places you'll *love*") to establish an editorial focal point.
- **Numbers & Metrics:** Use `headline-xl` or `headline-lg` in bold Plus Jakarta Sans for travel statistics (e.g., "5000+", "24/7", "$999").

## Layout & Spacing

A 12-column responsive fluid grid governs desktop and tablet screens, shifting to a single-column stacked layout on mobile.

### Spatial Scale & Breakdown
- **Desktop (1200px+):** Max-width container of 1280px, 12 columns, `1.5rem` gutters, and `3rem` section margins.
- **Tablet (768px - 1199px):** 8 columns, `1rem` gutters, and `2rem` side margins.
- **Mobile (< 768px):** 4 columns or single stacked flex flows, `1rem` gutters, and `1.25rem` outer canvas padding.

### Sectional Rhythm
- Sections are divided by `space-xl` to create breathing room between promotional carousels, category widgets, and testimonial blocks.
- Component card interiors maintain standard padding of `1.5rem` (`space-lg`), reducing to `1rem` (`space-md`) on smaller devices.

## Elevation & Depth

Visual depth is achieved through clean surface layering, high contrast between foreground and background, and soft ambient drop shadows.

### Depth Levels
- **Level 0 (Flat / Canvas):** Background tone (`#F6F3EC`) and un-elevated sections.
- **Level 1 (Subtle Lift):** Cards, destination tiles, and search inputs sitting on `#FFFFFF` with `0 2px 8px -2px rgba(11, 31, 51, 0.05)` and a hairline border of `#E5E7EB`.
- **Level 2 (Floating Widgets & Search Bars):** Booking engines and trip planners floating over hero photography use `0 20px 35px -8px rgba(11, 31, 51, 0.12), 0 1px 3px rgba(11, 31, 51, 0.04)`.
- **Level 3 (Modals & Overlays):** Destination preview drawers and mobile navigation menus utilize `0 25px 50px -12px rgba(11, 31, 51, 0.25)`.
- **Dark Mode Elevation:** Within dark sections (`#0B1F33`), elevation is articulated via tonal layers (`#132B44`, `#1B3654`) and crisp border strokes (`rgba(255, 255, 255, 0.08)`) rather than dark drop shadows.

## Shapes

The design system employs a soft, pill-forward shape language that evokes organic travel landscapes and modern consumer luxury.

### Radii Hierarchy
- **Pill (`rounded-full`):** Buttons, interactive tabs, category filter chips, search submit triggers, and avatar badges.
- **Extra Large (`rounded-3xl` / 1.5rem – 2rem):** Hero search containers, primary booking consoles, and featured destination cards.
- **Large (`rounded-2xl` / 1rem):** Feature highlight cards, tour type icon boxes, and testimonial blocks.
- **Medium (`rounded-xl` / 0.75rem):** Form input fields, segmented flight/hotel controllers, and image preview thumbnails.

## Components

### Buttons
- **Primary Button:** Pill-shaped (`rounded-full`), filled with Ocean Teal (`#0F766E`), white bold text, accompanied by an optional right-aligned directional arrow in an elevated circle. Hover state shifts to dark cyan (`#0d6861`) with a subtle forward translation of the icon.
- **Secondary / Glass Button:** Translucent white background (`rgba(255, 255, 255, 0.2)`) with a white border and white text, used across full-bleed photography.
- **Dark Accent Button:** Filled `#0B1F33` with white text for secondary calls-to-action on pale sand surfaces.

### Trip Planner & Search Widgets
- Elevated cards (`rounded-3xl`, white background, `Level 2` shadow).
- Segmented control on top: Pill-shaped toggle with active segment in Ocean Teal (`#0F766E`) and inactive segments in subtle gray text.
- Form fields arranged in an intuitive grid with thin `#E5E7EB` borders, leading icon slots (e.g., location pin, calendar, user count), and floating labels.
- Dual-way swap action button anchored between 'From' and 'To' fields in an accent pill circle.

### Destination & Tour Cards
- **Image Treatment:** Aspect ratio 4:5 or 1:1, corner radius `rounded-2xl` or `rounded-3xl`, overflow hidden with gentle zoom on hover.
- **Metadata Stack:** Title in bold `headline-sm`, subtitle/duration in muted `body-sm`, and price badge highlighted using primary teal text and a soft green tint background.

### Tour Category Chips & Badges
- Floating squircle icon container with a soft tint background (`rgba(15, 118, 110, 0.08)`), featuring clear duotone or outlined vector icons.
- Accompanying text centered beneath or inline, establishing an airy catalog experience.

### Testimonial Cards
- Dark oceanic mode (`#0B1F33` surface or translucent `#132B44`).
- Prominent turquoise quotation marks (`#2DD4BF`), accompanied by traveler avatar, full name, country tag, and 5-star rating glyphs.

### Inputs & Form Fields
- Height 52px, `rounded-xl`, light background (`#FFFFFF` or `#F9FAFB`), bordered with `#E5E7EB`.
- Active focus state: border shifts to Ocean Teal (`#0F766E`) with a 3px outer ring in Vibrant Turquoise with 20% opacity (`rgba(45, 212, 191, 0.2)`).