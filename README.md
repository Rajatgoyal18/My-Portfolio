# Rajat Goyal · Portfolio

My personal portfolio: enterprise CRM work, full-stack projects and data analytics, in one page.

**Live:** https://my-portfolio-rajat-goyal.vercel.app/

![Preview](public/og.png)

Built with React 18 and Vite. The design matches my Achievements site (a ticket-by-ticket record of my work), so the two read as one system.

## Features

- **Six colour palettes:** Studio (default), Eucalyptus, Emerald, Midnight, Crimson and Ocean, each in light and dark.
- **Theme toggle:** cycles light, dark and system. The choice is saved and applied before first paint, so the page never flickers.
- **Hero tiles:** count-up figures, each linking to its proof: the Achievements site, LeetCode or Codeforces.
- **Live work numbers:** ticket totals, type split, months active and tool counts come from the Achievements site's `GET /api/summary` (aggregates only, no ticket details). If it can't be reached, the page falls back to static figures.
- **Skills:** each skill lists where I actually used it (projects, roles and work tickets), ranked by how often it comes up. No self-ratings. Tool tags are mapped in `TOOL_TAGS` in `src/achievements.js`; other tags show as "From the ticket log".
- **Certifications:** certifications and leadership activities from the Achievements site's `GET /api/credentials`, each verified one linking to the issuer (Credly, HackerRank, DevTown). Edited in the Achievements admin; `FALLBACK_CREDENTIALS` in `src/achievements.js` mirrors it for when the site is unreachable.
- **Projects:** filterable cards. A project with a live demo shows a *Live* badge and links to both the demo and the code.
- **Contact:** copy-to-clipboard email and all profile links in one list.
- **Polish:** responsive down to 320px, keyboard focus styles, `prefers-reduced-motion` respected.
- **Link previews:** Open Graph and Twitter cards for LinkedIn, WhatsApp and X.

## Getting started

```bash
git clone https://github.com/Rajatgoyal18/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev        # http://localhost:5173
```

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Dev server with hot reload      |
| `npm run build`   | Production build into `dist/`   |
| `npm run preview` | Serve the production build      |
| `npm run lint`    | ESLint                          |

### Environment

Nothing is required. To override a default, copy `.env.example` to `.env.local`:

| Variable                | Purpose                                                                 |
| ----------------------- | ----------------------------------------------------------------------- |
| `VITE_ACHIEVEMENTS_URL` | Achievements site used for its buttons and live numbers. Defaults to https://achievements-self.vercel.app; set it empty to hide the buttons and use static figures. |

On Vercel, overrides go under **Project → Settings → Environment Variables**.

## Making changes

| To change…                                  | Edit                                   |
| ------------------------------------------- | -------------------------------------- |
| Profile links (LinkedIn, GitHub, LeetCode…) | `src/links.js`                         |
| Certifications and activities               | Achievements admin (update `FALLBACK_CREDENTIALS` to match) |
| Projects, including live demo URLs          | `projects` in `src/components/Projects.jsx` (`live: ''`) |
| Skills and where they were used             | `src/components/Skills.jsx`            |
| Roles and timeline                          | `src/components/Experience.jsx`        |
| Colours, type and layout                    | `src/styles.css`                       |
| Resume                                      | replace `public/Resume-rajat.pdf`      |
| Link preview image                          | replace `public/og.png` (1200 × 630)   |

## Project structure

```
├── index.html            meta tags, fonts, theme script that runs before first paint
├── public/
│   ├── Resume-rajat.pdf
│   ├── favicon.svg
│   └── og.png            link preview image
└── src/
    ├── main.jsx
    ├── App.jsx           theme and palette state, scroll progress, reveal-on-scroll
    ├── links.js          every outside link
    ├── styles.css        design tokens (palettes) and all styles
    └── components/
        ├── Navbar.jsx    nav, palette picker, theme toggle, mobile menu
        ├── Hero.jsx      headline, number tiles, skills marquee
        ├── About.jsx     highlight cards and figures
        ├── Experience.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Icon.jsx      inline SVG icons
```

## Tech

React 18 · Vite 6 · plain CSS with custom properties · ESLint. Fonts: Inter, Inter Tight, Instrument Serif and Caveat (Google Fonts). No UI or animation libraries.

## Contact

- Email: rajatg1578@gmail.com
- [LinkedIn](https://www.linkedin.com/in/rajat-goyal-90013024a/) · [GitHub](https://github.com/Rajatgoyal18) · [LeetCode](https://leetcode.com/u/Rajat_Goyal_/) · [Codeforces](https://codeforces.com/profile/rajatg1578)
