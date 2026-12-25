import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ProjectsSection() {
  return (
    <SectionRow id="projects" index="02  PROJECTS">
      <div className="divide-y divide-hairline-subtle">
        {portfolio.projects.map((project) => (
          <article key={project.title} className="py-6 first:pt-0 last:pb-0">
            <h2 className="text-[15px] font-semibold text-ink sm:text-base">
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {project.outcome}
            </p>
            <p className="mt-2.5 font-mono text-xs text-subtle">
              {project.stack.join(' · ')}
            </p>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
