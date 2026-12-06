import { useState } from 'react'
import Icon from './Icon'
import { LINKS } from '../links'

const email = LINKS.email
const links = [
  ['LinkedIn', 'Connect professionally', LINKS.linkedin],
  ['GitHub', 'Code and open source', LINKS.github],
  ['LeetCode', 'Problem solving', LINKS.leetcode],
  ['Codeforces', 'Rated 1171', LINKS.codeforces],
  LINKS.achievements && ['Achievements', 'Every ticket, month by month', LINKS.achievements],
  ['Resume', 'Latest PDF', LINKS.resume],
]
  .filter(Boolean)
  .map((l, i) => [String(i + 1).padStart(2, '0'), ...l])

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="reveal">
        <span className="kicker live">06 / Contact</span>
        <h2 className="display">
          Let&apos;s <span className="serif">build</span> <span className="script">something</span>
        </h2>
        <p className="lead">
          Open to enterprise engineering, full-stack and data roles. Got a role, a project or just
          a question? My inbox is open.
        </p>
        <div className="hero-actions">
          <a className="btn" href={`mailto:${email}`}><Icon name="mail" />{email}</a>
          <button className="btn ghost" type="button" onClick={copy} aria-live="polite">
            <Icon name={copied ? 'check' : 'copy'} />{copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
      </div>

      <div className="links reveal d1">
        {links.map(([num, title, sub, href]) => (
          <a key={title} href={href} target="_blank" rel="noreferrer">
            <span className="num">{num}</span>
            <span>
              <strong>{title}</strong>
              <small>{sub}</small>
            </span>
            <Icon name="out" />
          </a>
        ))}
      </div>
    </section>
  )
}
