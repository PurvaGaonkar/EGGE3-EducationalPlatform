import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

export const TestimonialCard = ({ quote, name, role, rating, avatar }) => {
  return (
    <motion.div whileHover={{ y: -5 }}>
      <Card sx={{ 
        background: 'rgba(15, 23, 42, 0.45)', 
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.06)',
        p: 3, 
        minHeight: '220px', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between' 
      }}>
        <CardContent sx={{ p: 0 }}>
          <FaQuoteLeft style={{ color: '#10b981', fontSize: '1.5rem', marginBottom: '16px' }} />
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', mb: 3 }}>
            "{quote}"
          </Typography>
        </CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar src={avatar} alt={name} sx={{ width: 40, height: 40, border: '1px solid #10b981' }} />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#fff' }}>{name}</Typography>
              <Typography variant="caption" color="text.secondary">{role}</Typography>
            </Box>
          </Box>
          <Box display="flex" gap={0.25}>
            {[...Array(rating)].map((_, i) => (
              <FaStar key={i} color="#10b981" style={{ fontSize: '0.85rem' }} />
            ))}
          </Box>
        </Box>
      </Card>
    </motion.div>
  );
};
export default TestimonialCard;
