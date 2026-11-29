// In production (Vercel), set VITE_API_URL env var to your Render backend URL
// e.g., VITE_API_URL=https://v2cskillkart-backend.onrender.com/api
// Locally it defaults to http://127.0.0.1:8000/api
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const getAuthToken = () => localStorage.getItem('v2c_token');
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('v2c_token', token);
  } else {
    localStorage.removeItem('v2c_token');
  }
};

export const getStoredUser = () => {
  const user = localStorage.getItem('v2c_user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user) => {
  if (user) {
    localStorage.setItem('v2c_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('v2c_user');
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Accept': 'application/json',
    ...(options.headers || {}),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Token ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type') || '';
  let data = null;
  if (contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    let errorMsg = 'An error occurred';
    if (typeof data === 'object' && data !== null) {
      if (data.error) errorMsg = data.error;
      else if (data.detail) errorMsg = data.detail;
      else {
        // Collect field validation errors
        const entries = Object.entries(data);
        if (entries.length > 0) {
          errorMsg = entries.map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(', ') : msgs}`).join('\n');
        }
      }
    }
    throw new Error(errorMsg);
  }

  return data;
};

export const api = {
  // Auth
  register: (payload) => apiRequest('/auth/register/', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),

  login: (credentials) => apiRequest('/auth/login/', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),

  getProfileMe: () => apiRequest('/auth/me/'),

  updateProfile: (data) => {
    let body;
    let headers = {};
    if (data instanceof FormData) {
      body = data;
    } else {
      body = JSON.stringify(data);
    }
    return apiRequest('/auth/me/', {
      method: 'PUT',
      headers,
      body
    });
  },

  // Skills
  getSkills: () => apiRequest('/skills/'),
  createSkill: (payload) => apiRequest('/skills/', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),

  // Service Providers
  getProviders: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.skill) query.append('skill', params.skill);
    if (params.city) query.append('city', params.city);
    const qs = query.toString();
    return apiRequest(`/providers/${qs ? `?${qs}` : ''}`);
  },

  getProviderDetail: (id) => apiRequest(`/providers/${id}/`),

  // Hire & Reviews
  hireProvider: (payload) => apiRequest('/hires/', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),

  getMyHires: () => apiRequest('/hires/'),

  verifyHireOtp: (hireId, otp) => apiRequest(`/hires/${hireId}/verify-otp/`, {
    method: 'POST',
    body: JSON.stringify({ otp })
  }),

  cancelHireRequest: (hireId) => apiRequest(`/hires/${hireId}/cancel/`, {
    method: 'POST'
  }),

  addReview: (providerId, payload) => apiRequest(`/providers/${providerId}/reviews/`, {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
};
