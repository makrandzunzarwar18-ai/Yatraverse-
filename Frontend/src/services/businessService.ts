import { BusinessListingSubmission, BusinessListingResponse, BusinessListingRecord } from '../types/business';
import { apiRequest } from './apiClient';

const SUBMITTED_LISTINGS_KEY = 'yatraverse_submitted_business_listings';

export const businessService = {
  async submitListing(data: BusinessListingSubmission): Promise<BusinessListingResponse> {
    const res = await apiRequest<BusinessListingResponse>('/api/businesses', {
      method: 'POST',
      body: JSON.stringify(data)
    });

    if (res.data) {
      return res.data;
    }

    // Offline / Demo submission fallback
    const mockId = `biz-sub-${Date.now()}`;
    const mockResponse: BusinessListingResponse = {
      id: mockId,
      status: 'submitted',
      message: 'Thank you! Your business listing has been received and queued for community verification.',
      created_at: new Date().toISOString()
    };

    try {
      const existingStr = localStorage.getItem(SUBMITTED_LISTINGS_KEY);
      const list = existingStr ? JSON.parse(existingStr) : [];
      list.unshift({ ...data, ...mockResponse });
      localStorage.setItem(SUBMITTED_LISTINGS_KEY, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to store business listing in localStorage', e);
    }

    return mockResponse;
  },

  async getAllBusinesses(): Promise<BusinessListingRecord[]> {
    const res = await apiRequest<BusinessListingRecord[]>('/api/businesses');
    if (res.data && Array.isArray(res.data)) {
      return res.data;
    }

    try {
      const existingStr = localStorage.getItem(SUBMITTED_LISTINGS_KEY);
      return existingStr ? JSON.parse(existingStr) : [];
    } catch {
      return [];
    }
  }
};
