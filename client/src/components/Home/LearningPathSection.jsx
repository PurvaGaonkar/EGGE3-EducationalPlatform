import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const timelineSteps = [
  { title: 'Join EDGE³', desc: 'Register and set up your active student profile.' },
  { title: 'Learn Fundamentals', desc: 'Master coding, databases, and architectural structures.' },
  { title: 'Build Real Projects', desc: 'Collaborate with teams on company-inspired code repositories.' },
  { title: 'AI Career Guidance', desc: 'Get customized roadmap reviews and tips from EDGE AI.' },
  { title: 'Resume Building', desc: 'Optimize your resume sections for automated recruiter screening.' },
  { title: 'Mock Interviews', desc: 'Conduct role-based behavioral & algorithmic live interviews.' },
  { title: 'Internship', desc: 'Land verified internship programs in our hiring partner networks.' },
  { title: 'Placement', desc: 'Settle into permanent software engineering positions at top companies.' },
  { title: 'Career Growth', desc: 'Continue utilizing AI upgrades and certifications for promotions.' }
];

export const LearningPathSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }} id="how-it-works">
      <Container maxWidth="md">
        <SectionTitle title="Your Journey with EDGE³" subtitle="Learning Path" />
        <Box sx={{ position: 'relative', pl: 4, '&:before': { content: '""', position: 'absolute', left: 8, top: 10, bottom: 10, width: 2, bgcolor: 'rgba(16, 185, 129, 0.2)' } }}>
          {timelineSteps.map((step, idx) => (
            <Box key={idx} sx={{ position: 'relative', mb: 5, '&:last-child': { mb: 0 } }}>
              {/* Dot */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0.5 }}
                whileInView={{ scale: 1.2, opacity: 1 }}
                viewport={{ once: true }}
                style={{
                  position: 'absolute',
                  left: -32,
                  top: 4,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 8px #10b981',
                  zIndex: 2
                }}
              />
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#fff', fontSize: '1.1rem' }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {step.desc}
                </Typography>
              </motion.div>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default LearningPathSection;
