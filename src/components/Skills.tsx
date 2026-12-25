import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import Reveal from './Reveal';

const Skills = () => {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const active = SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Toolkit</span>
          <h2 id="skills-title" className="h-display">
            The stack I <span className="serif accent">reach for</span>.
          </h2>
        </Reveal>

        <Reveal className="skills card">
          <LayoutGroup>
            <div className="skills__tabs" role="tablist" aria-label="Skill categories">
              {SKILL_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`tab-${g.id}`}
                  aria-selected={g.id === activeId}
                  aria-controls="skills-panel"
                  className={g.id === activeId ? 'is-active' : undefined}
                  onClick={() => setActiveId(g.id)}
                >
                  {g.id === activeId && <motion.span layoutId="skills-tab" className="skills__tab-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span>{g.category}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="skills__panel">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                <p className="skills__desc">{active.description}</p>
                <ul className="skills__list">
                  {active.skills.map((s, i) => (
                    <motion.li key={s} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.035 }}>
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
