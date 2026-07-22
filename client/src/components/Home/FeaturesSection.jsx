import React from 'react';
import { Box, Container, Grid, Card, CardContent, Typography, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { FaUserGraduate, FaFolderOpen, FaGraduationCap, FaBriefcase, FaTrophy, FaUsers, FaDotCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const whyEdge = [
  { title: 'Personal Mentorship', desc: 'Each student is tracked personally.', items: ['Resume Reviews', 'Doubt Solving', 'Coding Help', 'Interview Preparation', 'Roadmaps', 'Weekly Live Guidance'], icon: <FaUserGraduate size={24} /> },
  { title: 'Real Projects', desc: 'Work on startup and enterprise-grade code.', items: ['Startup Projects', 'Company Projects', 'Team Collaboration', 'GitHub Portfolio', 'Verified Certificates'], icon: <FaFolderOpen size={24} /> },
  { title: 'Live Mentors', desc: 'Weekly mentoring from active professionals.', items: ['Software Engineers', 'Product Managers', 'UX Designers', 'Founders', 'Career Coaches'], icon: <FaGraduationCap size={24} /> },
  { title: 'Placement Cell', desc: '500+ Partners • 95% Placement Support.', items: ['Resume Building', 'Mock Interviews', 'Referral Network', 'Internships', 'Job Matching'], icon: <FaBriefcase size={24} /> },
  { title: 'Milestone Tracking', desc: 'Track your weekly goals and score.', items: ['Portfolio Readiness', 'Mock Interview Scores', 'Active Applications', 'DSA Milestones', 'Code Performance'], icon: <FaTrophy size={24} /> },
  { title: 'Student Community', desc: 'Join an active developer ecosystem.', items: ['Hackathons', 'Campus Clubs', 'Coding Contests', 'Open Source', 'Study Groups'], icon: <FaUsers size={24} /> }
];

export const FeaturesSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }} id="why-edge">
      <Container maxWidth="lg">
        <SectionTitle title="Not another course platform. A Career Operating System." subtitle="Why EDGE³" />
        <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 6, maxWidth: '600px', mx: 'auto', mt: -4 }}>
          Everything a student needs to become industry-ready—from doubt solving to job offer—in one intelligent ecosystem.
        </Typography>
        <Grid container spacing={3}>
          {whyEdge.map((card, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.05 }} whileHover={{ y: -5 }}>
                <Card sx={{ height: '100%', background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box display="flex" alignItems="center" gap={1.5} mb={1.5} color="#10b981">
                      {card.icon}
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#fff' }}>{card.title}</Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontWeight: 500 }}>{card.desc}</Typography>
                    <Grid container spacing={1}>
                      {card.items.map((item, itemIdx) => (
                        <Grid item xs={6} key={itemIdx} display="flex" alignItems="center" gap={0.5}>
                          <FaDotCircle size={8} color="#10b981" />
                          <Typography variant="caption" color="text.primary" sx={{ fontSize: '0.75rem' }}>{item}</Typography>
                        </Grid>
                      ))}
                    </Grid>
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

export default FeaturesSection;
