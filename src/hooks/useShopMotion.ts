import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from 'gsap'
import type { HealthKey } from '../lib/health-view'

const CALM = '(prefers-reduced-motion: no-preference)'

// Clip boxes reach past the paper, so tape and shadow are never cut while it prints.
const UNPRINTED = 'inset(-10% -10% 110% -10%)'
const PRINTED = 'inset(-10% -10% -10% -10%)'

// GSAP folds the CSS rotate and translate properties into an inline transform, which would
// stop the notice hover lift. So the notices only ever animate clip-path, never a transform.
let swaying: gsap.core.Timeline | undefined

/** The hanging plate sways on its hooks and settles. A new call replaces the one in flight. */
function sway(plate: Element, amplitude: number) {
  swaying?.kill()
  swaying = gsap
    .timeline({
      defaults: { ease: 'sine.inOut' },
      onComplete: () => {
        gsap.set(plate, { clearProps: 'transform,transformOrigin' })
      },
    })
    .set(plate, { transformOrigin: '50% 0' })
    .to(plate, { rotation: amplitude, duration: 0.13, ease: 'sine.out' })
    .to(plate, { rotation: -amplitude * 0.6, duration: 0.22 })
    .to(plate, { rotation: amplitude * 0.32, duration: 0.2 })
    .to(plate, { rotation: -amplitude * 0.12, duration: 0.18 })
    .to(plate, { rotation: 0, duration: 0.16 })
}

/** The shop opens: the awning rolls down, the notices print top to bottom, the plate swings. */
function openShop(root: HTMLElement) {
  const find = gsap.utils.selector(root)
  const plate = find('.plate-hang')[0]
  gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .fromTo(
      find('.awning'),
      { clipPath: 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, clearProps: 'clipPath' },
      0,
    )
    .fromTo(
      find('.memo, .notice'),
      { clipPath: UNPRINTED },
      { clipPath: PRINTED, duration: 0.5, stagger: 0.06, clearProps: 'clipPath' },
      0.12,
    )
    // The plate hangs from the awning, so it appears as the awning lands.
    .fromTo(
      plate,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.2, ease: 'power1.out', clearProps: 'opacity,visibility' },
      0.3,
    )
    .call(sway, [plate, 5], 0.45)
}

/**
 * Motion for the storefront. The page is complete without it: reduced motion, or a script
 * that fails, leaves the finished state and nothing hidden.
 */
export function useShopMotion(root: RefObject<HTMLElement | null>, stateKey: HealthKey) {
  // Before paint, so the first frame already shows the unopened shop and nothing flashes.
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const plate = el.querySelector('.plate-hang')
    let opened = false
    const mm = gsap.matchMedia()
    mm.add(CALM, () => {
      // Once per mount: turning reduced motion off again later must not re-clip a page in use.
      if (!opened) {
        opened = true
        openShop(el)
      }
      // GSAP runs this after it has reverted the tweens. A sway started outside the context can be
      // killed by the opening's own, so clear the plate here or a stale transform is restored.
      return () => {
        swaying?.kill()
        swaying = undefined
        if (plate) gsap.set(plate, { clearProps: 'transform,transformOrigin' })
      }
    })
    return () => mm.revert()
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
