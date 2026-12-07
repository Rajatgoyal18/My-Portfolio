import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { Glyph } from './Brand'
import { LINKS } from '../links'
import { circularChange } from '../motion'

const links = ['About', 'Experience', 'Skills', 'Projects', 'Certifications', 'Contact']
const PALETTES = [
  ['studio', 'Studio', 'conic-gradient(#e35342 0 40%, #f2e3cf 0 70%, #141312 0)'],
  ['eucalyptus', 'Eucalyptus', 'conic-gradient(#98aa9d 0 25%, #b3c9d6 0 50%, #f2efe2 0 70%, #2d3536 0 85%, #697c70 0)'],
  ['emerald', 'Emerald', 'linear-gradient(135deg, #059669, #0f4f3f 70%, #d4af37)'],
  ['midnight', 'Midnight', 'linear-gradient(135deg, #1e3a8a, #0f172a 70%, #e3b341)'],
  ['crimson', 'Crimson', 'linear-gradient(135deg, #dc2626, #3f0d0d 70%, #d4af37)'],
  ['ocean', 'Ocean', 'linear-gradient(135deg, #22d3ee, #164e63 70%, #d6be8c)'],
]
const SOCIAL = [
  ['linkedin', 'LinkedIn', LINKS.linkedin],
  ['github', 'GitHub', LINKS.github],
  ['leetcode', 'LeetCode', LINKS.leetcode],
  ['codeforces', 'Codeforces', LINKS.codeforces],
]
const MOBILE = '(max-width: 980px)'

export default function Navbar({ theme, onToggleTheme, palette, onPalette }) {
  const [open, setOpen] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hovered, setHovered] = useState('')
  const [pill, setPill] = useState(null)
  const pickerRef = useRef(null)
  const linksRef = useRef(null)
  const menuRef = useRef(null)
  const menuBtnRef = useRef(null)

  // Sliding pill behind the nav links: follows the hovered link, else the section in view
  const target = hovered || active
  useEffect(() => {
    const place = () => {
      const el = target && linksRef.current?.querySelector(`a[href="#${target}"]`)
      setPill((prev) => (el
        ? { left: el.offsetLeft, width: el.offsetWidth, on: true }
        : prev && { ...prev, on: false }))
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [target])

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

  // Mobile menu: lock page scroll, close on Escape or when the screen grows past
  // the mobile breakpoint, and move focus into the menu and back out again.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.classList.add('menu-open')
    const mq = window.matchMedia(MOBILE)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => !mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onResize)
    const focusTimer = setTimeout(() => menuRef.current?.querySelector('a')?.focus({ preventScroll: true }), 300)
    const button = menuBtnRef.current
    return () => {
      root.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onResize)
      clearTimeout(focusTimer)
      button?.focus({ preventScroll: true })
    }
  }, [open])

  const choosePalette = (key, origin) => circularChange(() => onPalette(key), origin)
  const close = () => setOpen(false)
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <>
      <header className={`nav ${open ? 'menu-is-open' : ''}`}>
        <div className="wrap">
          <a className="brand" href="#top" onClick={close}>
            <span>Rajat Goyal</span>
            <small>Portfolio ™</small>
          </a>

          <nav className="nav-links" aria-label="Main" ref={linksRef} onMouseLeave={() => setHovered('')}>
            {pill && (
              <span className="nav-pill" aria-hidden="true"
                    style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.on ? 1 : 0 }} />
            )}
            {links.map((link) => {
              const id = link.toLowerCase()
              return (
                <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}
                   onMouseEnter={() => setHovered(id)}>
                  {link}
                </a>
              )
            })}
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
                        const origin = pickerRef.current?.querySelector('.icon-btn')
                        setPickerOpen(false)
                        choosePalette(key, origin)
                      }}
                    >
                      <span className="sw" style={{ '--sw': sw }} />
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* both icons are drawn; CSS turns one into the other */}
            <button
              className="icon-btn theme-btn"
              type="button"
              onClick={(e) => circularChange(onToggleTheme, e.currentTarget)}
              title={`Switch to ${next} mode`}
              aria-label={`Switch to ${next} mode`}
            >
              <Icon name="sun" />
              <Icon name="moon" />
            </button>

            <button
              className={`icon-btn menu-btn ${open ? 'is-open' : ''}`}
              type="button"
              ref={menuBtnRef}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger" aria-hidden="true"><i /><i /></span>
            </button>

            <a className="btn ink nav-resume" href={LINKS.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </div>
      </header>

      {/* Mobile menu. Outside <header> on purpose: the header's backdrop-filter
          would otherwise become the containing block of this fixed panel. */}
      <div
        className={`mobile-menu ${open ? 'open' : ''}`}
        id="mobile-menu"
        ref={menuRef}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <nav className="mm-links" aria-label="Main">
          {links.map((link, i) => {
            const id = link.toLowerCase()
            return (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}
                 style={{ '--i': i }} onClick={close}>
                <span className="mm-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="mm-label">{link}</span>
                <Icon name="arrow" />
              </a>
            )
          })}
        </nav>

        <div className="mm-foot" style={{ '--i': links.length }}>
          <div className="mm-row">
            <span className="mm-cap">Palette</span>
            <div className="mm-swatches">
              {PALETTES.map(([key, label, sw]) => (
                <button key={key} type="button" className={palette === key ? 'on' : ''}
                        style={{ '--sw': sw }} aria-label={`${label} palette`} aria-pressed={palette === key}
                        onClick={(e) => choosePalette(key, e.currentTarget)} />
              ))}
            </div>
          </div>
          <div className="mm-row">
            <span className="mm-cap">Find me</span>
            <div className="mm-social">
              {SOCIAL.map(([mark, label, href]) => (
                <a key={mark} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Glyph name={mark} />
                </a>
              ))}
            </div>
          </div>
          <div className="mm-actions">
            <a className="btn" href={`mailto:${LINKS.email}`} onClick={close}><Icon name="mail" />Say hello</a>
            <a className="btn ghost" href={LINKS.resume} target="_blank" rel="noreferrer">Resume <Icon name="out" /></a>
          </div>
        </div>
      </div>
    </>
  )
}
