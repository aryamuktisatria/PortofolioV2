import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Paper, Button, useTheme } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';

// React Icons - Simple Icons (Logo asli tech) & Font Awesome
import { 
  SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs, 
  SiPhp, SiLaravel, SiTypescript, SiNextdotjs, SiExpress, 
  SiTailwindcss, SiMui, SiDocker, SiWordpress, SiBootstrap, 
  SiVuedotjs, SiMysql, SiPostgresql, SiGit, SiGithub, SiGitlab, SiYii 
} from 'react-icons/si';
import { FaDatabase, FaMobileAlt } from 'react-icons/fa';
import CodeIcon from '@mui/icons-material/Code';

// Mapping icon ke React Icons
const iconMap: Record<string, React.ReactNode> = {
  html5: <SiHtml5 />,
  'css3-alt': <SiCss3 />,
  js: <SiJavascript />,
  react: <SiReact />,
  'node-js': <SiNodedotjs />,
  php: <SiPhp />,
  laravel: <SiLaravel />,
  database: <FaDatabase />,
  'git-alt': <SiGit />,
  'mobile-screen': <FaMobileAlt />,
  github: <SiGithub />,
  gitlab: <SiGitlab />,
  docker: <SiDocker />,
  wordpress: <SiWordpress />,
  bootstrap: <SiBootstrap />,
  vuejs: <SiVuedotjs />,
  typescript: <SiTypescript />,
  nextjs: <SiNextdotjs />,
  express: <SiExpress />,
  tailwind: <SiTailwindcss />,
  mui: <SiMui />,
  mysql: <SiMysql />,
  postgresql: <SiPostgresql />,
  yii: <SiYii />,
};

const categories = ["All", "FE", "BE", "Styling", "DB", "Tools"];

const Skills: React.FC = () => {
  const theme = useTheme();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = activeCategory === "All" 
    ? portfolioData.skills 
    : portfolioData.skills.filter(skill => skill.category === activeCategory);

  return (
    <Box id="skills" sx={{ py: 15, position: 'relative', overflow: 'hidden', background: '#0a192f' }}>
      {/* Background Glow Orbs */}
      <Box sx={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '300px',
        height: '300px',
        background: `${theme.palette.primary.main}22`,
        filter: 'blur(100px)',
        borderRadius: '50%',
        zIndex: 0
      }} />

      <Container sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography variant="h6" sx={{ color: 'primary.main', mb: 1, letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600 }}>
              Technical Holocron
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 900, textTransform: 'uppercase', mb: 2, color: 'white' }}>
              Mastered <span style={{ color: theme.palette.primary.main }}>Abilities</span>
            </Typography>
            <Box sx={{ width: '120px', height: '4px', background: `linear-gradient(90deg, transparent, ${theme.palette.primary.main}, transparent)`, mx: 'auto', borderRadius: 2 }} />
          </motion.div>
        </Box>

        {/* Filter Buttons */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2, mb: 10 }}>
          {categories.map((cat) => (
            <motion.div key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => setActiveCategory(cat)}
                variant={activeCategory === cat ? "contained" : "outlined"}
                sx={{
                  borderRadius: '12px',
                  px: 4,
                  py: 1,
                  fontWeight: 700,
                  textTransform: 'none',
                  backdropFilter: 'blur(5px)',
                  borderWidth: '2px',
                  '&:hover': {
                    borderWidth: '2px',
                    boxShadow: `0 0 15px ${theme.palette.primary.main}88`,
                  },
                }}
              >
                {cat}
              </Button>
            </motion.div>
          ))}
        </Box>

        <Grid container spacing={4} justifyContent="center">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={skill.name}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -10 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: '150px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(255, 255, 255, 0.03)', // Transparansi Glassmorphism
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: 5,
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.4s ease',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.07)',
                        borderColor: skill.color,
                        boxShadow: `0 10px 30px -10px ${skill.color}66`,
                        '& .skill-icon': {
                          transform: 'scale(1.2)',
                          filter: `drop-shadow(0 0 12px ${skill.color})`,
                        },
                        '& .skill-name': {
                          color: 'white',
                        }
                      }
                    }}
                  >
                    {/* Glow Effect Background */}
                    <Box sx={{
                      position: 'absolute',
                      width: '60px',
                      height: '60px',
                      background: skill.color,
                      filter: 'blur(40px)',
                      opacity: 0,
                      transition: '0.4s',
                      '.MuiPaper-root:hover &': { opacity: 0.3 }
                    }} />

                    <Box 
                      className="skill-icon"
                      sx={{ 
                        fontSize: '3rem', 
                        mb: 1.5, 
                        display: 'flex',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        color: skill.color, // Warna ikon default mengikuti brand
                      }}
                    >
                      {iconMap[skill.icon] || <CodeIcon />}
                    </Box>

                    <Typography 
                      variant="subtitle2" 
                      className="skill-name"
                      sx={{ 
                        fontWeight: 700, 
                        color: 'rgba(255,255,255,0.6)', 
                        letterSpacing: 1,
                        fontSize: '0.75rem',
                        textTransform: 'uppercase'
                      }}
                    >
                      {skill.name}
                    </Typography>

                    {/* Bottom Indicator Line */}
                    <Box sx={{ 
                      position: 'absolute', 
                      bottom: 0, 
                      left: 0, 
                      width: '100%', 
                      height: '3px', 
                      background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)`,
                      opacity: 0.5
                    }} />
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
