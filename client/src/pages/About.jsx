import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle/SectionTitle.jsx';

export const About = () => {
  return (
    <Box sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <SectionTitle title="Building the Future Workforce." subtitle="About EDGE³" />
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 8, fontSize: '1.1rem', maxWidth: '700px', mx: 'auto', lineHeight: 1.8 }}>
          EDGE³ exists to bridge the gap between college education and industry expectations by combining personal career tracking, live mentorship, real-world projects, and career support into one unified learning ecosystem.
        </Typography>

        {/* Mission and Vision */}
        <Grid container spacing={4} mb={10}>
          {[
            { title: 'Our Mission', text: 'Empower every student to become industry-ready regardless of college, background, or prior experience.' },
            { title: 'Our Vision', text: "To become India's most trusted personal career tracking and mentorship operating system for students." }
          ].map((item, idx) => (
            <Grid item xs={12} sm={6} key={idx}>
              <Card sx={{ height: '100%', background: 'rgba(15,23,42,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h5" sx={{ color: '#10b981', fontWeight: 800, mb: 2, fontFamily: 'Outfit' }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{item.text}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Gaps vs Solution */}
        <Grid container spacing={4} mb={10}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>The Problem</Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>Traditional education provides degrees but lacks practical experience. Students struggle with:</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              {['Academic skill gaps', 'Generic resume structure', 'Interview anxiety', 'Lack of company-inspired projects', 'Zero industry exposure', 'Fierce competition in placements'].map((p, i) => (
                <Typography key={i} variant="body2" color="error.light" sx={{ fontWeight: 600 }}>• {p}</Typography>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontFamily: 'Outfit', fontWeight: 800, mb: 2, color: '#fff' }}>Our Solution</Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>EDGE³ integrates every career accelerator into one cohesive students workspace:</Typography>
            <Box display="flex" flexDirection="column" gap={1}>
              {['Personalized career tracking', 'Verified projects portfolios', 'Live professional mentorship', 'Milestones and progress checks', 'Structured resume builder', 'Referral networks & placement cell'].map((s, i) => (
                <Typography key={i} variant="body2" color="primary.light" sx={{ fontWeight: 600 }}>• {s}</Typography>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Call to Action */}
        <Box sx={{ p: 6, borderRadius: '12px', background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,78,59,0.15) 100%)', border: '1px solid rgba(16,185,129,0.15)', textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontFamily: 'Outfit', fontWeight: 800, color: '#fff', mb: 2 }}>Ready to Become Industry Ready?</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4, maxWidth: '600px', mx: 'auto' }}>Join thousands of students building successful careers with the EDGE³ Career Operating System.</Typography>
          <Button component={Link} to="/courses" variant="contained" color="primary" size="large">Explore Programs</Button>
        </Box>
      </Container>
    </Box>
  );
};
export default About;
