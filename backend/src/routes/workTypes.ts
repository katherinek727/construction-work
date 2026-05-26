import { Router } from 'express';
import { WorkTypeController } from '../controllers/workTypeController';

const router = Router();

// GET /api/work-types - Get all work types
router.get('/', WorkTypeController.getWorkTypes);

// GET /api/work-types/:id - Get a single work type
router.get('/:id', WorkTypeController.getWorkType);

export default router;