import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ContactSection() {
  return (
    <>
      <SectionRow id="contact" index="06  CONTACT" isLast>
        <dl className="space-y-2.5 text-sm">
          <div className="flex flex-wrap items-baseline gap-x-2 sm:grid sm:grid-cols-[88px_1fr] sm:gap-x-3">
            <dt className="font-medium text-muted">Email:</dt>
            <dd className="min-w-0">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="break-words text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                {portfolio.contact.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2 sm:grid sm:grid-cols-[88px_1fr] sm:gap-x-3">
            <dt className="font-medium text-muted">LinkedIn:</dt>
            <dd className="min-w-0">
              <a
                href={portfolio.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                {portfolio.contact.linkedinLabel}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2 sm:grid sm:grid-cols-[88px_1fr] sm:gap-x-3">
            <dt className="font-medium text-muted">GitHub:</dt>
            <dd className="min-w-0">
              <a
                href={portfolio.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
              >
                {portfolio.contact.githubLabel}
              </a>
            </dd>
          </div>
        </dl>
      </SectionRow>

      <footer className="border-t border-hairline py-8 font-mono text-xs text-subtle tabular-nums-clean">
        {portfolio.footer.copyright}
      </footer>
    </>
  );
}
