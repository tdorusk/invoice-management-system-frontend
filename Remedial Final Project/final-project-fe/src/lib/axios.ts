import axios from "axios";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Enable sending cookies for CORS
});

// Request interceptor to add JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    // Debug logging
    const url = `${config.baseURL || ''}${config.url || ''}`;

    // Get token from cookies first (for SSR compatibility), then fallback to localStorage
    let token = Cookies.get("token");

    if (!token && typeof window !== "undefined") {
      token = localStorage.getItem("token") || undefined;
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Token attached:', token.substring(0, 30) + '...');
    } else {
      console.warn('NO TOKEN FOUND - User might not be logged in!');
      console.log('Storage contents:', {
        cookie: Cookies.get("token"),
        localStorage: typeof window !== "undefined" ? localStorage.getItem("token") : null,
        user: typeof window !== "undefined" ? localStorage.getItem("user") : null
      });
    }

    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    const url = error.config?.url || '';
    const status = error.response?.status;

    const isStatsEndpoint = url.includes('/dashboard/stats');
    const is404 = status === 404;

    if (!(isStatsEndpoint && is404)) {
      console.error('API Error:', status, url);
      console.error('Error Message:', error.response?.data?.message || error.message);
      console.error('Error Data:', error.response?.data);
    }
    
    if (status === 401) {
      console.error('UNAUTHORIZED - Token invalid/expired. Auto-logout triggered.');
      console.log('Clearing storage and redirecting to login...');

      // Clear both localStorage and cookies
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
      Cookies.remove("token");

      // Redirect to login if not already there
      if (typeof window !== "undefined" && !window.location.pathname.includes("/auth/login")) {
        window.location.href = "/auth/login";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
