import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const SpaceBackground: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#0B0E14',
        zIndex: -1,
        overflow: 'hidden',
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
        }
      }}
    >
      {/* Stars */}
      {[...Array(150)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: Math.random() }}
          animate={{
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            delay: Math.random() * 10
          }}
          style={{
            position: 'absolute',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: Math.random() * 3 + 'px',
            height: Math.random() * 3 + 'px',
            backgroundColor: '#FFF',
            borderRadius: '50%',
            filter: 'blur(0.5px)'
          }}
        />
      ))}

      {/* Nebula clouds (animated blobs) */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`nebula-${i}`}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            top: `${20 + i * 25}%`,
            left: `${20 + i * 20}%`,
            width: '40vw',
            height: '40vw',
            background: i % 2 === 0 
              ? 'radial-gradient(circle, rgba(139, 92, 246, 0.03) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(236, 72, 153, 0.03) 0%, transparent 70%)',
            filter: 'blur(50px)',
            borderRadius: '50%'
          }}
        />
      ))}
    </Box>
  );
};

export default SpaceBackground;
