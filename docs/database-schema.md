# Yatraverse — MongoDB Database Schema

This document specifies the MongoDB collections, indices, and data models used in Yatraverse.

## Collections

### 1. `itineraries`
Stores user-generated and AI-synthesized itineraries.
```json
{
  "_id": "ObjectId",
  "id": "itin-gemini-a1b2c3d4",
  "title": "5-Day Coastal Heritage & Secret Coves of Goa",
  "destination": "Goa & Konkan Coast",
  "destination_slug": "goa",
  "trip_summary": "An immersive 5-day voyage balancing heritage Latin quarter exploration...",
  "duration_days": 5,
  "traveller_count": 2,
  "traveller_type": "couple",
  "travel_style": "balanced",
  "interests": ["Nature & Scenic", "Local Food & Eats"],
  "budget": {
    "accommodation_inr": 12000,
    "food_inr": 8500,
    "local_transport_inr": 4500,
    "activities_and_entries_inr": 3200,
    "contingency_buffer_inr": 2820,
    "intercity_travel_inr": 0,
    "intercity_included": false,
    "total_estimated_inr": 31020,
    "target_budget_inr": 35000,
    "variance_inr": -3980,
    "status": "under_budget"
  },
  "days": [
    {
      "day_number": 1,
      "theme": "Arrival & Pastel Lanes of Fontainhas",
      "activities": [...]
    }
  ],
  "stays": [...],
  "food_trails": [...],
  "hidden_gems": [...],
  "route_stops": [...],
  "is_demo": false,
  "created_at": "2026-10-27T20:30:00Z",
  "generation_source": "gemini"
}
```
**Indices:**
- `{ "id": 1 }` (unique)
- `{ "created_at": -1 }`
- `{ "destination": 1 }`

### 2. `destinations`
Stores regional tourism and destination benchmarks.
- Indices: `{ "slug": 1 }` (unique), `{ "region": 1 }`, `{ "is_hidden_gem": 1 }`.

### 3. `experiences`
Stores curated workshops, local crafts, and guided treks.
- Indices: `{ "slug": 1 }` (unique), `{ "category": 1 }`.

### 4. `businesses`
Stores local tourism partner onboarding submissions.
- Indices: `{ "email": 1 }`, `{ "status": 1 }`.
