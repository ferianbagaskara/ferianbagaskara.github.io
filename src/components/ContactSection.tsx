import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

export function ContactSection() {
  return (
    <>
      <SectionRow id="contact" index="06  CONTACT" isLast>
        <dl className="divide-y divide-hairline-subtle text-sm sm:divide-y-0 sm:space-y-1 lg:space-y-2.5">
          <div className="flex flex-col py-2.5 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[88px_1fr] sm:items-center sm:gap-x-3 sm:py-0 lg:items-baseline">
            <dt className="text-xs font-medium text-muted sm:text-sm">Email:</dt>
            <dd className="min-w-0">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="-my-1.5 inline-flex min-h-11 min-w-11 max-w-full items-center break-words [overflow-wrap:anywhere] text-accent underline underline-offset-4 transition-colors hover:text-accent-hover sm:my-0 lg:inline lg:min-h-0 lg:min-w-0"
              >
                {portfolio.contact.email}
              </a>
            </dd>
          </div>
          <div className="flex flex-col py-2.5 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[88px_1fr] sm:items-center sm:gap-x-3 sm:py-0 lg:items-baseline">
            <dt className="text-xs font-medium text-muted sm:text-sm">
              LinkedIn:
            </dt>
            <dd className="min-w-0">
              <a
                href={portfolio.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-1.5 inline-flex min-h-11 min-w-11 max-w-full items-center break-words [overflow-wrap:anywhere] text-accent underline underline-offset-4 transition-colors hover:text-accent-hover sm:my-0 lg:inline lg:min-h-0 lg:min-w-0"
              >
                {portfolio.contact.linkedinLabel}
              </a>
            </dd>
          </div>
          <div className="flex flex-col py-2.5 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[88px_1fr] sm:items-center sm:gap-x-3 sm:py-0 lg:items-baseline">
            <dt className="text-xs font-medium text-muted sm:text-sm">
              GitHub:
            </dt>
            <dd className="min-w-0">
              <a
                href={portfolio.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-1.5 inline-flex min-h-11 min-w-11 max-w-full items-center break-words [overflow-wrap:anywhere] text-accent underline underline-offset-4 transition-colors hover:text-accent-hover sm:my-0 lg:inline lg:min-h-0 lg:min-w-0"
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
