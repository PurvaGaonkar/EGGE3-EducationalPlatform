import React from 'react';
import { motion } from 'framer-motion';

export const Logo = ({ size = 40, animated = false }) => {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut", repeat: animated ? Infinity : 0, repeatType: "reverse" }
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background container representing the green square in logo */}
      <rect x="5" y="5" width="90" height="90" rx="10" fill="#043224" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" />

      {/* Square border frame broken at top right corner */}
      <motion.path
        d="M 68 22 L 22 22 L 22 78 L 78 78 L 78 32"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#neonGlow)"
        variants={draw}
        initial={animated ? "hidden" : "visible"}
        animate="visible"
      />

      {/* Serif E in center */}
      <text
        x="47"
        y="58"
        fontFamily="Georgia, Garamond, serif"
        fontSize="34"
        fontWeight="bold"
        fill="#ffffff"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        E
      </text>

      {/* Superscript 3 at top right */}
      <text
        x="77"
        y="25"
        fontFamily="Georgia, Garamond, serif"
        fontSize="18"
        fontWeight="bold"
        fill="#10b981"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        3
      </text>
    </svg>
  );
};

export default Logo;
