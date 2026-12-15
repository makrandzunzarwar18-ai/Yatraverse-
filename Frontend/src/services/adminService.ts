import { apiRequest } from './apiClient';
import { Destination, DestinationFilterParams } from '../types/destination';
import { DESTINATIONS_DATA } from '../data/destinationsData';

export interface AdminUser {
  email: string;
  name: string;
  role: string;
}

export interface DashboardStatsData {
  total_destinations: number;
  total_experiences: number;
  hidden_gems_count: number;
  total_reviews_logged: number;
  destinations_by_region: Record<string, number>;
  destinations_by_state: Record<string, number>;
  recent_destinations: Destination[];
  database_connected: boolean;
  mode: string;
}

export interface DestinationFormData {
  name: string;
  slug?: string;
  state: string;
  region: string;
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

const ADMIN_TOKEN_KEY = 'yatraverse_admin_token';
const ADMIN_USER_KEY = 'yatraverse_admin_user';

export const adminService = {
  getToken(): string | null {
    try {
      return localStorage.getItem(ADMIN_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  getUser(): AdminUser | null {
    try {
      const stored = localStorage.getItem(ADMIN_USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    try {
      // Decode JWT payload expiration
      const parts = token.split('.');
      if (parts.length === 3) {
        const payloadStr = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
        const payload = JSON.parse(payloadStr);
        if (payload.exp && payload.exp * 1000 < Date.now()) {
          this.logout();
          return false;
        }
      }
      return true;
    } catch {
      return !!token;
    }
  },

  async login(email: string, password: string): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
    const res = await apiRequest<{
      access_token: string;
      admin_email: string;
      name: string;
      role: string;
    }>('/api/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (res.data && res.data.access_token) {
      const user: AdminUser = {
        email: res.data.admin_email,
        name: res.data.name,
        role: res.data.role
      };
      localStorage.setItem(ADMIN_TOKEN_KEY, res.data.access_token);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
      return { success: true, user };
    }

    // Offline / Demo credentials fallback check if backend server is unreachable
    if (res.error && email.trim().toLowerCase() === 'admin@yatraverse.com' && password === 'Admin@Yatraverse2026') {
      const mockToken = 'mock-demo-admin-jwt-token';
      const user: AdminUser = {
        email: 'admin@yatraverse.com',
        name: 'Yatraverse Administrator (Demo Mode)',
        role: 'admin'
      };
      localStorage.setItem(ADMIN_TOKEN_KEY, mockToken);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
      return { success: true, user };
    }

    return { success: false, error: res.error || 'Authentication failed. Please verify admin credentials.' };
  },

  logout(): void {
    try {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    } catch (e) {
      console.error('Error during admin logout', e);
    }
  },

  getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },

  async getDashboardStats(): Promise<DashboardStatsData> {
    const res = await apiRequest<DashboardStatsData>('/api/admin/dashboard/stats', {
      headers: this.getAuthHeaders()
    });

    if (res.data) {
      return res.data;
    }

    // Local fallback calculation if backend offline
    const dests = DESTINATIONS_DATA;
    const byRegion: Record<string, number> = {};
    const byState: Record<string, number> = {};

    dests.forEach(d => {
      byRegion[d.region] = (byRegion[d.region] || 0) + 1;
      byState[d.state] = (byState[d.state] || 0) + 1;
    });

    return {
      total_destinations: dests.length,
      total_experiences: 4,
      hidden_gems_count: dests.filter(d => d.is_hidden_gem).length,
      total_reviews_logged: dests.reduce((sum, d) => sum + (d.reviews_count || 0), 0),
      destinations_by_region: byRegion,
      destinations_by_state: byState,
      recent_destinations: dests.slice(0, 5),
      database_connected: false,
      mode: 'Offline Benchmark Catalog'
    };
  },

  async listDestinations(params?: DestinationFilterParams): Promise<Destination[]> {
    let query = '';
    if (params) {
      const sp = new URLSearchParams();
      if (params.region && params.region !== 'all') sp.append('region', params.region);
      if (params.state) sp.append('state', params.state);
      if (params.is_hidden_gem !== undefined) sp.append('is_hidden_gem', String(params.is_hidden_gem));
      if (params.search && params.search.trim()) sp.append('search', params.search.trim());
      const str = sp.toString();
      if (str) query = `?${str}`;
    }

    const res = await apiRequest<Destination[]>(`/api/admin/destinations${query}`, {
      headers: this.getAuthHeaders()
    });

    if (res.data && Array.isArray(res.data)) {
      return res.data;
    }

    // Fallback to public list
    const publicRes = await apiRequest<Destination[]>(`/api/destinations${query}`);
    if (publicRes.data && Array.isArray(publicRes.data)) {
      return publicRes.data;
    }

    return DESTINATIONS_DATA;
  },

  async getDestination(slugOrId: string): Promise<Destination | null> {
    const res = await apiRequest<Destination>(`/api/admin/destinations/${encodeURIComponent(slugOrId)}`, {
      headers: this.getAuthHeaders()
    });

    if (res.data) return res.data;

    // Fallback to public endpoint
    const pubRes = await apiRequest<Destination>(`/api/destinations/${encodeURIComponent(slugOrId)}`);
    if (pubRes.data) return pubRes.data;

    return DESTINATIONS_DATA.find(d => d.slug === slugOrId || d.id === slugOrId) || null;
  },

  async createDestination(data: DestinationFormData): Promise<{ success: boolean; data?: Destination; error?: string; status?: number }> {
    const res = await apiRequest<Destination>('/api/admin/destinations', {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    });

    if (res.data) {
      return { success: true, data: res.data, status: res.status };
    }

    // Specific HTTP error handling per Step 3 specifications
    if (res.status === 401 || res.status === 403) {
      this.logout();
      return {
        success: false,
        status: res.status,
        error: 'Authentication expired or invalid. Please log in again.'
      };
    }

    if (res.status === 409) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'A destination with this name or slug already exists.'
      };
    }

    if (res.status === 422) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'Validation error: please verify all required fields.'
      };
    }

    if (res.status === 500) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'Database operation failed. Destination could not be saved.'
      };
    }

    return {
      success: false,
      status: res.status,
      error: res.error || 'Unable to reach backend server. Please verify the API is running at http://localhost:8000.'
    };
  },

  async updateDestination(slugOrId: string, data: Partial<DestinationFormData>): Promise<{ success: boolean; data?: Destination; error?: string; status?: number }> {
    const res = await apiRequest<Destination>(`/api/admin/destinations/${encodeURIComponent(slugOrId)}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    });

    if (res.data) {
      return { success: true, data: res.data, status: res.status };
    }

    if (res.status === 401 || res.status === 403) {
      this.logout();
      return {
        success: false,
        status: res.status,
        error: 'Authentication expired or invalid. Please log in again.'
      };
    }

    if (res.status === 409) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'A destination with this name or slug already exists.'
      };
    }

    if (res.status === 422) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'Validation error: please verify all required fields.'
      };
    }

    if (res.status === 500) {
      return {
        success: false,
        status: res.status,
        error: res.error || 'Database operation failed. Destination could not be saved.'
      };
    }

    return {
      success: false,
      status: res.status,
      error: res.error || 'Unable to reach backend server. Please verify the API is running at http://localhost:8000.'
    };
  },

  async deleteDestination(slugOrId: string): Promise<{ success: boolean; message?: string; error?: string; status?: number }> {
    const res = await apiRequest<{ success: boolean; message: string }>(`/api/admin/destinations/${encodeURIComponent(slugOrId)}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders()
    });

    if (res.data && res.data.success) {
      return { success: true, message: res.data.message, status: res.status };
    }

    if (res.status === 401 || res.status === 403) {
      this.logout();
      return {
        success: false,
        status: res.status,
        error: 'Authentication expired or invalid. Please log in again.'
      };
    }

    return {
      success: false,
      status: res.status,
      error: res.error || 'Unable to reach backend server. Please verify the API is running at http://localhost:8000.'
    };
  }
};
