import React, { useState } from 'react';
import { Box, Container, Grid, Paper, Typography, Slider, CircularProgress } from '@mui/material';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

export const CareerScoreSection = () => {
  const [metrics, setMetrics] = useState({
    coding: 85,
    projects: 90,
    communication: 75,
    resume: 80,
    problemSolving: 92,
    interview: 82,
  });

  const handleSliderChange = (name) => (e, val) => {
    setMetrics((prev) => ({ ...prev, [name]: val }));
  };

  // Calculate average career score
  const score = Math.round(
    (metrics.coding + metrics.projects + metrics.communication + metrics.resume + metrics.problemSolving + metrics.interview) / 6
  );

  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="lg">
        <SectionTitle title="Calculate Your Career Readiness" subtitle="Career Score" />
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 6, maxWidth: '600px', mx: 'auto', mt: -4 }}>
          Fine-tune your skills to see how your Career Score shifts. Our partner companies hire students based on their verified Score.
        </Typography>

        <Paper sx={{ p: 4, background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
          <Grid container spacing={4} alignItems="center">
            {/* Left side: Animated circular gauge */}
            <Grid item xs={12} md={4} display="flex" flexDirection="column" alignItems="center">
              <Box position="relative" display="inline-flex" mb={2}>
                <CircularProgress variant="determinate" value={score} size={150} thickness={5} sx={{ color: '#10b981' }} />
                <Box top={0} left={0} bottom={0} right={0} position="absolute" display="flex" flexDirection="column" alignItems="center" justifyContent="center">
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#fff' }}>{score}%</Typography>
                  <Typography variant="caption" color="text.secondary">READY</Typography>
                </Box>
              </Box>
              <Typography variant="subtitle2" sx={{ color: score >= 85 ? '#34d399' : '#a1a1aa', fontWeight: 700 }}>
                {score >= 85 ? 'Qualified for Referrals' : 'Needs Project Improvement'}
              </Typography>
            </Grid>

            {/* Right side: Interacting sliders */}
            <Grid item xs={12} md={8}>
              <Grid container spacing={3}>
                {[
                  { label: 'Coding Skills', key: 'coding' },
                  { label: 'Project Portfolio', key: 'projects' },
                  { label: 'Communication & Pitch', key: 'communication' },
                  { label: 'Resume Score', key: 'resume' },
                  { label: 'Problem Solving (DSA)', key: 'problemSolving' },
                  { label: 'Mock Interview Readiness', key: 'interview' }
                ].map((slider) => (
                  <Grid item xs={12} sm={6} key={slider.key}>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#fff' }}>{slider.label}</Typography>
                      <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 700 }}>{metrics[slider.key]}%</Typography>
                    </Box>
                    <Slider
                      value={metrics[slider.key]}
                      onChange={handleSliderChange(slider.key)}
                      min={0}
                      max={100}
                      sx={{
                        color: '#10b981',
                        '& .MuiSlider-thumb': {
                          '&:hover, &.Mui-focusVisible': {
                            boxShadow: '0px 0px 0px 8px rgba(16, 185, 129, 0.16)',
                          },
                        },
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default CareerScoreSection;
