import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Container, Grid, Typography, Button, Accordion, AccordionSummary, AccordionDetails, Card, CardContent, Divider, Rating, TextField, Alert } from '@mui/material';
import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth.js';
import api from '../services/api.js';

export const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [success, setSuccess] = useState('');

  const fetchCourseData = async () => {
    try {
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data.course);
      setReviews(res.data.reviews);
      
      if (user) {
        const enrollRes = await api.get('/courses/enrollments/me');
        const isEnrolled = enrollRes.data.enrollments.some(e => e.course._id === id);
        setEnrolled(isEnrolled);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseData();
  }, [id, user]);

  const handleEnroll = async () => {
    if (!user) return navigate('/login');
    try {
      await api.post('/courses/enroll/now', { courseId: id });
      setEnrolled(true);
      setSuccess('Successfully enrolled! Navigating to dashboard...');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/courses/${id}/reviews`, { rating, comment });
      if (res.data.success) {
        setComment('');
        fetchCourseData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading || !course) return <Typography align="center" mt={10}>Loading course details...</Typography>;

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      {success && <Alert severity="success" sx={{ mb: 4 }}>{success}</Alert>}
      <Grid container spacing={5}>
        <Grid item xs={12} md={8}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontFamily: 'Outfit', mb: 2, color: '#fff' }}>{course.title}</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>{course.description}</Typography>
          
          <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Course Curriculum</Typography>
          <Box display="flex" flexDirection="column" gap={1.5} mb={5}>
            {course.syllabus?.map((mod, i) => (
              <Accordion key={i} sx={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#10b981' }} />}>
                  <Typography sx={{ fontWeight: 700, color: '#fff' }}>{mod.title} ({mod.duration})</Typography>
                </AccordionSummary>
                <AccordionDetails><Typography color="text.secondary" variant="body2">{mod.description}</Typography></AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ background: 'rgba(15,23,42,0.4)', border: '1px solid rgba(255,255,255,0.05)', position: 'sticky', top: 100 }}>
            <CardContent sx={{ p: 4 }}>
              <img src={course.thumbnail || 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=600'} alt={course.title} style={{ width: '100%', borderRadius: '8px', marginBottom: '16px' }} />
              <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 800, mb: 2 }}>${course.price}</Typography>
              <Button onClick={handleEnroll} fullWidth variant="contained" size="large" disabled={enrolled}>{enrolled ? 'Enrolled' : 'Enroll Now'}</Button>
              <Divider sx={{ my: 3 }} />
              <Typography variant="body2" color="text.secondary">Instructor: <b>{course.instructor}</b></Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Level: <b>{course.difficulty}</b></Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Duration: <b>{course.duration}</b></Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};
export default CourseDetails;
