import { Router } from 'express';
import { WorkEntryController } from '../controllers/workEntryController';

const router = Router();

// GET /api/work-entries - Get all work entries with filtering
router.get('/', WorkEntryController.getWorkEntries);

// GET /api/work-entries/:id - Get a single work entry
router.get('/:id', WorkEntryController.getWorkEntry);

// POST /api/work-entries - Create a new work entry
router.post('/', WorkEntryController.createWorkEntry);

// PUT /api/work-entries/:id - Update a work entry
router.put('/:id', WorkEntryController.updateWorkEntry);

// DELETE /api/work-entries/:id - Delete a work entry
router.delete('/:id', WorkEntryController.deleteWorkEntry);

export default router;