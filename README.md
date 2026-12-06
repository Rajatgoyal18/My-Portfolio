# Rajat Goyal · Portfolio

My personal portfolio: enterprise CRM work, full-stack projects and data analytics, in one page.

**Live:** https://my-portfolio-rajat-goyal.vercel.app/

![Preview](public/og.png)

Built with React 18 and Vite. Everything is static: no backend and no API calls.

## Features

- **Six colour palettes:** Studio (default), Eucalyptus, Emerald, Midnight, Crimson and Ocean, each in light and dark.
- **Theme toggle:** cycles light, dark and system. The choice is saved and applied before first paint, so the page never flickers.
- **Hero tiles:** count-up figures for production tickets, problems solved and Codeforces rating.
- **Work overview:** tickets delivered, the split by type and months active, from `src/work.js`.
- **Skills:** each skill lists where I actually used it (projects, roles and work tickets), ranked by how often it comes up. No self-ratings. Ticket tags that are tools are mapped in `TOOL_TAGS` in `src/work.js`; other tags show as "From the ticket log".
- **Certifications:** certifications and leadership activities, each verified one linking to the issuer (Credly, HackerRank, DevTown).
- **Projects:** filterable cards. A project with a live demo shows a *Live* badge and links to both the demo and the code.
- **Contact:** copy-to-clipboard email and all profile links in one list.
- **Logos:** company, college and issuer logos on white chips, plus one-colour tech marks that take their brand colour on hover. All self-hosted in `public/logos`.
- **Motion:** staggered hero entrance, circular theme/palette transition (View Transitions API), cursor spotlight on cards, tilting hero tiles, magnetic buttons, a sliding nav pill, scroll-filled timelines, a marquee that follows scroll speed and direction, handwriting reveals and count-ups. Pointer and scroll effects live in `src/motion.js`.
- **Polish:** responsive down to 320px, keyboard focus styles. With `prefers-reduced-motion` all motion is off and content shows immediately.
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

No environment variables are needed.

## Making changes

| To change…                                  | Edit                                   |
| ------------------------------------------- | -------------------------------------- |
| Profile links (LinkedIn, GitHub, LeetCode…) | `src/links.js`                         |
| Work overview, ticket tags, certifications  | `src/work.js`                          |
| Projects, including live demo URLs          | `projects` in `src/components/Projects.jsx` (`live: ''`) |
| Skills and where they were used             | `src/components/Skills.jsx`            |
| Roles and timeline                          | `src/components/Experience.jsx`        |
| Logos and brand marks                       | `src/brands.js` + files in `public/logos` |
| Colours, type and layout                    | `src/styles.css`                       |
| Resume                                      | replace `public/Resume-rajat.pdf`      |
| Link preview image                          | replace `public/og.png` (1200 × 630)   |

## Project structure

```
├── index.html            meta tags, fonts, theme script that runs before first paint
├── public/
│   ├── Resume-rajat.pdf
│   ├── favicon.svg
│   ├── logos/            organisation logos; si/ = Simple Icons, glyph/ = drawn marks
│   └── og.png            link preview image
└── src/
    ├── main.jsx
    ├── App.jsx           theme and palette state, scroll progress, reveal-on-scroll
    ├── links.js          every outside link
    ├── work.js           work numbers, ticket tags, certifications
    ├── brands.js         logo and brand-mark registry
    ├── motion.js         pointer, scroll and theme-transition effects
    ├── styles.css        design tokens (palettes) and all styles
    └── components/
        ├── Navbar.jsx    nav, palette picker, theme toggle, mobile menu
        ├── Hero.jsx      headline, number tiles, skills marquee
        ├── About.jsx     highlight cards and work overview
        ├── Experience.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Certifications.jsx
        ├── Contact.jsx
        ├── Brand.jsx     OrgLogo (white chip) and Glyph (one-colour mark)
        ├── CountUp.jsx   animated numbers
        └── Icon.jsx      inline SVG icons
```

## Tech

React 18 · Vite 6 · plain CSS with custom properties · ESLint. Fonts: Inter, Inter Tight, Instrument Serif and Caveat (Google Fonts). No UI or animation libraries. Tech marks from [Simple Icons](https://simpleicons.org) (CC0); other logos belong to their owners.

## Contact

- Email: rajatg1578@gmail.com
- [LinkedIn](https://www.linkedin.com/in/rajat-goyal-90013024a/) · [GitHub](https://github.com/Rajatgoyal18) · [LeetCode](https://leetcode.com/u/Rajat_Goyal_/) · [Codeforces](https://codeforces.com/profile/rajatg1578)
