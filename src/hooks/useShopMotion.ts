import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'
import type { HealthKey } from '../lib/health-view'
import { armSections, CALM, openShop, stopSway, sway } from '../lib/shop-motion'

/**
 * Motion for the storefront. The page is complete without it: reduced motion, or a script
 * that fails, leaves the finished state and nothing hidden.
 */
export function useShopMotion(root: RefObject<HTMLElement | null>, stateKey: HealthKey) {
  // Before paint, so the first frame already shows the unopened shop and nothing flashes.
  useLayoutEffect(() => {
    // The server-rendered page keeps the unopened shop hidden in CSS until this is set (storefront.css).
    // It comes first: GSAP reads the finished state of a `from` tween from the stylesheet, so the hiding
    // rule must be off before any tween is built. It is set for reduced motion too, so a later switch
    // to full motion never hides the page.
    const html = document.documentElement
    html.setAttribute('data-shop-ready', '')
    const el = root.current
    if (!el) return
    const plate = el.querySelector('.plate-hang')
    // Once per mount, and never for a page that loaded with reduced motion on: turning it off later
    // must not hide or replay a page that is already in use.
    let opened = !window.matchMedia(CALM).matches
    const mm = gsap.matchMedia()
    mm.add(CALM, () => {
      let disarm: (() => void) | undefined
      if (!opened) {
        opened = true
        openShop(el)
        // The footer sits beside <main>, so the sections are found from its parent.
        disarm = armSections(el.parentElement ?? el)
      }
      // GSAP runs this after it has reverted the tweens. A sway started outside the context can be
      // killed by the opening's own, so clear the plate here or a stale transform is restored.
      return () => {
        disarm?.()
        stopSway(plate)
      }
    })
    return () => {
      mm.revert()
      html.removeAttribute('data-shop-ready')
    }
  }, [root])

  const seen = useRef(stateKey)
  useEffect(() => {
    if (seen.current === stateKey) return
    seen.current = stateKey
    const plate = root.current?.querySelector('.plate-hang')
    // A check in flight only spins; the sway marks a new verdict.
    if (plate && stateKey !== 'chk' && window.matchMedia(CALM).matches) sway(plate, 3.2)
  }, [root, stateKey])
}
