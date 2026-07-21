import express from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';

const router = express.Router();

// Apply auth and admin check to all routes
router.use(protect);
router.use(adminOnly);

router.get('/analytics', adminController.getAnalytics);
router.get('/users', adminController.getUsers);
router.put('/users/:id/role', adminController.editUserRole);
router.delete('/users/:id', adminController.deleteUser);

export default router;
