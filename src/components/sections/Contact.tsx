import React from 'react';
import { Box, Container, Typography, Grid, TextField, Button, IconButton, Paper, useTheme, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import SendIcon from '@mui/icons-material/Send';
import { portfolioData } from '../../data/portfolioData';

const Contact: React.FC = () => {
  const theme = useTheme();

  return (
    <Box id="contact" sx={{ pt: 15, pb: 4, position: 'relative' }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1 }}>
              Subspace Communication
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 800 }}>
              Establish <span style={{ color: theme.palette.primary.main }}>Contact</span>
            </Typography>
            <Box sx={{ width: '80px', height: '4px', background: theme.palette.primary.main, mx: 'auto', mt: 2, borderRadius: 2 }} />
          </motion.div>
        </Box>

        <Grid container spacing={8}>
          <Grid size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
                Let's Build the <span style={{ color: theme.palette.primary.main }}>Impossible</span>
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 5, lineHeight: 1.8 }}>
                Whether you have a localized project or a galaxy-spanning vision, I'm ready to help you navigate the technical terrain and bring your ideas to life.
              </Typography>

              <Stack spacing={3}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <IconButton 
                    component="a"
                    href={`mailto:${portfolioData.personalInfo.email}`}
                    target="_blank"
                    sx={{ backgroundColor: 'rgba(248, 210, 84, 0.1)', color: 'primary.main', p: 2 }}
                  >
                    <EmailIcon />
                  </IconButton>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>Email</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>{portfolioData.personalInfo.email}</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <IconButton 
                    component="a"
                    href={portfolioData.personalInfo.linkedin}
                    target="_blank"
                    sx={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', p: 2 }}
                  >
                    <LinkedInIcon />
                  </IconButton>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>LinkedIn</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>Aryamukti Satria</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <IconButton 
                    component="a"
                    href={portfolioData.personalInfo.github}
                    target="_blank"
                    sx={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', color: 'white', p: 2 }}
                  >
                    <GitHubIcon />
                  </IconButton>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>GitHub</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>aryamuktisatria</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <IconButton 
                    component="a"
                    href="https://wa.me/628562519826"
                    target="_blank"
                    sx={{ backgroundColor: 'rgba(37, 211, 102, 0.1)', color: '#25D366', p: 2 }}
                  >
                    <WhatsAppIcon />
                  </IconButton>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>WhatsApp</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>+628562519826</Typography>
                  </Box>
                </Box>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Paper
                component="form"
                action="https://formspree.io/f/mblkrbbv"
                method="POST"
                sx={{
                  p: { xs: 4, md: 6 },
                  backgroundColor: 'rgba(22, 27, 34, 0.7)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 4
                }}
              >
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      name="name"
                      required
                      variant="outlined"
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          borderRadius: 2,
                          '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                          '&:hover fieldset': { borderColor: 'primary.main' }
                        }
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="_replyto"
                      type="email"
                      required
                      variant="outlined"
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          borderRadius: 2,
                          '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                          '&:hover fieldset': { borderColor: 'primary.main' }
                        }
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Subject"
                      name="_subject"
                      variant="outlined"
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          borderRadius: 2,
                          '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                          '&:hover fieldset': { borderColor: 'primary.main' }
                        }
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Your Message"
                      name="message"
                      multiline
                      rows={4}
                      required
                      variant="outlined"
                      sx={{ 
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          borderRadius: 2,
                          '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                          '&:hover fieldset': { borderColor: 'primary.main' }
                        }
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      endIcon={<SendIcon />}
                      sx={{ 
                        py: 2, 
                        fontWeight: 800,
                        boxShadow: '0 0 20px rgba(248, 210, 84, 0.3)'
                      }}
                    >
                      Transmit Message
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Footer */}
        <Box sx={{ mt: 15, pt: 5, borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: 1 }}>
            MADE WITH <Box component="span" sx={{ color: 'primary.main' }}>FORCE</Box> © {new Date().getFullYear()} ARYAMUKTI SATRIA
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
