import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ExperienceSection() {
  return (
    <SectionRow id="experience" index="03" title="Experience">
      <div className="entry-list">
        {portfolio.experience.map((item) => (
          <article key={`${item.role}-${item.period}`} className="experience-entry">
            <div className="experience-header">
              <h3>{item.role}</h3>
              <p className="experience-organization">{item.organization}</p>
              <p className="experience-period">{item.period}</p>
            </div>
            <ul className="impact-list">
              {item.impacts.map((impact) => <li key={impact}>{impact}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </SectionRow>
  );
}
