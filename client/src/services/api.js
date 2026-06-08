import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT from localStorage on every request
api.interceptors.request.use((config) => {
  const userStr = localStorage.getItem('wms_user');
  if (userStr) {
    try {
      const { token } = JSON.parse(userStr);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      localStorage.removeItem('wms_user');
    }
  }
  return config;
});

// Redirect to login on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('wms_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
