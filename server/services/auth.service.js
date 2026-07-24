import { User } from '../models/User.js';
import { generateToken, verifyToken } from '../config/jwt.js';

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 400;
    throw error;
  }
  const user = await User.create({ name, email, password });
  const userResponse = {
    id: user._id, name: user.name, email: user.email,
    role: user.role, profileImg: user.profileImg, isVerified: user.isVerified,
  };
  const token = generateToken({ id: user._id, role: user.role });
  return { user: userResponse, token };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }
  const userResponse = {
    id: user._id, name: user.name, email: user.email,
    role: user.role, profileImg: user.profileImg, isVerified: user.isVerified,
  };
  const token = generateToken({ id: user._id, role: user.role });
  return { user: userResponse, token };
};

export const forgotPasswordUser = async ({ email }) => {
  const user = await User.findOne({ email });
  if (!user) {
    const error = new Error('User not found with this email');
    error.statusCode = 404;
    throw error;
  }
  const resetToken = generateToken({ id: user._id, action: 'reset' });
  return { resetToken };
};

export const resetPasswordUser = async ({ token, password }) => {
  const decoded = verifyToken(token);
  if (!decoded || decoded.action !== 'reset') {
    const error = new Error('Invalid or expired reset token');
    error.statusCode = 400;
    throw error;
  }
  const user = await User.findById(decoded.id);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  user.password = password;
  await user.save();
  return { success: true };
};
