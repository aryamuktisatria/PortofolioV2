// components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, IconButton, Box, Container, 
  useMediaQuery, useTheme, Drawer, List, ListItem, ListItemText, ListItemIcon 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
// Icons
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import PersonIcon from '@mui/icons-material/Person';
import PsychologyIcon from '@mui/icons-material/Psychology';
import WorkIcon from '@mui/icons-material/Work';
import CodeIcon from '@mui/icons-material/Code';
import EmailIcon from '@mui/icons-material/Email';
import logoImg from '../assets/navbar.png';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', id: 'hero', icon: <RocketLaunchIcon /> },
  { label: 'About', id: 'about', icon: <PersonIcon /> },
  { label: 'Skills', id: 'skills', icon: <PsychologyIcon /> },
  { label: 'Experience', id: 'experience', icon: <WorkIcon /> },
  { label: 'Projects', id: 'projects', icon: <CodeIcon /> },
  { label: 'Contact', id: 'contact', icon: <EmailIcon /> },
];

const Navbar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      // Determine active section
      const scrollPosition = currentScrollY + 100; // offset for navbar height
      
      // Force 'hero' if at the very top
      if (currentScrollY === 0) {
        setActiveSection('hero');
        return;
      }
      
      const sections = navItems.map((item) => document.getElementById(item.id));
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    
    // Initial check
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth',
      });
      setMobileOpen(false);
    }
  };

  // Animation Variants
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut" as const,
        delay: 0.1
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={navVariants}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1100 }}
    >
      <AppBar
        position="static" // Controlled by motion.div wrapper
        elevation={0}
        sx={{
          background: scrolled 
            ? 'rgba(5, 10, 20, 0.85)' // Darker when scrolled
            : 'rgba(5, 10, 20, 0.1)', // Almost transparent initially
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid',
          borderColor: scrolled ? 'rgba(77, 184, 255, 0.2)' : 'transparent',
          transition: 'all 0.4s ease-in-out',
          boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.5)' : 'none',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', height: { xs: 64, md: 80 } }}>
            {/* LOGO AREA */}
            <Box 
              onClick={() => scrollToSection('hero')}
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                cursor: 'pointer',
                gap: 2
              }}
            >
              <Box component="img" src={logoImg} alt="Arya.dev logo" sx={{ height: { xs: 35, md: 45 }, objectFit: 'contain' }} />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  letterSpacing: 2,
                  background: 'linear-gradient(90deg, #FFF, #4DB8FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: '"Orbitron", sans-serif',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                ARYA.DEV
              </Typography>
            </Box>

            {/* DESKTOP MENU */}
            {!isMobile ? (
              <Box sx={{ display: 'flex', gap: 1 }}>
                {navItems.map((item) => (
                  <Button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    sx={{
                      color: activeSection === item.id ? '#4DB8FF' : '#E0E0E0',
                      fontWeight: 500,
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      position: 'relative',
                      overflow: 'hidden',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(77, 184, 255, 0.1)',
                        transform: 'scaleX(0)',
                        transformOrigin: 'right',
                        transition: 'transform 0.3s ease',
                        borderRadius: 2,
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 4, left: '10%', width: '80%', height: '2px',
                        background: '#4DB8FF',
                        transform: activeSection === item.id ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'center',
                        transition: 'transform 0.3s ease',
                      },
                      '&:hover': {
                        color: '#4DB8FF',
                        '&::before': {
                          transform: 'scaleX(1)',
                          transformOrigin: 'left',
                        }
                      }
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            ) : (
              <IconButton
                onClick={handleDrawerToggle}
                sx={{ color: '#4DB8FF', border: '1px solid rgba(77, 184, 255, 0.3)' }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>

        {/* MOBILE DRAWER (Holographic Panel Style) */}
        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          PaperProps={{
            sx: {
              width: '280px',
              backgroundColor: 'rgba(10, 15, 30, 0.95)',
              backdropFilter: 'blur(20px)',
              borderLeft: '1px solid rgba(77, 184, 255, 0.3)',
              p: 2
            }
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
            <IconButton onClick={handleDrawerToggle} sx={{ color: '#FFD700' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List>
            {navItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ListItem 
                  onClick={() => scrollToSection(item.id)}
                  sx={{ 
                    mb: 1,
                    borderRadius: 1,
                    '&:hover': { background: 'rgba(77, 184, 255, 0.1)' },
                    cursor: 'pointer'
                  }}
                >
                  <ListItemIcon sx={{ color: activeSection === item.id ? '#4DB8FF' : '#B0BEC5', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.label} 
                    primaryTypographyProps={{ 
                      fontWeight: 600, 
                      color: activeSection === item.id ? '#4DB8FF' : '#FFF',
                      fontFamily: '"Orbitron", sans-serif'
                    }} 
                  />
                </ListItem>
              </motion.div>
            ))}
          </List>
        </Drawer>
      </AppBar>
    </motion.div>
  );
};

export default Navbar;
