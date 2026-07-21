import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Contact } from '../models/Contact.js';

export const getAnalyticsStats = async () => {
  const usersCount = await User.countDocuments({ role: 'student' });
  const coursesCount = await Course.countDocuments();
  const enrollmentsCount = await Enrollment.countDocuments();
  
  // Calculate average course rating
  const courses = await Course.find();
  const totalRating = courses.reduce((acc, course) => acc + course.rating, 0);
  const avgRating = coursesCount > 0 ? (totalRating / coursesCount).toFixed(1) : 0;

  // Mock sales revenue based on enrollments and course prices
  let totalRevenue = 0;
  const enrollments = await Enrollment.find().populate('course');
  enrollments.forEach((enrollment) => {
    if (enrollment.course && enrollment.course.price) {
      totalRevenue += enrollment.course.price;
    }
  });

  return {
    users: usersCount,
    courses: coursesCount,
    enrollments: enrollmentsCount,
    revenue: totalRevenue,
    avgRating,
  };
};

export const getAllUsers = async () => {
  return await User.find().select('-password');
};

export const updateUserRole = async (userId, role) => {
  const user = await User.findById(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  user.role = role;
  await user.save();
  return user;
};

export const deleteUserById = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  // Delete reviews & enrollments associated with user
  await Enrollment.deleteMany({ user: userId });
  return user;
};
