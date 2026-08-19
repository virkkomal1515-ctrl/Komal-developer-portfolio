import { useMemo, useState } from 'react';
import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import ContactCTA from './components/ContactCTA';
import ExperienceTimeline from './components/ExperienceTimeline';
import FloatingAIChatButton from './components/FloatingAIChatButton';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import SkillsMatrix from './components/SkillsMatrix';
import RecruiterChat from './components/RecruiterChat';
import { createPortfolioTheme } from './theme';

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('dark');
  const [chatOpen, setChatOpen] = useState(false);

  const theme = useMemo(() => createPortfolioTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        id="top"
        sx={{
          minHeight: '100vh',
          backgroundColor: 'background.default',
          color: 'text.primary',
          position: 'relative',
          overflow: 'clip',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background:
              mode === 'dark'
                ? 'radial-gradient(45% 60% at 20% 5%, rgba(67, 196, 191, 0.2), transparent 70%), radial-gradient(40% 55% at 80% 2%, rgba(232, 193, 110, 0.13), transparent 70%)'
                : 'radial-gradient(45% 60% at 20% 5%, rgba(83, 201, 194, 0.19), transparent 70%), radial-gradient(40% 55% at 80% 2%, rgba(237, 200, 113, 0.17), transparent 70%)',
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage:
              mode === 'dark'
                ? 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)'
                : 'linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'linear-gradient(to bottom, black, transparent 72%)',
            zIndex: 0,
          }}
        />

        <Navbar initialMode={mode} onModeChange={setMode} />
        <Hero onOpenChat={() => setChatOpen(true)} />
        <Projects />
        <ExperienceTimeline />
        <SkillsMatrix />
        <ContactCTA />
        {!chatOpen && <FloatingAIChatButton onClick={() => setChatOpen(true)} />}
        <RecruiterChat open={chatOpen} onClose={() => setChatOpen(false)} />
      </Box>
    </ThemeProvider>
  );
}

export default App;
