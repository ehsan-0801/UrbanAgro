import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import { book, create, getOne, history, list, update } from './rental.controller';

const router = Router();

router.get('/', list);
router.get('/history/me', authenticate, authorize('CUSTOMER'), history);
router.get('/:id', getOne);
router.post('/', authenticate, authorize('VENDOR'), create);
router.put('/:id', authenticate, authorize('VENDOR', 'ADMIN'), update);
router.post('/:id/book', authenticate, authorize('CUSTOMER'), book);

export default router;
