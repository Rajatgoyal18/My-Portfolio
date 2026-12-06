import { useEffect, useRef, useState } from 'react'
import { TOOL_TAGS, WORK } from '../work'
import { glyphFor } from '../brands'
import { Glyph } from './Brand'

// Each skill lists where it was actually used; the ranking is that count plus
// the work tickets tagged with it (src/work.js). No self-ratings.
const skills = [
  ['Python', 'Languages', ['Placement Portal', 'Park Inn 2.0', 'Park Inn', 'T20 Analytics', 'Placement Prediction', 'Grazitti']],
  ['Flask', 'Frameworks', ['Placement Portal', 'Park Inn 2.0', 'Park Inn', 'Grazitti']],
  ['REST APIs', 'Frameworks', ['Placement Portal', 'Park Inn 2.0', 'Grazitti']],
  ['SQL', 'Languages', ['Placement Portal', 'Park Inn 2.0', 'Park Inn', 'Grazitti']],
  ['JavaScript', 'Languages', ['Goyal Garments', 'Placement Portal', 'Park Inn 2.0', 'This portfolio']],
  ['Vue 3 / React', 'Frameworks', ['Goyal Garments', 'Placement Portal', 'Park Inn 2.0', 'This portfolio']],
  ['Oracle Siebel CRM', 'Enterprise', ['Cubastion (trainee)', 'Cubastion (intern)']],
  ['Redis & Celery', 'Frameworks', ['Placement Portal', 'Park Inn 2.0']],
  ['Pandas / NumPy', 'Data', ['T20 Analytics', 'Placement Prediction']],
  ['JIRA & ServiceNow', 'Tools', ['Cubastion (trainee)', 'Cubastion (intern)']],
  ['C++', 'Languages', ['Competitive programming']],
  ['scikit-learn', 'Data', ['Placement Prediction']],
  ['Power BI', 'Data', ['T20 Analytics']],
]
// Group for tools that so far only show up in work tickets
const WORK_ONLY_GROUP = { Excel: 'Tools', Postman: 'Tools' }
const groups = ['Languages', 'Frameworks', 'Data', 'Enterprise', 'Tools', 'All']

// Merge project/role usage with the ticket tags
function buildRows() {
  const tickets = new Map()
  for (const [name, count] of WORK.tags) {
    const skill = TOOL_TAGS[name.toLowerCase()]
    if (skill) tickets.set(skill, (tickets.get(skill) || 0) + count)
  }
  const rows = skills.map(([name, group, places]) => ({ name, group, places, tickets: tickets.get(name) || 0 }))
  for (const [name, count] of tickets) {
    if (!rows.some((r) => r.name === name)) {
      rows.push({ name, group: WORK_ONLY_GROUP[name] || 'Tools', places: [], tickets: count })
    }
  }
  return rows
    .map((r) => ({ ...r, count: r.places.length + r.tickets }))
    .sort((a, b) => b.count - a.count)
}

// Non-tool tags (Root Cause Analysis, Data Extraction…): what the ticket work involved
function practices() {
  return WORK.tags
    .filter(([name]) => !TOOL_TAGS[name.toLowerCase()])
    .slice(0, 12)
    .map(([name, count]) => ({ name, count }))
}

const domains = [
  ['Enterprise', ['Oracle Siebel CRM', 'Incident RCA', 'Integration logs', 'JIRA', 'ServiceNow']],
  ['Full stack', ['Vue 3', 'React', 'Flask', 'REST APIs', 'JWT auth', 'Redis', 'Celery']],
  ['Data & ML', ['Pandas', 'NumPy', 'scikit-learn', 'Seaborn', 'Power BI', 'Scraping & ETL']],
  ['Problem solving', ['C++', 'Data structures', 'Algorithms', 'Codeforces', 'LeetCode']],
  ['Everyday tools', ['Git & GitHub', 'HTML / CSS', 'Jupyter', 'MongoDB', 'Vite']],
]

export default function Skills() {
  const [group, setGroup] = useState('Languages')
  const [seen, setSeen] = useState(false)
  const ref = useRef(null)

  // Start the bar animation only once the section is on screen
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true)
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const rows = buildRows()
  const max = rows[0]?.count || 1
  const list = group === 'All' ? rows : rows.filter((r) => r.group === group)
  const worked = practices()

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="section-head reveal">
        <div>
          <span className="kicker">03 / Toolkit</span>
          <h2 className="display">
            Tools <span className="serif">I</span> <span className="script">reach for</span>
          </h2>
        </div>
        <p>No self-ratings here: each skill shows where I have actually used it, ranked by how often it comes up in projects, roles and work tickets.</p>
      </div>

      <div className="grid-2">
        <div className="card panel reveal d1">
          <div className="panel-head">
            <div className="panel-title">Most used</div>
            <p className="panel-sub">
              Projects and roles each one shows up in, plus work tickets tagged with it.
            </p>
          </div>
          <div className="seg" role="group" aria-label="Filter skills">
            {groups.map((g) => (
              <button key={g} type="button" className={group === g ? 'active' : ''}
                      aria-pressed={group === g} onClick={() => setGroup(g)}>
                {g}
              </button>
            ))}
          </div>
          <ol className="skills" key={group}>
            {list.map((r, i) => (
              <li key={r.name} style={{ '--i': i }}>
                <span className="name"><Glyph name={glyphFor(r.name)} />{r.name}</span>
                <span className="count">{r.count}</span>
                <span className="used">
                  {[...r.places, r.tickets ? `${r.tickets} tickets at work` : null].filter(Boolean).join(' · ')}
                </span>
                <span className="bar">
                  {seen && <span style={{ width: `${(r.count / max) * 100}%`, animationDelay: `${i * 0.05}s` }} />}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card panel reveal d2">
          <div className="panel-head">
            <div className="panel-title">By domain</div>
            <p className="panel-sub">The wider kit, grouped by the kind of work.</p>
          </div>
          <div className="domains reveal stagger">
            {worked.length > 0 && (
              <div className="domain">
                <span className="kicker">From the ticket log</span>
                <div className="tags">
                  {worked.map((w) => (
                    <span className="tag" key={w.name}>{w.name} <b className="tag-n">{w.count}</b></span>
                  ))}
                </div>
              </div>
            )}
            {domains.map(([title, items]) => (
              <div className="domain" key={title}>
                <span className="kicker">{title}</span>
                <div className="tags">
                  {items.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
