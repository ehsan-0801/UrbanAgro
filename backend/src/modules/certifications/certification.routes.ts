import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import {
  getOne,
  listManaged,
  listPublic,
  submit,
  updateStatus,
} from './certification.controller';

const router = Router();

router.get('/', listPublic);
router.get('/manage', authenticate, authorize('VENDOR', 'ADMIN'), listManaged);
router.get('/:id', getOne);
router.post('/', authenticate, authorize('VENDOR'), submit);
router.patch('/:id/status', authenticate, authorize('ADMIN'), updateStatus);

export default router;
