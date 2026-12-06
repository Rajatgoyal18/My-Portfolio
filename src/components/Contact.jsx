import { useState } from 'react'
import Icon from './Icon'
import { LINKS } from '../links'
import { Glyph } from './Brand'

const email = LINKS.email
const links = [
  ['linkedin', 'LinkedIn', 'Connect professionally', LINKS.linkedin],
  ['github', 'GitHub', 'Code and open source', LINKS.github],
  ['leetcode', 'LeetCode', 'Problem solving', LINKS.leetcode],
  ['codeforces', 'Codeforces', 'Rated 1171', LINKS.codeforces],
  [null, 'Resume', 'Latest PDF', LINKS.resume],
]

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

      <div className="links reveal stagger">
        {links.map(([mark, title, sub, href]) => (
          <a key={title} href={href} target="_blank" rel="noreferrer">
            <span className="mark">{mark ? <Glyph name={mark} /> : <Icon name="file" />}</span>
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
