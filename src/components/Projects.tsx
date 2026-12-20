import { LuArrowUpRight, LuCheck, LuGithub } from 'react-icons/lu';
import { PROJECTS } from '../data/portfolioData';
import { handleSpotlight } from '../hooks/useSpotlight';
import type { DemoId } from '../types';
import ProjectPreview from './ProjectPreview';
import Reveal from './Reveal';

interface ProjectsProps {
  onOpenDemo: (id: DemoId) => void;
}

const Projects = ({ onOpenDemo }: ProjectsProps) => (
  <section id="work" className="section" aria-labelledby="work-title">
    <div className="container">
      <Reveal className="section-head">
        <span className="eyebrow">Selected work</span>
        <div>
          <h2 id="work-title" className="h-display">
            Three products, three identities. <span className="serif muted">All live —</span> go on, click one.
          </h2>
        </div>
      </Reveal>

      <ol className="projects">
        {PROJECTS.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i * 0.06}>
            <article className="project card spotlight" onPointerMove={handleSpotlight}>
              <div className="project__body">
                <div className="project__top">
                  <span className="project__index mono">{project.index}</span>
                  <ul className="project__features">
                    {project.features.map((f) => (
                      <li key={f} className="tag">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <h3 className="project__title">
                  {project.title}
                  <span className="serif muted"> — {project.tagline}</span>
                </h3>
                <p className="project__desc">{project.description}</p>
                <p className="project__problem">
                  <span className="mono">Why</span> {project.problem}
                </p>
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
                <div className="project__actions">
                  <button type="button" className="btn" onClick={() => onOpenDemo(project.id)}>
                    Open live demo <LuArrowUpRight size={16} aria-hidden />
                  </button>
                  <a className="btn btn--ghost" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <LuGithub size={16} aria-hidden /> Code
                  </a>
                </div>
              </div>
              <button type="button" className="project__visual" onClick={() => onOpenDemo(project.id)} aria-label={`Open ${project.title} live demo`}>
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
            </article>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Projects;
