import { Destination, Experience } from '../types/destination';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { EXPERIENCES_DATA } from '../data/experiencesData';
import { apiRequest } from './apiClient';

export interface DestinationFilterParams {
  region?: string;
  state?: string;
  is_hidden_gem?: boolean;
  category?: string;
  search?: string;
}

export interface ExperienceFilterParams {
  category?: string;
  search?: string;
}

export interface DestinationFetchResult {
  destinations: Destination[];
  isLive: boolean;
  error?: string;
}

export interface DestinationDetailResult {
  destination: Destination | null;
  isLive: boolean;
  error?: string;
}

export interface ExperienceFetchResult {
  experiences: Experience[];
  isLive: boolean;
  error?: string;
}

export interface ExperienceDetailResult {
  experience: Experience | null;
  isLive: boolean;
  error?: string;
}

function filterLocalDestinations(params?: DestinationFilterParams): Destination[] {
  let list = [...DESTINATIONS_DATA];
  if (!params) return list;

  if (params.region && params.region.toLowerCase() !== 'all') {
    list = list.filter(d => d.region.toLowerCase() === params.region!.toLowerCase());
  }
  if (params.state) {
    list = list.filter(d => d.state.toLowerCase() === params.state!.toLowerCase());
  }
  if (params.is_hidden_gem !== undefined) {
    list = list.filter(d => d.is_hidden_gem === params.is_hidden_gem);
  }
  if (params.category && params.category.toLowerCase() !== 'all') {
    list = list.filter(d => d.categories.some(c => c.toLowerCase().includes(params.category!.toLowerCase())));
  }
  if (params.search && params.search.trim()) {
    const s = params.search.toLowerCase();
    list = list.filter(d =>
      d.name.toLowerCase().includes(s) ||
      d.state.toLowerCase().includes(s) ||
      d.tagline.toLowerCase().includes(s) ||
      d.description.toLowerCase().includes(s)
    );
  }
  return list;
}

function filterLocalExperiences(params?: ExperienceFilterParams): Experience[] {
  let list = [...EXPERIENCES_DATA];
  if (!params) return list;

  if (params.category && params.category.toLowerCase() !== 'all') {
    list = list.filter(e => e.category.toLowerCase() === params.category!.toLowerCase());
  }
  if (params.search && params.search.trim()) {
    const s = params.search.toLowerCase();
    list = list.filter(e =>
      e.title.toLowerCase().includes(s) ||
      e.location.toLowerCase().includes(s) ||
      e.host_name.toLowerCase().includes(s) ||
      e.short_description.toLowerCase().includes(s)
    );
  }
  return list;
}

export const destinationService = {
  /**
   * Fetch all destinations from FastAPI backend with live status and fallback
   */
  async fetchDestinations(params?: DestinationFilterParams): Promise<DestinationFetchResult> {
    let query = '';
    if (params) {
      const sp = new URLSearchParams();
      if (params.region && params.region !== 'all') sp.append('region', params.region);
      if (params.state) sp.append('state', params.state);
      if (params.is_hidden_gem !== undefined) sp.append('is_hidden_gem', String(params.is_hidden_gem));
      if (params.category && params.category !== 'all') sp.append('category', params.category);
      if (params.search && params.search.trim()) sp.append('search', params.search.trim());
      const str = sp.toString();
      if (str) query = `?${str}`;
    }

    const res = await apiRequest<Destination[]>(`/api/destinations${query}`);
    if (!res.error && res.data !== undefined && Array.isArray(res.data)) {
      return {
        destinations: res.data,
        isLive: true
      };
    }

    // Graceful offline fallback
    const fallbackList = filterLocalDestinations(params);
    return {
      destinations: fallbackList,
      isLive: false,
      error: res.error || 'Server offline. Loaded verified destination catalog.'
    };
  },

  async getAllDestinations(params?: DestinationFilterParams): Promise<Destination[]> {
    const result = await this.fetchDestinations(params);
    return result.destinations;
  },

  /**
   * Fetch a single destination by slug from FastAPI backend with live status and fallback
   */
  async fetchDestinationBySlug(slug: string): Promise<DestinationDetailResult> {
    const cleanSlug = slug.trim().toLowerCase();
    const res = await apiRequest<Destination>(`/api/destinations/${encodeURIComponent(cleanSlug)}`);
    if (!res.error && res.data) {
      return {
        destination: res.data,
        isLive: true
      };
    }

    const fallback = DESTINATIONS_DATA.find(d => d.slug.toLowerCase() === cleanSlug) || null;
    return {
      destination: fallback,
      isLive: false,
      error: res.error || 'Destination loaded from verified benchmark archive.'
    };
  },

  async getDestinationBySlug(slug: string): Promise<Destination | null> {
    const result = await this.fetchDestinationBySlug(slug);
    return result.destination;
  },

  /**
   * Fetch experiences from FastAPI backend with live status and fallback
   */
  async fetchExperiences(params?: ExperienceFilterParams): Promise<ExperienceFetchResult> {
    let query = '';
    if (params) {
      const sp = new URLSearchParams();
      if (params.category && params.category !== 'all') sp.append('category', params.category);
      if (params.search && params.search.trim()) sp.append('search', params.search.trim());
      const str = sp.toString();
      if (str) query = `?${str}`;
    }

    const res = await apiRequest<Experience[]>(`/api/experiences${query}`);
    if (!res.error && res.data !== undefined && Array.isArray(res.data)) {
      return {
        experiences: res.data,
        isLive: true
      };
    }

    const fallbackList = filterLocalExperiences(params);
    return {
      experiences: fallbackList,
      isLive: false,
      error: res.error || 'Server offline. Loaded verified experiences catalog.'
    };
  },

  async getAllExperiences(params?: ExperienceFilterParams): Promise<Experience[]> {
    const result = await this.fetchExperiences(params);
    return result.experiences;
  },

  /**
   * Fetch single experience by slug from FastAPI backend with live status and fallback
   */
  async fetchExperienceBySlug(slug: string): Promise<ExperienceDetailResult> {
    const cleanSlug = slug.trim().toLowerCase();
    const res = await apiRequest<Experience>(`/api/experiences/${encodeURIComponent(cleanSlug)}`);
    if (!res.error && res.data) {
      return {
        experience: res.data,
        isLive: true
      };
    }

    const fallback = EXPERIENCES_DATA.find(e => e.slug.toLowerCase() === cleanSlug) || null;
    return {
      experience: fallback,
      isLive: false,
      error: res.error || 'Experience loaded from verified benchmark archive.'
    };
  },

  async getExperienceBySlug(slug: string): Promise<Experience | null> {
    const result = await this.fetchExperienceBySlug(slug);
    return result.experience;
  }
};
