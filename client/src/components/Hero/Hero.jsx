import React from 'react';
import { Box, Container, Typography, Button, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import DashboardMockup from './DashboardMockup.jsx';

export const Hero = () => {
  return (
    <Box sx={{ 
      position: 'relative', 
      pt: { xs: 8, md: 12 }, 
      pb: { xs: 8, md: 12 }, 
      overflow: 'hidden' 
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontFamily: 'Outfit',
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '3.8rem' },
                  fontWeight: 800,
                  lineHeight: 1.1,
                  mb: 2,
                  background: 'linear-gradient(to bottom right, #fff 40%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Become Industry Ready. Not Just Degree Ready.
              </Typography>
              
              <Typography
                variant="subtitle1"
                sx={{ color: '#10b981', fontWeight: 700, letterSpacing: '0.05em', mb: 2, textTransform: 'uppercase' }}
              >
                Tracked Personally • Live Mentoring • Real Projects
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4, fontSize: '1.05rem', lineHeight: 1.7 }}
              >
                EDGE³ is your career operating system that stays with you from your first year of college to your first job—and beyond. Learn in-demand skills, build an impressive portfolio, receive personalized tracking and mentorship, and become industry-ready through one integrated platform.
              </Typography>

              <Box display="flex" gap={2} flexWrap="wrap">
                <Button component={Link} to="/courses" variant="contained" color="primary" size="large" sx={{ px: 3, py: 1.5 }}>
                  Explore Programs
                </Button>
                <Button component="a" href="#how-it-works" variant="outlined" color="primary" size="large" sx={{ px: 3, py: 1.5 }}>
                  How It Works
                </Button>
              </Box>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <DashboardMockup />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
