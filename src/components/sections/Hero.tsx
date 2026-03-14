import React, { useState, useEffect } from 'react';
import { Box, Typography, Container, Button, useTheme, useMediaQuery, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { portfolioData } from '../../data/portfolioData';

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const currentRole = portfolioData.personalInfo.roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % portfolioData.personalInfo.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        pt: { xs: 15, md: 10 },
        pb: { xs: 10, md: 0 }
      }}
    >
      <Container>
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 2, md: 1 } }}>
            <Box sx={{ maxWidth: '800px', mx: { xs: 'auto', md: '0' }, textAlign: { xs: 'center', md: 'left' } }}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 600,
                    letterSpacing: 2,
                    mb: 1,
                    textTransform: 'uppercase'
                  }}
                >
                  Building the Future
                </Typography>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '5rem' },
                    fontWeight: 900,
                    mb: 2,
                    lineHeight: 1.1
                  }}
                >
                  I'm <span style={{ color: theme.palette.primary.main }}>{portfolioData.personalInfo.name.split(' ')[0]}</span>
                </Typography>
                
                <Box sx={{ minHeight: '3rem' }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: { xs: '1.2rem', sm: '1.5rem', md: '2rem' },
                      color: 'text.secondary',
                      fontWeight: 500,
                      mb: 4
                    }}
                  >
                    A <Box component="span" sx={{ color: 'text.primary', borderRight: '3px solid', borderColor: 'primary.main', pr: 1 }}>{displayText}</Box>
                  </Typography>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.9rem', md: '1.1rem' },
                    color: 'text.secondary',
                    mb: 5,
                    lineHeight: 1.8,
                    maxWidth: '600px',
                    mx: { xs: 'auto', md: '0' }
                  }}
                >
                  A passionate creator explorer of the digital cosmos. I specialize in crafting high-performance, visually stunning applications that push the boundaries of what's possible on the web.
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' }, flexDirection: { xs: 'column', sm: 'row' } }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<RocketLaunchIcon />}
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      boxShadow: '0 0 20px rgba(248, 210, 84, 0.4)',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: '0 0 30px rgba(248, 210, 84, 0.6)',
                      }
                    }}
                  >
                    Launching Projects
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      borderColor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                      '&:hover': {
                        borderColor: 'primary.main',
                        background: 'rgba(248, 210, 84, 0.05)',
                        transform: 'translateY(-3px)',
                      }
                    }}
                  >
                    Signal Contact
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    component="a"
                    href="https://drive.google.com/file/d/1bf_JvQIYhG_PKxjs9nQOxu6psUwdSNra/view?usp=sharing"
                    target="_blank"
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: '1rem',
                      borderColor: 'rgba(255,255,255,0.2)',
                      color: 'primary.main',
                      fontWeight: 700,
                      '&:hover': {
                        borderColor: 'primary.main',
                        background: 'rgba(248, 210, 84, 0.05)',
                        transform: 'translateY(-3px)',
                      }
                    }}
                  >
                    Download CV
                  </Button>
                </Box>
              </motion.div>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }} sx={{ order: { xs: 1, md: 2 } }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.8, 
                type: "spring", 
                stiffness: 100 
              }}
            >
              <Box
                component="img"
                src="/profil-portofolio.jpg"
                alt="Profile"
                sx={{
                  width: '100%',
                  maxWidth: { xs: '300px', md: '450px' },
                  display: 'block',
                  margin: '0 auto',
                  borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                  boxShadow: `0 0 40px rgba(77, 184, 255, 0.4)`,
                  border: '2px solid rgba(255, 255, 255, 0.1)',
                  animation: 'morph 8s ease-in-out infinite',
                  '@keyframes morph': {
                    '0%': { borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
                    '50%': { borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%' },
                    '100%': { borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }
                  }
                }}
              />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
      
      {/* Decorative Planet */}
      {!isMobile && (
        <Box
          sx={{
            position: 'absolute',
            right: '5%',
            top: '20%',
            zIndex: -1,
            pointerEvents: 'none'
          }}
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: 360
            }}
            transition={{
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 100, repeat: Infinity, ease: "linear" }
            }}
            style={{
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle at 30% 30%, #3B82F6 0%, #0B0E14 80%)',
              borderRadius: '50%',
              opacity: 0.15,
              boxShadow: 'inset -20px -20px 50px rgba(0,0,0,0.5), 0 0 100px rgba(59, 130, 246, 0.2)'
            }}
          />
        </Box>
      )}
    </Box>
  );
};

export default Hero;
