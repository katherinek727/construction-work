export interface WorkEntry {
  id: string;
  workDate: Date;
  workTypeId: string;
  volume: number;
  unit: string;
  workerName: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkType {
  id: string;
  name: string;
  description?: string;
  unit: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateWorkEntryDto {
  workDate: Date;
  workTypeId: string;
  volume: number;
  unit: string;
  workerName: string;
  description?: string;
}

export interface UpdateWorkEntryDto {
  workDate?: Date;
  workTypeId?: string;
  volume?: number;
  unit?: string;
  workerName?: string;
  description?: string;
}

export interface WorkEntryWithType extends WorkEntry {
  workType: WorkType;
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
  startDate?: Date;
  endDate?: Date;
  workerName?: string;
  workTypeId?: string;
  page?: number;
  limit?: number;
  sortBy?: 'workDate' | 'createdAt' | 'workerName';
  sortOrder?: 'asc' | 'desc';
}