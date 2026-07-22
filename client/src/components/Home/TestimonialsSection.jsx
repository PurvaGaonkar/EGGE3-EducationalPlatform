import React from 'react';
import { Box, Container, Grid, Card, CardContent, Typography, Avatar, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const successStories = [
  {
    name: 'Aarav Sharma',
    college: 'VCET',
    role: 'Software Engineer',
    company: 'Infosys',
    package: '₹8 LPA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
    journey: 'EDGE3 AI Mentor flagged my resume gaps. After rebuilding my portfolio with real projects, I got direct referrals and cleared the rounds.'
  },
  {
    name: 'Neha Patel',
    college: 'VIT Chennai',
    role: 'Associate UX Designer',
    company: 'Cognizant',
    package: '₹6.5 LPA',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
    journey: 'The UI/UX Masterclass timeline helped me build verified mock projects that impressed recruiters. Placement cell mock interviews prepped me well.'
  },
  {
    name: 'Rohan Mehta',
    college: 'BITS Pilani',
    role: 'ML Engineer Intern',
    company: 'Google',
    package: '₹15 LPA (Equivalent)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150',
    journey: 'Enrolling in AI & Machine Learning tracks gave me access to high fidelity templates. AI Roadmaps helped structure my preparation.'
  }
];

export const TestimonialsSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="lg">
        <SectionTitle title="Student Success Stories" subtitle="Results" />
        <Grid container spacing={4}>
          {successStories.map((story, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <Card sx={{ background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.06)', p: 1 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                      <Avatar src={story.avatar} alt={story.name} sx={{ width: 50, height: 50, border: '2px solid #10b981' }} />
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#fff' }}>{story.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{story.college} • {story.role}</Typography>
                      </Box>
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                      <Chip label={`Placed at: ${story.company}`} size="small" sx={{ bgcolor: 'rgba(16,185,129,0.08)', color: '#34d399', fontWeight: 700 }} />
                      <Typography variant="subtitle2" sx={{ color: '#10b981', fontWeight: 800 }}>{story.package}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', lineHeight: 1.6 }}>
                      "{story.journey}"
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;
