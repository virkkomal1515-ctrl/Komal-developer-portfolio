import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuArrowRight, LuCopy, LuDownload, LuGithub, LuLayoutDashboard, LuMail, LuMoon, LuSearch, LuSparkles } from 'react-icons/lu';
import { NAV_ITEMS, PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import type { DemoId } from '../types';

interface Command {
  id: string;
  label: string;
  group: string;
  icon: ReactNode;
  keywords?: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenDemo: (id: DemoId) => void;
  onToggleTheme: () => void;
  onOpenChat: () => void;
}

type PanelProps = Omit<CommandPaletteProps, 'open'>;

/** Mounted fresh each time the palette opens, so query and selection start clean. */
const PalettePanel = ({ onClose, onOpenDemo, onToggleTheme, onOpenChat }: PanelProps) => {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    return [
      ...PROJECTS.map((p) => {
        const demoId = p.demoId;
        return demoId
          ? { id: `demo-${p.id}`, label: `Open ${p.title} — ${p.tagline}`, group: 'Projects', icon: <LuLayoutDashboard size={16} />, keywords: 'dashboard project demo', run: () => onOpenDemo(demoId) }
          : { id: `repo-${p.id}`, label: `View ${p.title} on GitHub — ${p.tagline}`, group: 'Projects', icon: <LuLayoutDashboard size={16} />, keywords: 'project github code source', run: () => window.open(p.githubUrl, '_blank', 'noopener,noreferrer') };
      }),
      ...NAV_ITEMS.map((n) => ({ id: `nav-${n.id}`, label: `Go to ${n.label}`, group: 'Navigate', icon: <LuArrowRight size={16} />, run: go(n.id) })),
      { id: 'chat', label: 'Ask the recruiter assistant', group: 'Actions', icon: <LuSparkles size={16} />, keywords: 'ai chat question', run: onOpenChat },
      { id: 'resume', label: 'Download résumé (PDF)', group: 'Actions', icon: <LuDownload size={16} />, keywords: 'cv', run: () => window.open(PERSONAL_INFO.resumeUrl, '_blank') },
      { id: 'email', label: 'Copy email address', group: 'Actions', icon: <LuCopy size={16} />, keywords: 'contact mail', run: () => navigator.clipboard?.writeText(PERSONAL_INFO.email) },
      { id: 'mail', label: 'Send an email', group: 'Actions', icon: <LuMail size={16} />, keywords: 'contact hire', run: () => (window.location.href = `mailto:${PERSONAL_INFO.email}`) },
      { id: 'github', label: 'Open GitHub', group: 'Actions', icon: <LuGithub size={16} />, keywords: 'code source', run: () => window.open(PERSONAL_INFO.githubUrl, '_blank', 'noopener') },
      { id: 'theme', label: 'Toggle light / dark theme', group: 'Actions', icon: <LuMoon size={16} />, keywords: 'dark mode light', run: onToggleTheme },
    ];
  }, [onOpenDemo, onToggleTheme, onOpenChat]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  const runAt = (i: number) => {
    const cmd = results[i];
    if (!cmd) return;
    onClose();
    window.setTimeout(cmd.run, 60);
  };


  return (
        <motion.div className="palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div
            className="palette card"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setIndex((i) => Math.min(i + 1, results.length - 1));
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                setIndex((i) => Math.max(i - 1, 0));
              }
              if (e.key === 'Enter') {
                e.preventDefault();
                runAt(index);
              }
            }}
          >
            <div className="palette__search">
              <LuSearch size={18} aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
              />
              <kbd>esc</kbd>
            </div>
            <ul id="palette-list" className="palette__list" role="listbox">
              {results.map((cmd, i) => {
                const header = i === 0 || results[i - 1].group !== cmd.group ? cmd.group : null;
                return (
                  <li key={cmd.id} role="presentation">
                    {header && <span className="palette__group">{header}</span>}
                    <div id={`cmd-${cmd.id}`} role="option" aria-selected={i === index} className={`palette__item ${i === index ? 'is-active' : ''}`} onMouseEnter={() => setIndex(i)} onClick={() => runAt(i)}>
                      {cmd.icon}
                      <span>{cmd.label}</span>
                      {i === index && <kbd>↵</kbd>}
                    </div>
                  </li>
                );
              })}
              {!results.length && <li className="palette__empty muted">No results for “{query}”</li>}
            </ul>
          </motion.div>
        </motion.div>
  );
};

const CommandPalette = ({ open, ...rest }: CommandPaletteProps) => <AnimatePresence>{open && <PalettePanel {...rest} />}</AnimatePresence>;

export default CommandPalette;
