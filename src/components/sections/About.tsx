import React from 'react';
import { Box, Container, Typography, Grid, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

const About: React.FC = () => {
  const theme = useTheme();

  return (
    <Box id="about" sx={{ pt: { xs: 8, md: 15 }, pb: 15, position: 'relative' }}>
      <Container>
        <Grid container spacing={{ xs: 6, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: { xs: '250px', md: '100%' },
                  maxWidth: '400px',
                  margin: 'auto',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-20px',
                    left: '-20px',
                    right: '20px',
                    bottom: '20px',
                    border: `2px solid ${theme.palette.primary.main}`,
                    borderRadius: '50%',
                    zIndex: -1,
                    opacity: 0.3
                  }
                }}
              >
                <Box
                  component="img"
                  src="/profil-portofolio.jpg"
                  alt="Profile"
                  sx={{
                    width: '100%',
                    aspectRatio: '1/1',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '4px solid white',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  }}
                />
                
                {/* Orbital elements */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15 + i * 5, repeat: Infinity, ease: "linear" }}
                    style={{
                      position: 'absolute',
                      top: '-10%',
                      left: '-10%',
                      right: '-10%',
                      bottom: '-10%',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '50%',
                      pointerEvents: 'none'
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '-5px',
                        width: '10px',
                        height: '10px',
                        backgroundColor: i === 0 ? 'primary.main' : i === 1 ? 'secondary.main' : 'info.main',
                        borderRadius: '50%',
                        boxShadow: `0 0 10px ${i === 0 ? theme.palette.primary.main : theme.palette.secondary.main}`
                      }}
                    />
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Grid>
          
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 600, mb: 1 }}>
                My Mission
              </Typography>
              <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                Decoding the <span style={{ color: theme.palette.primary.main }}>Digital Frontier</span>
              </Typography>
              
              <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.1rem', lineHeight: 1.8, mb: 4 }}>
                {portfolioData.about.description}
              </Typography>
              
              <Grid container spacing={3}>
                {portfolioData.about.skills.map((skill, index) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={index}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        '&:hover': {
                          background: 'rgba(248, 210, 84, 0.05)',
                          borderColor: 'primary.main'
                        }
                      }}
                    >
                      <Box sx={{ color: 'primary.main', fontSize: '1.5rem', display: 'flex' }}>
                        ★
                      </Box>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {skill}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
