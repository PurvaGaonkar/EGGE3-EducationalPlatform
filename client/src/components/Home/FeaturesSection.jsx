import React from 'react';
import { Box, Container, Grid, Card, CardContent, Typography } from '@mui/material';
import { FaBoxes, FaLock, FaCertificate, FaRocket } from 'react-icons/fa';
import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle.jsx';

const features = [
  { title: 'Modular Architecture', desc: 'Every feature split into fine-grained components and separate files for ease of comprehension.', icon: <FaBoxes size={28} /> },
  { title: 'Ironclad JWT Security', desc: 'Secure authorization flows using bcrypt hashes, HTTP-only cookies, and role protections.', icon: <FaLock size={28} /> },
  { title: 'Certified Tracks', desc: 'Earn cryptographic certificates of completion directly upon finishing advanced project tasks.', icon: <FaCertificate size={28} /> },
  { title: 'Vercel-Grade Speed', desc: 'Blazing fast load times with lazy-loaded modules and highly optimized React 19 builds.', icon: <FaRocket size={28} /> },
];

export const FeaturesSection = () => {
  return (
    <Box sx={{ py: 10, position: 'relative' }}>
      <Container maxWidth="lg">
        <SectionTitle title="Engineered for Scalability" subtitle="Key Features" />
        <Grid container spacing={4}>
          {features.map((feat, idx) => (
            <Grid item xs={12} sm={6} md={3} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card sx={{ 
                  height: '100%', 
                  background: 'rgba(15, 23, 42, 0.45)', 
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  p: 2 
                }}>
                  <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ color: '#10b981', display: 'flex', alignItems: 'center' }}>
                      {feat.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff' }}>
                      {feat.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feat.desc}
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
export default FeaturesSection;
