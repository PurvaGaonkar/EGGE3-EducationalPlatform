import React from 'react';
import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const stats = [
  { value: '10,000+', label: 'Students' },
  { value: '500+', label: 'Industry Mentors' },
  { value: '300+', label: 'Hackathons Run' },
  { value: '120+', label: 'Communities Linked' },
  { value: '50+', label: 'Campus Clubs' }
];

export const CommunitySection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="lg">
        <SectionTitle title="You're Never Learning Alone." subtitle="Ecosystem" />
        <Grid container spacing={3} justifyContent="center">
          {stats.map((stat, idx) => (
            <Grid item xs={6} sm={4} md={2.4} key={idx}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Paper sx={{
                  p: 3,
                  textAlign: 'center',
                  background: 'rgba(15, 23, 42, 0.35)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1
                }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: 'Outfit',
                      fontWeight: 800,
                      color: '#10b981',
                      textShadow: '0 0 10px rgba(16, 185, 129, 0.2)'
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                    {stat.label}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CommunitySection;
