export type TravelerType = 'solo' | 'couple' | 'family' | 'friends' | 'group';

export type TravelStyle = 'budget' | 'balanced' | 'premium';

export interface TripPlanRequest {
  destination: string;
  budget_inr: number;
  budget_scope?: 'group_total' | 'per_person';
  currency?: string;
  duration_days: number;
  traveller_count: number;
  adults_count?: number;
  children_count?: number;
  infants_count?: number;
  traveller_type: TravelerType;
  interests: string[];
  travel_style: TravelStyle;
  departure_city?: string;
  travel_month?: string;
  custom_preferences?: string;
  prioritize_peaceful?: boolean;
  include_local_food?: boolean;
  add_hiking?: boolean;
  support_homestays?: boolean;
}

export interface ActivityItem {
  time_slot: 'morning' | 'afternoon' | 'evening';
  title: string;
  description: string;
  location: string;
  estimated_cost_inr: number;
  duration_hours: number;
  tags?: string[];
  is_hidden_gem?: boolean;
  is_verified?: boolean;
  verification_source?: string;
}

export interface DayPlan {
  day_number: number;
  theme: string;
  date_label?: string;
  activities: ActivityItem[];
  day_budget_inr: number;
  transit_tips?: string;
}

export interface BudgetBreakdown {
  accommodation_inr: number;
  food_inr: number;
  local_transport_inr: number;
  activities_and_entries_inr: number;
  contingency_buffer_inr: number; // usually 10%
  intercity_travel_inr?: number;
  intercity_included: boolean;
  total_estimated_inr: number;
  target_budget_inr: number;
  variance_inr: number;
  status: 'under_budget' | 'on_track' | 'exceeds_budget';
}

export interface StaySuggestion {
  name: string;
  type: 'Homestay' | 'Heritage Villa' | 'Eco Cottage' | 'Hostel' | 'Boutique Hotel';
  location: string;
  price_per_night_inr: number;
  rating: number;
  highlights: string[];
  image_url: string;
  is_local_partner: boolean;
}

export interface FoodSuggestion {
  dish_name: string;
  category: 'Must-Try Dish' | 'Local Eatery' | 'Street Food Trail' | 'Beverage';
  location_or_joint: string;
  approx_cost_inr: number;
  description: string;
  is_vegetarian: boolean;
}

export interface RouteStop {
  stop_number: number;
  name: string;
  type: 'attraction' | 'stay' | 'dining' | 'viewpoint';
  distance_from_prev_km?: number;
  travel_time_mins?: number;
  coordinates?: { lat: number; lng: number };
}

export interface Itinerary {
  id: string;
  title: string;
  destination: string;
  destination_slug?: string;
  trip_summary: string;
  duration_days: number;
  traveller_count: number;
  adults_count?: number;
  children_count?: number;
  infants_count?: number;
  traveller_type: TravelerType;
  travel_style: TravelStyle;
  interests: string[];
  budget: BudgetBreakdown;
  days: DayPlan[];
  stays: StaySuggestion[];
  food_trails: FoodSuggestion[];
  hidden_gems: string[];
  route_stops: RouteStop[];
  practical_tips: string[];
  is_demo: boolean;
  destination_grounded?: boolean;
  verified_attractions_count?: number;
  created_at: string;
  generation_source: 'gemini' | 'demo_curated' | 'user_saved';
}
