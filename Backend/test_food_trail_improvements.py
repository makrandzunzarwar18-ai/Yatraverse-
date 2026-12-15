"""
Test Suite: Regional Food Trail Verification Across Destinations
Tests dynamic food trail generation, realistic pricing, authentic descriptions,
and destination-aware food spots.
"""

import asyncio
from app.services.food_trail_service import (
    enhance_or_generate_food_trails,
    estimate_realistic_dish_cost,
    generate_dish_description,
    resolve_food_spot,
    is_dish_vegetarian
)
from app.services.destination_grounding import find_destination_doc
from app.services.ai_itinerary_service import ai_itinerary_service
from app.schemas.itinerary import TripPlanRequest


async def run_tests():
    print("=" * 60)
    print("TEST 1: Individual Dish Pricing & Category Logic")
    print("=" * 60)
    test_dishes = [
        ("Vada Pav", "Street snack"),
        ("Bombay Sandwich", "Specialty sandwich"),
        ("Irani Chai and Bun Maska", "Beverage / snack"),
        ("Misal Pav", "Breakfast specialty"),
        ("Pav Bhaji", "Tawa specialty"),
        ("Goan Fish Curry Thali", "Non-veg seafood thali"),
        ("Saoji Chicken", "Spicy non-veg curry"),
        ("Zunka Bhakar", "Rustic veg thali"),
        ("Bebinca Cake", "Regional dessert"),
        ("Thukpa Noodles", "Himalayan noodle soup"),
        ("Butter Tea (Gur Gur)", "Traditional beverage"),
        ("Dal Baati Churma", "Rajasthani thali"),
        ("Chole Bhature", "North Indian breakfast"),
    ]

    for dish, dish_type in test_dishes:
        cost = estimate_realistic_dish_cost(dish)
        is_veg = is_dish_vegetarian(dish)
        desc = generate_dish_description(dish, "Mumbai", "Maharashtra")
        spot = resolve_food_spot("Mumbai", dish)
        print(f"[{'VEG' if is_veg else 'NON-VEG'}] {dish} ({dish_type}): ₹{cost:.0f}")
        print(f"   Spot: {spot}")
        print(f"   Desc: {desc[:80]}...")
        assert cost != 250.0 or "curry" in dish.lower() or "thali" in dish.lower() or "chicken" in dish.lower(), f"Unexpected flat 250 for {dish}"
        assert len(desc) > 30, f"Description too short for {dish}"
        assert "traditional dining houses" not in spot.lower(), f"Generic spot for {dish}"

    print("\n" + "=" * 60)
    print("TEST 2: Destination-Aware Food Trail Generation")
    print("=" * 60)
    destinations_to_test = [
        "mumbai",
        "pune",
        "nashik",
        "delhi",
        "jaipur",
        "goa",
        "ladakh",
        "tadoba"
    ]

    for dest_name in destinations_to_test:
        doc = await find_destination_doc(dest_name)
        trails = enhance_or_generate_food_trails(doc, dest_name)
        print(f"\n--- Destination: {dest_name.upper()} (Found in DB: {bool(doc)}) ---")
        prices = [t["approx_cost_inr"] for t in trails]
        print(f"Dishes ({len(trails)}): {[t['dish_name'] for t in trails]}")
        print(f"Prices: {prices}")
        print(f"Unique price count: {len(set(prices))} / {len(prices)}")
        
        # Verify no flat identical prices
        assert len(set(prices)) > 1, f"All prices are identical for {dest_name}: {prices}"
        assert not any(p == 0 for p in prices), f"Zero price found for {dest_name}"
        
        for t in trails:
            # Verify no generic placeholders
            assert "traditional dining houses in" not in t["location_or_joint"].lower(), f"Generic spot in {dest_name}: {t['location_or_joint']}"
            assert "authentic native specialty celebrating" not in t["description"].lower(), f"Generic description in {dest_name}"
            print(f"  * {t['dish_name']} (~₹{t['approx_cost_inr']:.0f}, {'VEG' if t['is_vegetarian'] else 'NON-VEG'}) -> Spot: {t['location_or_joint']}")

    print("\n" + "=" * 60)
    print("TEST 3: Admin-Added / Custom Unseeded Destination")
    print("=" * 60)
    custom_admin_dest = {
        "name": "Ratnagiri",
        "state": "Maharashtra",
        "local_food_highlights": ["Alphonso Mango Kulfi", "Kombdi Vade", "Sol Kadi", "Ghavane with Chutney"]
    }
    custom_trails = enhance_or_generate_food_trails(custom_admin_dest, "Ratnagiri")
    print(f"Admin destination: Ratnagiri")
    for t in custom_trails:
        print(f"  * {t['dish_name']} (~₹{t['approx_cost_inr']:.0f}, {'VEG' if t['is_vegetarian'] else 'NON-VEG'})")
        print(f"    Spot: {t['location_or_joint']}")
        print(f"    Desc: {t['description']}")
        assert "traditional dining houses in" not in t["location_or_joint"].lower()
        assert "authentic native specialty celebrating" not in t["description"].lower()

    print("\n" + "=" * 60)
    print("TEST 4: Overcoming Flat AI/Gemini Responses")
    print("=" * 60)
    # Simulate Gemini returning flat ₹250 and placeholder locations
    simulated_gemini_raw = [
        {"dish_name": "Vada Pav", "approx_cost_inr": 250.0, "location_or_joint": "Traditional dining houses in Mumbai", "description": "Authentic native specialty celebrating..."},
        {"dish_name": "Bombay Sandwich", "approx_cost_inr": 250.0, "location_or_joint": "Recommended eatery", "description": "Description of ingredients"},
        {"dish_name": "Irani Chai and Bun Maska", "approx_cost_inr": 250.0, "location_or_joint": "Local eatery", "description": ""},
        {"dish_name": "Misal Pav", "approx_cost_inr": 250.0, "location_or_joint": "", "description": "Traditional native dish"}
    ]
    cleaned_trails = enhance_or_generate_food_trails(None, "Mumbai", simulated_gemini_raw)
    cleaned_prices = [t["approx_cost_inr"] for t in cleaned_trails]
    print(f"Simulated raw prices: [250.0, 250.0, 250.0, 250.0]")
    print(f"Fixed enhanced prices: {cleaned_prices}")
    assert len(set(cleaned_prices)) == len(cleaned_prices), "Prices should be unique and differentiated"
    assert all("traditional dining houses" not in t["location_or_joint"].lower() for t in cleaned_trails), "All generic spots should be replaced"
    print("All simulated flat prices and generic spots successfully fixed!")

    print("\n" + "=" * 60)
    print("TEST 5: Full Itinerary Generation Pipeline (ai_itinerary_service)")
    print("=" * 60)
    req = TripPlanRequest(
        destination="Mumbai",
        budget_inr=15000,
        duration_days=3,
        traveller_count=2,
        adults_count=2,
        children_count=0,
        traveller_type="couple",
        travel_style="balanced",
        interests=["Local Food & Eats", "Heritage & Forts"]
    )
    itin = await ai_itinerary_service.generate_itinerary(req)
    print(f"Generated Itinerary for: {itin.destination} ({itin.duration_days} days)")
    print(f"Food trails count: {len(itin.food_trails)}")
    for f in itin.food_trails:
        print(f"  * {f.dish_name} | ~₹{f.approx_cost_inr:.0f} | {'VEG' if f.is_vegetarian else 'NON-VEG'} | Spot: {f.location_or_joint}")
        assert "traditional dining houses" not in f.location_or_joint.lower()
        assert "authentic native specialty celebrating" not in f.description.lower()
        assert f.approx_cost_inr > 0

    print("\nALL 5 TEST SUITES PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(run_tests())
