import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx';

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'Head of Curriculum & Author', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150' },
  { name: 'Marcus Vance', role: 'Senior UX Architect', img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150' }
];

export const About = () => {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="md">
        <SectionTitle title="Our Mission & Philosophy" subtitle="About EDGE³" />
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 8, fontSize: '1.1rem', lineHeight: 1.8 }}>
          EDGE³ was founded on the idea that developer education should be as modular and premium as the production-grade platforms developers actually build. We replace bloated, unorganized courses with structured pathways, micro-animations, and clean, readable code bases.
        </Typography>

        {/* Timeline Section */}
        <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4, textAlign: 'center', color: '#fff' }}>
          Platform Timeline
        </Typography>
        <Box display="flex" flexDirection="column" gap={3} mb={10}>
          {[
            { year: '2024', title: 'The Blueprint', desc: 'Conceived the 150-line code constraint idea to simplify full-stack learning.' },
            { year: '2025', title: 'Beta Sandbox', desc: 'Deployed initial seed modules covering MERN stack structures.' },
            { year: '2026', title: 'V1 Launch', desc: 'Official rollout of EDGE³ Platform with complete developer and student portals.' }
          ].map((item, idx) => (
            <Card key={idx} sx={{ background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <CardContent sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 800 }}>{item.year}</Typography>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff' }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Team Section */}
        <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 4, textAlign: 'center', color: '#fff' }}>
          Meet the Instructors
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {team.map((t, idx) => (
            <Grid item xs={12} sm={6} key={idx}>
              <Box display="flex" flexDirection="column" alignItems="center" sx={{ textAlign: 'center' }}>
                <Avatar src={t.img} alt={t.name} sx={{ width: 100, height: 100, mb: 2, border: '2px solid #10b981' }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff' }}>{t.name}</Typography>
                <Typography variant="body2" color="text.secondary">{t.role}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
export default About;
