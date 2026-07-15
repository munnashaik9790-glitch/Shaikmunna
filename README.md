# Shaik Munna — Premium Portfolio

A responsive, motion-rich personal portfolio for **Shaik Munna**, a Software
Developer specializing in React.js, WordPress, frontend engineering, website
migration, cloud hosting, and performance optimization.

## Highlights

- Animated hero with rotating roles, GSAP typography, mouse parallax, and
  magnetic calls to action
- Career timeline, experience stories, skill groups, achievements, and
  animated statistics
- 3D project cards with accessible case-study modals
- Swiper-powered testimonial carousel
- Contact form with browser-native validation and a prefilled email handoff
- Lenis smooth scrolling with reduced-motion support
- Custom cursor and premium ambient mesh, particle, glow, and noise effects
- Desktop, tablet, and mobile navigation with responsive single-column layouts
- SEO metadata, Open Graph assets, sitemap, robots file, and downloadable resume

## Technology

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- Lenis
- Swiper
- React Icons

## Getting started

### Requirements

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173/`.

### Create a production build

```bash
npm run build
```

The optimized output is generated in `dist/`.

### Preview the production build

```bash
npm run preview
```

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test
npm run coverage
```

The test and coverage commands currently pass when no unit-test files are
present. Runtime behavior is verified through the portfolio's primary desktop
and mobile user journeys.

## Project structure

```text
src/
├── animations/   Shared motion variants
├── components/   Reusable navigation, controls, modal, and visual components
├── constants/    Navigation configuration
├── data/         Portfolio content and TypeScript data models
├── hooks/        Smooth-scroll integration
├── pages/        Page composition
├── sections/     Hero, timeline, projects, skills, contact, and other sections
├── styles/       Global design system and responsive styles
└── utils/        Shared utilities
```

## Content and links

Portfolio content is centralized in `src/data/portfolio.ts`. The downloadable
resume is stored at `public/shaik-munna-resume.pdf`.

- GitHub: [munnashaik9790-glitch](https://github.com/munnashaik9790-glitch)
- LinkedIn: [Shaik Munna](https://www.linkedin.com/in/shaik-munna-75b26a257)
- Email: [munnashaik9790@gmail.com](mailto:munnashaik9790@gmail.com)

## Deployment

Deploy the generated `dist/` directory to a static host such as Netlify,
Vercel, Cloudflare Pages, or an object-storage/CDN platform. Configure the
production domain in `index.html`, `public/robots.txt`, and
`public/sitemap.xml` before launch.
