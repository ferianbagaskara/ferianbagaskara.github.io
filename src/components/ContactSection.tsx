import { ArrowUpRight } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ContactSection() {
  return (
    <SectionRow id="contact" index="06" title="Contact" isLast>
      <dl className="contact-list">
        <div><dt>Email</dt><dd><a href={`mailto:${portfolio.contact.email}`} className="text-link">{portfolio.contact.email}</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={portfolio.contact.linkedinUrl} target="_blank" rel="noopener noreferrer"
          className="text-link" aria-label="Ferian Bagaskara on LinkedIn (opens in a new tab)">{portfolio.contact.linkedinLabel} <ArrowUpRight size={14} aria-hidden="true" className="external-arrow" /></a></dd></div>
        <div><dt>GitHub</dt><dd><a href={portfolio.contact.githubUrl} target="_blank" rel="noopener noreferrer"
          className="text-link" aria-label="Ferian Bagaskara on GitHub (opens in a new tab)">{portfolio.contact.githubLabel} <ArrowUpRight size={14} aria-hidden="true" className="external-arrow" /></a></dd></div>
      </dl>
    </SectionRow>
  );
}
