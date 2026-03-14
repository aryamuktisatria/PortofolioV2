import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { hideWelcomeCurtain } from '../store/slices/uiSlice';

const WelcomeCurtain: React.FC = () => {
  const dispatch = useDispatch();
  const [showIntro, setShowIntro] = useState(false);
  const [showCrawl, setShowCrawl] = useState(false);

  // 1. Optimasi: Gunakan useMemo agar bintang tidak di-render ulang setiap state berubah
  const stars = useMemo(() => 
    [...Array(100)].map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 3
    })), []);

  useEffect(() => {
    // Sequence Timeline:
    // 0.0s: Komponen Mount
    // 0.5s: Intro Muncul (A long time ago...)
    // 3.5s: Intro Hilang, Crawl Mulai
    // 15.0s: Selesai (Masuk ke App)
    
    const introTimer = setTimeout(() => setShowIntro(true), 500);
    
    const crawlTimer = setTimeout(() => {
      setShowIntro(false);
      setShowCrawl(true);
    }, 3500);

    const finishTimer = setTimeout(() => {
      dispatch(hideWelcomeCurtain());
    }, 15000); // Waktu total disesuaikan agar teks selesai berjalan

    return () => {
      clearTimeout(introTimer);
      clearTimeout(crawlTimer);
      clearTimeout(finishTimer);
    };
  }, [dispatch]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#000',
        zIndex: 9999,
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* --- LAYER 1: BACKGROUND STARS --- */}
      {/* Menggunakan pointerEvents none agar tidak menghalangi klik/select jika diperlukan */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        {stars.map((star) => (
          <motion.div
            key={star.id}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut"
            }}
            style={{
              position: 'absolute',
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: '#FFF',
              borderRadius: '50%',
              boxShadow: '0 0 2px #FFF'
            }}
          />
        ))}
      </Box>

      {/* --- LAYER 2: CONTENT --- */}
      <Box 
        sx={{ 
          position: 'relative', 
          zIndex: 10, 
          width: '100%', 
          height: '100%', 
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <AnimatePresence mode="wait">
          {/* STEP 1: INTRO TEXT */}
          {showIntro && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              style={{ textAlign: 'center', maxWidth: '80%' }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  color: '#4DB8FF', 
                  letterSpacing: { xs: '1px', md: '2px' },
                  fontSize: { xs: '1rem', md: '1.5rem' },
                  fontWeight: 500
                }}
              >
                A long time ago, in a web browser far, far away...
              </Typography>
            </motion.div>
          )}

          {/* STEP 2: THE CRAWL */}
          {showCrawl && (
            <Box
              key="crawl"
              sx={{
                width: '100%',
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                // Perspective container is crucial for the 3D effect
                perspective: '300px', 
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <motion.div
                initial={{ 
                  rotateX: 25, // Jangan terlalu miring (45) agar lebih mudah dibaca
                  y: '110%',   // Mulai tepat di bawah layar
                  opacity: 0 
                }}
                animate={{ 
                  rotateX: 25, 
                  y: '-150%',  // Jalan sampai jauh di atas layar
                  opacity: 1 
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 12, // Diperlambat agar lancar & terbaca
                  ease: "linear",
                }}
                style={{
                  position: 'absolute',
                  top: 0,
                  width: '90%',
                  maxWidth: '700px',
                  textAlign: 'center',
                  transformOrigin: '50% 100%', // Titik putar di bawah
                }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    color: '#FFD700',
                    fontWeight: 900,
                    fontSize: { xs: '2rem', md: '4rem' },
                    lineHeight: 1,
                    mb: 4,
                    textTransform: 'uppercase'
                  }}
                >
                  Welcome To My Portfolio
                </Typography>

                <Typography
                  variant="h4"
                  sx={{
                    color: '#FFD700',
                    fontWeight: 700,
                    fontSize: { xs: '1.2rem', md: '2rem' },
                    mb: 4,
                    textTransform: 'uppercase'
                  }}
                >
                  Aryamukti Satria Hendrayana
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: '#FFD700',
                    fontSize: { xs: '1rem', md: '1.5rem' },
                    lineHeight: 1.8,
                    fontWeight: 600,
                    textAlign: 'justify',
                    textAlignLast: 'center' // Agar baris terakhir di tengah
                  }}
                >
                  It is a period of digital innovation. Exploring the vast realms of software development, 
                  I have set out on a journey to build cosmic digital experiences. 
                  <br /><br />
                  Coding among the stars, aiming to bring balance to the user interface and the server-side alike. 
                  Prepare to enter a portfolio filled with dedication, logic, and creativity.
                </Typography>
              </motion.div>
              
              {/* Fade Overlay di bagian atas agar teks menghilang perlahan saat naik */}
              <Box 
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '20%',
                  background: 'linear-gradient(to bottom, #000 0%, transparent 100%)',
                  zIndex: 20
                }} 
              />
            </Box>
          )}
        </AnimatePresence>
      </Box>
    </motion.div>
  );
};

export default WelcomeCurtain;
