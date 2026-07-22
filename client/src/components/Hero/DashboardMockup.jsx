import React from 'react';
import { Box, Paper, Typography, CircularProgress, LinearProgress, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import { FaUserCircle, FaBriefcase, FaCode, FaCheckCircle } from 'react-icons/fa';

export const DashboardMockup = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{ width: '100%' }}
    >
      <Paper sx={{
        p: 3,
        background: 'rgba(15, 23, 42, 0.55)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(16, 185, 129, 0.15)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        borderRadius: '16px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <Grid container spacing={2}>
          {/* Top row: Track Progress & Personal Mentor */}
          <Grid item xs={12} sm={4}>
            <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100%" bgcolor="rgba(255,255,255,0.02)" p={2} sx={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, mb: 1 }}>MODULES COMPLETE</Typography>
              <Box position="relative" display="inline-flex">
                <CircularProgress variant="determinate" value={86} size={80} thickness={5} sx={{ color: '#10b981' }} />
                <Box top={0} left={0} bottom={0} right={0} position="absolute" display="flex" alignItems="center" justifyContent="center">
                  <Typography variant="h6" component="div" sx={{ color: '#fff', fontWeight: 800 }}>86%</Typography>
                </Box>
              </Box>
              <Typography variant="caption" sx={{ color: '#34d399', mt: 1, fontWeight: 600 }}>Active Track</Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={8}>
            <Box display="flex" flexDirection="column" gap={1.5} bgcolor="rgba(255,255,255,0.02)" p={2} sx={{ borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', height: '100%' }}>
              <Box display="flex" alignItems="center" gap={1}>
                <FaUserCircle color="#10b981" />
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#fff' }}>Personal Mentor Updates</Typography>
              </Box>
              <Box sx={{ bgcolor: 'rgba(16,185,129,0.08)', p: 1.5, borderRadius: '8px', borderLeft: '3px solid #10b981' }}>
                <Typography variant="caption" sx={{ color: '#d1d5db', display: 'block', lineHeight: 1.4 }}>
                  "Hi Aarav! I reviewed your project integration. Code modularity is perfect. I have scheduled your mock interview for Saturday."
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Bottom row: Tracker metrics */}
          {[
            { label: 'Portfolio Readiness', val: '92 / 100', status: 'Approved by Mentor', progress: 92, icon: <FaCheckCircle color="#10b981" /> },
            { label: 'Active Internships', val: '1 Pending Referral', status: 'Reviewing Resume', progress: 50, icon: <FaBriefcase color="#10b981" /> },
            { label: 'Track Performance', val: 'Full Stack Web Dev', status: 'Excellent Progress', progress: 86, icon: <FaCode color="#10b981" /> }
          ].map((item, idx) => (
            <Grid item xs={12} sm={4} key={idx}>
              <Box p={2} bgcolor="rgba(0,0,0,0.15)" sx={{ borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>{item.label}</Typography>
                  {item.icon}
                </Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff' }}>{item.val}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>{item.status}</Typography>
                <LinearProgress variant="determinate" value={item.progress} sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </motion.div>
  );
};

export default DashboardMockup;
