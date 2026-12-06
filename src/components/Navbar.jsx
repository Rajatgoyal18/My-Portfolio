import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { LINKS } from '../links'

const links = ['About', 'Experience', 'Skills', 'Projects', 'Certifications', 'Contact']
const PALETTES = [
  ['studio', 'Studio', 'conic-gradient(#e35342 0 40%, #f2e3cf 0 70%, #141312 0)'],
  ['eucalyptus', 'Eucalyptus', 'conic-gradient(#98aa9d 0 25%, #b3c9d6 0 50%, #f2efe2 0 70%, #2d3536 0 85%, #697c70 0)'],
  ['emerald', 'Emerald', 'linear-gradient(135deg, #059669, #0f4f3f 70%, #d4af37)'],
  ['midnight', 'Midnight', 'linear-gradient(135deg, #1e3a8a, #0f172a 70%, #e3b341)'],
  ['crimson', 'Crimson', 'linear-gradient(135deg, #dc2626, #3f0d0d 70%, #d4af37)'],
  ['ocean', 'Ocean', 'linear-gradient(135deg, #22d3ee, #164e63 70%, #d6be8c)'],
]
const THEME_ICON = { light: 'sun', dark: 'moon', system: 'monitor' }

export default function Navbar({ themeMode, onCycleTheme, palette, onPalette }) {
  const [open, setOpen] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [active, setActive] = useState('')
  const pickerRef = useRef(null)

  // Highlight the link of the section in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    links.forEach((link) => {
      const el = document.getElementById(link.toLowerCase())
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Close the palette menu on outside click or Escape
  useEffect(() => {
    if (!pickerOpen) return
    const onClick = (e) => {
      if (!pickerRef.current?.contains(e.target)) setPickerOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setPickerOpen(false)
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [pickerOpen])

  return (
    <header className="nav" id="top">
      <div className="wrap">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span>Rajat Goyal</span>
          <small>Portfolio ™</small>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {links.map((link) => {
            const id = link.toLowerCase()
            return (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {link}
              </a>
            )
          })}
          {/* buttons from the nav bar, shown inside the menu on small screens */}
          {LINKS.achievements && (
            <a className="menu-only" href={LINKS.achievements} target="_blank" rel="noreferrer">
              Achievements ↗
            </a>
          )}
          <a className="menu-only" href={LINKS.resume} target="_blank" rel="noreferrer">Resume ↗</a>
        </nav>

        <div className="nav-tools">
          <div className="palette" ref={pickerRef}>
            <button
              className="icon-btn"
              type="button"
              title="Colour palette"
              aria-label="Colour palette"
              aria-expanded={pickerOpen}
              onClick={() => setPickerOpen((v) => !v)}
            >
              <span className="swatch-now" />
            </button>
            {pickerOpen && (
              <div className="palette-menu">
                <div className="menu-label">Colour palette</div>
                {PALETTES.map(([key, label, sw]) => (
                  <button
                    key={key}
                    type="button"
                    className={palette === key ? 'on' : ''}
                    onClick={() => {
                      onPalette(key)
                      setPickerOpen(false)
                    }}
                  >
                    <span className="sw" style={{ '--sw': sw }} />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="icon-btn"
            type="button"
            onClick={onCycleTheme}
            title={`Theme: ${themeMode} (click to change)`}
            aria-label={`Theme: ${themeMode}. Change theme`}
          >
            <Icon name={THEME_ICON[themeMode]} />
          </button>

          <button
            className="icon-btn menu-btn"
            type="button"
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>

          {LINKS.achievements && (
            <a className="btn ghost nav-resume" href={LINKS.achievements} target="_blank" rel="noreferrer">
              Achievements
            </a>
          )}
          <a className="btn ink nav-resume" href={LINKS.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </div>
    </header>
  )
}

