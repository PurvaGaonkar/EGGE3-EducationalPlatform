import express from 'express';
import * as contactController from '../controllers/contact.controller.js';
import { contactValidator } from '../validators/contact.validator.js';
import { validateRequest } from '../middleware/validator.middleware.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public submission route
router.post('/', contactValidator, validateRequest, contactController.submitContactForm);

// Protected admin routes for messages
router.get('/messages', protect, adminOnly, contactController.getContactMessages);
router.put('/messages/:id/read', protect, adminOnly, contactController.markMessageAsRead);

export default router;
