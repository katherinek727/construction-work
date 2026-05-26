import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { ApiResponse } from '../types';

export class WorkTypeController {
  /**
   * Get all work types
   */
  static async getWorkTypes(req: Request, res: Response<ApiResponse>) {
    try {
      const workTypes = await prisma.workType.findMany({
        orderBy: {
          name: 'asc',
        },
      });
      
      res.json({
        success: true,
        data: workTypes,
      });
    } catch (error) {
      console.error('Error fetching work types:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch work types',
      });
    }
  }
  
  /**
   * Get a single work type by ID
   */
  static async getWorkType(req: Request, res: Response<ApiResponse>) {
    try {
      const { id } = req.params;
      
      const workType = await prisma.workType.findUnique({
        where: { id },
      });
      
      if (!workType) {
        return res.status(404).json({
          success: false,
          error: 'Work type not found',
        });
      }
      
      res.json({
        success: true,
        data: workType,
      });
    } catch (error) {
      console.error('Error fetching work type:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch work type',
      });
    }
  }
}