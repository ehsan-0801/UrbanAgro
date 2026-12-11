import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { create, getOne, list, remove, update } from './plant.controller';

const router = Router();

router.use(authenticate);

router.get('/', list);
router.get('/:id', getOne);
router.post('/', authorize('VENDOR', 'ADMIN'), create);
router.put('/:id', authorize('VENDOR', 'ADMIN'), update);
router.delete('/:id', authorize('VENDOR', 'ADMIN'), remove);

export default router;
