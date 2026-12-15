import asyncio
import sys
import os
import json
import httpx

backend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "Backend"))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.main import app
from app.database.mongodb import db_manager
from app.services.destination_grounding import find_destination_doc
from app.services.ai_itinerary_service import ai_itinerary_service
from app.schemas.itinerary import TripPlanRequest
from app.core.config import settings

async def run_grounding_tests():
    print("=" * 70)
    print("YATRAVERSE: GLOBAL DESTINATION GROUNDING VERIFICATION SUITE")
    print("=" * 70)

    # 1. Connect MongoDB
    await db_manager.connect()
    assert db_manager.is_connected, "MongoDB must be connected for grounding test."
    print(f"[*] MongoDB Connected: {db_manager.db.name}\n")

    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:

        # ---------------------------------------------------------------------
        # TEST 1: DYNAMIC DESTINATION DOCUMENT RESOLUTION
        # ---------------------------------------------------------------------
        print("--- TEST 1: DYNAMIC DESTINATION RETRIEVAL FROM MONGODB ---")
        test_queries = [
            ("Goa", "goa"),
            ("Goa & Konkan Coast", "goa"),
            ("Spiti Valley Benchmark Test", "spiti-valley-benchmark-test"),
            ("spiti-valley", "spiti-valley-benchmark-test"),
            ("Munnar & Western Ghats", "munnar"),
            ("Chopta Meadows", "chopta"),
            ("Gandikota Gorge", "gandikota"),
            ("Ladakh & Pangong Tso", "ladakh"),
            ("Varanasi", "varanasi"),
            ("Meghalaya & Dawki", "meghalaya"),
            ("Ziro Valley", "ziro-valley")
        ]

        for query, expected_slug in test_queries:
            doc = await find_destination_doc(query)
            assert doc is not None, f"Failed to find destination for query: '{query}'"
            assert doc["slug"] == expected_slug, f"Expected slug '{expected_slug}', got '{doc['slug']}' for query '{query}'"
            print(f"  [PASS] Query: '{query:28}' -> Resolved: '{doc['name']}' (slug: '{doc['slug']}', {len(doc.get('must_visit_attractions', []))} attractions)")

        # ---------------------------------------------------------------------
        # TEST 2: GROUNDING IN EXISTING DESTINATION (SPITI VALLEY)
        # ---------------------------------------------------------------------
        print("\n--- TEST 2: ITINERARY GENERATION GROUNDED IN SPITI VALLEY ---")
        spiti_req = TripPlanRequest(
            destination="Spiti Valley Benchmark Test",
            budget_inr=30000.0,
            duration_days=3,
            traveller_count=2,
            adults_count=2,
            children_count=0,
            infants_count=0,
            traveller_type="couple",
            travel_style="balanced",
            interests=["Adventure & Treks", "Nature & Scenic"]
        )

        spiti_itin = await ai_itinerary_service.generate_itinerary(spiti_req)
        assert spiti_itin.destination_grounded is True, "Itinerary must be flagged as destination_grounded"

        all_activity_titles = [act.title for day in spiti_itin.days for act in day.activities]
        print(f"  Generated {len(all_activity_titles)} activities across {len(spiti_itin.days)} days:")
        for t in all_activity_titles:
            print(f"    - {t}")

        # Assert saved attractions from MongoDB are present
        has_key_gompa = any("Key Gompa" in t or "Key Monastery" in t for t in all_activity_titles)
        has_chandratal = any("Chandratal" in t for t in all_activity_titles)
        assert has_key_gompa, "Must-Visit Attraction 'Key Gompa' from MongoDB was NOT grounded in the itinerary!"
        assert has_chandratal, "Must-Visit Attraction 'Chandratal Lake' from MongoDB was NOT grounded in the itinerary!"
        print(f"  [PASS] Verified MongoDB Must-Visit Attractions ('Key Gompa' & 'Chandratal Lake') are present.")

        # Assert no fake waterfalls / fake ghats
        for t in all_activity_titles:
            assert "waterfall" not in t.lower(), f"Fictional waterfall found in high-altitude cold desert Spiti: '{t}'"
            assert "ghat" not in t.lower(), f"Fictional river ghat found in Spiti: '{t}'"
        print(f"  [PASS] Zero fictional generic attractions (waterfalls/ghats) present in Spiti itinerary.")

        # Assert local food highlights from MongoDB
        food_dishes = [f.dish_name for f in spiti_itin.food_trails]
        print(f"  Food Trails from DB: {food_dishes}")
        assert any("Seabuckthorn" in f or "Thukpa" in f or "Butter Tea" in f for f in food_dishes), "Local food highlights from MongoDB were not used in food trails!"
        print(f"  [PASS] Verified MongoDB Local Food Highlights integrated into food trails.")

        # ---------------------------------------------------------------------
        # TEST 3: GROUNDING IN GOA DESTINATION
        # ---------------------------------------------------------------------
        print("\n--- TEST 3: ITINERARY GENERATION GROUNDED IN GOA ---")
        goa_req = TripPlanRequest(
            destination="Goa & Konkan Coast",
            budget_inr=35000.0,
            duration_days=3,
            traveller_count=2,
            adults_count=2,
            children_count=0,
            infants_count=0,
            traveller_type="couple",
            travel_style="balanced",
            interests=["Heritage & Forts", "Beaches & Coastal"]
        )

        goa_itin = await ai_itinerary_service.generate_itinerary(goa_req)
        assert goa_itin.destination_grounded is True
        goa_activity_titles = [act.title for day in goa_itin.days for act in day.activities]
        print(f"  Goa Activities ({len(goa_activity_titles)} total):")
        for t in goa_activity_titles:
            print(f"    - {t}")

        # Check for Goa's saved Must-Visit Attractions from MongoDB
        # DB has: Cabo de Rama Fort & Cliff, Fontainhas Heritage Quarter, Divar Island Backwaters
        has_cabo = any("Cabo de Rama" in t for t in goa_activity_titles)
        has_fontainhas = any("Fontainhas" in t for t in goa_activity_titles)
        assert has_cabo, "Goa Must-Visit Attraction 'Cabo de Rama Fort & Cliff' missing from itinerary!"
        assert has_fontainhas, "Goa Must-Visit Attraction 'Fontainhas Heritage Quarter' missing from itinerary!"
        print(f"  [PASS] Verified Goa MongoDB Must-Visit Attractions ('Cabo de Rama' & 'Fontainhas') are present.")

        # ---------------------------------------------------------------------
        # TEST 4: DYNAMIC ADMIN ADD DESTINATION INTEGRATION (FUTURE DESTINATION)
        # ---------------------------------------------------------------------
        print("\n--- TEST 4: DYNAMIC GROUNDING FOR A BRAND-NEW ADMIN-ADDED DESTINATION ---")
        
        # 4.1 Login as admin
        admin_login = await client.post("/api/admin/auth/login", json={
            "email": settings.ADMIN_EMAIL,
            "password": settings.ADMIN_PASSWORD
        })
        assert admin_login.status_code == 200
        token = admin_login.json()["access_token"]
        auth_headers = {"Authorization": f"Bearer {token}"}

        # 4.2 Add new destination through Admin API
        temp_admin_slug = "hampi-grounding-test"
        await db_manager.db["destinations"].delete_many({"slug": temp_admin_slug})

        new_dest_payload = {
            "name": "Hampi Heritage Valley",
            "slug": temp_admin_slug,
            "state": "Karnataka",
            "region": "South",
            "tagline": "Boulders, ruined empires, and ancient Vijayanagara temples",
            "description": "UNESCO World Heritage site with 14th-century temple ruins nestled amidst dramatic granite boulder hills along the Tungabhadra river.",
            "hero_image": "https://images.unsplash.com/photo-1600100397608-f010e4228965",
            "gallery_images": ["https://images.unsplash.com/photo-1600100397608-f010e4228965"],
            "starting_budget_inr": 14000.0,
            "recommended_duration_days": 3,
            "best_season": "October to March",
            "categories": ["Heritage & Forts", "Photography"],
            "is_hidden_gem": False,
            "rating": 4.9,
            "reviews_count": 52,
            "highlights": ["Vijayanagara Empire Architecture", "Tungabhadra Coracle Ride", "Matanga Hill Sunrise"],
            "must_visit_attractions": [
                {
                    "name": "Virupaksha Sacred Temple",
                    "description": "7th-century Hindu temple complex still in active worship",
                    "entry_fee_inr": 50.0,
                    "recommended_time": "Morning"
                },
                {
                    "name": "Stone Chariot at Vijaya Vittala Complex",
                    "description": "Iconic carved stone shrine with musical pillars",
                    "entry_fee_inr": 40.0,
                    "recommended_time": "Afternoon"
                },
                {
                    "name": "Hemakuta Hill Sunset Shrines",
                    "description": "Ancient pre-Vijayanagara temples overlooking the panoramic ruins at sunset",
                    "entry_fee_inr": 0.0,
                    "recommended_time": "Evening"
                }
            ],
            "local_food_highlights": ["Badane Ennegai (Stuffed Brinjal)", "Bisi Bele Bath", "Filter Coffee"],
            "hidden_spots": ["Sanapur Lake cliff trail", "Anegundi village weavers"],
            "local_culture_note": "Footwear must be deposited at active sanctums. Maintain peaceful silence during morning aarti.",
            "verified_guides_count": 15
        }

        create_res = await client.post("/api/admin/destinations", json=new_dest_payload, headers=auth_headers)
        assert create_res.status_code == 201, f"Failed to create test destination: {create_res.text}"
        print(f"  [PASS] Created new destination '{new_dest_payload['name']}' in MongoDB via Admin API.")

        # 4.3 Now generate an itinerary for this brand-new destination via Trip Planner API!
        plan_req = {
            "destination": "Hampi Heritage Valley",
            "budget_inr": 20000.0,
            "duration_days": 3,
            "traveller_count": 2,
            "adults_count": 2,
            "children_count": 0,
            "infants_count": 0,
            "traveller_type": "couple",
            "travel_style": "balanced",
            "interests": ["Heritage & Forts"]
        }

        itin_res = await client.post("/api/itineraries/generate", json=plan_req)
        assert itin_res.status_code == 200, f"Itinerary generation failed: {itin_res.text}"
        hampi_itin = itin_res.json()

        print(f"  [PASS] Itinerary generated successfully via /api/itineraries/generate (ID: {hampi_itin['id']})")
        assert hampi_itin["destination_grounded"] is True, "Itinerary should be grounded in MongoDB destination doc"

        hampi_acts = [act["title"] for day in hampi_itin["days"] for act in day["activities"]]
        print(f"  Generated Hampi Activities:")
        for a in hampi_acts:
            print(f"    - {a}")

        # Verify that all 3 saved attractions appear in the generated itinerary!
        assert any("Virupaksha" in a for a in hampi_acts), "Virupaksha Sacred Temple from DB missing from generated itinerary!"
        assert any("Stone Chariot" in a or "Vittala" in a for a in hampi_acts), "Stone Chariot from DB missing from generated itinerary!"
        assert any("Hemakuta" in a for a in hampi_acts), "Hemakuta Hill Sunset Shrines from DB missing from generated itinerary!"
        print(f"  [PASS] 100% of newly added Admin Must-Visit Attractions ('Virupaksha', 'Stone Chariot', 'Hemakuta') are grounded in the itinerary!")

        # Verify food trails used the newly added food highlights
        hampi_foods = [f["dish_name"] for f in hampi_itin["food_trails"]]
        print(f"  Hampi Food Trails: {hampi_foods}")
        assert any("Badane" in f or "Bisi Bele" in f for f in hampi_foods), "Local food highlights from newly added destination missing!"
        print(f"  [PASS] Verified newly added Food Highlights ('Badane Ennegai' / 'Bisi Bele') appear in food trails.")

        # Clean up temporary test destination
        del_res = await client.delete(f"/api/admin/destinations/{temp_admin_slug}", headers=auth_headers)
        assert del_res.status_code == 200
        print(f"  [PASS] Temporary admin test destination cleaned up from database.")

    await db_manager.disconnect()
    print("\n" + "=" * 70)
    print("ALL DESTINATION GROUNDING TESTS PASSED PERFECTLY!")
    print("=" * 70)

if __name__ == "__main__":
    asyncio.run(run_grounding_tests())
