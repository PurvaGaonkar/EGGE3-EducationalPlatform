import * as enrollmentService from '../services/enrollment.service.js';

export const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body;
    const enrollment = await enrollmentService.enroll(req.user._id, courseId);
    res.status(201).json({ success: true, enrollment });
  } catch (error) {
    next(error);
  }
};

export const getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await enrollmentService.getStudentEnrollments(req.user._id);
    res.status(200).json({ success: true, enrollments });
  } catch (error) {
    next(error);
  }
};

export const updateMyProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const { completedModule, progress } = req.body;
    const enrollment = await enrollmentService.updateStudentProgress(req.user._id, courseId, {
      completedModule,
      progress,
    });
    res.status(200).json({ success: true, enrollment });
  } catch (error) {
    next(error);
  }
};
