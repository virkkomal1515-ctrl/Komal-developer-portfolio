import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { LuCommand, LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useThemeMode';

interface NavbarProps {
  mode: ThemeMode;
  onToggleTheme: (origin?: { x: number; y: number }) => void;
  onOpenPalette: () => void;
}

const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
};

const sectionIds = NAV_ITEMS.map((item) => item.id);

const Navbar = ({ mode, onToggleTheme, onOpenPalette }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    onToggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden />
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <nav className="nav__inner" aria-label="Primary">
          <a href="#top" className="nav__brand">
            <span className="nav__mark" aria-hidden>
              K
            </span>
            <span className="nav__name">
              {PERSONAL_INFO.name}
              <span className="sr-only">, back to top</span>
            </span>
          </a>

          <ul className="nav__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={active === item.id ? 'is-active' : undefined} aria-current={active === item.id ? 'true' : undefined}>
                  {active === item.id && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <button type="button" className="nav__kbd" onClick={onOpenPalette}>
              <LuCommand size={14} aria-hidden />
              <span>{isMac ? '⌘' : 'Ctrl'} K</span>
              <span className="sr-only"> command menu</span>
            </button>
            <button type="button" className="icon-btn" onClick={handleTheme} aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={mode} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }} style={{ display: 'grid' }}>
                  {mode === 'dark' ? <LuSun size={18} /> : <LuMoon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a href="#contact" className="btn btn--small nav__cta">
              Hire me
            </a>
            <button type="button" className="icon-btn nav__burger" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((o) => !o)}>
              {menuOpen ? <LuX size={18} /> : <LuMenu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div id="mobile-menu" className="nav__mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <ul>
                {NAV_ITEMS.map((item, i) => (
                  <motion.li key={item.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                    <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                      <span className="mono muted">0{i + 1}</span> {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
