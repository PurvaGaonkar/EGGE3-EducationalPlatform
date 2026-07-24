import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';
import { Review } from '../models/Review.js';

dotenv.config();

const users = [
  { name: 'EDGE3 Admin', email: 'admin@edge3.cube', password: 'password123', role: 'admin', isVerified: true },
  { name: 'Aarav Sharma', email: 'student@edge3.cube', password: 'password123', role: 'student', isVerified: true }
];

const categoryImages = {
  'Development': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600',
  'AI': 'https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=600',
  'Data Science': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600',
  'Cloud': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600',
  'Security': 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600',
  'Design': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600',
  'Languages': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600',
  'Interview Prep': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600'
};

const rawPrograms = [
  { title: 'Full Stack Web Development', cat: 'Development', diff: 'Intermediate', dur: '45h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Artificial Intelligence', cat: 'AI', diff: 'Advanced', dur: '50h', inst: 'Prof. Alan Turing' },
  { title: 'Machine Learning', cat: 'AI', diff: 'Intermediate', dur: '40h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Data Science', cat: 'Data Science', diff: 'Beginner', dur: '35h', inst: 'Elena Rostova' },
  { title: 'Cloud Computing', cat: 'Cloud', diff: 'Intermediate', dur: '30h', inst: 'Marcus Vance' },
  { title: 'AWS Cloud Architecture', cat: 'Cloud', diff: 'Advanced', dur: '32h', inst: 'Marcus Vance' },
  { title: 'Microsoft Azure Services', cat: 'Cloud', diff: 'Beginner', dur: '28h', inst: 'Marcus Vance' },
  { title: 'Google Cloud Platform (GCP)', cat: 'Cloud', diff: 'Intermediate', dur: '30h', inst: 'Marcus Vance' },
  { title: 'Cyber Security Essentials', cat: 'Security', diff: 'Beginner', dur: '38h', inst: 'Dmitri Vanko' },
  { title: 'DevOps Engineering', cat: 'Development', diff: 'Advanced', dur: '42h', inst: 'Marcus Vance' },
  { title: 'UI/UX Design Masterclass', cat: 'Design', diff: 'Beginner', dur: '20h', inst: 'Elena Rostova' },
  { title: 'Android Development', cat: 'Development', diff: 'Intermediate', dur: '35h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Blockchain Development', cat: 'Development', diff: 'Advanced', dur: '40h', inst: 'Elena Rostova' },
  { title: 'Python Programming', cat: 'Languages', diff: 'Beginner', dur: '18h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Java Development', cat: 'Languages', diff: 'Beginner', dur: '25h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Data Analytics', cat: 'Data Science', diff: 'Beginner', dur: '24h', inst: 'Elena Rostova' },
  { title: 'DSA & Competitive Programming', cat: 'Interview Prep', diff: 'Intermediate', dur: '45h', inst: 'Dr. Sarah Mitchell' },
  { title: 'Software Engineering Interview Prep', cat: 'Interview Prep', diff: 'Advanced', dur: '30h', inst: 'Marcus Vance' }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/edge-cube');
    console.log('Resetting DB...');
    await User.deleteMany();
    await Course.deleteMany();
    await Enrollment.deleteMany();
    await Review.deleteMany();

    const createdUsers = await User.create(users);
    const student = createdUsers.find(u => u.role === 'student');

    const formattedCourses = rawPrograms.map((p) => ({
      title: p.title,
      description: `Become industry-ready in ${p.title}. Learn essential skills, work on startup-level projects, get mock interviews, and land placements.`,
      instructor: p.inst,
      category: p.cat,
      difficulty: p.diff,
      duration: p.dur,
      rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
      numReviews: Math.floor(Math.random() * 50) + 5,
      thumbnail: categoryImages[p.cat] || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600',
      projects: [`Real-world ${p.title} Integration`, `Enterprise ${p.title} System`],
      syllabus: [
        { title: 'Module 1: Fundamentals', description: 'Core basics and workspace configurations.', duration: '10 hours' },
        { title: 'Module 2: Advanced Projects', description: 'Industry simulation and 1-on-1 feedback.', duration: '15 hours' },
        { title: 'Module 3: Placement Prep', description: 'Mock interviews, resume feedback, and hiring partner calls.', duration: '10 hours' }
      ]
    }));

    const createdCourses = await Course.create(formattedCourses);

    await Enrollment.create({
      user: student._id,
      course: createdCourses[0]._id,
      progress: 86,
      completedModules: ['Module 1: Fundamentals', 'Module 2: Advanced Projects']
    });

    console.log('Seeded database successfully with 18 courses!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedDB();
