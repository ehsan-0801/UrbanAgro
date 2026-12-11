import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { create, getOne, list, mine, remove, update } from './product.controller';

const router = Router();

router.get('/', list);
router.get('/mine', authenticate, authorize('VENDOR', 'ADMIN'), mine);
router.get('/:id', getOne);
router.post('/', authenticate, authorize('VENDOR'), create);
router.put('/:id', authenticate, authorize('VENDOR', 'ADMIN'), update);
router.delete('/:id', authenticate, authorize('VENDOR', 'ADMIN'), remove);

export default router;
