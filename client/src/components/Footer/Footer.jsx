import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import Logo from '../Loader/Logo.jsx';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.05)', bg: '#09090b', py: 8, mt: 'auto', zIndex: 1, position: 'relative' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Logo size={28} />
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 800, fontFamily: 'Outfit' }}>EDGE³</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, maxWidth: '280px' }}>
              Premium modular online learning and certification platform designed for builders, creators, and engineers.
            </Typography>
            <Box display="flex" gap={1}>
              <IconButton color="primary" component="a" href="https://twitter.com" target="_blank"><FaTwitter /></IconButton>
              <IconButton color="primary" component="a" href="https://linkedin.com" target="_blank"><FaLinkedin /></IconButton>
              <IconButton color="primary" component="a" href="https://github.com" target="_blank"><FaGithub /></IconButton>
            </Box>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>Platform</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link to="/courses" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Courses</Link>
              <Link to="/about" style={{ color: '#a1a1aa', textDecoration: 'none' }}>About Us</Link>
              <Link to="/contact" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Contact</Link>
            </Box>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>Resources</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              <Link to="#" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Privacy Policy</Link>
              <Link to="#" style={{ color: '#a1a1aa', textDecoration: 'none' }}>Terms of Service</Link>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle2" color="text.primary" sx={{ fontWeight: 700, mb: 2 }}>Subscribe to our Newsletter</Typography>
            {subscribed ? (
              <Typography variant="body2" color="primary">Thank you for subscribing!</Typography>
            ) : (
              <Box component="form" onSubmit={handleSubscribe} display="flex" gap={1}>
                <TextField 
                  size="small" 
                  placeholder="name@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'rgba(255,255,255,0.02)',
                      borderRadius: '6px',
                    }
                  }} 
                />
                <Button type="submit" variant="contained" color="primary">Subscribe</Button>
              </Box>
            )}
          </Grid>
        </Grid>
        <Box borderTop="1px solid rgba(255,255,255,0.03)" mt={6} pt={3} textAlign="center">
          <Typography variant="caption" color="text.secondary">
            &copy; {new Date().getFullYear()} EDGE³ Inc. All rights reserved. Made with passion for high quality software.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
export default Footer;
