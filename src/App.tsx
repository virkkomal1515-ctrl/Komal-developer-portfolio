import { useCallback, useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CommandPalette from './components/CommandPalette';
import Contact from './components/Contact';
import DemoDialog from './components/DemoDialog';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import RecruiterChat from './components/RecruiterChat';
import Services from './components/Services';
import Skills from './components/Skills';
import { PROJECTS } from './data/portfolioData';
import { useThemeMode } from './hooks/useThemeMode';
import { createMuiTheme } from './muiTheme';
import type { DemoId } from './types';

const demoFromHash = (): DemoId | null => {
  const match = window.location.hash.match(/^#demo-(\w+)$/);
  return match && PROJECTS.some((p) => p.demoId === match[1]) ? (match[1] as DemoId) : null;
};

function App() {
  const { mode, toggle } = useThemeMode();
  const muiTheme = useMemo(() => createMuiTheme(mode), [mode]);
  const [chatOpen, setChatOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [demo, setDemo] = useState<DemoId | null>(demoFromHash);

  // Deep links: /#demo-pulse opens a demo directly — handy to send to a client.
  const openDemo = useCallback((id: DemoId) => {
    setDemo(id);
    window.history.replaceState(null, '', `#demo-${id}`);
  }, []);
  const closeDemo = useCallback(() => {
    setDemo(null);
    window.history.replaceState(null, '', '#work');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    const onHash = () => setDemo(demoFromHash());
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  const toggleTheme = useCallback(() => toggle(), [toggle]);
  const openChat = useCallback(() => setChatOpen(true), []);

  return (
    <ThemeProvider theme={muiTheme}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Navbar mode={mode} onToggleTheme={toggle} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero onOpenChat={openChat} />
        <Marquee />
        <Projects onOpenDemo={openDemo} />
        <Experience />
        <Skills />
        <Services />
        <Contact />
      </main>
      <Footer />
      <RecruiterChat open={chatOpen} onOpen={openChat} onClose={() => setChatOpen(false)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onOpenDemo={openDemo} onToggleTheme={toggleTheme} onOpenChat={openChat} />
      <DemoDialog demoId={demo} onClose={closeDemo} />
    </ThemeProvider>
  );
}

export default App;
