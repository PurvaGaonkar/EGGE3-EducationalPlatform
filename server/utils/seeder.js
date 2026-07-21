import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Review } from '../models/Review.js';

dotenv.config();

const users = [
  {
    name: 'EDGE3 Admin',
    email: 'admin@edge3.cube',
    password: 'password123',
    role: 'admin',
    isVerified: true,
  },
  {
    name: 'Alex Johnson',
    email: 'student@edge3.cube',
    password: 'password123',
    role: 'student',
    isVerified: true,
  }
];

const courses = [
  {
    title: 'MERN Stack Masters: Build Premium SaaS',
    description: 'Learn to design, develop and deploy modern web applications using MongoDB, Express, React and Node.js. Learn styling with Material UI, transitions with Framer Motion, and security with JWT.',
    instructor: 'Dr. Sarah Mitchell',
    category: 'Development',
    difficulty: 'Intermediate',
    duration: '35 hours',
    price: 99.99,
    rating: 4.9,
    numReviews: 2,
    projects: ['Real-time Slack Clone', 'E-Commerce Dashboard', 'EDGE3 Core Platform'],
    syllabus: [
      { title: 'Module 1: Architecture Design', description: 'Design modular MVC server setups and clean folder hierarchies.', duration: '5 hours' },
      { title: 'Module 2: Advanced React & State', description: 'Master React Router DOM, MUI theme customization and JWT Auth contexts.', duration: '15 hours' },
      { title: 'Module 3: Database & Production', description: 'Mongoose schemas, indexes, and cloud hosting solutions.', duration: '15 hours' }
    ]
  },
  {
    title: 'Creative UI/UX Design & High Fidelity Prototypes',
    description: 'Master Vercel, Linear, and Stripe design style aesthetics. Focus on CSS gradients, glassmorphism card techniques, micro-interactions, responsive typography and responsive layouts.',
    instructor: 'Marcus Vance',
    category: 'Design',
    difficulty: 'Beginner',
    duration: '18 hours',
    price: 49.99,
    rating: 4.7,
    numReviews: 1,
    projects: ['Linear Redesign Mockup', 'Payment Checkout UX'],
    syllabus: [
      { title: 'Module 1: Typography and Grids', description: 'Aesthetic rules, spacing scales, and fonts selection.', duration: '8 hours' },
      { title: 'Module 2: Interactive Framer Motion', description: 'Glow cursors, layout shifts, spring animations.', duration: '10 hours' }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edge-cube');
    console.log('Connected for seeding...');

    await User.deleteMany();
    await Course.deleteMany();
    await Enrollment.deleteMany();
    await Review.deleteMany();

    const createdUsers = await User.create(users);
    const student = createdUsers.find(u => u.role === 'student');

    const createdCourses = await Course.create(courses);

    // Add some reviews
    await Review.create([
      { user: student._id, course: createdCourses[0]._id, rating: 5, comment: 'Hands-down the best MERN tutorial I have ever taken. Very modular!' },
      { user: student._id, course: createdCourses[1]._id, rating: 4, comment: 'Beautiful designs and UI practices.' }
    ]);

    // Enroll student in first course
    await Enrollment.create({
      user: student._id,
      course: createdCourses[0]._id,
      progress: 60,
      completedModules: ['Module 1: Architecture Design']
    });

    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
