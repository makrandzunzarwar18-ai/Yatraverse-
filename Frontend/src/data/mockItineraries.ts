import { Itinerary, TripPlanRequest } from '../types/itinerary';

export const SAMPLE_GOA_ITINERARY: Itinerary = {
  id: 'itin-goa-5d',
  title: '5-Day Coastal Heritage & Secret Coves of Goa',
  destination: 'Goa & Konkan Coast',
  destination_slug: 'goa',
  trip_summary: 'An immersive 5-day voyage balancing heritage Latin quarter exploration, secluded south Goa cliff walks, spice farm gastronomic trails, and serene backwater river kayaking.',
  duration_days: 5,
  traveller_count: 2,
  traveller_type: 'couple',
  travel_style: 'balanced',
  interests: ['Nature & Scenic', 'Local Food & Eats', 'Heritage & Forts', 'Hidden Gems'],
  budget: {
    accommodation_inr: 12000, // 4 nights @ 3000/night
    food_inr: 8500,           // 5 days food for 2
    local_transport_inr: 4500, // Scooter / local cab rentals
    activities_and_entries_inr: 3200,
    contingency_buffer_inr: 2820, // ~10%
    intercity_travel_inr: 0,
    intercity_included: false,
    total_estimated_inr: 31020,
    target_budget_inr: 35000,
    variance_inr: -3980,
    status: 'under_budget'
  },
  days: [
    {
      day_number: 1,
      theme: 'Arrival & Pastel Lanes of Fontainhas',
      date_label: 'Day 1',
      day_budget_inr: 5800,
      transit_tips: 'Airport prepaid taxi to Panaji (~40 mins), followed by relaxed on-foot exploration.',
      activities: [
        {
          time_slot: 'morning',
          title: 'Arrival & Check-in at Heritage Homestay',
          description: 'Settle into a restored 18th-century Portuguese tiled home in the tranquil Sao Tome quarter of Panaji.',
          location: 'Panaji / Fontainhas',
          estimated_cost_inr: 0,
          duration_hours: 2,
          tags: ['Check-in', 'Homestay']
        },
        {
          time_slot: 'afternoon',
          title: 'Fontainhas Architectural Walking Trail & Traditional Bakery',
          description: 'Wander between vibrant ochre, indigo, and emerald heritage villas with oyster shell window panes. Stop at historic 31st January Bakery for warm coconut Bebinca and cashew biscuits.',
          location: 'Fontainhas Latin Quarter',
          estimated_cost_inr: 450,
          duration_hours: 3,
          tags: ['Heritage', 'Bakery', 'Architecture']
        },
        {
          time_slot: 'evening',
          title: 'Mandovi River Promenade & Authentic Goan Dinner',
          description: 'Sunset stroll along the riverfront avenue followed by dinner at Viva Panjim enjoying prawn balchao and sol kadi in a cozy courtyard.',
          location: 'Viva Panjim, Cortin',
          estimated_cost_inr: 1200,
          duration_hours: 2.5,
          tags: ['Local Food', 'Sunset']
        }
      ]
    },
    {
      day_number: 2,
      theme: 'Ancient Spice Valleys & River Backwaters',
      date_label: 'Day 2',
      day_budget_inr: 6400,
      transit_tips: 'Rented scooter or shared cab towards Ponda and Divar island ferry.',
      activities: [
        {
          time_slot: 'morning',
          title: 'Ancestral Spice Plantation Guided Tour & Organic Lunch',
          description: 'Walk amidst dense vanilla vines, black pepper shrubs, and cinnamon barks at Savoi Spice Farm. Enjoy a traditional Saraswat thali served on banana leaves.',
          location: 'Savoi Plantation, Ponda',
          estimated_cost_inr: 1600,
          duration_hours: 3.5,
          tags: ['Eco-Tourism', 'Gastronomy']
        },
        {
          time_slot: 'afternoon',
          title: 'Divar Island Ferry & Quiet Village Cycling',
          description: 'Board the river car-ferry across to sleepy Divar Island. Cycle past emerald paddy fields and baroque hilltop ruins of Our Lady of Compassion Church.',
          location: 'Divar Island',
          estimated_cost_inr: 600,
          duration_hours: 3,
          is_hidden_gem: true,
          tags: ['Hidden Gem', 'Cycling']
        },
        {
          time_slot: 'evening',
          title: 'Sunset at Reis Magos Fort Lookout',
          description: 'Restored 16th-century fortress ramparts overlooking the meeting point of the Mandovi river and the open Arabian Sea.',
          location: 'Reis Magos',
          estimated_cost_inr: 300,
          duration_hours: 2,
          tags: ['Fort', 'Panoramic View']
        }
      ]
    },
    {
      day_number: 3,
      theme: 'Southward Journey to Secluded Cliffs & Lagoon',
      date_label: 'Day 3',
      day_budget_inr: 6800,
      transit_tips: 'Scenic 1.5 hr drive south via coastal highway through coconut groves.',
      activities: [
        {
          time_slot: 'morning',
          title: 'Transfer to South Goa & Check-in at Eco Cottage',
          description: 'Relocate to a rustic thatch-roof eco-bungalow perched above the serene dunes of Agonda or Cola Beach.',
          location: 'Agonda / Cola Coast',
          estimated_cost_inr: 0,
          duration_hours: 2,
          tags: ['Transfer', 'Coastal']
        },
        {
          time_slot: 'afternoon',
          title: 'Cola Beach Hidden Emerald Freshwater Lagoon',
          description: 'Discover the secluded natural lagoon where a freshwater hill stream forms a tranquil swimming pool right behind golden sands.',
          location: 'Cola Beach',
          estimated_cost_inr: 500,
          duration_hours: 3.5,
          is_hidden_gem: true,
          tags: ['Hidden Gem', 'Lagoon', 'Swimming']
        },
        {
          time_slot: 'evening',
          title: 'Cabo de Rama Fort Sunset Cliff Picnic',
          description: 'Climb the ancient ramparts of Cabo de Rama for an expansive 180-degree view of waves crashing against sheer volcanic cliffs.',
          location: 'Cabo de Rama',
          estimated_cost_inr: 400,
          duration_hours: 2,
          tags: ['Sunset', 'Cliffs']
        }
      ]
    },
    {
      day_number: 4,
      theme: 'Backwater Mangrove Kayaking & Dolphin Spotting',
      date_label: 'Day 4',
      day_budget_inr: 6200,
      transit_tips: 'Early morning local fisherman boat departure from Palolem or Chapora.',
      activities: [
        {
          time_slot: 'morning',
          title: 'Sunrise Guided Kayaking through Sal Backwater Mangroves',
          description: 'Paddle through calm mangrove estuaries listening to kingfishers and watching egrets hunt in the morning golden mist.',
          location: 'Sal River, Mobor',
          estimated_cost_inr: 1800,
          duration_hours: 2.5,
          tags: ['Adventure', 'Wildlife', 'Kayaking']
        },
        {
          time_slot: 'afternoon',
          title: 'Butterfly Beach Boat Reach & Sea Shell Foraging',
          description: 'Hire a wooden boat with a licensed native boatman to reach the semi-circular bay of Butterfly Beach, accessible only via sea or thick forest trek.',
          location: 'Butterfly Beach',
          estimated_cost_inr: 1200,
          duration_hours: 3,
          is_hidden_gem: true,
          tags: ['Hidden Gem', 'Boat Ride']
        },
        {
          time_slot: 'evening',
          title: 'Candlelight Coastal Seafood at Palolem Shore',
          description: 'Fresh grilled red snapper caught by local artisanal fishermen, cooked with Goan recheado masala over gentle acoustic live tunes.',
          location: 'Palolem Beachfront',
          estimated_cost_inr: 1400,
          duration_hours: 2.5,
          tags: ['Dining', 'Acoustic Vibes']
        }
      ]
    },
    {
      day_number: 5,
      theme: 'Artisanal Markets, Salt Pans & Departure',
      date_label: 'Day 5',
      day_budget_inr: 5820,
      transit_tips: 'Pack bags, visit local cooperative store, and head to MOPA/Dabolim airport.',
      activities: [
        {
          time_slot: 'morning',
          title: 'Heritage Salt Pans & Local Fish Market Walk in Margao',
          description: 'Experience ancient tradition of salt harvesting in ancestral earthen pans, followed by fresh spices shopping at the vibrant Margao New Market.',
          location: 'Margao Old Quarter',
          estimated_cost_inr: 800,
          duration_hours: 2.5,
          tags: ['Culture', 'Local Market']
        },
        {
          time_slot: 'afternoon',
          title: 'Farewell Goan Lunch at Martin’s Corner & Pack Departure',
          description: 'Savour King Crab Sukhem and Bebinca before proceeding with memories and authentic cashew feni or regional spices.',
          location: 'Betalbatim',
          estimated_cost_inr: 1600,
          duration_hours: 2,
          tags: ['Farewell Feast']
        },
        {
          time_slot: 'evening',
          title: 'Airport Transfer & Departure',
          description: 'Depart with memorable moments, scenic photographs, and a refreshed spirit.',
          location: 'Goa Airport',
          estimated_cost_inr: 1200,
          duration_hours: 2,
          tags: ['Departure']
        }
      ]
    }
  ],
  stays: [
    {
      name: 'Casa do Sol Heritage Homestay',
      type: 'Homestay',
      location: 'Fontainhas, Panaji',
      price_per_night_inr: 2800,
      rating: 4.9,
      highlights: ['Portuguese high ceilings', 'Homemade Goan breakfasts', 'Walking distance to art galleries'],
      image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g',
      is_local_partner: true
    },
    {
      name: 'Lagoon Palm Eco Cottages',
      type: 'Eco Cottage',
      location: 'Cola Beach, Canacona',
      price_per_night_inr: 3200,
      rating: 4.8,
      highlights: ['Direct view of freshwater lagoon', 'Solar powered', 'Locally sourced seafood'],
      image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpXM6_aYOoK8ymvksBPpIt2Kt8wnZkMsgR88Yf1j0i39ZfidF4qM3ZG-VqvSynaA3cFRa8XDL7Cwz17lp1MSmXotNwZL3dTdWfe9U42cKcXMzR6xfud75ONmnke55EVUhQ77xbb3cF92UsbrjICCmuJtO45N1PdQliaRLO08lTMklxdC0qvMd90PZ8o0oedLxlILQRWGEuPMcEB1ULMrmIlGRA8G5kZHNqRwssWkcdFae_elpXuYmNKg',
      is_local_partner: true
    }
  ],
  food_trails: [
    {
      dish_name: 'Goan Fish Curry Thali (Kingfish/Surmai)',
      category: 'Must-Try Dish',
      location_or_joint: 'Vinayak Family Restaurant, Assagao',
      approx_cost_inr: 320,
      description: 'Coconut and kokum infused rich orange curry paired with steaming boiled rice, kismur dry prawn salad, and sol kadi.',
      is_vegetarian: false
    },
    {
      dish_name: 'Warm Poi Bread with Mushroom Xacuti',
      category: 'Local Eatery',
      location_or_joint: 'Cafe Real, Panaji',
      approx_cost_inr: 160,
      description: 'Crusty local wheat fermented poi stuffed with deeply roasted spices and desiccated coconut gravy.',
      is_vegetarian: true
    },
    {
      dish_name: 'Traditional Seven-Layer Bebinca',
      category: 'Must-Try Dish',
      location_or_joint: 'Confeitaria 31 de Janeiro',
      approx_cost_inr: 120,
      description: 'Slow-baked caramelised coconut milk and egg yolk pudding scented with nutmeg and pure ghee.',
      is_vegetarian: false
    }
  ],
  hidden_gems: [
    'Cola Beach freshwater lagoon behind sea surf',
    'Cabo de Rama desolate cliff edge fortress ruins',
    'Divar Island car ferry & sleepy mud-walled villages',
    'Aldona suspension bridge over peaceful Mapusa river'
  ],
  route_stops: [
    { stop_number: 1, name: 'Panaji / Fontainhas', type: 'stay', distance_from_prev_km: 0, travel_time_mins: 0 },
    { stop_number: 2, name: 'Savoi Spice Plantation', type: 'attraction', distance_from_prev_km: 28, travel_time_mins: 45 },
    { stop_number: 3, name: 'Divar Island Ferry', type: 'attraction', distance_from_prev_km: 14, travel_time_mins: 25 },
    { stop_number: 4, name: 'Cola Beach & Lagoon', type: 'stay', distance_from_prev_km: 68, travel_time_mins: 90 },
    { stop_number: 5, name: 'Cabo de Rama Fort', type: 'viewpoint', distance_from_prev_km: 16, travel_time_mins: 30 }
  ],
  practical_tips: [
    'Renting a geared motorcycle or scooter (₹350 - ₹500/day) is the most budget-effective transit mode in Goa.',
    'Always carry cash for local river ferries and small family-run beach shacks where card machines often have poor cellular network.',
    'Respect local dress codes when visiting Old Goa cathedrals and traditional Hindu temples in Ponda.',
    'All budget calculations are estimates based on non-peak and shoulder season tariffs.'
  ],
  is_demo: true,
  created_at: new Date().toISOString(),
  generation_source: 'demo_curated'
};

export function generateCustomMockItinerary(req: TripPlanRequest): Itinerary {
  const daysCount = Math.max(1, req.duration_days || 5);
  const adults = req.adults_count !== undefined ? req.adults_count : 2;
  const children = req.children_count !== undefined ? req.children_count : 1;
  const infants = req.infants_count !== undefined ? req.infants_count : 0;
  const travellers = Math.max(1, req.traveller_count || (adults + children + infants));
  const targetBudget = req.budget_inr || 25000;

  // Calculate realistic budget breakdown
  const dailyRatePerStay = req.travel_style === 'budget' ? 1200 : req.travel_style === 'premium' ? 4500 : 2500;
  const nightsCount = Math.max(0, daysCount - 1);
  const roomsNeeded = Math.max(1, Math.floor((adults + Math.max(0, children - 1) + 1) / 2));
  const stayCost = Math.round(nightsCount * dailyRatePerStay * (roomsNeeded === 1 ? 1.0 : roomsNeeded * 0.85));
  
  const perPersonFood = req.travel_style === 'budget' ? 400 : req.travel_style === 'premium' ? 1400 : 800;
  const foodCost = Math.round(daysCount * (adults * perPersonFood + children * perPersonFood * 0.6));
  
  const baseTransport = req.travel_style === 'budget' ? 500 : req.travel_style === 'premium' ? 2200 : 1000;
  const transportMultiplier = travellers <= 4 ? 1.0 : 1.0 + (travellers - 4) * 0.12;
  const transportCost = Math.round(daysCount * baseTransport * transportMultiplier);
  
  const activitiesCost = Math.round(daysCount * (adults * 350 + children * 200));
  const subtotal = stayCost + foodCost + transportCost + activitiesCost;
  const contingency = Math.round(subtotal * 0.10);
  const totalEstimated = subtotal + contingency;
  const variance = totalEstimated - targetBudget;

  const days: Itinerary['days'] = [];
  const themes = [
    'Arrival, Cultural Settling & Historic Alleys',
    'Nature Escapes & Hidden Waterfall Trails',
    'Local Artisan Encounters & Farm Trails',
    'Alpine or Coastal Panorama Explorations',
    'Scenic River Canyons & Spiritual Twilight',
    'Highland Passes & Off-Beat Monasteries',
    'Artisan Markets, Farewell Feast & Departure'
  ];

  for (let i = 1; i <= daysCount; i++) {
    const theme = themes[(i - 1) % themes.length];
    days.push({
      day_number: i,
      theme: `${theme} in ${req.destination}`,
      date_label: `Day ${i}`,
      day_budget_inr: Math.round(totalEstimated / daysCount),
      transit_tips: `Recommended morning start by 8:30 AM to beat midday sun and tourist rush.`,
      activities: [
        {
          time_slot: 'morning',
          title: `Explore iconic morning highlights of ${req.destination}`,
          description: `Begin the day with peaceful exploration before crowds gather. Experience authentic breakfast and guided insights.`,
          location: `Central ${req.destination}`,
          estimated_cost_inr: 250 * travellers,
          duration_hours: 3,
          tags: ['Scenic', 'Morning Walk']
        },
        {
          time_slot: 'afternoon',
          title: `Lesser-Known Regional Discovery & Local Flavours`,
          description: `Venture to a certified community partner or off-the-beaten-path spot recommended by indigenous guides.`,
          location: `Scenic outskirts of ${req.destination}`,
          estimated_cost_inr: 450 * travellers,
          duration_hours: 3.5,
          is_hidden_gem: true,
          tags: ['Hidden Gem', 'Local Food']
        },
        {
          time_slot: 'evening',
          title: `Golden Hour Sunset Lookout & Cultural Dining`,
          description: `Relax at a top-rated vantage point with panoramic views, followed by dinner featuring fresh regional ingredients.`,
          location: `Sunset point, ${req.destination}`,
          estimated_cost_inr: 600 * travellers,
          duration_hours: 2.5,
          tags: ['Sunset', 'Dinner']
        }
      ]
    });
  }

  return {
    id: `itin-gen-${Date.now()}`,
    title: `${daysCount}-Day Curated Journey in ${req.destination}`,
    destination: req.destination,
    trip_summary: `Personalized ${daysCount}-day itinerary for ${travellers} ${req.traveller_type} traveller(s) with a focus on ${req.interests.join(', ') || 'diverse local discovery'}. Estimated against your target budget of ₹${targetBudget.toLocaleString('en-IN')}.`,
    duration_days: daysCount,
    traveller_count: travellers,
    adults_count: adults,
    children_count: children,
    infants_count: infants,
    traveller_type: req.traveller_type,
    travel_style: req.travel_style,
    interests: req.interests,
    budget: {
      accommodation_inr: stayCost,
      food_inr: foodCost,
      local_transport_inr: transportCost,
      activities_and_entries_inr: activitiesCost,
      contingency_buffer_inr: contingency,
      intercity_travel_inr: 0,
      intercity_included: false,
      total_estimated_inr: totalEstimated,
      target_budget_inr: targetBudget,
      variance_inr: variance,
      status: variance <= 0 ? 'under_budget' : variance <= targetBudget * 0.15 ? 'on_track' : 'exceeds_budget'
    },
    days: days,
    stays: [
      {
        name: `Heritage Homestay of ${req.destination}`,
        type: 'Homestay',
        location: `Central ${req.destination}`,
        price_per_night_inr: dailyRatePerStay,
        rating: 4.8,
        highlights: ['Verified local family host', 'Organic breakfast', 'Clean mountain/coastal view'],
        image_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo5Kpjufvbq2C7IProUadp8X_fAQyBq3T-C7O41wY3BYr7AFg-O0luB9ouVyTyFlnRyA9JhlJ4mDrN7x8BeTpXsS6ej_E-oE_zexqwaRKrE3s4qqzCZA3OeZ2Vh7YDTbdj4mTuxfl94YbZEuQfahcYe60HvNFqPP9L416bb5FgVI9ld0Xxfp1D307h06NCPF7tS3CvDsJKD5vUyVGJJlmfQ1-7fsv0p-FAgjJW90rHLhBfJ3g0_W0Q-g',
        is_local_partner: true
      }
    ],
    food_trails: [
      {
        dish_name: `Signature Regional Thali of ${req.destination}`,
        category: 'Must-Try Dish',
        location_or_joint: `Local cooperative canteen`,
        approx_cost_inr: 220,
        description: 'Authentic wholesome thali prepared with cold-pressed oils, native grains, and fresh wild herbs.',
        is_vegetarian: true
      }
    ],
    hidden_gems: [
      `Secret sunrise valley overlook in ${req.destination}`,
      `Family-run traditional craft cooperative workshop`,
      `Clean freshwater stream away from tourist bus parking`
    ],
    route_stops: [
      { stop_number: 1, name: `Arrival at ${req.destination}`, type: 'stay', distance_from_prev_km: 0, travel_time_mins: 0 },
      { stop_number: 2, name: `Historic Centre`, type: 'attraction', distance_from_prev_km: 12, travel_time_mins: 20 },
      { stop_number: 3, name: `Scenic River / Ridge Viewpoint`, type: 'viewpoint', distance_from_prev_km: 25, travel_time_mins: 40 }
    ],
    practical_tips: [
      `Download offline maps as cell reception can fluctuate in mountain passes and coastal gorges.`,
      `Carry a refillable water canteen to minimize plastic waste in sensitive ecological regions.`,
      `All listed costs are estimates based on standard regional rates. Verify locally upon arrival.`
    ],
    is_demo: true,
    created_at: new Date().toISOString(),
    generation_source: 'demo_curated'
  };
}
