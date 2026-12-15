<div align="center">

<a href="https://kushjain.vercel.app">
  <img src="https://kushjain.vercel.app/share" alt="Kush Jain — AI/ML & Python Backend Developer" width="100%" />
</a>

# Kush Jain — Portfolio

**A dark, cinematic developer portfolio with a live GitHub dashboard, in-page booking and a cursor-chasing fox.**

[![Live site](https://img.shields.io/badge/live-kushjain.vercel.app-7c3aed?style=for-the-badge&logo=vercel&logoColor=white)](https://kushjain.vercel.app)
[![Book a call](https://img.shields.io/badge/book_a_call-cal.com-111827?style=for-the-badge&logo=caldotcom&logoColor=white)](https://cal.com/kush-jain-xpzmyf)

![Next.js](https://img.shields.io/badge/Next.js_15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?logo=vercel&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/Automated_with_GitHub_Actions-2088FF?logo=githubactions&logoColor=white)

</div>

---

## About

This is the source for my personal portfolio at **[kushjain.vercel.app](https://kushjain.vercel.app)**. I'm an AI/ML and Python backend developer, and the site is built to answer a recruiter's questions quickly: who I am, what I've built, whether my code is active, and how to reach me.

## Features

- **Immersive dark theme** with a violet accent, soft glows and motion that respects `prefers-reduced-motion`.
- **Interactive photo card** with 3D tilt and a cursor spotlight, next to my background, interests and core skills.
- **Three featured projects**, each with role, problem and impact, stack tags and live GitHub metadata (language, stars, last update).
- **Grouped tech stack** that says how I actually use each tool, not just a list of logos.
- **GitHub dashboard**: 12-month contribution heatmap, current and longest streak, most active day and language breakdown, refreshed daily by CI.
- **In-page booking** through [Cal.com](https://cal.com/kush-jain-xpzmyf), limited to the hours I set.
- **Floating `+` menu** that jumps to any section, fully keyboard accessible.
- **Mouse-following fox** on desktop (disabled on touch devices and for reduced motion).
- **SEO ready**: Open Graph and Twitter cards, `Person` structured data, sitemap and robots.

## Tech stack

| Layer | Tools |
|---|---|
| Framework | Next.js 15 (App Router), React, TypeScript (strict) |
| Styling & motion | Tailwind CSS v4, Framer Motion |
| Booking | `@calcom/embed-react` |
| Data | GitHub GraphQL API, committed as JSON by CI |
| Automation | GitHub Actions (scheduled workflow) |
| Hosting | Vercel |

## How the daily GitHub dashboard works

The dashboard never calls the GitHub API from the browser, so no token is exposed and the page stays fast.

1. A scheduled **GitHub Actions** workflow runs every day (and can be triggered manually).
2. A script queries the GitHub GraphQL API for my contribution calendar, repositories and languages.
3. The result is written to `data/live/github.json`. The workflow commits it only if the data changed.
4. The push triggers a **Vercel** redeploy, and the site reads the fresh JSON at build time.
5. If the API call fails, the workflow exits without overwriting the last good data.

## Project structure

```text
.
├── app/                    # Next.js App Router (layout, page, metadata)
├── components/
│   ├── sections/           # Hero, About, Projects, Stack, GitHub, Booking
│   ├── ui/                 # Shared UI primitives
│   └── effects/            # Fox, photo-card tilt, background effects
├── data/
│   ├── portfolio.ts        # All site content (single source of truth)
│   └── live/github.json    # Generated daily by CI
├── lib/                    # Helpers
├── scripts/                # CI data-fetch scripts
├── public/images/          # Photo and project screenshots
└── .github/workflows/      # Scheduled data-update workflow
```

## Getting started

**Prerequisites:** Node.js 20+ and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/kushjainv1903/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Customising

All content (bio, projects, skills, links) lives in `data/portfolio.ts`. Edit that file and the components update automatically, so you never need to touch the UI code to change copy.

## License

The source code is released under the [MIT License](LICENSE). The personal content, photos and project screenshots are © Kush Jain and are not licensed for reuse.

---

<div align="center">

If you like the design, feel free to ⭐ the repo.

</div>
