import React from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import Logo from './Logo.jsx';

export const Loader = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#09090b',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        gap: 3,
      }}
    >
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotateY: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        <Logo size={100} animated={true} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            color: '#10b981', 
            fontWeight: 800, 
            letterSpacing: '0.2em',
            fontFamily: 'Outfit'
          }}
        >
          EDGE³
        </Typography>
      </motion.div>
    </Box>
  );
};
export default Loader;
