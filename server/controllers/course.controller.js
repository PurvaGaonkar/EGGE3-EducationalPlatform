import * as courseService from '../services/course.service.js';
import { addReview } from '../services/review.service.js';

export const getCourses = async (req, res, next) => {
  try {
    const { search, category, difficulty, sort, page, limit } = req.query;
    const result = await courseService.queryCourses({ search, category, difficulty, sort, page, limit });
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await courseService.getCourseDetails(id);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req, res, next) => {
  try {
    const newCourse = await courseService.createNewCourse(req.body);
    res.status(201).json({ success: true, course: newCourse });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await courseService.updateExistingCourse(id, req.body);
    res.status(200).json({ success: true, course: updated });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    await courseService.removeCourse(id);
    res.status(200).json({ success: true, message: 'Course deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const createCourseReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const { id } = req.params;
    const review = await addReview(req.user._id, id, { rating, comment });
    res.status(201).json({ success: true, review });
  } catch (error) {
    next(error);
  }
};
