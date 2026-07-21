import { Enrollment } from '../models/Enrollment.js';
import { Course } from '../models/Course.js';

export const enroll = async (userId, courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    const error = new Error('Course not found');
    error.statusCode = 404;
    throw error;
  }

  const existing = await Enrollment.findOne({ user: userId, course: courseId });
  if (existing) {
    return existing;
  }

  return await Enrollment.create({ user: userId, course: courseId });
};

export const getStudentEnrollments = async (userId) => {
  return await Enrollment.find({ user: userId }).populate('course');
};

export const updateStudentProgress = async (userId, courseId, { completedModule, progress }) => {
  const enrollment = await Enrollment.findOne({ user: userId, course: courseId });
  if (!enrollment) {
    const error = new Error('Enrollment not found');
    error.statusCode = 404;
    throw error;
  }

  if (completedModule && !enrollment.completedModules.includes(completedModule)) {
    enrollment.completedModules.push(completedModule);
  }

  if (progress !== undefined) {
    enrollment.progress = progress;
  }

  if (enrollment.progress >= 100) {
    enrollment.isCompleted = true;
    enrollment.certificateUrl = `cert_${enrollment._id}.pdf`; // Mock Certificate ID
  }

  await enrollment.save();
  return enrollment;
};
