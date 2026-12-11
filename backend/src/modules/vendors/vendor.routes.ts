import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware';
import {
  adminManageVendor,
  createProfile,
  getVendor,
  getVendors,
  updateProfile,
} from './vendor.controller';

const router = Router();

router.get('/', getVendors);
router.get('/:id', getVendor);
router.post('/profile', authenticate, authorize('VENDOR'), createProfile);
router.put('/profile', authenticate, authorize('VENDOR'), updateProfile);
router.patch('/:id/manage', authenticate, authorize('ADMIN'), adminManageVendor);

export default router;
