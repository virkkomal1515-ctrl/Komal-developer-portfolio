import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LuArrowDown, LuCheck, LuCopy, LuDownload, LuGithub, LuLinkedin, LuMapPin, LuSparkles } from 'react-icons/lu';
import { HAS_LINKEDIN, PERSONAL_INFO, STATS } from '../data/portfolioData';
import CountUp from './CountUp';

interface HeroProps {
  onOpenChat: () => void;
}

const headline = ['I build', 'interfaces', 'that are'];

const Hero = ({ onOpenChat }: HeroProps) => {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const word = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: '0%' },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.div className="hero__status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="pulse-dot" aria-hidden />
            {PERSONAL_INFO.availability}
          </motion.div>

          <p className="hero__name mono">
            {PERSONAL_INFO.name} — {PERSONAL_INFO.title}
          </p>

          <h1 id="hero-title" className="hero__title">
            {headline.map((w, i) => (
              <span className="line-mask" key={w}>
                <motion.span className="line" {...word(0.1 + i * 0.08)}>
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="line-mask">
              <motion.span className="line" {...word(0.36)}>
                <em className="serif accent">fast,</em> <em className="serif">tested</em>
              </motion.span>
            </span>
            <span className="line-mask">
              <motion.span className="line" {...word(0.44)}>
                &amp; easy to use.
              </motion.span>
            </span>
          </h1>

          <motion.p className="lead hero__lead" initial={reduce ? false : { y: 12 }} animate={{ y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            {PERSONAL_INFO.summary}
          </motion.p>

          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.6 }}>
            <a href="#work" className="btn">
              See live projects <LuArrowDown size={16} aria-hidden />
            </a>
            <a href={PERSONAL_INFO.resumeUrl} download="Komal-Preet-Kaur-Resume.pdf" className="btn btn--ghost">
              <LuDownload size={16} aria-hidden /> Résumé
            </a>
            <button type="button" className="btn btn--ghost" onClick={onOpenChat}>
              <LuSparkles size={16} aria-hidden /> Ask about me
            </button>
          </motion.div>

          <motion.div className="hero__meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.6 }}>
            <button type="button" className="hero__email" onClick={copyEmail} aria-live="polite">
              {copied ? <LuCheck size={15} aria-hidden /> : <LuCopy size={15} aria-hidden />}
              <span>{copied ? 'Email copied!' : PERSONAL_INFO.email}</span>
            </button>
            <span className="hero__loc muted">
              <LuMapPin size={15} aria-hidden /> {PERSONAL_INFO.location} · {PERSONAL_INFO.timezone}
            </span>
            <span className="hero__socials">
              <a className="icon-btn" href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <LuGithub size={18} />
              </a>
              {HAS_LINKEDIN && (
                <a className="icon-btn" href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                  <LuLinkedin size={18} />
                </a>
              )}
            </span>
          </motion.div>
        </div>

        <motion.div className="hero__visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          <div className="portrait">
            <svg className="portrait__ring" viewBox="0 0 200 200" aria-hidden>
              <defs>
                <path id="ring-path" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
              </defs>
              <text>
                <textPath href="#ring-path" textLength="548" lengthAdjust="spacing">REACT · TYPESCRIPT · PWA · TDD · MATERIAL UI · NODE.JS ·</textPath>
              </text>
            </svg>
            <div className="portrait__frame">
              <img src="/Images/komal.webp" alt={`Portrait of ${PERSONAL_INFO.name}`} width={640} height={640} fetchPriority="high" />
            </div>
            <div className="portrait__badge card">
              <span className="mono muted">prev.</span>
              <strong>Emerson</strong>
              <span className="muted">2023 – 2025</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container">
        <ul className="stats" aria-label="Career highlights">
          {STATS.map((stat, i) => (
            <motion.li key={stat.label} className="stats__item" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.08, duration: 0.6 }}>
              <span className="stats__value">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
              <span className="stats__label">{stat.label}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
