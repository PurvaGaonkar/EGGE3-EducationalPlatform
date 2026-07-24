import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Loader from '../components/Loader/Loader.jsx';
import MainLayout from '../layouts/MainLayout.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import ProtectedRoute from '../components/ProtectedRoute.jsx';

// Lazy load Pages
const Home = lazy(() => import('../pages/Home.jsx'));
const About = lazy(() => import('../pages/About.jsx'));
const Courses = lazy(() => import('../pages/Courses.jsx'));
const CourseDetails = lazy(() => import('../pages/CourseDetails.jsx'));
const Contact = lazy(() => import('../pages/Contact.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));
const Register = lazy(() => import('../pages/Register.jsx'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('../pages/ResetPassword.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

// Dashboard Pages
const Overview = lazy(() => import('../pages/Dashboard/Overview.jsx'));
const DashboardCourses = lazy(() => import('../pages/Dashboard/DashboardCourses.jsx'));
const Certificates = lazy(() => import('../pages/Dashboard/Certificates.jsx'));
const Settings = lazy(() => import('../pages/Dashboard/Settings.jsx'));

// Admin Pages
const AdminLayout = lazy(() => import('../layouts/AdminLayout.jsx'));
const AdminOverview = lazy(() => import('../pages/Admin/Overview.jsx'));
const AdminCourses = lazy(() => import('../pages/Admin/Courses.jsx'));
const AdminUsers = lazy(() => import('../pages/Admin/Users.jsx'));
const AdminMessages = lazy(() => import('../pages/Admin/Messages.jsx'));

export const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<Overview />} />
          <Route path="courses" element={<DashboardCourses />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminOverview />} />
          <Route path="courses" element={<AdminCourses />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="messages" element={<AdminMessages />} />
        </Route>
      </Routes>
    </Suspense>
  );
};
export default AppRoutes;
