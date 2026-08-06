# Jonathan George Blaize Purification — Personal Portfolio

A personal portfolio site built with React, Vite, and Tailwind CSS.

**Live site:** https://personal-portfolio-bice-six-66.vercel.app

## Sections

- **Navbar** — responsive, with scroll-spy active-section highlighting
- **Hero** — intro, designation, resume download, social links
- **About Me** — programming journey, what I enjoy working on, hobbies
- **Skills & Technologies** — Frontend / Backend / Tools & Platforms / Programming & Data, sourced from my actual repos
- **Educational Qualification**
- **Projects** — card grid linking to a dedicated detail page per project (`/projects/:slug`) with tech stack, description, live link, client/server GitHub repos, challenges faced, and future plans
- **Contact** — email, phone, WhatsApp, and a message form

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router (project detail pages)
- react-icons

## Getting Started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Deployment

Deployed on Vercel, auto-deploying from the `main` branch. `vercel.json` rewrites all routes to `index.html` so client-side routes (like `/projects/gearup`) work on direct load/refresh.
