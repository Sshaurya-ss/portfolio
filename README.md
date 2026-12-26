# Snehil Shaurya — Portfolio (React.js + Vite)

A clean, modern personal portfolio converted to **React.js** (Vite + React Router) with a single centralized data file powering both the main portfolio and the standalone resume route.

## Features

- **Frame-Matched Sticky Header**: **Snehil Shaurya** on the left with 5 equally placed buttons on the right (**Projects**, **Experience**, **Achievements**, **Contact**, **Resume ↗**) sharing the `#f3f2ee` frame color.
- **Transparent Analog Heartbeat Scroll Progress**: Dedicated `HeartbeatBar` React component rendering a floating HiDPI P-QRS-T oscilloscope trace with no background fill, border box, or grid lines. Automatically switches contrast over the black intro section (`is-on-dark`) vs. light sections, supports click/drag scrub-scrolling, and syncs scroll-spy state to the header nav.
- **Black Intro Section**: Clean `#000000` background with `#ffffff` typography and **Snehil Shaurya** positioned on the right side in the vertical middle, aligned toward its left edge.
- **4 Interactive Sections**: Filterable **Projects** with accessible detail modal, chronological **Experience** timeline, **Achievements** grid, and **Contact** section with one-click copy email and validated form.
- **Separate `/resume` Route**: Dedicated React Router page displaying a crisp, print-ready A4 resume sheet with **Print / Save as PDF** (`@media print` rules hide web chrome automatically).

## Structure

- `src/data/portfolioData.js` — Single source of truth for profile, projects, experience, achievements, skills, and education
- `src/components/` — `Header`, `HeartbeatBar`, `IntroSection`, `ProjectsSection`, `ProjectModal`, `ExperienceSection`, `AchievementsSection`, `ContactSection`, `Footer`, `Toast`
- `src/pages/HomePage.jsx` — Main `/` portfolio view
- `src/pages/ResumePage.jsx` — Standalone `/resume` view
- `src/index.css` — Shared design tokens, layout, responsive, and print stylesheet

## Development & Build

```bash
cd portfolio
npm install
npm run dev      # Local dev server (http://127.0.0.1:5173)
npm run build    # Production build into dist/
npm run preview  # Preview production build (http://127.0.0.1:4173)
```

> **Static hosting note**: Because the app uses `BrowserRouter` for clean `/resume` URLs, configure your host (Vercel, Netlify, Firebase Hosting, etc.) to rewrite unknown paths to `index.html`.
