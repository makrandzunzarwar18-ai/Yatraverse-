import { Itinerary, TripPlanRequest } from '../types/itinerary';
import { apiRequest } from './apiClient';
import { authService } from './authService';
import { SAMPLE_GOA_ITINERARY, generateCustomMockItinerary } from '../data/mockItineraries';

const SAVED_TRIPS_STORAGE_KEY = 'yatraverse_saved_trips';
const RECENT_ITINERARIES_STORAGE_KEY = 'yatraverse_recent_itineraries';

export const itineraryService = {
  async generateItinerary(req: TripPlanRequest): Promise<{ itinerary: Itinerary; isLiveAi: boolean; errorNotice?: string }> {
    const token = authService.getToken();
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Try calling the FastAPI backend first
    const res = await apiRequest<Itinerary>('/api/itineraries/generate', {
      method: 'POST',
      headers,
      body: JSON.stringify(req)
    });

    if (res.status === 401 || res.status === 403) {
      authService.logout();
      throw new Error(res.error || 'Please log in to generate an itinerary.');
    }

    if (res.data) {
      // Backend returned valid generated itinerary
      this.cacheItinerary(res.data);
      return {
        itinerary: res.data,
        isLiveAi: !res.data.is_demo
      };
    }

    // Backend unavailable or reported error: explicitly fall back to high-quality demo generator
    console.warn('Backend API unavailable or reported error:', res.error);
    const fallbackItinerary = generateCustomMockItinerary(req);
    fallbackItinerary.is_demo = true;
    fallbackItinerary.generation_source = 'demo_curated';
    this.cacheItinerary(fallbackItinerary);

    return {
      itinerary: fallbackItinerary,
      isLiveAi: false,
      errorNotice: res.error ? `Live AI generation failed (${res.error}). Displaying verified demo plan.` : 'Backend offline. Displaying verified demo plan.'
    };
  },

  async getItineraryById(id: string): Promise<Itinerary | null> {
    if (id === 'itin-goa-5d' || id === SAMPLE_GOA_ITINERARY.id) {
      return SAMPLE_GOA_ITINERARY;
    }

    // Check cached recent itineraries first
    const cached = this.getCachedItinerary(id);
    if (cached) return cached;

    // Try backend
    const res = await apiRequest<Itinerary>(`/api/itineraries/${id}`);
    if (res.data) return res.data;

    return null;
  },

  cacheItinerary(itinerary: Itinerary) {
    try {
      const existingStr = localStorage.getItem(RECENT_ITINERARIES_STORAGE_KEY);
      const existing: Record<string, Itinerary> = existingStr ? JSON.parse(existingStr) : {};
      existing[itinerary.id] = itinerary;
      localStorage.setItem(RECENT_ITINERARIES_STORAGE_KEY, JSON.stringify(existing));
    } catch (e) {
      console.error('Failed to cache itinerary in localStorage', e);
    }
  },

  getCachedItinerary(id: string): Itinerary | null {
    try {
      const existingStr = localStorage.getItem(RECENT_ITINERARIES_STORAGE_KEY);
      if (!existingStr) return null;
      const existing: Record<string, Itinerary> = JSON.parse(existingStr);
      return existing[id] || null;
    } catch {
      return null;
    }
  },

  getSavedTrips(): Itinerary[] {
    try {
      const savedStr = localStorage.getItem(SAVED_TRIPS_STORAGE_KEY);
      if (!savedStr) return [SAMPLE_GOA_ITINERARY];
      return JSON.parse(savedStr);
    } catch {
      return [SAMPLE_GOA_ITINERARY];
    }
  },

  saveTrip(itinerary: Itinerary): boolean {
    try {
      const current = this.getSavedTrips();
      if (!current.some(t => t.id === itinerary.id)) {
        current.unshift(itinerary);
        localStorage.setItem(SAVED_TRIPS_STORAGE_KEY, JSON.stringify(current));
      }
      return true;
    } catch (e) {
      console.error('Error saving trip to localStorage', e);
      return false;
    }
  },

  removeSavedTrip(id: string): boolean {
    try {
      const current = this.getSavedTrips();
      const filtered = current.filter(t => t.id !== id);
      localStorage.setItem(SAVED_TRIPS_STORAGE_KEY, JSON.stringify(filtered));
      return true;
    } catch {
      return false;
    }
  }
};
