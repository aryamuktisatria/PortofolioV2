import React from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import theme from './theme';
import type { RootState } from './store';

import WelcomeCurtain from './components/WelcomeCurtain';
import SpaceBackground from './components/SpaceBackground';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';

const App: React.FC = () => {
  const { isWelcomeCurtainVisible } = useSelector(
    (state: RootState) => state.ui
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AnimatePresence>
        {isWelcomeCurtainVisible && <WelcomeCurtain key="curtain" />}
      </AnimatePresence>

      <Box sx={{ position: 'relative', minHeight: '100vh', color: 'text.primary' }}>
        <SpaceBackground />
        <Navbar />

        <Box component="main">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;
