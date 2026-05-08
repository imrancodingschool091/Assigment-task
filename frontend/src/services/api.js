import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// Stories
export const getStories = (page = 1, limit = 10) =>
  API.get(`/stories?page=${page}&limit=${limit}`);
export const getStoryById = (id) => API.get(`/stories/${id}`);
export const toggleBookmark = (id) => API.post(`/stories/${id}/bookmark`);
export const getBookmarkedStories = () => API.get('/stories/bookmarked');

// Scrape
export const triggerScrape = () => API.post('/scrape');

export default API;
