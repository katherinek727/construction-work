import { z } from 'zod';

export const createWorkEntrySchema = z.object({
  workDate: z.string().datetime().transform(str => new Date(str)),
  workTypeId: z.string().min(1, 'Work type is required'),
  volume: z.number().positive('Volume must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  workerName: z.string().min(2, 'Worker name must be at least 2 characters').max(100, 'Worker name is too long'),
  description: z.string().max(500, 'Description is too long').optional(),
});

export const updateWorkEntrySchema = z.object({
  workDate: z.string().datetime().transform(str => new Date(str)).optional(),
  workTypeId: z.string().min(1, 'Work type is required').optional(),
  volume: z.number().positive('Volume must be positive').optional(),
  unit: z.string().min(1, 'Unit is required').optional(),
  workerName: z.string().min(2, 'Worker name must be at least 2 characters').max(100, 'Worker name is too long').optional(),
  description: z.string().max(500, 'Description is too long').optional(),
});

export const filterWorkEntriesSchema = z.object({
  startDate: z.string().datetime().optional().transform(str => str ? new Date(str) : undefined),
  endDate: z.string().datetime().optional().transform(str => str ? new Date(str) : undefined),
  workerName: z.string().optional(),
  workTypeId: z.string().optional(),
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().min(1).max(100)).default('20'),
  sortBy: z.enum(['workDate', 'createdAt', 'workerName']).default('workDate'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type CreateWorkEntryInput = z.infer<typeof createWorkEntrySchema>;
export type UpdateWorkEntryInput = z.infer<typeof updateWorkEntrySchema>;
export type FilterWorkEntriesInput = z.infer<typeof filterWorkEntriesSchema>;