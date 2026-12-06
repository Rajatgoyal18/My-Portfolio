import { FIGURES, SHOWN, WORK } from '../work'
import { Glyph, OrgLogo } from './Brand'
import { Num } from './CountUp'

const highlights = [
  {
    stat: `${SHOWN.tickets}+`,
    label: 'tickets, live in production',
    title: 'Enterprise CRM at Cubastion Consulting',
    body: (
      <>
        Production support on <strong>Oracle Siebel CRM</strong> for a live client: tracing
        integrations, fixing incidents at the root and shipping releases that stay up.
      </>
    ),
    tags: ['Oracle Siebel CRM', 'Incident resolution', 'Integrations'],
    marks: [['org', 'cubastion']],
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
    marks: [['org', 'cec'], ['org', 'iitm']],
  },
  {
    stat: `${SHOWN.projects}+`,
    label: 'projects built',
    title: 'Full stack and analytics',
    body: (
      <>
        Role-based web apps with <strong>Vue, React, Flask, Redis and Celery</strong>, plus
        data pipelines, ML models and Power BI dashboards.
      </>
    ),
    tags: ['Vue / React', 'Flask', 'Power BI'],
    marks: [['glyph', 'vue'], ['glyph', 'react'], ['glyph', 'flask'], ['glyph', 'powerbi']],
  },
  {
    stat: `${SHOWN.problems}+`,
    label: 'problems solved, all platforms',
    title: 'Competitive programming',
    body: (
      <>
        Algorithms practice in <strong>C++ and Python</strong> across LeetCode, Codeforces and
        more, with a Codeforces rating of 1171. It keeps debugging calm and solutions honest.
      </>
    ),
    tags: ['C++', 'DSA', 'Codeforces'],
    marks: [['glyph', 'cplusplus'], ['glyph', 'leetcode'], ['glyph', 'codeforces']],
  },
]

const monthName = (ym) =>
  new Date(`${ym}-01T00:00:00`).toLocaleString('en', { month: 'short', year: 'numeric' })

export default function About() {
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
              <div className="hl-top">
                <span className="idx">
                  {String(i + 1).padStart(2, '0')} / {String(highlights.length).padStart(2, '0')}
                </span>
                <span className="hl-marks">
                  {h.marks.map(([kind, id]) => (kind === 'org'
                    ? <OrgLogo key={id} id={id} size="md" />
                    : <Glyph key={id} name={id} />))}
                </span>
              </div>
              <div className="stat"><Num value={h.stat} /></div>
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

      <section className="overview reveal" id="overview" aria-labelledby="overview-title">
        <div className="overview-head">
          <span className="kicker" id="overview-title">Work overview</span>
          <span className="muted overview-org">
            <OrgLogo id="cubastion" size="xs" />Cubastion Consulting · {monthName(WORK.first_month)} – {monthName(WORK.last_month)}
          </span>
        </div>
        <div className="figures reveal stagger">
          {FIGURES.map(([n, bold, rest]) => (
            <div className="figure" key={bold}>
              <div className="n"><Num value={n} /></div>
              <div className="l"><b>{bold}</b> {rest}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
