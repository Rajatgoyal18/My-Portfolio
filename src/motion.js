// Pointer and scroll effects, wired once from App. Everything here is delegated
// (one listener for the whole page) and does nothing when the user asks for
// reduced motion.
import { flushSync } from 'react-dom'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Cards that get the cursor spotlight (see .spot styles in styles.css)
const SPOT = '.tile, .hl, .project, .cert, .panel'
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

// Spotlight on cards, 3D tilt on the hero tiles, magnetic buttons
function pointerEffects() {
  let tilted = null
  let pulled = null
  let frame = 0
  let last = null

  const reset = (el, ...props) => el && props.forEach((p) => el.style.removeProperty(p))

  const apply = () => {
    frame = 0
    const e = last
    const target = e.target instanceof Element ? e.target : null

    const spot = target?.closest(SPOT)
    if (spot) {
      const r = spot.getBoundingClientRect()
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`)
      spot.style.setProperty('--my', `${e.clientY - r.top}px`)
    }

    const tile = target?.closest('.collage .tile')
    if (tile !== tilted) reset(tilted, '--tx', '--ty')
    tilted = tile
    if (tile) {
      const r = tile.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      tile.style.setProperty('--tx', `${(-py * 7).toFixed(2)}deg`)
      tile.style.setProperty('--ty', `${(px * 9).toFixed(2)}deg`)
    }

    const btn = target?.closest('.btn')
    if (btn !== pulled) reset(pulled, '--bx', '--by')
    pulled = btn
    if (btn) {
      const r = btn.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      btn.style.setProperty('--bx', `${clamp(dx * 0.22, -8, 8).toFixed(1)}px`)
      btn.style.setProperty('--by', `${clamp(dy * 0.3, -6, 6).toFixed(1)}px`)
    }
  }

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    last = e
    if (!frame) frame = requestAnimationFrame(apply)
  }
  const onLeave = () => {
    reset(tilted, '--tx', '--ty')
    reset(pulled, '--bx', '--by')
    tilted = pulled = null
  }

  document.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  return () => {
    cancelAnimationFrame(frame)
    document.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
  }
}

// Marquee follows the scroll: speeds up with scroll velocity and runs
// backwards while the page scrolls up. Only runs while it is on screen.
function marqueeVelocity() {
  const marquee = document.querySelector('.marquee')
  const track = marquee?.querySelector('.track')
  if (!track) return () => {}
  let visible = false
  let frame = 0
  let lastY = window.scrollY
  let dir = 1
  let boost = 0

  const tick = () => {
    const y = window.scrollY
    const v = y - lastY
    lastY = y
    if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1
    boost += (Math.min(Math.abs(v) * 0.12, 5) - boost) * 0.08
    const anim = track.getAnimations()[0]
    if (anim) {
      // a reversed animation stops at time 0; keep it whole loops away from it
      const loop = Number(anim.effect?.getComputedTiming().duration) || 0
      if (loop && anim.currentTime < loop * 4) anim.currentTime += loop * 40
      anim.playbackRate = dir * (1 + boost)
    }
    track.style.setProperty('--skew', `${(-dir * boost * 1.2).toFixed(2)}deg`)
    frame = visible ? requestAnimationFrame(tick) : 0
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frame) {
      lastY = window.scrollY
      frame = requestAnimationFrame(tick)
    }
  })
  io.observe(marquee)
  return () => {
    io.disconnect()
    cancelAnimationFrame(frame)
  }
}

// Timelines (.timeline): the accent rail fills as you scroll and each
// entry lights up once the fill reaches it.
function timelines() {
  let frame = 0
  const update = () => {
    frame = 0
    const line = window.innerHeight * 0.62
    document.querySelectorAll('.timeline').forEach((tl) => {
      const r = tl.getBoundingClientRect()
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return
      tl.style.setProperty('--p', clamp((line - r.top - 32) / Math.max(r.height - 64, 1), 0, 1).toFixed(4))
      tl.querySelectorAll('.item').forEach((item) => {
        item.classList.toggle('lit', item.getBoundingClientRect().top + 40 < line)
      })
    })
  }
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
}

export function initMotion() {
  if (reducedMotion()) {
    document.querySelectorAll('.timeline').forEach((tl) => tl.style.setProperty('--p', 1))
    return () => {}
  }
  const stops = [pointerEffects(), marqueeVelocity(), timelines()]
  return () => stops.forEach((stop) => stop())
}

// Theme or palette change as a circle that grows from the control that was
// clicked (View Transitions API). Falls back to an instant change.
export function circularChange(update, origin) {
  if (!document.startViewTransition || reducedMotion()) {
    update()
    return
  }
  const r = origin?.getBoundingClientRect()
  const x = r ? r.left + r.width / 2 : window.innerWidth / 2
  const y = r ? r.top + r.height / 2 : 0
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const transition = document.startViewTransition(() => flushSync(update))
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' }
    )
  }).catch(() => {})
}
