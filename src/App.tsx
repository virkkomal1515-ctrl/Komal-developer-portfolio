import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import CommandPalette from './components/CommandPalette';
import Contact from './components/Contact';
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
import type { DemoId } from './types';

// The demo dialog (and Material UI with it) loads on first use, keeping the first page load light.
const loadDemoDialog = () => import('./components/DemoDialog');
const DemoDialog = lazy(loadDemoDialog);

const demoFromHash = (): DemoId | null => {
  const match = window.location.hash.match(/^#demo-(\w+)$/);
  return match && PROJECTS.some((p) => p.demoId === match[1]) ? (match[1] as DemoId) : null;
};

function App() {
  const { mode, toggle } = useThemeMode();
  const [chatOpen, setChatOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [demo, setDemo] = useState<DemoId | null>(demoFromHash);
  // Stays mounted after the first open so the close animation can play.
  const [dialogMounted, setDialogMounted] = useState(() => demoFromHash() !== null);

  // Deep links: /#demo-pulse opens a demo directly — handy to send to a client.
  // Opening a demo adds a history entry, so the browser's Back button (or Android's back gesture) closes it
  // instead of leaving the site.
  const openDemo = useCallback((id: DemoId) => {
    setDemo(id);
    setDialogMounted(true);
    if (window.location.hash !== `#demo-${id}`) window.history.pushState({ kpkDemo: true }, '', `#demo-${id}`);
  }, []);
  const closeDemo = useCallback(() => {
    setDemo(null);
    if ((window.history.state as { kpkDemo?: boolean } | null)?.kpkDemo) window.history.back();
    else window.history.replaceState(null, '', '#work');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    const onHash = () => {
      const next = demoFromHash();
      setDemo(next);
      if (next) setDialogMounted(true);
    };
    // Fetch the dialog code once the page is idle, so the first click opens instantly.
    const idle = window.requestIdleCallback?.(() => void loadDemoDialog()) ?? window.setTimeout(() => void loadDemoDialog(), 2500);
    window.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  const toggleTheme = useCallback(() => toggle(), [toggle]);
  const openChat = useCallback(() => setChatOpen(true), []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Navbar mode={mode} onToggleTheme={toggle} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main" tabIndex={-1}>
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
      {dialogMounted && (
        <Suspense fallback={null}>
          <DemoDialog demoId={demo} mode={mode} onClose={closeDemo} />
        </Suspense>
      )}
    </>
  );
}

export default App;
