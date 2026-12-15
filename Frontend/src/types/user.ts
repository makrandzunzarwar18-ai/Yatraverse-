export interface UserProfile {
  id: string;
  name: string;
  email: string;
  is_guest: boolean;
  avatar_url?: string;
  phone?: string;
  preferred_destinations?: string[];
  travel_interests?: string[];
  preferred_style?: 'budget' | 'balanced' | 'premium';
  created_at: string;
}

export interface SavedTripMeta {
  itinerary_id: string;
  title: string;
  destination: string;
  duration_days: number;
  total_budget_inr: number;
  saved_at: string;
  hero_image?: string;
}
