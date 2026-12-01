import { gsap } from 'gsap'

export const CALM = '(prefers-reduced-motion: no-preference)'

type Timeline = gsap.core.Timeline

// Clip boxes reach past the paper, so tape and shadow are never cut while it prints.
// Every inset is a percentage, so GSAP interpolates a single unit.
const UNPRINTED = 'inset(-10% -10% 110% -10%)'
const PRINTED = 'inset(-10% -10% -10% -10%)'

// Hanging points of the two pendant lamps, in the .pend viewBox.
const LAMP_ORIGINS = ['330 0', '1110 0']

// Items that reveal in one observer callback stagger by position, with a ceiling.
const STAGGER = 0.07
const STAGGER_CAP = 0.42

let swaying: Timeline | undefined

/** A damped swing about a hanging point: five steps on sine that settle to rest. */
function pendulum(target: gsap.TweenTarget, amplitude: number, origin: gsap.TweenVars): Timeline {
  return gsap
    .timeline({ defaults: { ease: 'sine.inOut' } })
    .set(target, origin)
    .to(target, { rotation: amplitude, duration: 0.13, ease: 'sine.out' })
    .to(target, { rotation: -amplitude * 0.6, duration: 0.22 })
    .to(target, { rotation: amplitude * 0.32, duration: 0.2 })
    .to(target, { rotation: -amplitude * 0.12, duration: 0.18 })
    .to(target, { rotation: 0, duration: 0.16 })
}

/** The hanging plate sways on its hooks and settles. A new call replaces the one in flight. */
export function sway(plate: Element, amplitude: number) {
  swaying?.kill()
  swaying = pendulum(plate, amplitude, { transformOrigin: '50% 0' }).eventCallback('onComplete', () => {
    gsap.set(plate, { clearProps: 'transform,transformOrigin' })
  })
}

/** Stop any sway and leave the plate exactly as the stylesheet draws it. */
export function stopSway(plate: Element | null) {
  swaying?.kill()
  swaying = undefined
  if (plate) gsap.set(plate, { clearProps: 'transform,transformOrigin' })
}

/**
 * The shop opens: the header sets, the awning rolls down, the notices print from the top and
 * the plate swings. Everything starts from a hidden state set before first paint and every
 * inline style is cleared at the end, so the finished page is the page without motion.
 *
 * GSAP folds the CSS rotate and translate properties into an inline transform, which would
 * stop the notice hover lift, so the notices in the windows only ever animate clip-path.
 */
export function openShop(root: HTMLElement) {
  const find = gsap.utils.selector(root)
  const plate = find('.plate-hang')[0]
  const tl = gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .from(find('.titleblock h1, .titleblock .lead'), { y: 14, opacity: 0, duration: 0.6, stagger: 0.07, clearProps: 'all' }, 0)
    .from(find('.keys'), { x: 12, opacity: 0, duration: 0.5, clearProps: 'all' }, 0.1)
    // The sign switches on from its middle. Its box reaches 70% above, so the lamps stay uncut.
    .fromTo(
      find('.sign'),
      { clipPath: 'inset(-70% 50% -10% 50%)' },
      { clipPath: 'inset(-70% -2% -10% -2%)', duration: 0.6, clearProps: 'clipPath' },
      0.05,
    )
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
  // The pavement hint only exists when a client is configured.
  const hint = find('.hint')
  if (hint.length) tl.from(hint, { y: 8, opacity: 0, duration: 0.5, clearProps: 'all' }, 0.6)
}

// ---- Sections below the hero. Each builder returns a paused timeline whose start state is
// ---- already applied; the observer plays it when the item scrolls into view.

function scene(): Timeline {
  return gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
}

// Everything a reveal may leave inline styles on. If the context is reverted before a reveal has
// played, GSAP restores the transform it folded out of a tilted paper's CSS rotate, so the cleanup
// clears these too.
let armed: Element[] = []

/** Give the stylesheet back its finished state: no inline style, not even an empty attribute. */
function settle(els: Element[]) {
  gsap.set(els, { clearProps: 'all' })
  // GSAP leaves a transform-origin on SVG groups, and an empty style attribute on the rest.
  els.forEach((el) => el.removeAttribute('style'))
}

function clearWhenDone(tl: Timeline, touched: (Element | null)[]): Timeline {
  const els = touched.filter((el): el is Element => el !== null)
  armed.push(...els)
  return tl.eventCallback('onComplete', () => settle(els))
}

/** The pin is pressed home after the paper has landed. */
function pressPin(tl: Timeline, pin: Element | null, at: number) {
  if (pin) tl.from(pin, { y: -12, scale: 1.6, opacity: 0, duration: 0.2, ease: 'power3.in' }, at)
}

/** Status stamps land one by one inside the rules card, after the paper is up. */
function stampRules(tl: Timeline, card: Element): Element[] {
  const rules = [...card.querySelectorAll('.rule')]
  const stamps = [...card.querySelectorAll('.rule .stamp')]
  tl.from(rules, { opacity: 0, duration: 0.3, stagger: 0.07, ease: 'power1.out' }, 0.38)
  tl.from(stamps, { scale: 1.35, duration: 0.22, stagger: 0.07, ease: 'power3.out' }, 0.38)
  return [...rules, ...stamps]
}

/** A paper pinned to the felt: it drops in a little crooked, then the pin goes home. */
function pinUp(card: Element, inner?: (tl: Timeline, card: Element) => Element[]): Timeline {
  const pin = card.querySelector(':scope > .pin')
  const tl = scene()
    .from(card, { y: -20, rotation: '-=2.4', duration: 0.6 }, 0)
    .from(card, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 0)
  pressPin(tl, pin, 0.2)
  const extra = inner ? inner(tl, card) : []
  return clearWhenDone(tl, [card, pin, ...extra])
}

/** A sticky note is slapped on: it comes in large and settles flat. */
function slapOn(note: Element): Timeline {
  const pin = note.querySelector(':scope > .pin')
  const tl = scene()
    .from(note, { scale: 1.14, y: -8, rotation: '-=3', duration: 0.42 }, 0)
    .from(note, { opacity: 0, duration: 0.18, ease: 'power1.out' }, 0)
  pressPin(tl, pin, 0.16)
  return clearWhenDone(tl, [note, pin])
}

/** A paper label is pulled out from the left. */
function wipe(label: Element): Timeline {
  return clearWhenDone(
    scene().fromTo(
      label,
      { clipPath: 'inset(-30% 100% -30% -8%)' },
      { clipPath: 'inset(-30% -8% -30% -8%)', duration: 0.55 },
    ),
    [label],
  )
}

/** The board arrives under its two pendant lamps, which swing and settle. */
function hangBoard(frame: Element): Timeline {
  const lamps = [...(frame.parentElement?.querySelectorAll('.pend__lamp') ?? [])]
  const tl = scene()
    .from(frame, { y: 26, duration: 0.8 }, 0)
    .from(frame, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 0)
  lamps.forEach((lamp, i) => {
    tl.add(pendulum(lamp, 3.2, { svgOrigin: LAMP_ORIGINS[i] }), 0.15 + i * STAGGER)
  })
  return clearWhenDone(tl, [frame, ...lamps])
}

/** The planters grow from their pots and the footer line fades up. */
function grow(floor: Element): Timeline {
  const planters = [...floor.querySelectorAll('.planter')]
  const note = floor.querySelector('.floor__note')
  gsap.set(planters, { transformOrigin: '50% 100%' })
  const tl = scene().from(planters, { scaleY: 0.78, opacity: 0, duration: 0.7, stagger: 0.1 }, 0)
  if (note) tl.from(note, { y: 8, opacity: 0, duration: 0.5 }, 0.2)
  return clearWhenDone(tl, [...planters, note])
}

function fadeIn(el: Element): Timeline {
  return clearWhenDone(scene().from(el, { y: 6, opacity: 0, duration: 0.5 }), [el])
}

// The selectors are disjoint, so one element never gets two reveals. `watch` names the element
// the observer follows when it is not the revealed one: Chrome counts an element's own
// clip-path, so a label that starts fully clipped would never be reported as visible.
const SECTIONS: readonly {
  selector: string
  build: (el: Element) => Timeline
  watch?: (el: Element) => Element
}[] = [
  { selector: '.papan .frame', build: hangBoard },
  { selector: '.papan .strip', build: wipe, watch: (el) => el.parentElement ?? el },
  { selector: '.papan .role:not(.role--sticky), .papan .flyer', build: (el) => pinUp(el) },
  { selector: '.papan .rules', build: (el) => pinUp(el, stampRules) },
  { selector: '.papan .role--sticky, .papan .help', build: slapOn },
  { selector: '.papan .nameplate', build: fadeIn },
  { selector: '.floor', build: grow },
]

/** Entries in reading order: rows top to bottom, left to right within a row (tops within 40px chain into one row). */
function readingOrder(entries: IntersectionObserverEntry[]): IntersectionObserverEntry[] {
  const rows: IntersectionObserverEntry[][] = []
  let lastTop = -Infinity
  for (const entry of [...entries].sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)) {
    const row = rows.at(-1)
    if (row && entry.boundingClientRect.top - lastTop < 40) row.push(entry)
    else rows.push([entry])
    lastTop = entry.boundingClientRect.top
  }
  return rows.flatMap((row) => row.sort((a, b) => a.boundingClientRect.left - b.boundingClientRect.left))
}

/**
 * Hide each section item, then reveal it once, when it scrolls into view. Returns the cleanup.
 * Content stays visible if there is no observer, and a print reveals everything at once.
 */
export function armSections(scope: Element): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {}

  armed = []
  // Keyed by the watched element: each one is watched for exactly one reveal.
  const reveals = new Map<Element, Timeline>()
  for (const { selector, build, watch } of SECTIONS) {
    for (const el of scope.querySelectorAll(selector)) reveals.set(watch ? watch(el) : el, build(el))
  }

  const observer = new IntersectionObserver(
    (entries) => {
      readingOrder(entries.filter((entry) => entry.isIntersecting)).forEach((entry, index) => {
        observer.unobserve(entry.target)
        // A negative start time is the delay: a paused timeline ignores `.delay()` on play().
        reveals.get(entry.target)?.play(-Math.min(index * STAGGER, STAGGER_CAP))
      })
    },
    // An item counts once its top edge is above the lowest tenth of the viewport, at most 96px up.
    // The cap keeps the footer (172px tall) reachable on a very tall window.
    { rootMargin: `0px 0px -${Math.min(Math.round(window.innerHeight * 0.1), 96)}px 0px` },
  )
  reveals.forEach((_, el) => observer.observe(el))

  // A print shows everything at once, and the observer stops so nothing replays afterwards.
  const showAll = () => {
    observer.disconnect()
    reveals.forEach((tl) => tl.progress(1))
  }
  window.addEventListener('beforeprint', showAll)
  return () => {
    observer.disconnect()
    window.removeEventListener('beforeprint', showAll)
    settle(armed)
    armed = []
  }
}
