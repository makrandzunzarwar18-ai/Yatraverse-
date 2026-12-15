export interface Destination {
  id: string;
  slug: string;
  name: string;
  state: string;
  region: 'North' | 'South' | 'East' | 'West' | 'North-East' | 'Islands';
  tagline: string;
  description: string;
  hero_image: string;
  gallery_images: string[];
  starting_budget_inr: number;
  recommended_duration_days: number;
  best_season: string;
  categories: string[];
  is_hidden_gem: boolean;
  rating: number;
  reviews_count: number;
  highlights: string[];
  must_visit_attractions: {
    name: string;
    description: string;
    entry_fee_inr: number;
    recommended_time: string;
  }[];
  local_food_highlights: string[];
  hidden_spots: string[];
  local_culture_note: string;
  verified_guides_count: number;
}

export interface DestinationFilterParams {
  region?: string;
  state?: string;
  is_hidden_gem?: boolean;
  category?: string;
  search?: string;
}

export interface Experience {
  id: string;
  slug: string;
  title: string;
  location: string;
  state: string;
  category: 'Nature Escapes' | 'Food Trails' | 'Culture & Heritage' | 'Adventure' | 'Hidden Gems' | 'Local Crafts';
  short_description: string;
  full_description: string;
  image_url: string;
  duration_hours: number;
  indicative_cost_inr: number;
  host_name: string;
  host_badge: string;
  highlights: string[];
  what_is_included: string[];
  practical_notes: string;
}
