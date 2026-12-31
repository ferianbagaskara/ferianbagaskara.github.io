# Ferian Bagaskara · Engineering Portfolio

A concise portfolio of cloud networking, network automation, and infrastructure work, with professional experience, verifiable certifications, personal builds, and contact details.

**Live site:** [ferianbagaskara.github.io](https://ferianbagaskara.github.io/)

## Design and content

The site keeps a restrained engineering-editorial layout: readable text, subtle dividers, light and dark themes, and scalable text-only project rows. It has no analytics, account system, contact form, external font requests, or decorative project imagery. Theme preference is the only browser storage used; the site still works when storage is unavailable.

Professional projects use a short **Challenge → Contribution → Outcome** structure. Keep claims factual and safe to publish. Add metrics only when they are verified and approved for disclosure. Edit text and existing contact links in `src/data/portfolio.ts`; never infer a different public email address.

## Local development

Use **Node.js 22** (`.nvmrc`) and the committed lockfile:

```sh
npm ci
npm run dev
```

## Verification

```sh
npx playwright-core install --with-deps chromium
npm run verify
```

`verify` builds the production site (including TypeScript checks), validates compiled HTML and its referenced assets, then tests that production build in Chromium. An existing compatible Chromium can be used with `PORTFOLIO_CHROME_PATH=/path/to/chrome`.

Browser checks cover:

- 320, 390, 768, 1024, and 1440px layouts in light/dark themes.
- Logical section headings, descriptive links, original contact URLs, and all three professional projects.
- Navigation, keyboard focus, escape/outside dismissal, resize focus, native fragment history, theme persistence, and blocked local storage.
- Short screens, actual 20/32px browser-default fonts, reduced motion, forced colors, overflow and 44px link/control targets.
- Automated axe WCAG-tagged checks. These are a regression gate, not accessibility certification or a substitute for a screen-reader review.

Before release, also check a physical phone and a desktop browser, screen-reader heading/link navigation, the public email's destination, and external certificate/app links. Do not report physical-device testing as complete from browser emulation alone.

## Deployment and branch protection

`.github/workflows/deploy.yml` runs the **`verify`** job for pull requests and pushes to `main`. A manual run also verifies its selected ref. Deployment and Pages artifact upload run only for `main`, after successful verification; pull requests never deploy.

The workflow preserves the compiled Vite artifact gate and the post-deployment HTML/asset smoke check to prevent the old blank-page/raw-source deployment issue. Set GitHub Pages' source to **GitHub Actions**, not Jekyll or a branch folder.

After this workflow is merged and GitHub has recorded the `verify` check, select **`verify` from GitHub Actions** as the required check for `main`. Do not require `deploy`: it runs only after merging. Branch-protection changes require the repository owner's settings access.

## Structure

- `src/data/portfolio.ts`: portfolio content and verified destination links.
- `src/components/`: semantic, reusable section and navigation components.
- `src/styles/index.css`: shared typography, responsive layout, color and interaction rules.
- `scripts/checks/`: production artifact verification.
- `scripts/browser/`: production-browser usability/accessibility regressions.
- `.github/workflows/deploy.yml`: verify-before-deploy pipeline.

Built with React, TypeScript, Vite, Tailwind CSS, locally bundled Latin font subsets, and Lucide icons. Browser verification uses pinned Playwright Core and axe-core development dependencies.
