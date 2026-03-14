import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, Button, useTheme, Dialog, DialogContent, IconButton, Chip, Link, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

const projectCategories = ["All", "Fullstack", "FE", "BE", "Android"];

const Projects: React.FC = () => {
  const theme = useTheme();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleOpenModal = (index: number) => {
    setSelectedProject(index);
    setCurrentImageIndex(0);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const nextImage = (e: React.MouseEvent, max: number) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % max);
  };

  const prevImage = (e: React.MouseEvent, max: number) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + max) % max);
  };

  const nextProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject !== null) {
      setSelectedProject((prev) => (prev! + 1) % portfolioData.projects.length);
      setCurrentImageIndex(0);
    }
  };

  const prevProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject !== null) {
      setSelectedProject((prev) => (prev! - 1 + portfolioData.projects.length) % portfolioData.projects.length);
      setCurrentImageIndex(0);
    }
  };

  const activeProject = selectedProject !== null ? portfolioData.projects[selectedProject] : null;

  const filteredProjects = activeCategory === "All" 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === activeCategory);

  return (
    <Box id="projects" sx={{ py: 15, position: 'relative' }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1, letterSpacing: 4, textTransform: 'uppercase' }}>
              Mission Log
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 900, textTransform: 'uppercase' }}>
              Strategic <span style={{ color: theme.palette.primary.main }}>Deployments</span>
            </Typography>
            <Box sx={{ width: '120px', height: '4px', background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`, mx: 'auto', mt: 2, borderRadius: 2 }} />
          </motion.div>
        </Box>

        {/* Filter Buttons */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, mb: 10 }}>
          {projectCategories.map((cat) => (
            <motion.div key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setActiveCategory(cat)}
                variant={activeCategory === cat ? "contained" : "outlined"}
                sx={{
                  borderRadius: '12px',
                  px: 4,
                  py: 1,
                  fontWeight: 700,
                  transition: 'all 0.3s ease',
                  backgroundColor: activeCategory === cat ? 'primary.main' : 'transparent',
                  borderColor: 'primary.main',
                  color: activeCategory === cat ? 'background.default' : 'primary.main',
                  '&:hover': {
                    backgroundColor: activeCategory === cat ? 'primary.main' : 'rgba(248, 210, 84, 0.1)',
                    borderColor: 'primary.main',
                  }
                }}
              >
                {cat}
              </Button>
            </motion.div>
          ))}
        </Box>

        <Grid container spacing={4}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              // Get original index for modal handling
              const originalIndex = portfolioData.projects.findIndex(p => p.title === project.title);
              
              return (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.title}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -15 }}
                    style={{ height: '100%' }}
                  >
                    <Card
                      onClick={() => handleOpenModal(originalIndex)}
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        background: 'rgba(22, 27, 34, 0.6)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: 4,
                        cursor: 'pointer',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: 'primary.main',
                          boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 20px ${theme.palette.primary.main}33`,
                          '& .MuiCardMedia-root': {
                            transform: 'scale(1.1)',
                          },
                          '& .project-chip': {
                            backgroundColor: 'primary.main',
                            color: 'background.default'
                          }
                        }
                      }}
                    >
                      <Box sx={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                        <CardMedia
                          component="img"
                          height="100%"
                          image={project.images[0]}
                          alt={project.title}
                          sx={{ transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1)' }}
                        />
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 15,
                            right: 15,
                          }}
                        >
                          <Chip 
                            label={project.category} 
                            size="small" 
                            className="project-chip"
                            sx={{ 
                              fontWeight: 800, 
                              fontSize: '0.7rem',
                              backgroundColor: 'rgba(0,0,0,0.6)',
                              backdropFilter: 'blur(4px)',
                              color: 'primary.main',
                              border: '1px solid',
                              borderColor: 'primary.main',
                              transition: 'all 0.3s ease'
                            }} 
                          />
                        </Box>
                        <Box
                          className="project-overlay"
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(to top, rgba(11, 14, 20, 0.95), transparent)',
                            opacity: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            p: 3,
                            transition: 'opacity 0.3s ease',
                            '.MuiCard-root:hover &': { opacity: 1 }
                          }}
                        >
                          <Typography variant="button" sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: 2, borderBottom: '2px solid' }}>
                            VIEW SCHEMATICS
                          </Typography>
                        </Box>
                      </Box>
                      <CardContent sx={{ flexGrow: 1, p: 3 }}>
                        <Typography variant="h5" sx={{ fontWeight: 900, mb: 1, color: 'white' }}>
                          {project.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, mb: 3, minHeight: '3em' }}>
                          {project.subtitle}
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {project.tech.slice(0, 4).map((t, i) => (
                            <Chip 
                              key={i} 
                              label={t} 
                              size="small" 
                              sx={{ 
                                fontSize: '0.6rem', 
                                height: '22px',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                color: 'text.secondary',
                                border: '1px solid rgba(255,255,255,0.1)',
                                fontWeight: 600
                              }} 
                            />
                          ))}
                          {project.tech.length > 4 && (
                            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, mt: 0.5 }}>
                              +{project.tech.length - 4} more
                            </Typography>
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              );
            })}
          </AnimatePresence>
        </Grid>
      </Container>

      {/* Project Detail Modal */}
      <Dialog
        open={selectedProject !== null}
        onClose={handleCloseModal}
        maxWidth="lg"
        fullWidth
        scroll="body"
        PaperProps={{
          sx: {
            backgroundColor: '#0B0E14',
            backgroundImage: 'none',
            borderRadius: 6,
            border: '1px solid rgba(255,255,255,0.1)',
            overflow: 'hidden',
            boxShadow: `0 0 50px rgba(0,0,0,0.9), 0 0 20px ${theme.palette.primary.main}22`,
          }
        }}
      >
        {activeProject && (
          <Box sx={{ position: 'relative' }}>
            {/* Close Button */}
            <IconButton
              onClick={handleCloseModal}
              sx={{
                position: 'fixed',
                top: 20,
                right: 20,
                zIndex: 10,
                backgroundColor: 'rgba(0,0,0,0.6)',
                color: 'white',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.1)',
                '&:hover': { 
                  backgroundColor: 'primary.main',
                  color: 'background.default'
                }
              }}
            >
              <CloseIcon />
            </IconButton>

            {/* Previous Project Button */}
            <Tooltip title="Previous Project" placement="right">
              <IconButton
                onClick={prevProject}
                sx={{
                  position: 'fixed',
                  left: { xs: 12, md: 20 },
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 9999,
                  backgroundColor: 'rgba(11,14,20,0.85)',
                  color: 'primary.main',
                  display: 'flex',
                  p: { xs: 1.5, md: 2 },
                  border: '2px solid',
                  borderColor: 'primary.main',
                  backdropFilter: 'blur(12px)',
                  boxShadow: `0 0 20px rgba(248,210,84,0.3)`,
                  '&:hover': { 
                    backgroundColor: 'primary.main',
                    color: 'background.default',
                    boxShadow: `0 0 30px rgba(248,210,84,0.6)`,
                  }
                }}
              >
                <ArrowBackIosNewIcon />
              </IconButton>
            </Tooltip>

            {/* Next Project Button */}
            <Tooltip title="Next Project" placement="left">
              <IconButton
                onClick={nextProject}
                sx={{
                  position: 'fixed',
                  right: { xs: 12, md: 20 },
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 9999,
                  backgroundColor: 'rgba(11,14,20,0.85)',
                  color: 'primary.main',
                  display: 'flex',
                  p: { xs: 1.5, md: 2 },
                  border: '2px solid',
                  borderColor: 'primary.main',
                  backdropFilter: 'blur(12px)',
                  boxShadow: `0 0 20px rgba(248,210,84,0.3)`,
                  '&:hover': { 
                    backgroundColor: 'primary.main',
                    color: 'background.default',
                    boxShadow: `0 0 30px rgba(248,210,84,0.6)`,
                  }
                }}
              >
                <ArrowForwardIosIcon />
              </IconButton>
            </Tooltip>

            <Grid container sx={{ height: { md: '85vh' }, minHeight: { md: '600px' } }}>
              {/* Image Section */}
              <Grid size={{ xs: 12, md: 6, lg: 7 }} sx={{ position: 'relative', overflow: 'hidden', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: { xs: '250px', md: 'auto' } }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={activeProject.images[currentImageIndex]}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      maxHeight: '100%',
                      padding: '20px'
                    }}
                  />
                </AnimatePresence>
                
                {activeProject.images.length > 1 && (
                  <>
                    <IconButton
                      onClick={(e) => prevImage(e, activeProject.images.length)}
                      sx={{
                        position: 'absolute',
                        left: 20,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        '&:hover': { backgroundColor: 'primary.main', color: 'black' }
                      }}
                    >
                      <NavigateBeforeIcon fontSize="large" />
                    </IconButton>
                    <IconButton
                      onClick={(e) => nextImage(e, activeProject.images.length)}
                      sx={{
                        position: 'absolute',
                        right: 20,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        color: 'white',
                        '&:hover': { backgroundColor: 'primary.main', color: 'black' }
                      }}
                    >
                      <NavigateNextIcon fontSize="large" />
                    </IconButton>
                    
                    {/* Dots indicator */}
                    <Box sx={{ 
                      position: 'absolute', 
                      bottom: 20, 
                      left: '50%', 
                      transform: 'translateX(-50%)',
                      display: 'flex',
                      gap: 1
                    }}>
                      {activeProject.images.map((_, i) => (
                        <Box 
                          key={i}
                          onClick={() => setCurrentImageIndex(i)}
                          sx={{
                            width: i === currentImageIndex ? 24 : 8,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: i === currentImageIndex ? 'primary.main' : 'rgba(255,255,255,0.3)',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                          }}
                        />
                      ))}
                    </Box>
                  </>
                )}
              </Grid>

              {/* Content Section */}
              <Grid size={{ xs: 12, md: 6, lg: 5 }} sx={{ display: 'flex', flexDirection: 'column' }}>
                <DialogContent sx={{ p: { xs: 3, md: 4 }, pb: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
                  <Box sx={{ mb: 2 }}>
                    <Chip 
                      label={activeProject.category} 
                      color="primary" 
                      size="small" 
                      sx={{ fontWeight: 900, mb: 1, borderRadius: 1 }} 
                    />
                    <Typography variant="h4" sx={{ fontWeight: 900, mb: 0.5, color: 'white' }}>
                      {activeProject.title}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'primary.main', mb: 2 }}>
                      {activeProject.subtitle}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 4, height: 16, bgcolor: 'primary.main' }} />
                      PROJECT INTEL
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                      {activeProject.description}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 4 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 4, height: 16, bgcolor: 'primary.main' }} />
                      TECH STACK
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {activeProject.tech.map((t, i) => (
                        <Chip 
                          key={i} 
                          label={t} 
                          size="small"
                          sx={{ 
                            backgroundColor: 'rgba(248, 210, 84, 0.05)', 
                            color: 'primary.main',
                            borderColor: 'rgba(248, 210, 84, 0.2)',
                            fontWeight: 700
                          }} 
                          variant="outlined" 
                        />
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ mt: 'auto', display: 'flex', gap: 2, pt: 2 }}>
                    <Button
                      component={Link}
                      href={activeProject.github}
                      target="_blank"
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      fullWidth
                      sx={{ 
                        py: 1.5,
                        borderRadius: 3,
                        borderColor: 'rgba(255,255,255,0.1)', 
                        color: 'white',
                        fontWeight: 700,
                        '&:hover': {
                          borderColor: 'white',
                          backgroundColor: 'rgba(255,255,255,0.05)'
                        }
                      }}
                    >
                      REPOSITORY
                    </Button>
                    <Button
                      component={Link}
                      href={activeProject.live}
                      target="_blank"
                      variant="contained"
                      startIcon={<LaunchIcon />}
                      fullWidth
                      sx={{ 
                        py: 1.5,
                        borderRadius: 3,
                        fontWeight: 900,
                        boxShadow: `0 0 20px ${theme.palette.primary.main}44`,
                      }}
                    >
                      LIVE DEPLOY
                    </Button>
                  </Box>
                </DialogContent>
              </Grid>
            </Grid>
          </Box>
        )}
      </Dialog>
    </Box>
  );
};

export default Projects;
