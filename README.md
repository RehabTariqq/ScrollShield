# ScrollShield

A calm, judgment-free digital wellbeing app that helps teenagers understand and gradually reduce excessive scrolling. All data stays in your browser: no accounts, no database, no API keys..

## Problem statement

Many teenagers lose hours to social media without noticing, and most screen-time tools rely on guilt, hard limits or numbers they never look at. Browsers also cannot read a phone's real screen-time statistics. ScrollShield takes a transparent approach: you log your usage yourself, see honest summaries of your own data, and work toward a realistic daily target.

## Features

**Available now**
- **Dashboard** – today's usage, remaining allowance (or overage), current streak, and a 7-day chart built only from your entries. Shows an empty state until you log something.
- **Screen-time tracker** – add app name, minutes and category (social, entertainment, education, communication), with validation. Totals are calculated automatically. Entries can be deleted.
- **Focus mode** – 25-minute focus, 5-minute break, custom length (1–180 min), start / pause / resume / reset, and a session counter for the current visit. The timer uses timestamps, so it stays accurate if the tab is throttled.
- **Settings** – nickname, daily target, JSON export, JSON import with validation, and full data reset.
- **Persistence** – everything is saved in LocalStorage. Corrupt or missing data falls back safely to an empty state.

**Planned** (see Future improvements): landing page and onboarding, scroll trigger detector, Smart Scroll Breaker, wellbeing challenges, weekly insights, entry editing.

## Technology stack

- React 18 + TypeScript
- Vite
- Tailwind CSS 3
- Lucide React icons
- Browser LocalStorage (no backend required)

## Installation

Requires Node.js 18 or newer.

```bash
git clone https://github.com/RehabTariqq/ScrollShield.git
cd ScrollShield
npm install
npm run dev        # development server at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Deployment

The project is a static site. On Vercel, import the repository and keep the defaults (Framework: Vite, build command `npm run build`, output directory `dist`). No environment variables are needed.

## Project structure

```
ScrollShield/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── main.tsx            # entry point
    ├── App.tsx             # layout, navigation and feature screens
    ├── types.ts            # shared types and categories
    ├── index.css           # Tailwind layers and base styles
    ├── hooks/
    │   └── useAppData.ts   # LocalStorage persistence and import validation
    └── utils/
        └── stats.ts        # date keys, totals, streak and formatting helpers
```

## Data and privacy

Your records never leave your device. Use **Settings → Export JSON** to back them up and **Import JSON** to restore them. Imports are validated, and invalid files are rejected without changing your data.

## Screenshots

_Add screenshots here after running the app locally:_

| Dashboard | Tracker | Focus mode |
|-----------|---------|------------|
| `docs/dashboard.png` | `docs/tracker.png` | `docs/focus.png` |

## Known limitations

- Usage is logged manually; the app cannot read phone screen-time automatically.
- Focus session counts reset when the page is reloaded.
- Entries can be added and deleted but not yet edited.

## Future improvements

- Landing page and guided onboarding
- Scroll trigger detector (boredom, stress, procrastination and more) with pattern insights
- Smart Scroll Breaker with random activity suggestions and completion tracking
- Digital wellbeing challenges
- Weekly insights: most-used category, highest-usage day, week-over-week change
- Entry editing, date picker for past days, and automated tests
- Accessibility and responsive polish

## License

MIT
