const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status?: number;
  is_demo?: boolean;
}

export interface ApiRequestOptions extends RequestInit {
  timeoutMs?: number;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const timeoutMs = options.timeoutMs ?? (endpoint.includes('/itineraries/generate') ? 60000 : 15000);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    const { timeoutMs: _, ...fetchOptions } = options;

    const res = await fetch(url, {
      ...fetchOptions,
      headers,
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errBody = await res.json().catch(() => null);
      let msg = `Server returned status ${res.status}`;
      if (errBody) {
        if (typeof errBody.detail === 'string') {
          msg = errBody.detail;
        } else if (Array.isArray(errBody.detail)) {
          // Format FastAPI validation errors (HTTP 422) into clear, field-level messages
          msg = errBody.detail
            .map((item: any) => {
              const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : 'field';
              return `${field}: ${item.msg}`;
            })
            .join('; ');
        } else if (errBody.message) {
          msg = errBody.message;
        }
      }
      return { error: msg, status: res.status };
    }

    const data = await res.json();
    return { data, status: res.status };
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return {
        error: `Request timed out (${Math.round(timeoutMs / 1000)}s). The server took too long to respond.`,
        status: 408
      };
    }

    const isNetworkOrFetchError =
      !err.status &&
      (err.message === 'Failed to fetch' ||
        err.name === 'TypeError' ||
        String(err.message || '').toLowerCase().includes('failed to fetch') ||
        String(err.message || '').toLowerCase().includes('networkerror') ||
        String(err.message || '').toLowerCase().includes('connection refused'));

    if (isNetworkOrFetchError) {
      return {
        error: `Unable to reach backend server. Please verify the API is running at ${BASE_URL}.`,
        status: 0
      };
    }

    return {
      error: err.message || `Unable to reach backend server. Please verify the API is running at ${BASE_URL}.`,
      status: 0
    };
  }
}
