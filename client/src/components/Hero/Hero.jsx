import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <Box sx={{ 
      position: 'relative', 
      pt: { xs: 12, md: 20 }, 
      pb: { xs: 10, md: 16 }, 
      textAlign: 'center',
      overflow: 'hidden' 
    }}>
      <Container maxWidth="md">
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
              lineHeight: 1.1,
              mb: 3,
              background: 'linear-gradient(to bottom right, #fff 40%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Engineering the Future of Modular Education
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ 
              mb: 5, 
              fontWeight: 400, 
              fontSize: { xs: '1rem', md: '1.25rem' }, 
              lineHeight: 1.6,
              maxWidth: '650px',
              mx: 'auto'
            }}
          >
            Unlock expert-led, production-ready MERN stack engineering tracks. Built on Apple-level design, Vercel-like performance, and modular principles.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button 
              component={Link} 
              to="/courses" 
              variant="contained" 
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Explore Tracks
            </Button>
            <Button 
              component={Link} 
              to="/about" 
              variant="outlined" 
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Our Story
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};
export default Hero;
