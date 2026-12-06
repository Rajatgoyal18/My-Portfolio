import { useEffect, useRef, useState } from 'react'

// Counts from 0 to target the first time it scrolls into view (ease-out cubic).
export default function CountUp({ target, suffix = '', duration = 1400 }) {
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
        const t = Math.min(Math.max((now - start) / duration, 0), 1)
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

  return <span ref={ref} className="count-up">{value}{suffix}</span>
}

// "225+" -> counts to 225 and keeps the "+". Text without a leading number is shown as is.
export function Num({ value, duration }) {
  const m = /^(\d+)(.*)$/.exec(String(value))
  if (!m) return value
  return <CountUp target={Number(m[1])} suffix={m[2]} duration={duration} />
}
