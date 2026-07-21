import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

export const SectionTitle = ({ title, subtitle, align = 'center' }) => {
  return (
    <Box sx={{ mb: 6, textAlign: align }}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {subtitle && (
          <Typography
            variant="caption"
            sx={{
              color: '#10b981',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              mb: 1.5,
              display: 'inline-block',
            }}
          >
            {subtitle}
          </Typography>
        )}
        <Typography
          variant="h2"
          sx={{
            fontFamily: 'Outfit',
            fontWeight: 800,
            fontSize: { xs: '2rem', md: '2.5rem' },
            color: '#fff',
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>
      </motion.div>
    </Box>
  );
};
export default SectionTitle;
