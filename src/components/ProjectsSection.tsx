import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ProjectsSection() {
  return (
    <SectionRow id="projects" index="02" title="Projects">
      <div className="entry-list">
        {portfolio.projects.map((project) => (
          <article key={project.title} className="project-entry">
            <h3>{project.title}</h3>
            <dl className="project-details">
              <div><dt>Challenge</dt><dd>{project.challenge}</dd></div>
              <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>
              <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
            </dl>
            <ul aria-label={`${project.title} technologies`} className="technology-list">
              {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
