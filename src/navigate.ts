/**
 * Smooth page changes.
 *
 * Every page is still a real HTML file. When a link to another page is clicked,
 * this fetches that file, swaps in its <main>, and lets the browser's View
 * Transitions feature animate between before and after (see "Page transitions"
 * in style.css). If anything is unsupported or fails, links work normally.
 */
type Page = { main: HTMLElement; title: string; description: string }

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const root = document.documentElement
const cache = new Map<string, Promise<string>>()
const scrolls = new Map<string, number>()
let entry = '' // identifies the current history entry
let shown = '' // the page file on screen
let latest = 0

/** 'about.html' for any address of that page; '' for anything not on this site. */
function fileOf(url: URL): string {
  const folder = new URL('.', location.href)
  if (url.origin !== location.origin || !url.pathname.startsWith(folder.pathname)) return ''
  const name = url.pathname.slice(folder.pathname.length) || 'index.html'
  if (name.includes('/')) return ''
  return name.includes('.') ? name : `${name}.html`
}

function load(file: string): Promise<string> {
  let html = cache.get(file)
  if (!html) {
    html = fetch(file).then((r) => {
      if (!r.ok) throw new Error(`${r.status} ${file}`)
      return r.text()
    })
    html.catch(() => cache.delete(file))
    cache.set(file, html)
  }
  return html
}

async function build(file: string): Promise<Page> {
  const doc = new DOMParser().parseFromString(await load(file), 'text/html')
  const main = doc.querySelector('main')
  if (!main) throw new Error(`No <main> in ${file}`)
  document.adoptNode(main)
  // Decode images first so nothing pops in halfway through the animation. Skip lazy
  // ones, which never load before they are on the page, and never wait long.
  const images = [...main.querySelectorAll<HTMLImageElement>('img:not([loading=lazy])')]
  await Promise.race([
    Promise.all(images.map((img) => img.decode().catch(() => {}))),
    new Promise((done) => setTimeout(done, 1500)),
  ])
  return {
    main,
    title: doc.title,
    description: doc.querySelector<HTMLMetaElement>('meta[name=description]')?.content ?? '',
  }
}

/** Name the moving parts, so CSS can animate the old and new ones separately. */
const parts = { '.body': 'cream', '.hero, .panel-text': 'title', '.feature': 'feature', '.ring': 'ring' }
function nameParts(main: Element, side: 'out' | 'in' | '') {
  for (const [selector, name] of Object.entries(parts)) {
    const el = main.querySelector<HTMLElement>(selector)
    if (el) el.style.viewTransitionName = side && `${name}-${side}`
  }
}

async function show(url: URL, scrollTo: number | null, onSwap: () => void) {
  const file = fileOf(url)
  const run = ++latest
  let page: Page
  try {
    page = await build(file)
  } catch {
    location.assign(url) // let the browser handle it, including any error page
    return
  }
  if (run !== latest) return // another link was clicked meanwhile

  const swap = () => {
    onSwap()
    shown = file
    document.querySelector('main')!.replaceWith(page.main)
    document.title = page.title
    document.querySelector<HTMLMetaElement>('meta[name=description]')!.content = page.description
    document.querySelectorAll<HTMLAnchorElement>('.rail a, .menu li a').forEach((a) => {
      if (fileOf(new URL(a.href)) === file) a.setAttribute('aria-current', 'page')
      else a.removeAttribute('aria-current')
    })
    document.querySelector<HTMLDialogElement>('dialog.menu')?.close()
    root.classList.add('navigated')
    document.dispatchEvent(new Event('pagechange'))

    // Start screen readers and the Tab key at the top of the new page.
    const heading = page.main.querySelector('h1')!
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
    const anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)))
    if (scrollTo !== null) window.scrollTo(0, scrollTo)
    else if (anchor) anchor.scrollIntoView()
    else window.scrollTo(0, 0)
  }

  if (!('startViewTransition' in document) || reduced.matches) return swap()

  nameParts(document.querySelector('main')!, 'out')
  const transition = document.startViewTransition(() => {
    swap()
    nameParts(page.main, 'in')
  })
  transition.ready.catch(() => {}) // skipped, e.g. by a quick second click
  await transition.finished.catch(() => {})
  if (run === latest) nameParts(page.main, '')
}

function linkFrom(e: Event): HTMLAnchorElement | null {
  const a = (e.target as Element | null)?.closest?.('a')
  return a && !a.target && !a.hasAttribute('download') && fileOf(new URL(a.href)).endsWith('.html') ? a : null
}

const newKey = () => Math.random().toString(36).slice(2)

export function startNavigation() {
  shown = fileOf(new URL(location.href))
  entry = history.state?.key ?? newKey()
  history.replaceState({ key: entry }, '')
  history.scrollRestoration = 'manual'
  // A reload would normally restore the scroll position; keep doing so.
  const saved = sessionStorage.getItem(`scroll-${entry}`)
  if (saved) window.scrollTo(0, Number(saved))
  addEventListener('pagehide', () => sessionStorage.setItem(`scroll-${entry}`, String(scrollY)))

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = linkFrom(e)
    if (!a) return
    const url = new URL(a.href)
    if (fileOf(url) === shown) {
      if (url.hash) return
      e.preventDefault()
      latest++ // cancel any page still loading
      document.querySelector<HTMLDialogElement>('dialog.menu')?.close()
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' })
      return
    }
    e.preventDefault()
    void show(url, null, () => {
      scrolls.set(entry, scrollY)
      entry = newKey()
      history.pushState({ key: entry }, '', url)
    })
  })

  // Back and forward buttons
  addEventListener('popstate', (e) => {
    scrolls.set(entry, scrollY)
    entry = e.state?.key ?? newKey()
    if (!e.state?.key) history.replaceState({ key: entry }, '')
    const y = scrolls.get(entry)
    if (fileOf(new URL(location.href)) === shown) {
      latest++
      if (y !== undefined) window.scrollTo(0, y)
      return
    }
    void show(new URL(location.href), y ?? null, () => {})
  })

  // Fetch a page as soon as someone aims at its link, so the click feels instant.
  const prefetch = (e: Event) => {
    const a = linkFrom(e)
    const file = a && fileOf(new URL(a.href))
    if (file && file !== shown) load(file).catch(() => {})
  }
  document.addEventListener('pointerover', prefetch)
  document.addEventListener('focusin', prefetch)
}
