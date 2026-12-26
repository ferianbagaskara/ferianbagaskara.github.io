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
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-2.5 flex flex-wrap items-center gap-y-1 font-mono text-xs leading-relaxed text-subtle"
            >
              {project.stack.map((tech, index) => (
                <li key={tech} className="inline-flex max-w-full items-center">
                  <span className="break-words">{tech}</span>
                  {index < project.stack.length - 1 && (
                    <span className="mx-1.5 select-none" aria-hidden="true">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
