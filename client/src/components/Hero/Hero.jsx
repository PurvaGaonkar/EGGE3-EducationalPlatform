import React from 'react';
import { Box, Container, Typography, Button, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUserCheck, FaUsers, FaProjectDiagram } from 'react-icons/fa';

export const Hero = () => {
  return (
    <Box sx={{ 
      position: 'relative', 
      pt: { xs: 12, md: 18 }, 
      pb: { xs: 10, md: 16 }, 
      textAlign: 'center',
      overflow: 'hidden' 
    }}>
      <Container maxWidth="md">
        {/* Animated Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h1"
            sx={{
              fontFamily: 'Outfit',
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              fontWeight: 800,
              lineHeight: 1.15,
              mb: 4,
              background: 'linear-gradient(to bottom right, #fff 40%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Become Industry Ready. Not Just Degree Ready.
          </Typography>
        </motion.div>

        

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ 
              mb: 5, 
              fontSize: { xs: '1rem', md: '1.15rem' }, 
              lineHeight: 1.8,
              maxWidth: '720px',
              mx: 'auto'
            }}
          >
            EDGE³ is your career operating system that stays with you from your first year of college to your first job—and beyond. Learn in-demand skills, build an impressive portfolio, receive personalized tracking and mentorship, and become industry-ready through one integrated platform.
          </Typography>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button 
              component={Link} 
              to="/courses" 
              variant="contained" 
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
            >
              Explore Programs
            </Button>
            <Button 
              component={Link} 
              to="/about" 
              variant="outlined" 
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
            >
              Learn More
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Hero;
