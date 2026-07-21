import { Review } from '../models/Review.js';
import { Course } from '../models/Course.js';

export const addReview = async (userId, courseId, { rating, comment }) => {
  const course = await Course.findById(courseId);
  if (!course) {
    const error = new Error('Course not found');
    error.statusCode = 404;
    throw error;
  }

  // Check if review already exists
  const existingReview = await Review.findOne({ user: userId, course: courseId });
  if (existingReview) {
    existingReview.rating = rating;
    existingReview.comment = comment;
    await existingReview.save();
  } else {
    await Review.create({ user: userId, course: courseId, rating, comment });
  }

  // Recalculate average rating
  const reviews = await Review.find({ course: courseId });
  const numReviews = reviews.length;
  const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

  course.numReviews = numReviews;
  course.rating = parseFloat(avgRating.toFixed(1));
  await course.save();

  const populatedReview = await Review.findOne({ user: userId, course: courseId }).populate('user', 'name profileImg');
  return populatedReview;
};
