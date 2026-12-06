import { useEffect, useState } from 'react'
import Icon from './Icon'
import CountUp from './CountUp'
import { LINKS } from '../links'
import { FIGURES, SHOWN, WORK } from '../work'
import { Glyph, OrgLogo } from './Brand'
import { glyphFor } from '../brands'

const words = ['works', 'scales', 'ships', 'lasts']
const trust = [
  ['cubastion', 'Cubastion'],
  ['iitm', 'IIT Madras'],
  ['cec', 'CEC Landran'],
]
const marqueeSkills = [
  'Oracle Siebel CRM', 'Python', 'Full stack', 'React', 'Flask', 'Data analytics',
  'Vue 3', 'SQL', 'Power BI', 'Machine learning', 'Redis & Celery', 'Competitive programming',
]

// Ticket split for the big tile: bar widths from the exact counts, labels from the rounded figures
const split = Object.values(WORK.per_type).map(({ label, count }) => ({
  label, count, shown: FIGURES.find(([, name]) => name === label)?.[0] ?? count,
}))

// --i staggers the entrance (see .hero-title .w and .collage .tile in styles.css)
const order = (i) => ({ '--i': i })

// The rotating word: letters drop in one after another; screen readers get the plain word
function Rotator({ word }) {
  return (
    <span className="script rotator">
      <span className="sr-only">{word}</span>
      <span aria-hidden="true">
        {word.split('').map((ch, i) => <span className="ch" style={{ '--c': i }} key={i}>{ch}</span>)}
      </span>
    </span>
  )
}

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      <div>
        <span className="kicker live rise">Open to software, data &amp; enterprise roles</span>
        <h1 className="display hero-title">
          <span className="w" style={order(0)}>Building</span>{' '}
          <span className="serif">
            <span className="w" style={order(1)}>software</span>{' '}
            <span className="w" style={order(2)}>that</span>
          </span>{' '}
          <span className="w" style={order(3)}><Rotator word={words[index]} key={words[index]} /></span>
        </h1>
        <div className="who rise rise-3">
          <span><b>Rajat Goyal</b></span>
          <span>Punjab, India</span>
          <span>B.Tech CSE &apos;26 · IIT Madras B.S.</span>
        </div>
        <p className="bio rise rise-4">
          Graduate Trainee Engineer at <strong>Cubastion Consulting</strong>, keeping enterprise
          Oracle Siebel CRM systems healthy in production. I like reliable workflows, clean
          full-stack apps and answers backed by data.
        </p>
        <div className="hero-actions rise rise-5">
          <a className="btn" href="#projects">See the work <Icon name="arrow" /></a>
          <a className="btn ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Read resume</a>
        </div>
        <div className="trust">
          <span className="trust-label rise rise-6">Learned &amp; worked at</span>
          <ul>
            {trust.map(([id, name], i) => (
              <li key={id} style={order(i)}><OrgLogo id={id} size="sm" /><span>{name}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="collage" aria-label="Career snapshot">
        <a className="tile big" href="#overview" style={order(0)}>
          <span className="scribble">and counting</span>
          <span className="big-head">
            <span className="n"><CountUp target={SHOWN.tickets} suffix="+" duration={1800} /></span>
            <span className="l">production tickets resolved on Oracle Siebel CRM</span>
          </span>
          <span className="split">
            <span className="split-bar" aria-hidden="true">
              {split.map((s) => <i key={s.label} style={{ flexGrow: s.count }} />)}
            </span>
            <span className="split-legend">
              {split.map((s) => <span key={s.label}><b>{s.shown}</b> {s.label}</span>)}
            </span>
          </span>
        </a>
        <a className="tile" href="#contact" title="Profiles are listed under Contact" style={order(1)}>
          <span className="tile-marks"><Glyph name="leetcode" /><Glyph name="codeforces" /><Glyph name="hackerrank" /></span>
          <span className="n"><CountUp target={SHOWN.problems} suffix="+" duration={1800} /></span>
          <span className="l">problems solved across LeetCode, Codeforces &amp; more</span>
        </a>
        <a className="tile" href={LINKS.codeforces} target="_blank" rel="noreferrer" title="Codeforces profile" style={order(2)}>
          <span className="tile-marks"><Glyph name="codeforces" /></span>
          <span className="n accent"><CountUp target={1171} duration={1800} /></span>
          <span className="l">Codeforces rating ↗</span>
        </a>
        <a className="tile ink" href="#experience" style={order(3)}>
          <span className="tile-marks"><OrgLogo id="cubastion" size="sm" /></span>
          <span className="role">Graduate Trainee Engineer</span>
          <span className="l">Cubastion Consulting · since Jul 2026</span>
        </a>
      </div>
    </section>
  )
}

export function Marquee() {
  return (
    <div className="marquee" aria-label="Skills">
      <div className="track">
        {[0, 1].map((copy) => (
          // second copy makes the loop seamless; hidden from screen readers
          <div className="group" key={copy} aria-hidden={copy === 1 || undefined}>
            {marqueeSkills.map((s) => <span key={s}><Glyph name={glyphFor(s)} />{s}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
