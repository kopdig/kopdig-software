import { gsap } from 'gsap'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Keys that scroll or move focus. Lenis only syncs native scrolling while it is idle, so during
// a wheel glide these would be overwritten; they hand scrolling back to the browser instead.
const NAVIGATION_KEYS = new Set(['Tab', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

/**
 * Momentum wheel scrolling, driven by the shared GSAP clock. Touch and keyboard keep
 * native scrolling. The reduced-motion query is watched, so a change switches it off
 * (or on) without a reload. Returns the function that stops it.
 */
export function startSmoothScroll(): () => void {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lenis = new Lenis({ lerp: 0.1 })
    const tick = (time: number) => lenis.raf(time * 1000)
    const takeOver = (event: KeyboardEvent) => {
      if (!NAVIGATION_KEYS.has(event.key)) return
      // stop() then start() is the public way to drop a glide: each calls Lenis' own reset.
      lenis.stop()
      lenis.start()
    }
    gsap.ticker.add(tick)
    window.addEventListener('keydown', takeOver)
    // A long frame must not make the scroll jump ahead.
    gsap.ticker.lagSmoothing(0)
    return () => {
      window.removeEventListener('keydown', takeOver)
      gsap.ticker.remove(tick)
      // Lag smoothing is global to GSAP: put its default back when Lenis stops.
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  })
  return () => mm.revert()
}
