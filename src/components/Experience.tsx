import { LuBadgeCheck, LuGraduationCap } from 'react-icons/lu';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolioData';
import Reveal from './Reveal';

const Experience = () => (
  <section id="experience" className="section" aria-labelledby="experience-title">
    <div className="container">
      <Reveal className="section-head">
        <span className="eyebrow">Experience</span>
        <h2 id="experience-title" className="h-display">
          Three years shipping <span className="serif accent">enterprise</span> React.
        </h2>
      </Reveal>

      <ol className="timeline">
        {EXPERIENCES.map((job, i) => (
          <Reveal as="li" key={job.role} delay={i * 0.08} className="timeline__item">
            <div className="timeline__meta">
              <span className="mono">{job.period}</span>
              <span className="tag">{job.type}</span>
            </div>
            <div className="timeline__body">
              <h3 className="timeline__role">
                {job.role} <span className="muted">@ {job.company}</span>
              </h3>
              <p className="muted">{job.summary}</p>
              <ul className="timeline__bullets">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className="chips">
                {job.technologies.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="creds">
        <Reveal className="card creds__card">
          <h3 className="creds__title">
            <LuBadgeCheck size={18} aria-hidden /> Certifications
          </h3>
          <ul className="creds__list">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title}>
                <span>{c.title}</span>
                <span className="muted mono">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="card creds__card" delay={0.08}>
          <h3 className="creds__title">
            <LuGraduationCap size={18} aria-hidden /> Education
          </h3>
          <p className="creds__degree">{EDUCATION.degree}</p>
          <p className="muted">{EDUCATION.school}</p>
          <p className="mono muted">Class of {EDUCATION.year}</p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Experience;
