// API client utilities for Monastery360

import axios from 'axios';
import type { 
  Monastery, 
  CulturalEvent, 
  LocalService, 
  ArchiveItem, 
  VirtualTour, 
  Booking, 
  ApiResponse,
  SearchFilters 
} from '@/types';
import { API_ENDPOINTS } from './constants';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Generic API methods
export const api = {
  // Generic GET request
  async get<T>(url: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const response = await apiClient.get(url, { params });
    return response.data;
  },

  // Generic POST request
  async post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    const response = await apiClient.post(url, data);
    return response.data;
  },

  // Generic PUT request
  async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    const response = await apiClient.put(url, data);
    return response.data;
  },

  // Generic DELETE request
  async delete<T>(url: string): Promise<ApiResponse<T>> {
    const response = await apiClient.delete(url);
    return response.data;
  },
};

// Monasteries API
export const monasteriesApi = {
  // Get all monasteries with optional filters
  getAll: (filters?: SearchFilters) => 
    api.get<Monastery[]>(API_ENDPOINTS.monasteries, filters),

  // Get monastery by ID
  getById: (id: string) => 
    api.get<Monastery>(`${API_ENDPOINTS.monasteries}/${id}`),

  // Search monasteries
  search: (query: string, filters?: SearchFilters) => 
    api.get<Monastery[]>(`${API_ENDPOINTS.monasteries}/search`, { query, ...filters }),

  // Get monasteries by district
  getByDistrict: (district: string) => 
    api.get<Monastery[]>(`${API_ENDPOINTS.monasteries}/district/${district}`),

  // Get nearby monasteries
  getNearby: (latitude: number, longitude: number, radius = 50) => 
    api.get<Monastery[]>(`${API_ENDPOINTS.monasteries}/nearby`, { 
      latitude, 
      longitude, 
      radius 
    }),
};

// Cultural Events API
export const eventsApi = {
  // Get all events
  getAll: (filters?: SearchFilters) => 
    api.get<CulturalEvent[]>('/api/events', filters),

  // Get event by ID
  getById: (id: string) => 
    api.get<CulturalEvent>(`/api/events/${id}`),

  // Get upcoming events
  getUpcoming: (limit = 10) => 
    api.get<CulturalEvent[]>('/api/events/upcoming', { limit }),

  // Get events by monastery
  getByMonastery: (monasteryId: string) => 
    api.get<CulturalEvent[]>(`/api/events/monastery/${monasteryId}`),

  // Get events by date range
  getByDateRange: (startDate: Date, endDate: Date) => 
    api.get<CulturalEvent[]>('/api/events/date-range', { 
      startDate: startDate.toISOString(), 
      endDate: endDate.toISOString() 
    }),
};

// Local Services API
export const servicesApi = {
  // Get all services
  getAll: (filters?: SearchFilters) => 
    api.get<LocalService[]>(API_ENDPOINTS.services, filters),

  // Get service by ID
  getById: (id: string) => 
    api.get<LocalService>(`${API_ENDPOINTS.services}/${id}`),

  // Get services by type
  getByType: (type: string) => 
    api.get<LocalService[]>(`${API_ENDPOINTS.services}/type/${type}`),

  // Get services by location
  getNearby: (latitude: number, longitude: number, radius = 25) => 
    api.get<LocalService[]>(`${API_ENDPOINTS.services}/nearby`, { 
      latitude, 
      longitude, 
      radius 
    }),
};

// Archive API
export const archiveApi = {
  // Get all archive items
  getAll: (filters?: SearchFilters) => 
    api.get<ArchiveItem[]>(API_ENDPOINTS.archive, filters),

  // Get archive item by ID
  getById: (id: string) => 
    api.get<ArchiveItem>(`${API_ENDPOINTS.archive}/${id}`),

  // Search archive
  search: (query: string, filters?: SearchFilters) => 
    api.get<ArchiveItem[]>(`${API_ENDPOINTS.archive}/search`, { query, ...filters }),

  // Get archive items by monastery
  getByMonastery: (monasteryId: string) => 
    api.get<ArchiveItem[]>(`${API_ENDPOINTS.archive}/monastery/${monasteryId}`),

  // Get archive items by type
  getByType: (type: string) => 
    api.get<ArchiveItem[]>(`${API_ENDPOINTS.archive}/type/${type}`),
};

// Virtual Tours API
export const virtualToursApi = {
  // Get all virtual tours
  getAll: () => 
    api.get<VirtualTour[]>(API_ENDPOINTS.virtualTours),

  // Get virtual tour by ID
  getById: (id: string) => 
    api.get<VirtualTour>(`${API_ENDPOINTS.virtualTours}/${id}`),

  // Get virtual tours by monastery
  getByMonastery: (monasteryId: string) => 
    api.get<VirtualTour[]>(`${API_ENDPOINTS.virtualTours}/monastery/${monasteryId}`),
};

// Bookings API
export const bookingsApi = {
  // Create booking
  create: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>) => 
    api.post<Booking>(API_ENDPOINTS.bookings, bookingData),

  // Get booking by ID
  getById: (id: string) => 
    api.get<Booking>(`${API_ENDPOINTS.bookings}/${id}`),

  // Get user bookings
  getUserBookings: (userId: string) => 
    api.get<Booking[]>(`${API_ENDPOINTS.bookings}/user/${userId}`),

  // Update booking
  update: (id: string, updates: Partial<Booking>) => 
    api.put<Booking>(`${API_ENDPOINTS.bookings}/${id}`, updates),

  // Cancel booking
  cancel: (id: string) => 
    api.put<Booking>(`${API_ENDPOINTS.bookings}/${id}/cancel`, {}),
};

// Search API
export const searchApi = {
  // Global search across all content
  global: (query: string, filters?: SearchFilters) => 
    api.get<{
      monasteries: Monastery[];
      events: CulturalEvent[];
      services: LocalService[];
      archive: ArchiveItem[];
    }>(`${API_ENDPOINTS.search}`, { query, ...filters }),

  // Get search suggestions
  suggestions: (query: string) => 
    api.get<string[]>(`${API_ENDPOINTS.search}/suggestions`, { query }),
};

// Utility functions
export const formatApiUrl = (endpoint: string, params?: Record<string, any>) => {
  const url = new URL(endpoint, process.env.NEXT_PUBLIC_API_BASE_URL || '');
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url.toString();
};

export const handleApiError = (error: any) => {
  console.error('API Error:', error);
  
  if (error.response) {
    // The request was made and the server responded with a status code
    return {
      message: error.response.data?.message || 'Server error occurred',
      status: error.response.status,
      data: error.response.data
    };
  } else if (error.request) {
    // The request was made but no response was received
    return {
      message: 'Network error - please check your connection',
      status: 0
    };
  } else {
    // Something happened in setting up the request
    return {
      message: error.message || 'An unexpected error occurred',
      status: -1
    };
  }
};

export default apiClient;