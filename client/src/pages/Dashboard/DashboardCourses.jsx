import React, { useState, useEffect } from 'react';
import { Grid, Typography, Card, CardContent, Button, Box, LinearProgress } from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../../services/api.js';

export const DashboardCourses = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses/enrollments/me');
        if (res.data.success) {
          setEnrollments(res.data.enrollments);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) return <Typography>Loading purchased courses...</Typography>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>My Learning Library</Typography>
      <Grid container spacing={3}>
        {enrollments.map((enroll) => (
          <Grid item xs={12} sm={6} md={4} key={enroll._id}>
            <Card sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff', mb: 1, minHeight: '3rem' }}>{enroll.course?.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{enroll.course?.category} • {enroll.course?.difficulty}</Typography>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                  <Typography variant="caption" color="text.secondary">Completion</Typography>
                  <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 700 }}>{enroll.progress}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={enroll.progress} sx={{ height: 6, borderRadius: 3, mb: 3 }} />
                <Button component={Link} to={`/courses/${enroll.course?._id}`} variant="contained" color="primary" fullWidth>
                  {enroll.progress > 0 ? 'Resume Track' : 'Start Track'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {enrollments.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3 }}>You have not enrolled in any courses yet. Browse catalog.</Typography>
        )}
      </Grid>
    </Box>
  );
};
export default DashboardCourses;
