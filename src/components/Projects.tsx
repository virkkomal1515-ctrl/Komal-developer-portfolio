import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuArrowUpRight, LuCheck, LuGithub } from 'react-icons/lu';
import { PROJECTS } from '../data/portfolioData';
import type { DemoId } from '../types';
import ProjectPreview from './ProjectPreview';
import Reveal from './Reveal';

interface ProjectsProps {
  onOpenDemo: (id: DemoId) => void;
}

/**
 * Vertical-tabs showcase: the project list on the left, the selected project's
 * preview and details on the right. The whole section fits in roughly one screen.
 */
const Projects = ({ onOpenDemo }: ProjectsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();
  const project = PROJECTS[activeIndex];
  const demoId = project.demoId;
  const demoCount = PROJECTS.filter((p) => p.demoId).length;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (activeIndex + keys[e.key] + PROJECTS.length) % PROJECTS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = PROJECTS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 id="work-title" className="h-display">
            Four products, four identities. <span className="serif muted">{demoCount === PROJECTS.length ? 'All live —' : `${demoCount} run right here —`}</span> go on, try one.
          </h2>
        </Reveal>

        <Reveal className="showcase">
          <div className="showcase__tabs" role="tablist" aria-label="Projects" aria-orientation="vertical">
            {PROJECTS.map((p, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`project-tab-${p.id}`}
                  aria-selected={selected}
                  aria-controls="project-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`showcase__tab ${selected ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={onKeyDown}
                >
                  {selected && (
                    <motion.span layoutId="showcase-active" className="showcase__tab-bg" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                  )}
                  <span className="showcase__tab-index mono">{p.index}</span>
                  <span className="showcase__tab-text">
                    <strong>{p.title}</strong>
                    <span>{p.tagline}</span>
                  </span>
                  <span className="showcase__swatches" aria-hidden>
                    {p.swatches.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </span>
                </button>
              );
            })}
            <p className="showcase__note muted">Each project is a standalone repo with its own tests and CI.</p>
          </div>

          <div id="project-panel" role="tabpanel" aria-labelledby={`project-tab-${project.id}`} className="showcase__panel card">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={project.id}
                className="showcase__inner"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                {demoId ? (
                  <button type="button" className="showcase__visual" onClick={() => onOpenDemo(demoId)} aria-label={`Open ${project.title} live demo`}>
                    <div className="browser">
                      <div className="browser__bar" aria-hidden>
                        <i />
                        <i />
                        <i />
                        <span className="mono">{project.domain}</span>
                      </div>
                      <ProjectPreview id={project.id} />
                    </div>
                    <span className="project__hint" aria-hidden>
                      Click to try it <LuArrowUpRight size={14} />
                    </span>
                  </button>
                ) : (
                  <a
                    className="showcase__visual"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <div className="browser">
                      <div className="browser__bar" aria-hidden>
                        <i />
                        <i />
                        <i />
                        <span className="mono">{project.domain}</span>
                      </div>
                      <ProjectPreview id={project.id} />
                    </div>
                    <span className="project__hint" aria-hidden>
                      Full-stack app · view the code <LuArrowUpRight size={14} />
                    </span>
                  </a>
                )}

                <div className="showcase__body">
                  <div className="showcase__col">
                    <div className="showcase__titlebar">
                      <h3 className="project__title">
                        {project.title}
                        <span className="serif muted"> — {project.tagline}</span>
                      </h3>
                      <ul className="project__features">
                        {project.features.map((f) => (
                          <li key={f} className="tag">
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="project__desc">{project.description}</p>
                    <div className="project__actions">
                      {demoId && (
                        <button type="button" className="btn" onClick={() => onOpenDemo(demoId)}>
                          Open live demo <LuArrowUpRight size={16} aria-hidden />
                        </button>
                      )}
                      <a className={`btn ${demoId ? 'btn--ghost' : ''}`} href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <LuGithub size={16} aria-hidden /> Source code
                      </a>
                    </div>
                  </div>
                  <div className="showcase__col">
                    <ul className="project__built">
                      {project.built.map((b) => (
                        <li key={b}>
                          <LuCheck size={15} aria-hidden /> {b}
                        </li>
                      ))}
                    </ul>
                    <p className="project__identity">
                      <span className="project__swatches" aria-hidden>
                        {project.swatches.map((c) => (
                          <i key={c} style={{ background: c }} />
                        ))}
                      </span>
                      <span>
                        <span className="sr-only">Visual identity: </span>
                        {project.identity}
                      </span>
                    </p>
                    <p className="project__stack mono">{project.techStack.join(' / ')}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
