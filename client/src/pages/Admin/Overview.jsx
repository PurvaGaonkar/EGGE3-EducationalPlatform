import React, { useState, useEffect } from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { FaUsers, FaGraduationCap, FaReceipt, FaStar } from 'react-icons/fa';
import api from '../../services/api.js';

export const Overview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/admin/analytics');
        if (res.data.success) {
          setStats(res.data.stats);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading || !stats) return <Typography>Loading administrator analytics...</Typography>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 3, color: '#fff' }}>Platform Health Metrics</Typography>
      <Grid container spacing={3}>
        {[
          { title: 'Total Registered Students', value: stats.users, icon: <FaUsers size={28} color="#10b981" /> },
          { title: 'Course Catalogs', value: stats.courses, icon: <FaGraduationCap size={28} color="#10b981" /> },
          { title: 'Student Enrollments', value: stats.enrollments, icon: <FaReceipt size={28} color="#10b981" /> },
          { title: 'Sales Revenues (Simulated)', value: `$${stats.revenue?.toFixed(2)}`, icon: <FaStar size={28} color="#10b981" /> }
        ].map((stat, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Box>
                <Typography color="text.secondary" variant="body2" sx={{ fontWeight: 600 }}>{stat.title}</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 1, color: '#fff' }}>{stat.value}</Typography>
              </Box>
              {stat.icon}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
export default Overview;
