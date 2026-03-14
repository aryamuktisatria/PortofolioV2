import React from 'react';
import { Box, Container, Typography, useTheme, useMediaQuery } from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot, TimelineOppositeContent } from '@mui/lab';
import { motion } from 'framer-motion';
import WorkIcon from '@mui/icons-material/Work';
import { portfolioData } from '../../data/portfolioData';

const Experience: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box id="experience" sx={{ py: 15 }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              Professional Orbit
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 800 }}>
              Career <span style={{ color: theme.palette.primary.main }}>Timeline</span>
            </Typography>
            <Box sx={{ width: '80px', height: '4px', background: theme.palette.primary.main, mx: 'auto', mt: 2, borderRadius: 2 }} />
          </motion.div>
        </Box>

        <Timeline position="alternate">
          {portfolioData.experience.map((exp, index) => (
            <TimelineItem key={index}>
              <TimelineOppositeContent 
                sx={{ 
                  mt: 1.5, 
                  color: 'text.secondary', 
                  fontWeight: 600,
                  display: { xs: 'none', md: 'block' } 
                }}
              >
                {exp.duration}
              </TimelineOppositeContent>
              <TimelineSeparator>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TimelineDot 
                    sx={{ 
                      backgroundColor: 'primary.main', 
                      p: 1.5,
                      boxShadow: `0 0 20px ${theme.palette.primary.main}66`
                    }}
                  >
                    <WorkIcon sx={{ color: 'background.default', fontSize: '1.2rem' }} />
                  </TimelineDot>
                </motion.div>
                {index !== portfolioData.experience.length - 1 && <TimelineConnector sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />}
              </TimelineSeparator>
              <TimelineContent sx={{ py: '12px', px: { xs: 1, sm: 2 } }}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                    <Box
                      sx={{
                        p: { xs: 2.5, md: 4 },
                        background: 'rgba(22, 27, 34, 0.7)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: 4,
                        textAlign: 'left',
                        '&:hover': {
                          borderColor: 'primary.main',
                          transform: 'translateY(-5px)',
                          transition: 'all 0.3s ease'
                        }
                      }}
                    >
                    <Typography variant="h5" sx={{ fontWeight: 800, color: 'primary.main', mb: 0.5 }}>
                      {exp.role}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {exp.company}
                    </Typography>
                    {isMobile && (
                      <Typography variant="caption" sx={{ display: 'block', mb: 2, color: 'text.secondary', fontWeight: 700 }}>
                        {exp.duration}
                      </Typography>
                    )}
                    <Box sx={{ mb: 2 }}>
                      {exp.responsibilities.map((resp, i) => (
                        <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                          <Typography sx={{ color: 'primary.main', flexShrink: 0 }}>‣</Typography>
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {resp}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {exp.tech.map((t, i) => (
                        <Box
                          key={i}
                          sx={{
                            px: 1.5,
                            py: 0.5,
                            borderRadius: 1,
                            backgroundColor: 'rgba(255,255,255,0.05)',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: 'primary.light',
                            border: '1px solid rgba(248, 210, 84, 0.2)'
                          }}
                        >
                          {t}
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
};

export default Experience;
