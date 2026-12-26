# Developer-Portfolio (Printable A4 CV)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.3-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

**Live Deployment:** [https://mycv-umber.vercel.app/](https://mycv-umber.vercel.app/)

A clean, static 2-page printable A4 curriculum vitae (`package.json` name: `my_cv`) built with React 19, TypeScript, Vite 8, and Tailwind CSS 4. Profile content is structured in `src/data/profile.ts` and rendered by `src/App.tsx` with print-ready styling and a one-click `window.print()` PDF export button.

---

## Key Features

- **Structured Data Model (`src/data/profile.ts`):** Centralizes experience entries, education, projects, certifications, categorized skills, achievements, languages, and interests.
- **2-Page A4 Print Layout (`src/App.tsx`):** Responsive screen preview formatted for clean two-page PDF printing via browser `window.print()`.
- **Zero Backend:** Entirely static SPA deployable directly to Vercel.

---

## Technology Stack

| Layer | Technologies (from `package.json`) |
|---|---|
| Core | React 19.2, TypeScript 6.0, Vite 8.0 |
| Styling & Icons | Tailwind CSS 4.3 (`@tailwindcss/vite`), Lucide React 1.18 |
| Linting | ESLint 10.3 |

*Note: `framer-motion` is listed in `package.json` but is not imported in `src/`.*

---

## System Architecture

```mermaid
flowchart LR
    Data["src/data/profile.ts"] --> App["src/App.tsx (A4 2-Page Layout)"]
    Asset["src/assets/hero.jpg"] --> App
    App --> Print["Browser window.print() / PDF Export"]
```

---

## Project Structure

```text
Developer-Portfolio/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.jpg           # Active profile photo
│   │   ├── hero.png           # Unused
│   │   ├── react.svg          # Unused template asset
│   │   └── vite.svg           # Unused template asset
│   ├── data/profile.ts        # Structured CV content
│   ├── App.css                # Unused template stylesheet
│   ├── App.tsx                # 2-page A4 CV renderer
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Prerequisites

- **Node.js 18+** and `npm`

---

## Installation and Setup

```bash
git clone https://github.com/tarunkartikeya/Developer-Portfolio.git
cd Developer-Portfolio
npm install
npm run dev
```

### Build & Lint

```bash
npm run build
npm run lint
npm run preview
```

---

## Environment Variables

None required.

---

## Testing and Validation

- No automated tests are configured.
- Local `npm install` / `npm run build` were **not executed** during this audit.

---

## Known Limitations

- **Open Graph image path mismatch:** `index.html:18` references `/assets/hero.png`, which does not exist in `public/assets/` (`hero.png` resides in `src/assets/`).
- **Unused assets & dependency:** `src/assets/{hero.png,react.svg,vite.svg}`, `src/App.css`, and `framer-motion` are unused.
- **Public contact details:** `src/data/profile.ts` contains personal contact info (email/phone) directly in the public source file; consider reviewing before sharing widely.
- **Scope vs. repo name:** Repository serves a printable A4 CV rather than a multi-page interactive developer portfolio site.

---

## Future Improvements

- Fix the `og:image` meta tag by placing the preview image under `public/`.
- Remove unused template files (`App.css`, `react.svg`, `vite.svg`, `hero.png`) and unused `framer-motion` dependency.
- Review and redact personal phone number from public source if unnecessary.
- Add an interactive project showcase view or cross-link GitHub project documentation.

---

## Contributors

- **Bhavana Tarun Bala Anjani Kartikeya** (`tarunkartikeya` / `klu-2500030890`) — sole contributor in git history (3 commits).

---

## License

No `LICENSE` file is currently present in this repository. All rights reserved by the author until a license is added.
