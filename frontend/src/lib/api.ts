import axios from 'axios';
import type {
  ApiResponse,
  PaginatedResponse,
  WorkEntryWithType,
  WorkType,
  CreateWorkEntryDto,
  UpdateWorkEntryDto,
  FilterOptions,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token if needed
api.interceptors.request.use(
  (config) => {
    // You can add authentication tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Handle unauthorized access
      console.warn('Unauthorized access');
    } else if (error.response?.status === 404) {
      // Handle not found
      console.warn('Resource not found');
    } else if (error.response?.status === 500) {
      // Handle server errors
      console.error('Server error occurred');
    }
    
    return Promise.reject(error);
  }
);

export const workEntryApi = {
  // Get all work entries with filtering
  getAll: async (filters: FilterOptions = {}): Promise<PaginatedResponse<WorkEntryWithType>> => {
    const params = new URLSearchParams();
    
    // Date format conversion: YYYY-MM-DD → YYYY-MM-DDTHH:mm:ss.sssZ
    if (filters.startDate) {
      const isoStartDate = new Date(filters.startDate + 'T00:00:00.000Z').toISOString();
      params.append('startDate', isoStartDate);
    }
    if (filters.endDate) {
      const isoEndDate = new Date(filters.endDate + 'T23:59:59.999Z').toISOString();
      params.append('endDate', isoEndDate);
    }
    if (filters.workerName) params.append('workerName', filters.workerName);
    if (filters.workTypeId) params.append('workTypeId', filters.workTypeId);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.sortBy) params.append('sortBy', filters.sortBy);
    if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
    
    console.log('API Call with filters:', Object.fromEntries(params));
    
    const response = await api.get<ApiResponse<PaginatedResponse<WorkEntryWithType>>>(
      `/work-entries?${params.toString()}`
    );
    return response.data.data!;
  },
  
  // Get a single work entry
  getById: async (id: string): Promise<WorkEntryWithType> => {
    const response = await api.get<ApiResponse<WorkEntryWithType>>(`/work-entries/${id}`);
    return response.data.data!;
  },
  
  // Create a new work entry
  create: async (data: CreateWorkEntryDto): Promise<WorkEntryWithType> => {
    const response = await api.post<ApiResponse<WorkEntryWithType>>('/work-entries', data);
    return response.data.data!;
  },
  
  // Update a work entry
  update: async (id: string, data: UpdateWorkEntryDto): Promise<WorkEntryWithType> => {
    const response = await api.put<ApiResponse<WorkEntryWithType>>(`/work-entries/${id}`, data);
    return response.data.data!;
  },
  
  // Delete a work entry
  delete: async (id: string): Promise<void> => {
    await api.delete<ApiResponse>(`/work-entries/${id}`);
  },
};

export const workTypeApi = {
  // Get all work types
  getAll: async (): Promise<WorkType[]> => {
    const response = await api.get<ApiResponse<WorkType[]>>('/work-types');
    return response.data.data!;
  },
  
  // Get a single work type
  getById: async (id: string): Promise<WorkType> => {
    const response = await api.get<ApiResponse<WorkType>>(`/work-types/${id}`);
    return response.data.data!;
  },
};

export const healthApi = {
  // Check API health
  check: async (): Promise<{ status: string; timestamp: string; service: string; version: string }> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;