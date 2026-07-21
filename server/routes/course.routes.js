import express from 'express';
import * as courseController from '../controllers/course.controller.js';
import * as enrollmentController from '../controllers/enrollment.controller.js';
import { courseValidator } from '../validators/course.validator.js';
import { validateRequest } from '../middleware/validator.middleware.js';
import { protect, adminOnly } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public course routes
router.get('/', courseController.getCourses);
router.get('/:id', courseController.getCourse);

// Protected student routes
router.post('/enroll/now', protect, enrollmentController.enrollInCourse);
router.get('/enrollments/me', protect, enrollmentController.getMyEnrollments);
router.put('/progress/:courseId', protect, enrollmentController.updateMyProgress);
router.post('/:id/reviews', protect, courseController.createCourseReview);

// Admin-only course management routes
router.post('/', protect, adminOnly, courseValidator, validateRequest, courseController.createCourse);
router.put('/:id', protect, adminOnly, courseValidator, validateRequest, courseController.updateCourse);
router.delete('/:id', protect, adminOnly, courseController.deleteCourse);

export default router;
