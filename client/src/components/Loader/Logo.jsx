import React from 'react';
import { motion } from 'framer-motion';

export const Logo = ({ size = 40, animated = false }) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 2, ease: "easeInOut", repeat: animated ? Infinity : 0, repeatType: "reverse" }
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer Glow Cube Path */}
      <motion.path
        d="M50 15 L85 35 L85 75 L50 95 L15 75 L15 35 Z"
        stroke="url(#emeraldGrad)"
        strokeWidth="3"
        filter="url(#glow)"
        variants={pathVariants}
        initial="hidden"
        animate="visible"
      />
      {/* Inner Cube Y-Axis divider lines */}
      <motion.path
        d="M50 15 L50 95"
        stroke="#10b981"
        strokeWidth="2"
        strokeDasharray="4 4"
        variants={pathVariants}
        initial="hidden"
        animate="visible"
      />
      <motion.path
        d="M15 35 L50 55 L85 35"
        stroke="#10b981"
        strokeWidth="2"
        variants={pathVariants}
        initial="hidden"
        animate="visible"
      />
      <motion.path
        d="M15 75 L50 55 M85 75 L50 55"
        stroke="#047857"
        strokeWidth="2"
        variants={pathVariants}
        initial="hidden"
        animate="visible"
      />
    </svg>
  );
};
export default Logo;
