import Icon from './Icon'
import { LINKS } from '../links'
import { ticketCount } from '../achievements'

const roles = [
  {
    year: '2026',
    span: 'Jul – Present',
    status: 'Current',
    role: 'Graduate Trainee Engineer',
    company: 'Cubastion Consulting',
    detail:
      'Production maintenance and enterprise workflows on Oracle Siebel CRM for a high-availability client. Root-cause analysis on live incidents, {tickets} production tickets resolved, integration touchpoints validated and releases supported.',
    tags: ['{tickets} production tickets', '10+ change requests', 'Oracle Siebel CRM', 'Integration logs', 'JIRA & ServiceNow'],
  },
  {
    year: '2026',
    span: 'Jan – Jun',
    status: 'Internship',
    role: 'Technical Intern',
    company: 'Cubastion Consulting',
    detail:
      'Moved straight to client production support after a high-scoring technical training. Learned enterprise CRM architecture, schema mapping, API and integration logs, and corporate release cycles.',
    tags: ['CRM architecture', 'API & log analysis', 'Support workflows', 'Integration testing'],
  },
  {
    year: '2024',
    span: 'May – Jul',
    status: 'Training',
    role: 'Full-Stack Web Development Trainee',
    company: 'Grazitti Interactive',
    detail:
      'Built the backend logic, database relationships and front-end flows of a grocery-store application during an intensive software training.',
    tags: ['Python & Flask', 'MySQL & MongoDB', 'REST APIs', 'Authentication'],
  },
]

export default function Experience({ stats }) {
  // {tickets} in the copy becomes the live count from Achievements (200+ until it answers)
  const t = ticketCount(stats)
  const live = (text) => text.replace('{tickets}', `${t.n}${t.suffix}`)
  return (
    <section className="section" id="experience">
      <div className="section-head reveal">
        <div>
          <span className="kicker">02 / Experience</span>
          <h2 className="display">
            Where <span className="serif">I&apos;ve</span> <span className="script">worked</span>
          </h2>
        </div>
        <p>From enterprise CRM support and client integrations to full-stack engineering.</p>
      </div>

      <div className="card items-card reveal d1">
        {roles.map((r) => (
          <article className="item" key={r.role + r.company}>
            <div className="date">
              <b>{r.year}</b>
              <span>{r.span}</span>
            </div>
            <div>
              <div className="meta">
                <span className={`badge ${r.status === 'Current' ? 'now' : ''}`}>{r.status}</span>
              </div>
              <h3>{r.role}</h3>
              <p className="org">{r.company}</p>
              <p className="contrib">{live(r.detail)}</p>
              <div className="tags">
                {r.tags.map((tag) => <span className="tag" key={tag}>{live(tag)}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>

      {LINKS.achievements && (
        <div className="more reveal">
          <a className="btn ink" href={LINKS.achievements} target="_blank" rel="noreferrer">
            See every ticket on my Achievements site <Icon name="arrow" />
          </a>
        </div>
      )}
    </section>
  )
}
