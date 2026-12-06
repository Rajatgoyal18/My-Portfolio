import { ticketCount } from '../achievements'

const highlights = [
  {
    stat: 'tickets', // filled in from live data
    label: 'tickets, live in production',
    title: 'Enterprise CRM at Cubastion Consulting',
    body: (
      <>
        Production support on <strong>Oracle Siebel CRM</strong> for a live client: tracing
        integrations, fixing incidents at the root and shipping releases that stay up.
      </>
    ),
    tags: ['Oracle Siebel CRM', 'Incident resolution', 'Integrations'],
  },
  {
    stat: '2',
    label: 'degrees, side by side',
    title: 'Computer science and data science',
    body: (
      <>
        <strong>B.Tech CSE</strong> from Chandigarh Engineering College (July 2026), while
        studying for a <strong>B.S. in Data Science &amp; Applications at IIT Madras</strong>.
      </>
    ),
    tags: ['B.Tech CSE', 'IIT Madras', 'Data science'],
  },
  {
    stat: '7',
    label: 'projects built, 1 live',
    title: 'Full stack and analytics',
    body: (
      <>
        Role-based web apps with <strong>Vue, React, Flask, Redis and Celery</strong>, plus
        data pipelines, ML models and Power BI dashboards.
      </>
    ),
    tags: ['Vue / React', 'Flask', 'Power BI'],
  },
  {
    stat: '400+',
    label: 'problems solved, all platforms',
    title: 'Competitive programming',
    body: (
      <>
        Algorithms practice in <strong>C++ and Python</strong> across LeetCode, Codeforces and
        more, with a Codeforces rating of 1171. It keeps debugging calm and solutions honest.
      </>
    ),
    tags: ['C++', 'DSA', 'Codeforces'],
  },
]

const STATIC_FIGURES = [
  ['200+', 'Tickets', 'delivered in a live client system'],
  ['100+', 'Incidents', 'resolved in production'],
  ['100+', 'Service requests', '(RITMs) fulfilled'],
  ['7', 'Projects', 'built, one live in production'],
]
const TYPE_TEXT = {
  incident: ['Incidents', 'resolved in production'],
  ritm: ['Service requests', '(RITMs) fulfilled'],
  jira: ['Jira tickets', 'delivered'],
  poc: ['POCs', 'built and demoed'],
  misc: ['Other tasks', 'handled'],
}

// Live figures from the Achievements site, or the static ones while it is unavailable
function getFigures(stats) {
  if (!stats) return STATIC_FIGURES
  const types = Object.entries(stats.per_type)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 2)
    .map(([key, t]) => [String(t.count), ...(TYPE_TEXT[key] || [t.label, ''])])
  return [
    [String(stats.total), 'Tickets', 'delivered in a live client system'],
    ...types,
    [String(stats.months_active), 'Months', 'of steady production work'],
  ].slice(0, 4)
}

export default function About({ stats }) {
  const tickets = ticketCount(stats)
  const figures = getFigures(stats)
  return (
    <>
      <section className="section" id="about">
        <div className="section-head reveal">
          <div>
            <span className="kicker">01 / About</span>
            <h2 className="display">
              An engineer <span className="serif">who</span> <span className="script">debugs</span>
            </h2>
          </div>
          <p>
            Enterprise software engineer with an analytical mindset: I look after critical CRM
            workflows, fix live production issues and build software that holds up at scale.
          </p>
        </div>

        <div className="highlights">
          {highlights.map((h, i) => (
            <article className={`card hl reveal d${i % 2}`} key={h.title}>
              <span className="idx">
                {String(i + 1).padStart(2, '0')} / {String(highlights.length).padStart(2, '0')}
              </span>
              <div className="stat">{h.stat === 'tickets' ? `${tickets.n}${tickets.suffix}` : h.stat}</div>
              <div className="stat-label">{h.label}</div>
              <h3>{h.title}</h3>
              <p>{h.body}</p>
              <div className="tags">
                {h.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="figures reveal" aria-label="By the numbers">
        {figures.map(([n, bold, rest]) => (
          <div className="figure" key={bold}>
            <div className="n">{n}</div>
            <div className="l"><b>{bold}</b> {rest}</div>
          </div>
        ))}
      </section>
    </>
  )
}
