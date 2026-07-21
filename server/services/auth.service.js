import { User } from '../models/User.js';
import { generateToken } from '../config/jwt.js';

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.create({ name, email, password });
  
  // Omit password from return
  const userResponse = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImg: user.profileImg,
    isVerified: user.isVerified,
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
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImg: user.profileImg,
    isVerified: user.isVerified,
  };

  const token = generateToken({ id: user._id, role: user.role });
  return { user: userResponse, token };
};
