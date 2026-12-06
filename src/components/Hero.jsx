import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { LINKS } from '../links'
import { ticketCount } from '../achievements'

const words = ['works', 'scales', 'ships', 'lasts']
const marqueeSkills = [
  'Oracle Siebel CRM', 'Python', 'Full stack', 'React', 'Flask', 'Data analytics',
  'Vue 3', 'SQL', 'Power BI', 'Machine learning', 'Redis & Celery', 'Competitive programming',
]

function CountUp({ target, suffix = '', duration = 1400 }) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1)
        setValue(Math.round((1 - Math.pow(1 - t, 3)) * target))
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    if (ref.current) observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  return <span ref={ref}>{value}{suffix}</span>
}

export default function Hero({ stats }) {
  const tickets = ticketCount(stats)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero">
      <div className="rise">
        <span className="kicker live">Open to software, data &amp; enterprise roles</span>
        <h1 className="display">
          Building <span className="serif">software that</span>{' '}
          <span className="script rotator" key={words[index]}>{words[index]}</span>
        </h1>
        <div className="who">
          <span><b>Rajat Goyal</b></span>
          <span>Punjab, India</span>
          <span>B.Tech CSE &apos;26 · IIT Madras B.S.</span>
        </div>
        <p className="bio">
          Graduate Trainee Engineer at <strong>Cubastion Consulting</strong>, keeping enterprise
          Oracle Siebel CRM systems healthy in production. I like reliable workflows, clean
          full-stack apps and answers backed by data.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#projects">See the work <Icon name="arrow" /></a>
          <a className="btn ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Read resume</a>
        </div>
      </div>

      <div className="collage rise rise-2" aria-label="Career snapshot">
        <a className="tile big" {...(LINKS.achievements
          ? { href: LINKS.achievements, target: '_blank', rel: 'noreferrer', title: 'See every ticket on the Achievements site' }
          : { href: '#experience' })}>
          <span className="scribble">and counting</span>
          <span className="n"><CountUp target={tickets.n} suffix={tickets.suffix} /></span>
          <span className="l">production tickets resolved on Oracle Siebel CRM{LINKS.achievements && ' · see them all ↗'}</span>
        </a>
        <a className="tile" href="#contact" title="Profiles are listed under Contact">
          <span className="n"><CountUp target={400} suffix="+" /></span>
          <span className="l">problems solved across LeetCode, Codeforces &amp; more</span>
        </a>
        <a className="tile" href={LINKS.codeforces} target="_blank" rel="noreferrer" title="Codeforces profile">
          <span className="n accent"><CountUp target={1171} /></span>
          <span className="l">Codeforces rating ↗</span>
        </a>
        <a className="tile ink" href="#experience">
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
            {marqueeSkills.map((s) => <span key={s}>{s}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}
