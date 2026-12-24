# ferianbagaskara.github.io

Personal portfolio for **Ferian Bagaskara — Cloud Network Engineer**, hosted on GitHub Pages at [ferianbagaskara.github.io](https://ferianbagaskara.github.io/).

## Stack
* React + TypeScript + Vite
* Tailwind CSS v4 (`@tailwindcss/vite`)
* Locally bundled fonts (`@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`)
* `lucide-react` hairline icons

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npx tsc --noEmit && npm run build
```

Deployment runs automatically on pushes to `main` via `.github/workflows/deploy.yml`.
