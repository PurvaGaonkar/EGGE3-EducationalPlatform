import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const NotFound = () => {
  return (
    <Container maxWidth="md" sx={{ py: 15, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Typography 
          variant="h1" 
          sx={{ 
            fontFamily: 'Outfit', 
            fontSize: { xs: '6rem', md: '8rem' }, 
            fontWeight: 900, 
            color: '#10b981',
            textShadow: '0 0 20px rgba(16,185,129,0.3)',
            lineHeight: 1
          }}
        >
          404
        </Typography>
      </motion.div>
      <Typography variant="h5" sx={{ fontWeight: 700, color: '#fff' }}>
        Page Not Found
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '400px', mx: 'auto' }}>
        The path you are trying to reach does not exist or has been relocated.
      </Typography>
      <Button component={Link} to="/" variant="contained" color="primary" sx={{ mt: 2 }}>
        Go Back Home
      </Button>
    </Container>
  );
};
export default NotFound;
