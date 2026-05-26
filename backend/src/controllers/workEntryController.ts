import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { 
  createWorkEntrySchema, 
  updateWorkEntrySchema, 
  filterWorkEntriesSchema,
  type CreateWorkEntryInput,
  type UpdateWorkEntryInput,
  type FilterWorkEntriesInput
} from '../lib/validation';
import { ApiResponse, PaginatedResponse, WorkEntryWithType } from '../types';

export class WorkEntryController {
  /**
   * Get all work entries with filtering and pagination
   */
  static async getWorkEntries(req: Request, res: Response<ApiResponse<PaginatedResponse<WorkEntryWithType>>>) {
    try {
      const query = filterWorkEntriesSchema.parse(req.query);
      
      const where: any = {};
      
      if (query.startDate || query.endDate) {
        where.workDate = {};
        if (query.startDate) {
          where.workDate.gte = query.startDate;
        }
        if (query.endDate) {
          where.workDate.lte = query.endDate;
        }
      }
      
      if (query.workerName) {
        where.workerName = {
          contains: query.workerName,
          mode: 'insensitive' as const,
        };
      }
      
      if (query.workTypeId) {
        where.workTypeId = query.workTypeId;
      }
      
      const [total, items] = await Promise.all([
        prisma.workEntry.count({ where }),
        prisma.workEntry.findMany({
          where,
          include: {
            workType: true,
          },
          orderBy: {
            [query.sortBy]: query.sortOrder,
          },
          skip: (query.page - 1) * query.limit,
          take: query.limit,
        }),
      ]);
      
      const response: ApiResponse<PaginatedResponse<WorkEntryWithType>> = {
        success: true,
        data: {
          items,
          total,
          page: query.page,
          limit: query.limit,
          totalPages: Math.ceil(total / query.limit),
        },
      };
      
      res.json(response);
    } catch (error) {
      console.error('Error fetching work entries:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch work entries',
      });
    }
  }
  
  /**
   * Get a single work entry by ID
   */
  static async getWorkEntry(req: Request, res: Response<ApiResponse<WorkEntryWithType>>) {
    try {
      const { id } = req.params;
      
      const workEntry = await prisma.workEntry.findUnique({
        where: { id },
        include: {
          workType: true,
        },
      });
      
      if (!workEntry) {
        return res.status(404).json({
          success: false,
          error: 'Work entry not found',
        });
      }
      
      res.json({
        success: true,
        data: workEntry,
      });
    } catch (error) {
      console.error('Error fetching work entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch work entry',
      });
    }
  }
  
  /**
   * Create a new work entry
   */
  static async createWorkEntry(req: Request, res: Response<ApiResponse<WorkEntryWithType>>) {
    try {
      const data = createWorkEntrySchema.parse(req.body);
      
      // Verify work type exists
      const workType = await prisma.workType.findUnique({
        where: { id: data.workTypeId },
      });
      
      if (!workType) {
        return res.status(400).json({
          success: false,
          error: 'Invalid work type',
        });
      }
      
      const workEntry = await prisma.workEntry.create({
        data: {
          ...data,
          workTypeId: data.workTypeId,
        },
        include: {
          workType: true,
        },
      });
      
      res.status(201).json({
        success: true,
        data: workEntry,
        message: 'Work entry created successfully',
      });
    } catch (error) {
      console.error('Error creating work entry:', error);
      
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          error: 'Validation failed',
          message: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        error: 'Failed to create work entry',
      });
    }
  }
  
  /**
   * Update an existing work entry
   */
  static async updateWorkEntry(req: Request, res: Response<ApiResponse<WorkEntryWithType>>) {
    try {
      const { id } = req.params;
      const data = updateWorkEntrySchema.parse(req.body);
      
      // Check if work entry exists
      const existingEntry = await prisma.workEntry.findUnique({
        where: { id },
      });
      
      if (!existingEntry) {
        return res.status(404).json({
          success: false,
          error: 'Work entry not found',
        });
      }
      
      // Verify work type exists if provided
      if (data.workTypeId) {
        const workType = await prisma.workType.findUnique({
          where: { id: data.workTypeId },
        });
        
        if (!workType) {
          return res.status(400).json({
            success: false,
            error: 'Invalid work type',
          });
        }
      }
      
      const workEntry = await prisma.workEntry.update({
        where: { id },
        data,
        include: {
          workType: true,
        },
      });
      
      res.json({
        success: true,
        data: workEntry,
        message: 'Work entry updated successfully',
      });
    } catch (error) {
      console.error('Error updating work entry:', error);
      
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          error: 'Validation failed',
          message: error.message,
        });
      }
      
      res.status(500).json({
        success: false,
        error: 'Failed to update work entry',
      });
    }
  }
  
  /**
   * Delete a work entry
   */
  static async deleteWorkEntry(req: Request, res: Response<ApiResponse>) {
    try {
      const { id } = req.params;
      
      // Check if work entry exists
      const existingEntry = await prisma.workEntry.findUnique({
        where: { id },
      });
      
      if (!existingEntry) {
        return res.status(404).json({
          success: false,
          error: 'Work entry not found',
        });
      }
      
      await prisma.workEntry.delete({
        where: { id },
      });
      
      res.json({
        success: true,
        message: 'Work entry deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting work entry:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to delete work entry',
      });
    }
  }
}