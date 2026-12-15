# Yatraverse — Architecture Specification

## Architecture Overview

Yatraverse is built with a decoupled architecture designed for high responsiveness, editorial beauty, and resilient AI integration:

```text
┌────────────────────────────────────────────────────────┐
│             React + TypeScript + Tailwind              │
│  (Stitch UI Reference System / Material Symbols / Vite)│
└───────────────────────────┬────────────────────────────┘
                            │ REST JSON API
┌───────────────────────────▼────────────────────────────┐
│                    FastAPI Backend                     │
│               (Python 3.13 / Pydantic v2)              │
├───────────────────────────┬────────────────────────────┤
│   Google Gemini Service   │      MongoDB Storage       │
│    (gemini-1.5-flash)     │  (motor async collections) │
└───────────────────────────┴────────────────────────────┘
```

## Key Modules
1. **Frontend**:
   - Single Page Application with React Router.
   - Design System adhering to `DESIGN.md` (Plus Jakarta Sans, Inter, Ocean Teal, Abyssal Navy).
   - Multi-step interactive planner wizard with real-time overview preview.
   - Transparent INR budget breakdowns with mathematical verification & 10% contingency buffer.
   - Native guest mode with persistent local storage backup.

2. **Backend**:
   - FastAPI REST endpoints with Pydantic request & response validation.
   - Dedicated `GeminiItineraryService` handling Gemini API calls, structured JSON prompts, timeouts, and rate limits.
   - Resilient database layer: connects to MongoDB Atlas or local instance, operating in safe memory mode if offline.
   - Zero payment processing: strictly conforms to problem statement and exclusions.
