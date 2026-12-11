import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware';
import { create, getOne, list, remove, update } from './community.controller';

const router = Router();

router.get('/', list);
router.get('/:id', getOne);
router.post('/', authenticate, create);
router.put('/:id', authenticate, update);
router.delete('/:id', authenticate, remove);

export default router;
