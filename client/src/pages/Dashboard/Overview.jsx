import React, { useState, useEffect } from 'react';
import { Grid, Paper, Typography, Box, LinearProgress, Card, CardContent, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaAward, FaChartLine } from 'react-icons/fa';
import api from '../../services/api.js';

export const Overview = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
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
    fetchEnrollments();
  }, []);

  const totalEnrolled = enrollments.length;
  const completed = enrollments.filter(e => e.isCompleted).length;
  const avgProgress = totalEnrolled > 0 
    ? Math.round(enrollments.reduce((acc, item) => item.progress + acc, 0) / totalEnrolled) 
    : 0;

  if (loading) return <Typography>Loading dashboard overview...</Typography>;

  return (
    <Box>
      <Grid container spacing={3} mb={4}>
        {[
          { title: 'Enrolled Courses', value: totalEnrolled, icon: <FaBookOpen size={24} color="#10b981" /> },
          { title: 'Avg Progress', value: `${avgProgress}%`, icon: <FaChartLine size={24} color="#10b981" /> },
          { title: 'Certificates Unlocked', value: completed, icon: <FaAward size={24} color="#10b981" /> }
        ].map((stat, idx) => (
          <Grid item xs={12} sm={4} key={idx}>
            <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(15,23,42,0.3)' }}>
              <Box>
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 600 }}>{stat.title}</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: '#fff' }}>{stat.value}</Typography>
              </Box>
              {stat.icon}
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Course Tracks Progress</Typography>
      <Grid container spacing={3}>
        {enrollments.map((enroll) => (
          <Grid item xs={12} md={6} key={enroll._id}>
            <Card sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff', mb: 1 }}>{enroll.course?.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Instructor: {enroll.course?.instructor}</Typography>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                  <Typography variant="caption" color="text.secondary">Progress</Typography>
                  <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 700 }}>{enroll.progress}%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={enroll.progress} sx={{ height: 6, borderRadius: 3, mb: 3 }} />
                <Button component={Link} to={`/courses/${enroll.course?._id}`} variant="outlined" color="primary" fullWidth size="small">
                  View Syllabus & Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {enrollments.length === 0 && (
          <Grid item xs={12}><Typography color="text.secondary">You are not enrolled in any courses yet. <Link to="/courses" style={{ color: '#10b981' }}>Browse tracks</Link>.</Typography></Grid>
        )}
      </Grid>
    </Box>
  );
};
export default Overview;
