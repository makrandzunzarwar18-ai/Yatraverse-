import { UserProfile } from '../types/user';
import { apiRequest } from './apiClient';

const USER_SESSION_KEY = 'yatraverse_user_session';
const USER_TOKEN_KEY = 'yatraverse_user_token';
export const AUTH_CHANGE_EVENT = 'yatraverse-auth-change';

const DEFAULT_GUEST: UserProfile = {
  id: 'guest-explorer',
  name: 'Explorer Guest',
  email: 'guest@yatraverse.local',
  is_guest: true,
  avatar_url:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCS-dBtFysCXSgZWZkzl3Jylyg2olpd-lJ_Ktb_1uTTRdTMCrHJb_edY0mD9coMEUK_sSKDR-cF8tdIaZGvnEE3T8tSb-MHLwDPL9n-zfymOOhE8EEbEAfkl2UMgMTGSlUN_LIc8NIbc9nRkC1eERFop6Ircnmo9H6iUs5lx4ZIWegTAuJXNQDYevGtrjj_3B1Uc_4GZ2WdCH0IvOUR1u8hK__-zqTJ9Vo5w5RgiyDxAI10Ld5rxWaz4A',
  preferred_destinations: [],
  travel_interests: [],
  preferred_style: 'balanced',
  created_at: new Date().toISOString(),
};

interface AuthApiResponse {
  access_token: string;
  token_type: string;
  user: UserProfile;
}

function notifyAuthChange() {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export const authService = {
  getToken(): string | null {
    try {
      return localStorage.getItem(USER_TOKEN_KEY);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    const token = this.getToken();
    const user = this.getCurrentUser();
    return Boolean(token && token.trim().length > 0 && !user.is_guest);
  },

  getCurrentUser(): UserProfile {
    try {
      const stored = localStorage.getItem(USER_SESSION_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as UserProfile;
        if (parsed && !parsed.is_guest) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed reading user session', e);
    }
    return DEFAULT_GUEST;
  },

  setSession(token: string, user: UserProfile) {
    try {
      localStorage.setItem(USER_TOKEN_KEY, token);
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify({ ...user, is_guest: false }));
      notifyAuthChange();
    } catch (e) {
      console.error('Failed saving user session', e);
    }
  },

  async login(email: string, password: string): Promise<{ user?: UserProfile; error?: string }> {
    const res = await apiRequest<AuthApiResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    if (res.error || !res.data?.access_token || !res.data?.user) {
      return { error: res.error || 'Unable to log in. Please verify your credentials.' };
    }

    this.setSession(res.data.access_token, res.data.user);
    return { user: res.data.user };
  },

  async signup(
    name: string,
    email: string,
    password: string
  ): Promise<{ user?: UserProfile; error?: string }> {
    const res = await apiRequest<AuthApiResponse>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    if (res.error || !res.data?.access_token || !res.data?.user) {
      return { error: res.error || 'Unable to create account. Please try again.' };
    }

    this.setSession(res.data.access_token, res.data.user);
    return { user: res.data.user };
  },

  async verifySession(): Promise<UserProfile | null> {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    const res = await apiRequest<UserProfile>('/api/auth/me', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401 || res.status === 403) {
      this.logout();
      return null;
    }

    if (res.data) {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify({ ...res.data, is_guest: false }));
      return res.data;
    }

    return this.isAuthenticated() ? this.getCurrentUser() : null;
  },

  async updateProfile(updates: Partial<UserProfile>): Promise<{ user?: UserProfile; error?: string }> {
    const token = this.getToken();
    if (!token) {
      return { error: 'Not authenticated.' };
    }

    const res = await apiRequest<UserProfile>('/api/auth/profile', {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updates),
    });

    if (res.error || !res.data) {
      return { error: res.error || 'Failed to update profile.' };
    }

    localStorage.setItem(USER_SESSION_KEY, JSON.stringify({ ...res.data, is_guest: false }));
    notifyAuthChange();
    return { user: res.data };
  },

  logout(): UserProfile {
    try {
      localStorage.removeItem(USER_TOKEN_KEY);
      localStorage.removeItem(USER_SESSION_KEY);
      notifyAuthChange();
    } catch (e) {
      console.error('Failed clearing user session', e);
    }
    return DEFAULT_GUEST;
  },
};
