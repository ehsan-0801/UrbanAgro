import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { create, getOne, list, updateStatus } from './order.controller';

const router = Router();

router.use(authenticate);

router.get('/', list);
router.get('/:id', getOne);
router.post('/', authorize('CUSTOMER'), create);
router.patch('/:id/status', authorize('VENDOR', 'ADMIN'), updateStatus);

export default router;
