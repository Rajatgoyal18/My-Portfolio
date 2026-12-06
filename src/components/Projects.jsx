import { useState } from 'react'
import Icon from './Icon'
import { LINKS } from '../links'

const projects = [
  {
    kind: 'Full stack',
    title: 'Goyal Garments',
    stack: 'React · Vite · Supabase · Vercel',
    description:
      "An online catalog for my family's clothing store: customers browse new arrivals and order on WhatsApp in one tap, and the owner adds stock with photos straight from a phone.",
    outcomes: [
      'Photos compressed in the browser, ~5 MB to ~150 KB',
      'Row Level Security: public reads, admin-only writes',
      'Runs at ₹0 a month on free tiers',
    ],
    code: 'https://github.com/Rajatgoyal18/My-Shop',
    live: 'https://goyal-garments.vercel.app',
  },
  {
    kind: 'Full stack',
    title: 'Achievements',
    stack: 'Python · Flask · SQLAlchemy · Postgres',
    description:
      'A public, read-only record of my production work: every ticket month by month, a skills ranking and my certifications, with a single admin who edits and sees private ticket detail.',
    outcomes: [
      'Public view with single-admin editing',
      'Private ticket data never rendered to visitors',
      "JSON API behind this portfolio's live numbers",
    ],
    code: '', // add the repo URL once it is on GitHub
    live: LINKS.achievements,
  },
  {
    kind: 'Full stack',
    title: 'Placement Portal',
    stack: 'Vue 3 · Flask · JWT · Celery · Redis',
    description:
      'A multi-role placement system for institutes, students and recruiters: drive creation, eligibility filters, applicant screening, interview scheduling and offer letters.',
    outcomes: [
      'Three role dashboards: admin, student, recruiter',
      'Celery workers for email and CSV exports',
      'Normalised PostgreSQL / SQLite schema',
    ],
    code: 'https://github.com/Rajatgoyal18/Placement-Portal',
    live: '', // add the deployed URL here
  },
  {
    kind: 'Full stack',
    title: 'Park Inn 2.0',
    stack: 'Vue.js · Flask · Redis · Celery · MySQL',
    description:
      'A smart parking platform that turns live lot data into a smooth booking flow, with spot reservations, admin allocation, role-based access and payment tracking.',
    outcomes: [
      'Live multi-floor slot status',
      'Async booking confirmation via Redis & Celery',
      'Admin oversight with billing audit logs',
    ],
    code: 'https://github.com/Rajatgoyal18/Park-Inn-2.0',
    live: '', // add the deployed URL here
  },
  {
    kind: 'Data analytics',
    title: 'T20 World Cup Analytics',
    stack: 'Python · Pandas · Seaborn · Power BI',
    description:
      'An end-to-end analysis of the 2024 ICC T20 World Cup from ball-by-ball data: pitch behaviour, dismissal patterns, phase scoring and player impact.',
    outcomes: [
      'Automated ball-by-ball cleaning',
      'Interactive Power BI team dashboards',
      'Statistically grounded match indicators',
    ],
    code: 'https://github.com/Rajatgoyal18/T20-World-Cup-Cricket-Data-Analytics-',
    live: '', // add the deployed URL here
  },
  {
    kind: 'Machine learning',
    title: 'Placement Prediction',
    stack: 'Python · scikit-learn · Pandas · Matplotlib',
    description:
      'A model that estimates placement readiness from academic records and coding metrics, with full EDA, feature scaling, model comparison and tuning.',
    outcomes: [
      'EDA and correlation-driven features',
      'Decision tree vs random forest benchmark',
      '98% accuracy on the held-out test set',
    ],
    code: 'https://github.com/Rajatgoyal18/Placement-Prediction',
    live: '', // add the deployed URL here
  },
  {
    kind: 'Full stack',
    title: 'Park Inn',
    stack: 'Python · Flask · SQLAlchemy · SQLite',
    description:
      'The original parking reservation system: secure sign-in, vehicle check-in and check-out, slot states and automatic billing.',
    outcomes: [
      'Hashed passwords and session handling',
      'Time tracking and fee calculation',
      'Clean relational schema with SQLAlchemy',
    ],
    code: 'https://github.com/Rajatgoyal18/Park-Inn',
    live: '', // add the deployed URL here
  },
]

const categories = ['All', 'Full stack', 'Data analytics', 'Machine learning']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.kind === filter)

  return (
    <section className="section" id="projects">
      <div className="section-head reveal">
        <div>
          <span className="kicker">04 / Projects</span>
          <h2 className="display">
            Things <span className="serif">I&apos;ve</span> <span className="script">built</span>
          </h2>
        </div>
        <div className="seg" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button key={c} type="button" className={filter === c ? 'active' : ''}
                    aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="projects" key={filter}>
        {visible.map((p, i) => (
          <article className="card project" key={p.title} style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="top">
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="badge">{p.live ? <><span className="live-dot" />Live</> : p.kind}</span>
            </div>
            <h3>
              {/* the title link covers the whole card: live demo if there is one, else the code */}
              {p.live || p.code
                ? <a className="stretch" href={p.live || p.code} target="_blank" rel="noreferrer">{p.title}</a>
                : p.title}
            </h3>
            <p>{p.description}</p>
            <ul>
              {p.outcomes.map((o) => <li key={o}>{o}</li>)}
            </ul>
            <div className="meta">
              <span className="mono">{p.stack}</span>
              <span className="actions">
                {p.live && p.code && <a href={p.code} target="_blank" rel="noreferrer">Code</a>}
                {(p.live || p.code) && <Icon name="out" />}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="more reveal">
        <a className="link-arrow" href="https://github.com/Rajatgoyal18/Mini-Projects" target="_blank" rel="noreferrer">
          Mini projects <Icon name="arrow" />
        </a>
        <a className="link-arrow" href="https://github.com/Rajatgoyal18/My-Portfolio" target="_blank" rel="noreferrer">
          Source of this site <Icon name="arrow" />
        </a>
        <a className="link-arrow" href="https://github.com/Rajatgoyal18" target="_blank" rel="noreferrer">
          Everything on GitHub <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}
