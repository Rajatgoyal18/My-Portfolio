import { GLYPHS, ORGS } from '../brands'

// One-colour brand mark, drawn with a CSS mask so it follows the text colour.
// The brand colour is exposed as --brand for hover states.
export function Glyph({ name, className = '', label }) {
  const g = GLYPHS[name]
  if (!g) return null
  const [file, color] = g
  return (
    <i
      className={`glyph ${className}`}
      style={{ '--mark': `url(/logos/${file}.svg)`, '--brand': color }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}

// Full-colour organisation logo on a white chip. Decorative by default,
// because the organisation's name is always written next to it.
export function OrgLogo({ id, size = 'md', label }) {
  const org = ORGS[id]
  if (!org) return null
  return (
    <span
      className={`org-logo ${size} ${org.pad === 'wide' ? 'wide' : ''}`}
      title={org.name}
      role={label ? 'img' : undefined}
      aria-label={label ? org.name : undefined}
      aria-hidden={label ? undefined : true}
    >
      {org.src
        ? <img src={org.src} alt="" loading="lazy" decoding="async" draggable="false" />
        : <Glyph name={org.glyph} className="on-chip" />}
    </span>
  )
}
