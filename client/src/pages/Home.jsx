import React, { useState, useEffect } from 'react';
import { Box, Container, Grid, Skeleton } from '@mui/material';
import Hero from '../components/Hero/Hero.jsx';
import FeaturesSection from '../components/Home/FeaturesSection.jsx';
import LearningPathSection from '../components/Home/LearningPathSection.jsx';
import CommunitySection from '../components/Home/CommunitySection.jsx';
import TestimonialsSection from '../components/Home/TestimonialsSection.jsx';
import FaqSection from '../components/Home/FaqSection.jsx';
import CourseCard from '../components/Cards/CourseCard.jsx';
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx';
import api from '../services/api.js';

export const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedCourses = async () => {
      try {
        const res = await api.get('/courses?limit=3');
        if (res.data.success) {
          setCourses(res.data.courses);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeaturedCourses();
  }, []);

  return (
    <Box sx={{ pb: 10 }}>
      <Hero />
      <FeaturesSection />
      <LearningPathSection />

      {/* Featured Courses Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <SectionTitle title="Explore Featured Programs" subtitle="Programs" />
        <Grid container spacing={4}>
          {loading
            ? Array(3).fill(0).map((_, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Skeleton variant="rectangular" height={180} sx={{ borderRadius: '12px', bgcolor: 'rgba(255,255,255,0.05)' }} />
                  <Skeleton variant="text" sx={{ mt: 2, bgcolor: 'rgba(255,255,255,0.05)' }} />
                  <Skeleton variant="text" width="60%" sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
                </Grid>
              ))
            : courses.map((course) => (
                <Grid item xs={12} sm={6} md={4} key={course._id}>
                  <CourseCard course={course} />
                </Grid>
              ))}
        </Grid>
      </Container>

      <CommunitySection />
      <TestimonialsSection />
      <FaqSection />
    </Box>
  );
};
export default Home;
