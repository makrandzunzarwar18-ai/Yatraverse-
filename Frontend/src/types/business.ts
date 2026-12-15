export interface BusinessListingSubmission {
  business_name: string;
  contact_person: string;
  category: 'Homestay / Hotel' | 'Local Tour Guide' | 'Handicraft & Artisan' | 'Regional Eatery' | 'Adventure Activity Provider';
  city_or_district: string;
  state: string;
  email: string;
  contact_number: string;
  description: string;
  website_or_social?: string;
  years_in_operation?: number;
  gi_tagged_or_certified?: boolean;
}

export interface BusinessListingResponse {
  id: string;
  status: 'submitted' | 'under_review' | 'approved';
  message: string;
  created_at: string;
}

export interface BusinessListingRecord extends BusinessListingSubmission {
  id: string;
  status: 'submitted' | 'under_review' | 'approved';
  created_at: string;
}
