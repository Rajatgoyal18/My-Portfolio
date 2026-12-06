import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { initMotion } from './motion'
import Navbar from './components/Navbar'
import Hero, { Marquee } from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'

const THEME_ORDER = ['light', 'dark', 'system']
const darkMq = window.matchMedia('(prefers-color-scheme: dark)')

function save(key, value) {
  try { localStorage.setItem(key, value) } catch { /* private mode */ }
}

export default function App() {
  // index.html sets these attributes before first paint; start from them so nothing flickers
  const [themeMode, setThemeMode] = useState(
    () => document.documentElement.dataset.themeMode || 'dark'
  )
  const [palette, setPalette] = useState(
    () => document.documentElement.dataset.palette || 'studio'
  )
  const progressRef = useRef(null)

  // Layout effects, so the attributes are on <html> before the browser paints:
  // the circular theme transition (motion.js) snapshots the page right after this render.
  useLayoutEffect(() => {
    const root = document.documentElement
    const resolve = () => {
      const dark = themeMode === 'dark' || (themeMode === 'system' && darkMq.matches)
      root.dataset.theme = dark ? 'dark' : 'light'
    }
    root.dataset.themeMode = themeMode
    resolve()
    save('portfolio-theme-mode', themeMode)
    darkMq.addEventListener('change', resolve)
    return () => darkMq.removeEventListener('change', resolve)
  }, [themeMode])

  useLayoutEffect(() => {
    document.documentElement.dataset.palette = palette
    save('portfolio-palette', palette)
  }, [palette])

  // Scroll progress bar: written straight to the element, no React re-render per scroll event
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Reveal sections as they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => {
      // .stagger: children come in one after another
      if (el.classList.contains('stagger')) {
        Array.from(el.children).forEach((child, i) => child.style.setProperty('--i', Math.min(i, 10)))
      }
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => initMotion(), [])

  const cycleTheme = () =>
    setThemeMode((cur) => THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length])

  return (
    <>
      {/* "Back to top" target: the sticky header can't be one, it is always in view */}
      <div id="top" aria-hidden="true" />
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <Navbar themeMode={themeMode} onCycleTheme={cycleTheme} palette={palette} onPalette={setPalette} />
      <main>
        <div className="wrap">
          <Hero />
        </div>
        <Marquee />
        <div className="wrap">
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </div>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="big reveal">
            Rajat Goyal <span className="script">thanks!</span>
          </div>
          <div className="row">
            <span>© {new Date().getFullYear()} Rajat Goyal · Punjab, India · Built with React + Vite</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  )
}
