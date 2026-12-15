import asyncio
import sys
import os
import httpx

# Add Backend to path
backend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "Backend"))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.main import app
from app.database.mongodb import db_manager

async def run_e2e_verification():
    print("=" * 70)
    print("YATRAVERSE PHASE 5: ADMIN ADD DESTINATION INTEGRATION VERIFICATION")
    print("=" * 70)

    # 1. Connect MongoDB
    print("\n[STEP 1] Initializing MongoDB connection...")
    await db_manager.connect()
    print(f"  -> MongoDB Connected: {db_manager.is_connected}")
    if db_manager.is_connected and db_manager.db is not None:
        db_name = db_manager.db.name
        init_count = await db_manager.db["destinations"].count_documents({})
        print(f"  -> Database Name: {db_name}")
        print(f"  -> Initial MongoDB Destination Count: {init_count}")
    else:
        init_count = 0
        print("  -> Warning: MongoDB offline, using in-memory mode")

    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:

        # 2. Admin Authentication
        print("\n[STEP 2] Authenticating Administrator at /api/admin/auth/login...")
        login_resp = await client.post("/api/admin/auth/login", json={
            "email": "admin@yatraverse.com",
            "password": "Admin@Yatraverse2026"
        })
        assert login_resp.status_code == 200, f"Login failed: {login_resp.text}"
        login_data = login_resp.json()
        token = login_data["access_token"]
        print(f"  -> HTTP {login_resp.status_code} OK")
        print(f"  -> Logged in as: {login_data['name']} ({login_data['admin_email']})")
        print(f"  -> Role: {login_data['role']}")
        print(f"  -> JWT Token Issued (first 25 chars): {token[:25]}...")

        auth_headers = {"Authorization": f"Bearer {token}"}

        # Clean up test destination if it existed previously
        test_slug = "spiti-valley-benchmark-test"
        if db_manager.is_connected and db_manager.db is not None:
            await db_manager.db["destinations"].delete_many({"slug": test_slug})

        # 3. Initial Dashboard Stats
        print("\n[STEP 3] Fetching initial dashboard stats at /api/admin/dashboard/stats...")
        stats_resp_pre = await client.get("/api/admin/dashboard/stats", headers=auth_headers)
        assert stats_resp_pre.status_code == 200, f"Dashboard stats failed: {stats_resp_pre.text}"
        pre_stats = stats_resp_pre.json()
        pre_total = pre_stats["total_destinations"]
        print(f"  -> Initial Total Destinations in Dashboard: {pre_total}")

        # 4. Create Destination (End-to-End Test Payload)
        print("\n[STEP 4] Submitting New Destination at POST /api/admin/destinations...")
        test_payload = {
            "name": "Spiti Valley Benchmark Test",
            "slug": test_slug,
            "state": "Himachal Pradesh",
            "region": "North",
            "tagline": "The Middle Land Between Tibet and India",
            "description": "Spiti Valley is a cold desert mountain valley located high in the Himalayas in the north-eastern part of the northern Indian state of Himachal Pradesh.",
            "hero_image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
            "gallery_images": [
                "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
                "https://images.unsplash.com/photo-1519681393784-d120267933ba"
            ],
            "starting_budget_inr": 28000.0,
            "recommended_duration_days": 7,
            "best_season": "June to September",
            "categories": ["Adventure & Treks", "Nature & Scenic"],
            "is_hidden_gem": True,
            "rating": 4.9,
            "reviews_count": 84,
            "highlights": [
                "Key Monastery atop a hill",
                "Highest post office in the world at Hikkim",
                "Fossil village of Langza"
            ],
            "must_visit_attractions": [
                {
                    "name": "Key Gompa",
                    "description": "1000-year-old Tibetan Buddhist monastery",
                    "entry_fee_inr": 50,
                    "recommended_time": "Morning"
                },
                {
                    "name": "Chandratal Lake",
                    "description": "Crescent-shaped high altitude lake with crystal turquoise water",
                    "entry_fee_inr": 0,
                    "recommended_time": "Afternoon"
                }
            ],
            "local_food_highlights": ["Spitian Seabuckthorn Tea", "Thukpa", "Butter Tea"],
            "hidden_spots": ["Demul village homestays", "Tashigang viewpoint"],
            "local_culture_note": "Spitian culture closely aligns with Tibetan Buddhism with ancient monastic orders.",
            "verified_guides_count": 12
        }

        create_resp = await client.post("/api/admin/destinations", json=test_payload, headers=auth_headers)
        assert create_resp.status_code == 201, f"Creation failed ({create_resp.status_code}): {create_resp.text}"
        created_data = create_resp.json()
        print(f"  -> HTTP {create_resp.status_code} CREATED")
        print(f"  -> Generated ID: {created_data['id']}")
        print(f"  -> Destination Slug: {created_data['slug']}")
        print(f"  -> Stored Title: {created_data['name']}")
        print(f"  -> Starting Budget: INR {created_data['starting_budget_inr']}")
        print(f"  -> Verified Guides: {created_data['verified_guides_count']}")

        # 5. Verify Direct MongoDB Persistence
        print("\n[STEP 5] Verifying Direct Record in MongoDB Database...")
        if db_manager.is_connected and db_manager.db is not None:
            mongo_doc = await db_manager.db["destinations"].find_one({"slug": test_slug})
            assert mongo_doc is not None, "Record was NOT found in MongoDB destinations collection!"
            print(f"  -> PASS: Document found in MongoDB collection 'destinations'")
            print(f"  -> MongoDB _id: {mongo_doc.get('_id')}")
            print(f"  -> Document ID: {mongo_doc.get('id')}")
            print(f"  -> Name: {mongo_doc.get('name')}")
            print(f"  -> Region: {mongo_doc.get('region')}")
            print(f"  -> Attractions Count: {len(mongo_doc.get('must_visit_attractions', []))}")
        else:
            print("  -> Skipped direct MongoDB check (database offline)")

        # 6. Verify Public Explore Endpoint
        print("\n[STEP 6] Verifying Public Explore Endpoint at GET /api/destinations...")
        explore_resp = await client.get("/api/destinations")
        assert explore_resp.status_code == 200
        explore_destinations = explore_resp.json()
        found_in_explore = any(d["slug"] == test_slug for d in explore_destinations)
        assert found_in_explore, f"Created destination {test_slug} was not returned by /api/destinations"
        print(f"  -> PASS: Destination '{test_slug}' is visible in public Explore catalog ({len(explore_destinations)} total destinations)")

        # 7. Verify Public Destination Details Endpoint
        print(f"\n[STEP 7] Verifying Public Destination Details at GET /api/destinations/{test_slug}...")
        detail_resp = await client.get(f"/api/destinations/{test_slug}")
        assert detail_resp.status_code == 200, f"Failed to retrieve detail: {detail_resp.text}"
        detail_data = detail_resp.json()
        assert detail_data["name"] == test_payload["name"]
        assert detail_data["is_hidden_gem"] is True
        assert len(detail_data["must_visit_attractions"]) == 2
        print(f"  -> PASS: Destination detail page data retrieved successfully")
        print(f"  -> Title: {detail_data['name']}")
        print(f"  -> Tagline: {detail_data['tagline']}")
        print(f"  -> Highlights: {', '.join(detail_data['highlights'])}")

        # 8. Verify Updated Dashboard Stats
        print("\n[STEP 8] Verifying Updated Dashboard Stats at GET /api/admin/dashboard/stats...")
        stats_resp_post = await client.get("/api/admin/dashboard/stats", headers=auth_headers)
        assert stats_resp_post.status_code == 200
        post_stats = stats_resp_post.json()
        post_total = post_stats["total_destinations"]
        print(f"  -> Previous count: {pre_total} | New count: {post_total}")
        assert post_total == pre_total + 1, f"Expected {pre_total + 1}, got {post_total}"
        print(f"  -> PASS: Dashboard stats accurately incremented")

        # 9. Edge Case Testing
        print("\n[STEP 9] Running Regression and Edge Case Test Suite...")

        # Edge Case A: Duplicate Slug (HTTP 409)
        print("  [Edge Case A] Duplicate Slug Submission...")
        dup_resp = await client.post("/api/admin/destinations", json=test_payload, headers=auth_headers)
        assert dup_resp.status_code == 409, f"Expected 409, got {dup_resp.status_code}"
        dup_err = dup_resp.json()
        print(f"    -> Status: {dup_resp.status_code} CONFLICT")
        print(f"    -> Error Message: {dup_err.get('detail')}")
        assert "already exists" in dup_err.get("detail", "").lower()
        print("    -> PASS: Duplicate slug rejected with HTTP 409")

        # Edge Case B: Missing/Invalid Fields (HTTP 422)
        print("  [Edge Case B] Missing Required Field Submission...")
        invalid_payload = {
            "name": "X",  # min_length is 2
            "state": "",   # min_length is 2
            "starting_budget_inr": -500  # gt 0
        }
        val_resp = await client.post("/api/admin/destinations", json=invalid_payload, headers=auth_headers)
        assert val_resp.status_code == 422, f"Expected 422, got {val_resp.status_code}"
        val_err = val_resp.json()
        print(f"    -> Status: {val_resp.status_code} UNPROCESSABLE ENTITY")
        print(f"    -> Validation Details: {val_err.get('detail')}")
        print("    -> PASS: Schema validation caught invalid data with HTTP 422")

        # Edge Case C: Missing Authentication Token (HTTP 401)
        print("  [Edge Case C] Unauthenticated Request...")
        unauth_resp = await client.post("/api/admin/destinations", json=test_payload)
        assert unauth_resp.status_code == 401, f"Expected 401, got {unauth_resp.status_code}"
        print(f"    -> Status: {unauth_resp.status_code} UNAUTHORIZED")
        print(f"    -> Error Message: {unauth_resp.json().get('detail')}")
        print("    -> PASS: Request without token rejected with HTTP 401")

        # Edge Case D: Expired / Forged Token (HTTP 403)
        print("  [Edge Case D] Forged / Invalid Token...")
        bad_headers = {"Authorization": "Bearer forged-or-tampered-token"}
        forbidden_resp = await client.post("/api/admin/destinations", json=test_payload, headers=bad_headers)
        assert forbidden_resp.status_code == 403, f"Expected 403, got {forbidden_resp.status_code}"
        print(f"    -> Status: {forbidden_resp.status_code} FORBIDDEN")
        print(f"    -> Error Message: {forbidden_resp.json().get('detail')}")
        print("    -> PASS: Forged token rejected with HTTP 403")

        # Edge Case E: Existing destinations integrity
        print("  [Edge Case E] Existing Catalog Integrity...")
        seed_check = await client.get("/api/destinations/ladakh")
        assert seed_check.status_code == 200
        ladakh = seed_check.json()
        assert ladakh["name"] == "Ladakh"
        print(f"    -> Checked 'ladakh': intact ({ladakh['name']}, {ladakh['state']})")
        print("    -> PASS: Seed / existing destinations undamaged")

        # 10. Clean up test record from database
        print("\n[STEP 10] Cleaning up temporary test record...")
        if db_manager.is_connected and db_manager.db is not None:
            del_res = await db_manager.db["destinations"].delete_one({"slug": test_slug})
            print(f"  -> Deleted from MongoDB: {del_res.deleted_count} document(s)")
        await db_manager.disconnect()
        print("  -> MongoDB disconnected cleanly.")

        print("\n" + "=" * 70)
        print("ALL TESTS PASSED SUCCESSFULLY! INTEGRATION FULLY VERIFIED.")
        print("=" * 70)

if __name__ == "__main__":
    asyncio.run(run_e2e_verification())
