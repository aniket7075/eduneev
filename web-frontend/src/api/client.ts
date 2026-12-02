import axios from 'axios';

const getBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    let url = import.meta.env.VITE_API_URL;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = url.includes('localhost') ? `http://${url}` : `https://${url}`;
    }
    return url;
  }
  // Automatically use local backend when running on localhost
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000/api';
  }
  return 'https://backend-mu-orpin-66.vercel.app/api';//backend-1-jet.vercel.app
};

const BASE_URL = getBaseUrl();

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const path = window.location.pathname;
      if (path !== '/login' && path !== '/' && !path.startsWith('/enquiry')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const formatMediaUrl = (url: string) => {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  const prefix = BASE_URL.startsWith('http') ? BASE_URL.replace(/\/api\/?$/, '') : '';
  const cleanUrl = url.startsWith('/') ? url : `/${url}`;
  return `${prefix}${cleanUrl}`;
};

export default apiClient;
