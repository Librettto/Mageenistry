/**
 * Mouse parallax: each layer drifts a few pixels as the pointer moves.
 *
 * The number is the furthest a layer travels, in pixels. Positive layers follow
 * the pointer (they feel close); negative ones move against it (further away).
 */
const layers: Record<string, number> = {
  // Home: the cross and all display text
  '.home .cross img': -12,
  '.home .ring': -12, // sits on the cross, so it must move with it
  '.home .hero': 14, // headline, name and verse together, so they stay aligned
  '.home .verse': -20, // rotated 180 degrees in CSS, so its direction is flipped
  // Other pages: only the title, so the content side stays still
  '.inner .panel-text': 14,
}

const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

let items: { el: HTMLElement; depth: number }[] = []
const target = { x: 0, y: 0 } // where the pointer is, from -1 to 1
const eased = { x: 0, y: 0 } // where the layers are, always catching up
let frame = 0
let last = 0

function draw() {
  for (const { el, depth } of items) {
    el.style.transform = `translate3d(${(eased.x * depth).toFixed(2)}px, ${(eased.y * depth * 0.7).toFixed(2)}px, 0)`
  }
}

function tick(now: number) {
  // Close a fixed share of the gap per unit of time, whatever the frame rate.
  const share = 1 - Math.exp(-Math.min(now - last, 50) / 140)
  last = now
  eased.x += (target.x - eased.x) * share
  eased.y += (target.y - eased.y) * share
  const settled = Math.abs(target.x - eased.x) + Math.abs(target.y - eased.y) < 0.001
  draw()
  frame = settled ? 0 : requestAnimationFrame(tick)
}

function moveTo(x: number, y: number) {
  target.x = x
  target.y = y
  if (!frame) {
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
}

/** Find the layers on the current page. Call again whenever the page changes. */
export function collectLayers() {
  items = Object.entries(layers).flatMap(([selector, depth]) =>
    [...document.querySelectorAll<HTMLElement>(selector)].map((el) => ({ el, depth })),
  )
  if (allowed.matches) draw()
}

export function startParallax() {
  collectLayers()
  addEventListener('pointermove', (e) => {
    if (!allowed.matches || e.pointerType === 'touch') return
    moveTo((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
  })
  document.documentElement.addEventListener('pointerleave', () => moveTo(0, 0))
  allowed.addEventListener('change', () => moveTo(0, 0))
}
