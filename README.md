# Shaik Munna — Portfolio

Premium, animated personal portfolio for **Shaik Munna** — Software Developer | React.js & WordPress Specialist (Bangalore, India).

Built as a single-page React app with a luxurious dark theme, smooth scrolling, and section reveal animations.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (custom dark theme, glassmorphism, glow effects)
- **Framer Motion** (scroll reveals, magnetic buttons, 3D tilt, modals)
- **Lenis** (smooth scrolling)
- **Swiper** (testimonials carousel)
- **react-icons**
- **Vitest** + **React Testing Library** (unit tests)

## Sections

Hero · About · Journey (timeline) · Skills · Experience · Projects · Stats · Achievements · Testimonials · Contact.

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |
| `npm run test` | Run the unit test suite |
| `npm run coverage` | Run tests with coverage |

## Structure

```
src/
├── animations/   # shared Framer Motion variants
├── components/   # reusable UI (Navbar, Loader, cursor, cards…)
├── data/         # portfolio content (profile, skills, projects…)
├── hooks/        # useLenis, useCountUp, useTypewriter
├── sections/     # page sections (Hero, About, Projects…)
└── utils/        # form validation & helpers
```
