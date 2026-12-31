import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function OverviewSection() {
  const { name, role, summary, meta } = portfolio.overview;
  return (
    <SectionRow id="overview" index="01" title="Overview">
      <h1 id="portfolio-name">{name}</h1>
      <p className="overview-role">{role}</p>
      <p className="overview-summary">{summary}</p>
      <ul className="overview-meta" aria-label="Experience and availability">
        {meta.split(' · ').map((item) => <li key={item}>{item}</li>)}
      </ul>
      <a className="text-link overview-contact" href={`mailto:${portfolio.contact.email}`}>
        {portfolio.contact.email}
      </a>
    </SectionRow>
  );
}
