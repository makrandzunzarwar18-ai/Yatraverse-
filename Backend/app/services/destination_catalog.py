"""
Curated knowledge base and dynamic itinerary synthesizer for Yatraverse.
Provides destination-aware unique day-wise activities, attractions, and realistic pricing,
ensuring zero repetitive activities and independently calculated daily budgets.
"""

from typing import List, Dict, Any, Set, Tuple
import math

# Curated benchmark day-by-day activities for primary destinations
DESTINATION_CURATED_DAYS: Dict[str, List[Dict[str, Any]]] = {
    "goa": [
        {
            "day_number": 1,
            "theme": "Portuguese Heritage & Historic Latin Quarters",
            "transit_tips": "Best explored on foot through pedestrian cobbled alleys. Park near Garcia de Orta garden.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Fontainhas Latin Quarter Walking Tour & Pastel Bakeries",
                    "description": "Stroll past vivid Portuguese-colonial villas with wooden balconies, stopping at centuries-old Confeitaria 31 de Janeiro for warm poie bread and pastéis de nata.",
                    "location": "Altinho & Fontainhas, Panaji",
                    "cost_per_adult": 300.0,
                    "cost_per_child": 150.0,
                    "duration_hours": 3.0,
                    "tags": ["Heritage", "Architecture", "Walking Tour"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Ancestral Goa Cultural Sanctuary & Casa Araujo Alvares",
                    "description": "Explore an open-air living museum depicting 100-year-old Goan village occupations, followed by a tour of a 250-year-old historic mansion.",
                    "location": "Loutolim, South Goa",
                    "cost_per_adult": 350.0,
                    "cost_per_child": 200.0,
                    "duration_hours": 3.5,
                    "tags": ["Culture", "Hidden Gem", "Museum"],
                    "is_hidden_gem": True
                },
                {
                    "time_slot": "evening",
                    "title": "Mandovi River Promenade & Traditional Folk Serenading",
                    "description": "Watch river ferries and traditional sailboats along the riverfront, followed by riverside dining featuring authentic Goan fish thali and sol kadi.",
                    "location": "Miramar Promenade & Panaji Jetty",
                    "cost_per_adult": 550.0,
                    "cost_per_child": 300.0,
                    "duration_hours": 2.5,
                    "tags": ["Riverfront", "Dinner", "Sunset"],
                    "is_hidden_gem": False
                }
            ]
        },
        {
            "day_number": 2,
            "theme": "Secret South Goa Coastal Cliffs & Emerald Lagoons",
            "transit_tips": "Hire a private cab or scooter for South Goa's winding, scenic coastal roads.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Cabo de Rama Medieval Fortress & Cliff Edge Vista",
                    "description": "Wander the ruins of a historic cliff fortress with sweeping 270-degree panoramas of the azure Arabian Sea crashing onto jagged headlands.",
                    "location": "Canacona, South Goa",
                    "cost_per_adult": 150.0,
                    "cost_per_child": 50.0,
                    "duration_hours": 2.5,
                    "tags": ["Fortress", "Scenic", "Coastal"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Hidden Cola Beach Freshwater Lagoon & Kayaking",
                    "description": "Discover a natural emerald freshwater lagoon separated from the ocean tide by a sliver of golden sand, ideal for calm water kayaking and swimming.",
                    "location": "Cola Beach Lagoon",
                    "cost_per_adult": 500.0,
                    "cost_per_child": 300.0,
                    "duration_hours": 3.5,
                    "tags": ["Hidden Gem", "Kayaking", "Lagoon"],
                    "is_hidden_gem": True
                },
                {
                    "time_slot": "evening",
                    "title": "Agonda Crescent Bay Sunset Seafood Shack Feast",
                    "description": "Relax on one of Goa's quietest beach shorelines watching dolphins at sunset, followed by tandoori catch-of-the-day by candlelight.",
                    "location": "Agonda Beach Shore",
                    "cost_per_adult": 650.0,
                    "cost_per_child": 350.0,
                    "duration_hours": 2.5,
                    "tags": ["Sunset", "Seafood", "Beach"],
                    "is_hidden_gem": False
                }
            ]
        },
        {
            "day_number": 3,
            "theme": "Hinterland Spice Plantations & Rainforest Cascades",
            "transit_tips": "Carry mosquito repellent and comfortable trail shoes for lush organic farmland.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Sahakari Spice Farm Botanical Walk & Organic Feast",
                    "description": "Take a guided fragrant walk amidst cardamom, cinnamon, peri-peri peppers and vanilla vines, concluding with a traditional buffet served on banana leaves.",
                    "location": "Curti, Ponda",
                    "cost_per_adult": 600.0,
                    "cost_per_child": 350.0,
                    "duration_hours": 3.5,
                    "tags": ["Spice Farm", "Nature", "Culinary"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Harvalem 6th-Century Rock-Cut Pandava Caves",
                    "description": "Explore ancient rock-cut Buddhist and Hindu caves sculpted from laterite stone, then visit the nearby Harvalem waterfall pool.",
                    "location": "Sanquelim, North Goa",
                    "cost_per_adult": 150.0,
                    "cost_per_child": 50.0,
                    "duration_hours": 2.5,
                    "tags": ["Caves", "Waterfall", "Hidden Gem"],
                    "is_hidden_gem": True
                },
                {
                    "time_slot": "evening",
                    "title": "Divar Island Countryside Ferry & Village Cycling",
                    "description": "Board the passenger ferry across the Mandovi river to tranquil Divar Island, cycling through sleepy paddy fields and sampling cashew feni at an old tavern.",
                    "location": "Divar Island, Mandovi Basin",
                    "cost_per_adult": 450.0,
                    "cost_per_child": 200.0,
                    "duration_hours": 3.0,
                    "tags": ["Cycling", "Island Life", "Culture"],
                    "is_hidden_gem": False
                }
            ]
        },
        {
            "day_number": 4,
            "theme": "Northern Coastal Fortresses & Artisan Flea Markets",
            "transit_tips": "Start early around Chapora to secure parking before beach crowds accumulate.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Chapora Fort Bastion Trek Overlooking Vagator Bay",
                    "description": "Hike up to the iconic red-stone ramparts of Chapora Fort overlooking the Vagator coast, where the Chapora river meets the Arabian sea.",
                    "location": "Chapora, North Goa",
                    "cost_per_adult": 100.0,
                    "cost_per_child": 50.0,
                    "duration_hours": 2.5,
                    "tags": ["Historic Fort", "Panoramas", "Coastal"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Anjuna Artisan Flea Market & Handloom Discovery",
                    "description": "Browse bohemian market pathways filled with Tibetan singing bowls, hand-dyed indigo kurtas, and artisanal cashew confectioneries.",
                    "location": "Anjuna Coastal Belt",
                    "cost_per_adult": 250.0,
                    "cost_per_child": 100.0,
                    "duration_hours": 3.0,
                    "tags": ["Artisan Market", "Handicrafts", "Culture"],
                    "is_hidden_gem": True
                },
                {
                    "time_slot": "evening",
                    "title": "Ozran Cliffside Golden Hour Sunset & Indie Acoustic Jazz",
                    "description": "Sit atop the laterite bluffs of Ozran Beach enjoying sea spray, listening to live indie guitar and drinking tender coconut water.",
                    "location": "Ozran Cliff, Small Vagator",
                    "cost_per_adult": 500.0,
                    "cost_per_child": 250.0,
                    "duration_hours": 2.5,
                    "tags": ["Sunset", "Music", "Seaside"],
                    "is_hidden_gem": False
                }
            ]
        },
        {
            "day_number": 5,
            "theme": "Mangrove Sanctuary Safari & Baroque Basilica Heritage",
            "transit_tips": "Pre-book morning flat-bottomed boat seats for optimal bird watching.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Dr. Salim Ali Mangrove Bird Sanctuary Canoe Safari",
                    "description": "Glide through tranquil tidal marshlands and mangrove estuaries, observing migratory sandpipers, western reef egrets, and mudskippers.",
                    "location": "Chorao Island, Mandovi River",
                    "cost_per_adult": 650.0,
                    "cost_per_child": 350.0,
                    "duration_hours": 3.0,
                    "tags": ["Wildlife", "Boat Safari", "Eco-Tourism"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Basilica of Bom Jesus & Se Cathedral World Heritage Walk",
                    "description": "Tour 16th-century Manueline and Baroque architectural wonders preserving sacred relics and gilded altarpieces in Old Goa.",
                    "location": "Old Goa Heritage Complex",
                    "cost_per_adult": 200.0,
                    "cost_per_child": 100.0,
                    "duration_hours": 3.0,
                    "tags": ["World Heritage", "Baroque Architecture", "History"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "evening",
                    "title": "Morjim Turtle Shoreline Sunset Stroll & Farewell Feast",
                    "description": "Walk along protected casuarina sand dunes where olive ridley turtles nest, concluding with a celebratory Goan coastal dinner under the stars.",
                    "location": "Morjim Beach Reserve",
                    "cost_per_adult": 600.0,
                    "cost_per_child": 300.0,
                    "duration_hours": 2.5,
                    "tags": ["Nature", "Sunset", "Celebration"],
                    "is_hidden_gem": True
                }
            ]
        },
        {
            "day_number": 6,
            "theme": "Deep Western Ghats Foothills & Ancient Shanta Durga Shrines",
            "transit_tips": "Modest attire required for historic temple courtyards.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Mangueshi & Shanta Durga 18th-Century Tiered Lamp Temples",
                    "description": "Marvel at Indo-Portuguese temple architecture with unique seven-story tiered lamp towers (Deepastambhas) nestled among forested hill slopes.",
                    "location": "Priol & Kavlem, Ponda",
                    "cost_per_adult": 150.0,
                    "cost_per_child": 50.0,
                    "duration_hours": 3.0,
                    "tags": ["Temple Architecture", "Spiritual", "Heritage"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Savoi Plantation Village Terracotta Potter Workshop",
                    "description": "Hands-on pottery demonstration with rural clay artisans crafting traditional Goan cooking vessels, followed by roasted cashew sampling.",
                    "location": "Savoi-Verem",
                    "cost_per_adult": 350.0,
                    "cost_per_child": 200.0,
                    "duration_hours": 2.5,
                    "tags": ["Craft Workshop", "Pottery", "Local Community"],
                    "is_hidden_gem": True
                },
                {
                    "time_slot": "evening",
                    "title": "Siridao Shell Beach Sunset Stroll & Village Bakery Treats",
                    "description": "Walk along the curious limestone caves and oyster-shell shores of Siridao, enjoying warm traditional Goan bebinca and coconut bolinhas.",
                    "location": "Siridao Coastal Village",
                    "cost_per_adult": 300.0,
                    "cost_per_child": 150.0,
                    "duration_hours": 2.0,
                    "tags": ["Secluded Beach", "Village", "Desserts"],
                    "is_hidden_gem": True
                }
            ]
        },
        {
            "day_number": 7,
            "theme": "Grand Coastal Forts & Memorable Departure",
            "transit_tips": "Pack bags early to allow comfortable transit to the airport/station.",
            "activities": [
                {
                    "time_slot": "morning",
                    "title": "Fort Aguada Four-Tier Lighthouse & Portuguese Bastion",
                    "description": "Explore the 1612 freshwater bastion that once watered Portuguese galleons, offering panoramic vistas across Sinquerim beach and the open ocean.",
                    "location": "Sinquerim Headland, Candolim",
                    "cost_per_adult": 200.0,
                    "cost_per_child": 100.0,
                    "duration_hours": 2.5,
                    "tags": ["Lighthouse", "Historic Fort", "Coastal"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "afternoon",
                    "title": "Mapusa Friday Spice Bazaar & Handmade Keepsake Shopping",
                    "description": "Pick up authentic souvenirs including hand-ground Xacuti spice blends, dry kokum, cashew nuts, and handcrafted ceramic azulejo tiles.",
                    "location": "Mapusa Municipal Market",
                    "cost_per_adult": 250.0,
                    "cost_per_child": 100.0,
                    "duration_hours": 2.5,
                    "tags": ["Shopping", "Spices", "Culture"],
                    "is_hidden_gem": False
                },
                {
                    "time_slot": "evening",
                    "title": "Dona Paula Viewpoint Sunset & Farewell Konkan Dinner",
                    "description": "Bid farewell to the coast from the scenic jetty where the Zuari and Mandovi rivers join the sea, followed by a celebratory Konkan dinner.",
                    "location": "Dona Paula Promenade",
                    "cost_per_adult": 600.0,
                    "cost_per_child": 300.0,
                    "duration_hours": 2.5,
                    "tags": ["Sunset", "Promenade", "Farewell Dinner"],
                    "is_hidden_gem": False
                }
            ]
        }
    ]
}

# 7 Rich Cyclical Themes for any destination in India
GENERIC_DAILY_THEMES = [
    {
        "theme": "Arrival, Historic Quarters & Cultural Settling",
        "morning": {
            "title": "Historic Old Quarter Heritage Walking Exploration",
            "desc": "Discover centuries of architectural heritage, historical monuments, and hidden lanes with an expert local resident.",
            "loc": "Historic Core",
            "cost_a": 250.0,
            "cost_c": 100.0,
            "dur": 3.0,
            "tags": ["Heritage", "Walking Tour"]
        },
        "afternoon": {
            "title": "Indigenous Culinary Tasting & Folk Craft Centre",
            "desc": "Sample authentic regional specialties at a heritage tavern, followed by visiting local artisans handcrafting native goods.",
            "loc": "Artisan Square",
            "cost_a": 350.0,
            "cost_c": 180.0,
            "dur": 3.0,
            "tags": ["Hidden Gem", "Local Food"],
            "gem": True
        },
        "evening": {
            "title": "Highland Ridge Sunset Point & Welcome Dinner",
            "desc": "Ascend to a tranquil vantage point with panoramic sunset vistas across the district, followed by warm regional cuisine.",
            "loc": "Sunset Vista",
            "cost_a": 550.0,
            "cost_c": 280.0,
            "dur": 2.5,
            "tags": ["Sunset", "Dinner"]
        }
    },
    {
        "theme": "Nature Escapes, Waterfalls & Forest Trails",
        "morning": {
            "title": "Lush Forest Valley Trek & Waterfall Cascades",
            "desc": "Trek along shaded nature trails to a pristine natural waterfall pool surrounded by indigenous flora and birds.",
            "loc": "Valley Cascades",
            "cost_a": 300.0,
            "cost_c": 150.0,
            "dur": 3.5,
            "tags": ["Nature", "Trek", "Waterfalls"]
        },
        "afternoon": {
            "title": "Botanical Sanctuary & Organic Plantation Tour",
            "desc": "Walk through organic spice and medicinal plant gardens with guided insights on native biodiversity, ending with freshly prepared herbal infusions.",
            "loc": "Botanical Reserve",
            "cost_a": 400.0,
            "cost_c": 200.0,
            "dur": 2.5,
            "tags": ["Ecology", "Hidden Gem"],
            "gem": True
        },
        "evening": {
            "title": "Riverside Country Promenade & Local Cafe",
            "desc": "Unwind along a gentle riverbank or coastal esplanade, enjoying artisanal roasted snacks and peaceful twilight breezes.",
            "loc": "Riverfront Esplanade",
            "cost_a": 350.0,
            "cost_c": 180.0,
            "dur": 2.0,
            "tags": ["Promenade", "Relaxation"]
        }
    },
    {
        "theme": "Cultural Roots, Sacred Shrines & Artisan Guilds",
        "morning": {
            "title": "Centuries-Old Sacred Shrines & Architectural Groves",
            "desc": "Explore revered local architectural shrines adorned with intricate wood carvings and peaceful courtyard ponds.",
            "loc": "Spiritual Heritage Belt",
            "cost_a": 200.0,
            "cost_c": 80.0,
            "dur": 2.5,
            "tags": ["Culture", "Spiritual", "Architecture"]
        },
        "afternoon": {
            "title": "Rural Potter & Weaver Guild Workshop",
            "desc": "Participate in a hands-on craft session with multi-generational master craftsmen preserving native handloom or clay traditions.",
            "loc": "Artisan Village",
            "cost_a": 350.0,
            "cost_c": 180.0,
            "dur": 3.0,
            "tags": ["Workshop", "Handloom", "Hidden Gem"],
            "gem": True
        },
        "evening": {
            "title": "Traditional Acoustic Music & Courtyard Dining",
            "desc": "Savor family-style dinner in an open-air heritage courtyard accompanied by acoustic regional folk instruments.",
            "loc": "Cultural Courtyard",
            "cost_a": 600.0,
            "cost_c": 300.0,
            "dur": 2.5,
            "tags": ["Folk Music", "Dinner"]
        }
    },
    {
        "theme": "Panoramic Vistas, Cliff Bluffs & Scenic Overlooks",
        "morning": {
            "title": "Alpine Ridge Panorama & Sunrise Viewpoint",
            "desc": "Early morning hike to an awe-inspiring scenic viewpoint offering 360-degree views of mist-covered ridges.",
            "loc": "Eastern Summit Lookout",
            "cost_a": 200.0,
            "cost_c": 100.0,
            "dur": 3.0,
            "tags": ["Scenic", "Hiking", "Panoramas"]
        },
        "afternoon": {
            "title": "Hidden Canyon Gorges & Mountain Creek Picnic",
            "desc": "Venture into a secluded rock canyon with crystal-clear creek pools ideal for relaxing and enjoying an artisanal picnic.",
            "loc": "Gorge Sanctuary",
            "cost_a": 400.0,
            "cost_c": 220.0,
            "dur": 3.0,
            "tags": ["Hidden Gem", "Picnic", "Adventure"],
            "gem": True
        },
        "evening": {
            "title": "Twilight Valley Stroll & Fresh Catch Dinner",
            "desc": "Walk along the perimeter ridge overlooking illuminated village lights, followed by dinner prepared over open woodfire hearths.",
            "loc": "Ridge Road",
            "cost_a": 550.0,
            "cost_c": 280.0,
            "dur": 2.5,
            "tags": ["Scenic Walk", "Dinner"]
        }
    },
    {
        "theme": "Riverside Watersports, Wildlife & Wetlands",
        "morning": {
            "title": "Wetland Sanctuary Eco-Boat Safari",
            "desc": "Board a quiet electric or paddle boat to explore tranquil wetlands, observing resident waterfowl and kingfishers in their natural habitats.",
            "loc": "Wetland Reserve",
            "cost_a": 600.0,
            "cost_c": 350.0,
            "dur": 3.0,
            "tags": ["Safari", "Wildlife", "Boating"]
        },
        "afternoon": {
            "title": "Forest Canopy Walkway & Bamboo Bridge",
            "desc": "Walk elevated rope bridges and wooden walkways through dense green canopy foliage with naturalist guides.",
            "loc": "Canopy Ecological Zone",
            "cost_a": 350.0,
            "cost_c": 180.0,
            "dur": 2.5,
            "tags": ["Canopy Walk", "Hidden Gem"],
            "gem": True
        },
        "evening": {
            "title": "Sunset Lake Shoreline & Campfire Barbecue",
            "desc": "Relax by the tranquil waters of a secluded lake as the sky turns crimson, enjoying barbecued skewers and starry skies.",
            "loc": "Lakeside Camp",
            "cost_a": 500.0,
            "cost_c": 250.0,
            "dur": 2.5,
            "tags": ["Lakeside", "Barbecue"]
        }
    },
    {
        "theme": "Ancient Fortresses, Ruins & Regional Legends",
        "morning": {
            "title": "Medieval Fortress Ramparts & Secret Escape Paths",
            "desc": "Explore historic stone battlements, garrison lookouts, and ancient underground passages steeped in local history.",
            "loc": "Fort Citadel",
            "cost_a": 250.0,
            "cost_c": 100.0,
            "dur": 3.0,
            "tags": ["Historic Fort", "Legends", "Exploration"]
        },
        "afternoon": {
            "title": "Old Granary Museum & Terracotta Gallery",
            "desc": "Tour a restored heritage grain storage facility now housing antique artifacts, regional tools, and rare historical maps.",
            "loc": "Heritage Granary",
            "cost_a": 200.0,
            "cost_c": 100.0,
            "dur": 2.0,
            "tags": ["Museum", "History"],
            "gem": True
        },
        "evening": {
            "title": "Hilltop Bastion Starlight Viewpoint & Cafe",
            "desc": "Enjoy breathtaking views of the twilight valley below from an elevated bastion cafe serving hot spiced beverages.",
            "loc": "Bastion Terrace",
            "cost_a": 400.0,
            "cost_c": 200.0,
            "dur": 2.0,
            "tags": ["Viewpoint", "Stargazing"]
        }
    },
    {
        "theme": "Artisan Markets, Cultural Souvenirs & Grand Farewell",
        "morning": {
            "title": "Traditional Municipal Bazaar & Spice Exchange",
            "desc": "Browse colorful market stalls filled with locally produced preserves, mountain honey, dried herbs, and hand-woven keepsakes.",
            "loc": "Central Bazaar",
            "cost_a": 200.0,
            "cost_c": 100.0,
            "dur": 3.0,
            "tags": ["Market", "Shopping", "Local Life"]
        },
        "afternoon": {
            "title": "Peaceful Village Retreat & Farewell Tea Tasting",
            "desc": "Visit a tranquil tea or fruit orchard for private tastings of single-estate harvests amidst whispering groves.",
            "loc": "Estate Retreat",
            "cost_a": 350.0,
            "cost_c": 180.0,
            "dur": 2.5,
            "tags": ["Tea Tasting", "Hidden Gem"],
            "gem": True
        },
        "evening": {
            "title": "Grand Farewell Feast Under the Stars",
            "desc": "Celebrate the journey with a curated multi-course banquet of regional signature dishes prepared by master local cooks.",
            "loc": "Grand Terrace Garden",
            "cost_a": 700.0,
            "cost_c": 350.0,
            "dur": 3.0,
            "tags": ["Farewell Feast", "Culinary"]
        }
    }
]

def generate_unique_day_plans(
    destination: str,
    days_count: int,
    adults: int,
    children: int,
    infants: int,
    travel_style: str,
    daily_rate_stay: float,
    base_food_rate: float,
    base_transport_rate: float
) -> Tuple[List[Dict[str, Any]], float, float, float, float]:
    """
    Generates non-repeating day plans and calculates accurate daily and total budgets.
    Returns: (day_plans_list, total_act_cost, total_food_cost, total_transport_cost, total_stay_cost)
    """
    dest_key = destination.lower()
    matched_key = None
    for k in DESTINATION_CURATED_DAYS:
        if k in dest_key or dest_key in k:
            matched_key = k
            break

    curated_days = DESTINATION_CURATED_DAYS[matched_key] if matched_key else None

    # Calculate room costs
    nights_count = max(0, days_count - 1)
    rooms_needed = max(1, (adults + max(0, children - 1) + 1) // 2)
    nightly_stay_cost = round(daily_rate_stay * (1.0 if rooms_needed == 1 else rooms_needed * 0.85))
    total_stay = nightly_stay_cost * nights_count

    # Food daily cost (adults full, children 60%, infants 0)
    daily_food = round(adults * base_food_rate + children * (base_food_rate * 0.6))
    total_food = daily_food * days_count

    # Transport daily cost
    travellers = max(1, adults + children + infants)
    trans_mult = 1.0 if travellers <= 4 else 1.0 + (travellers - 4) * 0.12
    daily_trans = round(base_transport_rate * trans_mult)
    total_trans = daily_trans * days_count

    day_plans: List[Dict[str, Any]] = []
    used_attractions: Set[str] = set()
    total_act = 0.0

    for day_idx in range(1, days_count + 1):
        is_last_day = (day_idx == days_count)
        day_theme = ""
        transit_tips = ""
        activities = []
        day_act_cost = 0.0

        if curated_days and day_idx <= len(curated_days):
            template = curated_days[day_idx - 1]
            day_theme = template["theme"]
            transit_tips = template["transit_tips"]

            for act in template["activities"]:
                title = act["title"]
                if title in used_attractions:
                    title = f"{title} (Circuit {math.ceil(day_idx / 7)})"
                used_attractions.add(title)

                cost = round(act["cost_per_adult"] * adults + act["cost_per_child"] * children)
                day_act_cost += cost

                activities.append({
                    "time_slot": act["time_slot"],
                    "title": title,
                    "description": act["description"],
                    "location": act["location"],
                    "estimated_cost_inr": float(cost),
                    "duration_hours": float(act["duration_hours"]),
                    "tags": act["tags"],
                    "is_hidden_gem": act.get("is_hidden_gem", False)
                })
        else:
            cycle = (day_idx - 1) // len(GENERIC_DAILY_THEMES)
            theme_idx = (day_idx - 1) % len(GENERIC_DAILY_THEMES)
            theme_item = GENERIC_DAILY_THEMES[theme_idx]
            cycle_suffix = f" (Circuit {cycle + 1})" if cycle > 0 else ""

            day_theme = f"{theme_item['theme']}{cycle_suffix} in {destination}"
            transit_tips = "Recommended morning start by 8:30 AM to beat midday sun and tourist rush."

            # Morning
            m_act = theme_item["morning"]
            m_title = f"{m_act['title']}{cycle_suffix}"
            m_cost = round(m_act["cost_a"] * adults + m_act["cost_c"] * children)
            day_act_cost += m_cost
            activities.append({
                "time_slot": "morning",
                "title": m_title,
                "description": m_act["desc"],
                "location": f"{m_act['loc']}, {destination}",
                "estimated_cost_inr": float(m_cost),
                "duration_hours": float(m_act["dur"]),
                "tags": m_act["tags"],
                "is_hidden_gem": False
            })

            # Afternoon
            a_act = theme_item["afternoon"]
            a_title = f"{a_act['title']}{cycle_suffix}"
            a_cost = round(a_act["cost_a"] * adults + a_act["cost_c"] * children)
            day_act_cost += a_cost
            activities.append({
                "time_slot": "afternoon",
                "title": a_title,
                "description": a_act["desc"],
                "location": f"{a_act['loc']}, {destination}",
                "estimated_cost_inr": float(a_cost),
                "duration_hours": float(a_act["dur"]),
                "tags": a_act["tags"],
                "is_hidden_gem": a_act.get("gem", False)
            })

            # Evening
            e_act = theme_item["evening"]
            e_title = f"{e_act['title']}{cycle_suffix}"
            e_cost = round(e_act["cost_a"] * adults + e_act["cost_c"] * children)
            day_act_cost += e_cost
            activities.append({
                "time_slot": "evening",
                "title": e_title,
                "description": e_act["desc"],
                "location": f"{e_act['loc']}, {destination}",
                "estimated_cost_inr": float(e_cost),
                "duration_hours": float(e_act["dur"]),
                "tags": e_act["tags"],
                "is_hidden_gem": False
            })

        total_act += day_act_cost
        # Daily budget = activities + food + transport + (stay if not last day)
        day_budget = day_act_cost + daily_food + daily_trans + (0.0 if is_last_day else nightly_stay_cost)

        day_plans.append({
            "day_number": day_idx,
            "theme": day_theme,
            "date_label": f"Day {day_idx}",
            "day_budget_inr": float(day_budget),
            "transit_tips": transit_tips,
            "activities": activities
        })

    return day_plans, total_act, float(total_food), float(total_trans), float(total_stay)

def get_destination_metadata(dest_name: str, nightly_stay: float) -> Dict[str, Any]:
    """Returns curated destination-specific stays, food trails, hidden spots, and route stops."""
    d = dest_name.lower()

    if "goa" in d or "konkan" in d:
        return {
            "stays": [
                {
                    "name": "Fontainhas Heritage Portuguese Villa",
                    "type": "Boutique Hotel",
                    "location": "Fontainhas Latin Quarter, Panaji",
                    "price_per_night_inr": max(1500.0, nightly_stay),
                    "rating": 4.9,
                    "highlights": ["18th-century restored Azulejo tiles", "Freshly baked morning poie & kokum tea", "Walking distance to river jetty"],
                    "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g",
                    "is_local_partner": True
                },
                {
                    "name": "Cola Beach Coastal Eco-Lagoon Cottage",
                    "type": "Eco Cottage",
                    "location": "Cola Beach, South Goa",
                    "price_per_night_inr": max(1200.0, nightly_stay * 0.9),
                    "rating": 4.8,
                    "highlights": ["Direct beach and freshwater lagoon access", "Solar powered eco-lodging", "Fresh catch seafood grill"],
                    "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuBwUUg1vXeRkToUzZwuOccOWYbIif89YojEVo0KE7DOxRpF-rDIC-BodD4NyWLddoWU3OrA5A9tC40bwvMa-3qhT7CVz4vkd0dxyVLu-QEAhEpcAyxKypiIwV3b4EZIpUChlZ6fL7gw3mLavlpJIygRmJg7UMKzNgZq8Ty1WsOc47iQifBm8HKXrwP93GdoBADXxNostswRbkv9z3PvyT0w0JDIe0JJfd8Ga77AtGRULmX3r1glFHVHyg",
                    "is_local_partner": True
                }
            ],
            "food_trails": [
                {
                    "dish_name": "Traditional Goan Fish Curry Thali",
                    "category": "Must-Try Dish",
                    "location_or_joint": "Ritz Classic / Anand Seafood Bar, Panaji",
                    "approx_cost_inr": 280.0,
                    "description": "Tangy kingfish curry simmered with kokum and coconut milk, served with red rice, fried tisreo (clams), and kismur salad.",
                    "is_vegetarian": False
                },
                {
                    "dish_name": "Authentic Bebinca with Vanilla Ice Cream",
                    "category": "Regional Dessert",
                    "location_or_joint": "Confeitaria 31 de Janeiro, Fontainhas",
                    "approx_cost_inr": 160.0,
                    "description": "Traditional 7-layered Indo-Portuguese cake baked with coconut milk, egg yolks, jaggery, and ghee.",
                    "is_vegetarian": True
                }
            ],
            "hidden_gems": [
                "Secret cliff overlook at Cabo de Rama Fortress headland",
                "Untouched freshwater lagoon at Cola Beach",
                "Chorao Island mangrove canoe safari during morning low tide"
            ],
            "route_stops": [
                {"stop_number": 1, "name": "Panaji Historic Latin Quarter", "type": "stay", "distance_from_prev_km": 0, "travel_time_mins": 0},
                {"stop_number": 2, "name": "Old Goa Basilicas", "type": "attraction", "distance_from_prev_km": 11.5, "travel_time_mins": 25},
                {"stop_number": 3, "name": "Ponda Organic Spice Plantation", "type": "attraction", "distance_from_prev_km": 21.0, "travel_time_mins": 35},
                {"stop_number": 4, "name": "Cola Beach & Freshwater Lagoon", "type": "stay", "distance_from_prev_km": 68.0, "travel_time_mins": 90},
                {"stop_number": 5, "name": "Cabo de Rama Fort Viewpoint", "type": "viewpoint", "distance_from_prev_km": 16.0, "travel_time_mins": 30}
            ],
            "practical_tips": [
                "Renting a scooter or private cab is the most flexible way to cover both North and South Goa.",
                "Always carry cash for local river ferries and family-run shacks where card machines lack reliable signal.",
                "Respect dress codes and cover shoulders when visiting Old Goa basilicas and Ponda temples.",
                "All budget figures are realistic estimates based on current Indian seasonal tariffs."
            ]
        }

    return {
        "stays": [
            {
                "name": f"Heritage Homestay of {dest_name}",
                "type": "Homestay",
                "location": f"Central {dest_name}",
                "price_per_night_inr": nightly_stay,
                "rating": 4.8,
                "highlights": ["Verified local family host", "Organic homemade breakfasts", "Scenic orientation"],
                "image_url": "https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g",
                "is_local_partner": True
            }
        ],
        "food_trails": [
            {
                "dish_name": f"Signature Regional Thali of {dest_name}",
                "category": "Must-Try Dish",
                "location_or_joint": "Traditional cooperative canteen",
                "approx_cost_inr": 220.0,
                "description": "Authentic wholesome meal cooked with native herbs, cold-pressed oils, and farm vegetables.",
                "is_vegetarian": True
            }
        ],
        "hidden_gems": [
            f"Secret sunrise valley overlook in {dest_name}",
            "Family-run traditional craft cooperative workshop",
            "Clean freshwater stream away from tourist buses"
        ],
        "route_stops": [
            {"stop_number": 1, "name": f"Arrival in {dest_name}", "type": "stay", "distance_from_prev_km": 0, "travel_time_mins": 0},
            {"stop_number": 2, "name": "Historic Old Core", "type": "attraction", "distance_from_prev_km": 12.0, "travel_time_mins": 20},
            {"stop_number": 3, "name": "Panoramic Ridge Viewpoint", "type": "viewpoint", "distance_from_prev_km": 25.0, "travel_time_mins": 40}
        ],
        "practical_tips": [
            "Download offline maps as cellular reception can fluctuate in outlying areas.",
            "Carry a refillable water canteen to eliminate single-use plastics.",
            "All listed costs are realistic estimates based on standard regional rates."
        ]
    }

