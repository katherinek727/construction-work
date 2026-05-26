export interface WorkEntry {
  id: string;
  workDate: string;
  workTypeId: string;
  volume: number;
  unit: string;
  workerName: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkType {
  id: string;
  name: string;
  description?: string;
  unit: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkEntryWithType extends WorkEntry {
  workType: WorkType;
}

export interface CreateWorkEntryDto {
  workDate: string;
  workTypeId: string;
  volume: number;
  unit: string;
  workerName: string;
  description?: string;
}

export interface UpdateWorkEntryDto {
  workDate?: string;
  workTypeId?: string;
  volume?: number;
  unit?: string;
  workerName?: string;
  description?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FilterOptions {
  startDate?: string;
  endDate?: string;
  workerName?: string;
  workTypeId?: string;
  page?: number;
  limit?: number;
  sortBy?: 'workDate' | 'createdAt' | 'workerName';
  sortOrder?: 'asc' | 'desc';
}

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea';
  required: boolean;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}