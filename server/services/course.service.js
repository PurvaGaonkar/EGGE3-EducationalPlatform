import { Course } from '../models/Course.js';
import { Review } from '../models/Review.js';

export const queryCourses = async ({ search, category, difficulty, sort, page = 1, limit = 8 }) => {
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (category && category !== 'All') {
    query.category = category;
  }

  if (difficulty && difficulty !== 'All') {
    query.difficulty = difficulty;
  }

  const skip = (page - 1) * limit;
  let sortOption = { createdAt: -1 };

  if (sort === 'price_asc') sortOption = { price: 1 };
  else if (sort === 'price_desc') sortOption = { price: -1 };
  else if (sort === 'rating') sortOption = { rating: -1 };

  const courses = await Course.find(query).sort(sortOption).skip(skip).limit(Number(limit));
  const total = await Course.countDocuments(query);

  return { courses, total, page: Number(page), pages: Math.ceil(total / limit) };
};

export const getCourseDetails = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    const error = new Error('Course not found');
    error.statusCode = 404;
    throw error;
  }
  
  // Find associated reviews
  const reviews = await Review.find({ course: courseId }).populate('user', 'name profileImg');
  return { course, reviews };
};

export const createNewCourse = async (courseData) => {
  return await Course.create(courseData);
};

export const updateExistingCourse = async (courseId, courseData) => {
  const course = await Course.findByIdAndUpdate(courseId, courseData, { new: true, runValidators: true });
  if (!course) {
    const error = new Error('Course not found');
    error.statusCode = 404;
    throw error;
  }
  return course;
};

export const removeCourse = async (courseId) => {
  const course = await Course.findByIdAndDelete(courseId);
  if (!course) {
    const error = new Error('Course not found');
    error.statusCode = 404;
    throw error;
  }
  // Delete reviews & enrollments associated if any
  await Review.deleteMany({ course: courseId });
  return course;
};
