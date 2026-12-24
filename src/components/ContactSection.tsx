import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionRow } from './SectionRow';

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return success;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(portfolio.contact.email);
        success = true;
      } else {
        success = fallbackCopy(portfolio.contact.email);
      }
    } catch {
      success = fallbackCopy(portfolio.contact.email);
    }

    if (!success) {
      return;
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 2000);
  }

  return (
    <>
      <SectionRow id="contact" index="05 // CONTACT">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle">
              EMAIL
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="break-words text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {portfolio.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-control-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted transition-colors hover:text-ink"
              >
                {copied ? (
                  <>
                    <Check
                      size={12}
                      strokeWidth={1.75}
                      className="text-status"
                      aria-hidden="true"
                    />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} strokeWidth={1.75} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle">
              LINKEDIN
            </p>
            <div className="mt-2">
              <a
                href={portfolio.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 break-words text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                <span>{portfolio.contact.linkedinLabel}</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={1.75}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-subtle">
              GITHUB
            </p>
            <div className="mt-2">
              <a
                href={portfolio.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 break-words text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                <span>{portfolio.contact.githubLabel}</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={1.75}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </SectionRow>

      <footer className="flex flex-col gap-2 py-8 font-mono text-xs text-subtle tabular-nums-clean sm:flex-row sm:items-center sm:justify-between">
        <span>{portfolio.footer.copyright}</span>
        <span>{portfolio.footer.location}</span>
      </footer>
    </>
  );
}
