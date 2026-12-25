import { LuArrowUpRight } from 'react-icons/lu';
import { SERVICES } from '../data/portfolioData';
import { handleSpotlight } from '../hooks/useSpotlight';
import Reveal from './Reveal';

const steps = [
  { n: '01', title: 'Free 30-min call', text: 'We talk about the problem, scope and timeline.' },
  { n: '02', title: 'Clear proposal', text: 'Fixed scope, price and milestones in writing.' },
  { n: '03', title: 'Weekly demos', text: 'You see working software every week, not just at the end.' },
  { n: '04', title: 'Handover', text: 'Tested code, docs and a walkthrough — it’s yours.' },
];

const Services = () => (
  <section id="services" className="section" aria-labelledby="services-title">
    <div className="container">
      <Reveal className="section-head">
        <span className="eyebrow">Freelance</span>
        <h2 id="services-title" className="h-display">
          Need something built? <span className="serif muted">Here’s how I can help.</span>
        </h2>
      </Reveal>

      <ul className="services">
        {SERVICES.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.06}>
            <div className="service card spotlight" onPointerMove={handleSpotlight}>
              <span className="mono muted">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.description}</p>
              <ul className="chips">
                {s.deliverables.map((d) => (
                  <li key={d} className="tag">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className="process">
        <ol>
          {steps.map((s) => (
            <li key={s.n}>
              <span className="process__n mono">{s.n}</span>
              <strong>{s.title}</strong>
              <span className="muted">{s.text}</span>
            </li>
          ))}
        </ol>
        <a href="#contact" className="btn">
          Start a project <LuArrowUpRight size={16} aria-hidden />
        </a>
      </Reveal>
    </div>
  </section>
);

export default Services;
