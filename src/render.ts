/**
 * Page templates. These run at build time (see vite.config.ts), so the
 * published pages are plain HTML and can be read without JavaScript.
 */
import { about, aboutUs, location, photoDescription, faith, ministry, seminars, verses, zelle } from './content.ts'
import { art, icon } from './art.ts'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Escape text and highlight [placeholders]. */
const t = (s: string) => esc(s).replace(/\[[^\]]+\]/g, '<mark class="todo">$&</mark>')

const telHref = ministry.phone && `tel:+1${ministry.phone.replace(/\D/g, '')}`
const mailHref = ministry.email && `mailto:${ministry.email}`
const mapTo = (place: string) =>
  `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(place)}`
const locationMap = location.street && mapTo(`${location.street}, ${location.city}`)
const street = location.street || '[street address]'

/** A phone or email link, or a highlighted placeholder while that detail is blank. */
const phoneLink = (attrs = '') =>
  telHref ? `<a${attrs} href="${telHref}">${esc(ministry.phone)}</a>` : `<span${attrs}>${t('[phone]')}</span>`
const mailLink = (attrs = '') =>
  mailHref ? `<a${attrs} href="${mailHref}">${esc(ministry.email)}</a>` : `<span${attrs}>${t('[email]')}</span>`

const pages = [
  { file: 'index.html', label: 'Home' },
  { file: 'about.html', label: 'About' },
  { file: 'faith.html', label: 'Statement of Faith' },
  { file: 'seminars.html', label: 'Seminars' },
  { file: 'give.html', label: 'Give' },
  { file: 'contact.html', label: 'Contact' },
]

const current = (file: string, page: string) => (file === page ? ' aria-current="page"' : '')

/** A header icon that rolls out to the left to show its details. Left out while they are blank. */
const quickLink = (href: string, verb: string, detail: string, svg: string) =>
  href &&
  `<a href="${href}" aria-label="${verb}: ${esc(detail)}"><span class="roll"><b>${verb}</b><span>${esc(detail)}</span></span>${svg}</a>`

const chrome = (page: string) => `
<a class="skip" href="#main">Skip to content</a>
<nav class="rail" aria-label="Main">
  <button class="rail-menu" type="button" data-menu-open aria-haspopup="dialog">
    ${icon.menu}<span>Menu</span>
  </button>
  <a class="rail-give" href="give.html"${current('give.html', page)}>${icon.give}<span>Give</span></a>
  <div class="rail-links">
    <a href="contact.html"${current('contact.html', page)}>Contact</a>
    <a href="seminars.html"${current('seminars.html', page)}>Seminars</a>
    <a href="faith.html"${current('faith.html', page)}>Faith</a>
    <a href="about.html"${current('about.html', page)}>About</a>
  </div>
</nav>
<header class="top">
  <a class="wordmark" href="index.html" aria-label="${esc(ministry.name)}, home">
    <span class="words"><span>Walk In</span><span>The Light</span></span>
    ${icon.home}<span class="roll"><span>Home</span>${icon.home}</span>
  </a>
  <div class="quick">
    ${quickLink(telHref, 'Call', ministry.phone, icon.phone)}
    ${quickLink(mailHref, 'Email', ministry.email, icon.mail)}
    ${quickLink(locationMap, 'Visit', location.street, icon.pin)}
  </div>
</header>
<dialog class="menu" aria-label="Menu">
  <button type="button" class="menu-close" data-menu-close autofocus>${icon.close}<span>Close</span></button>
  <ul>${pages
    .map((p) => `<li><a href="${p.file}"${current(p.file, page)}>${p.label}</a></li>`)
    .join('')}</ul>
  <p>${phoneLink()}${mailLink()}</p>
</dialog>`

const slides = [
  {
    id: 'about',
    title: 'About us',
    text: aboutUs,
    href: 'about.html',
    link: 'About Our Pastor',
    tab: 'About',
    art: about.photo ? `<img class="art photo" src="/${esc(about.photo)}" alt="">` : art.book,
  },
  {
    id: 'give',
    title: 'Give',
    text: ['Support the ministry with Zelle. Scan the QR code or send a gift from your banking app.'],
    href: 'give.html',
    link: 'Ways to give',
    tab: 'Give',
    art: art.seedling,
  },
  {
    id: 'location',
    title: 'Our location',
    text: [`Join us for teaching and meetings at ${street}, ${location.city}.`],
    href: 'contact.html#location',
    link: 'Contact and directions',
    tab: 'Location',
    art: art.church,
  },
]

const home = () => `
<main id="main" class="home">
  <div class="cross" aria-hidden="true"><img src="/src/assets/hill.webp" alt="" width="2890" height="980" fetchpriority="high"></div>
  <div class="hero">
    <p class="pastor">${esc(ministry.pastor)}</p>
    <h1>Walk In<br>The Light<i>.</i></h1>
    <p class="llc">Ministries, LLC</p>
    <blockquote>
      <p>${esc(verses.tagline.text)}</p>
      <cite>${esc(verses.tagline.ref)}</cite>
    </blockquote>
  </div>
  <a class="ring" href="about.html" aria-label="About Our Pastor">${icon.arrow}</a>
  <p class="verse"><span>${esc(verses.side.book)}</span> <b>${esc(verses.side.number)}</b></p>
  <section class="feature" aria-label="Highlights" data-carousel>
    <div class="arrows">
      <button type="button" data-step="-1" aria-label="Previous">${icon.left}</button>
      <button type="button" data-step="1" aria-label="Next">${icon.arrow}</button>
    </div>
    <div class="thumbs">${slides
      .map(
        (s, i) =>
          `<button type="button" data-go="${i}" aria-label="Show ${s.tab}"${i ? '' : ' hidden'}>${s.art}<span>${s.tab}</span></button>`,
      )
      .join('')}</div>
    <div class="slides" aria-live="polite">${slides
      .map(
        (s, i) => `
      <article${i ? ' hidden' : ''}>
        <h2>${esc(s.title)}</h2>
        ${s.text.map((p) => `<p>${t(p)}</p>`).join('')}
        <a href="${s.href}">${s.link}${icon.arrow}</a>
      </article>`,
      )
      .join('')}</div>
  </section>
</main>`

const inner = (title: string, lede: string, body: string) => `
<main id="main" class="inner">
  <div class="panel">
    <div class="cross" aria-hidden="true"><img src="/src/assets/hill.webp" alt="" width="2890" height="980"></div>
    <div class="panel-text"><h1>${title}<i>.</i></h1><p>${lede}</p></div>
  </div>
  <div class="body">
    ${body}
  </div>
</main>`

/** Give the chosen words in the personal statement a soft highlight. */
const highlighted = new RegExp(`\\b(?:${about.highlights.map(esc).join('|')})\\b`, 'g')
const withHighlights = (s: string) => t(s).replace(highlighted, '<span class="glow">$&</span>')

const aboutPage = () =>
  inner(
    'About<br>Our Pastor',
    esc(ministry.legalName),
    `
  <div class="bio-top">
    ${
      about.photo
        ? `<div class="portrait"><img src="/${esc(about.photo)}" width="1000" height="1074" alt="${esc(ministry.pastor)}"></div>`
        : `<div class="portrait empty">${t('[Photo of Rev. Magee]')}</div>`
    }
    <p class="opening">${withHighlights(about.opening)}</p>
  </div>
  <div class="statement">
    ${about.statement.map((p) => `<p>${withHighlights(p)}</p>`).join('')}
    <p class="signed">${withHighlights(about.closing)}<strong>${esc(about.signature)}</strong></p>
  </div>
  ${about.couplePhoto ? `<div class="together"><img src="/${esc(about.couplePhoto)}" width="1010" height="1560" alt="${esc(photoDescription)}" loading="lazy"></div>` : ''}
  <a class="box-link" href="faith.html">${art.book}<strong>Statement of Faith</strong><span>Read what we believe and teach from the Holy Scriptures.</span>${icon.arrow}</a>`,
  )

/** Scripture references are set slightly quieter than the statement itself. */
const withRefs = (s: string) => esc(s).replace(/\([^()]*\d[^()]*\)/g, '<span class="ref">$&</span>')

const faithPage = () =>
  inner(
    'Statement<br>Of Faith',
    esc(faith.intro),
    `<ol class="beliefs">${faith.beliefs.map((b) => `<li><p>${withRefs(b)}</p></li>`).join('')}</ol>`,
  )

const seminarsPage = () =>
  inner(
    'Seminars',
    esc(seminars.intro),
    `
  <section class="soon">
    <h2>Coming soon</h2>
    <p>${esc(seminars.notice)}</p>
    ${mailHref && `<a class="go" href="${mailHref}?subject=Seminar%20interest">Email your interest${icon.arrow}</a>`}
  </section>
  <ul class="series">${seminars.series
    .map((s) => `<li><b>${esc(s.name)}</b><div><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div></li>`)
    .join('')}</ul>`,
  )

const givePage = () =>
  inner(
    'Give',
    `Thank you for supporting ${esc(ministry.name)}.`,
    `
  <section class="zelle">
    <div class="qr">${
      zelle.qrImage
        ? `<img src="/${esc(zelle.qrImage)}" alt="Zelle QR code for ${esc(zelle.recipient)}">`
        : t('[Zelle QR code]')
    }</div>
    <div>
      <h2>Give with Zelle</h2>
      <dl>
        <dt>Send to</dt><dd>${t(zelle.sendTo)}</dd>
        <dt>Name</dt><dd>${t(zelle.recipient)}</dd>
      </dl>
      ${zelle.link ? `<a class="go" href="${esc(zelle.link)}">On your phone? Open Zelle${icon.arrow}</a>` : ''}
    </div>
  </section>
  <section class="entry"><h2>How it works</h2>
    <ol class="steps">
      <li>Open your bank’s app and choose Zelle.</li>
      <li>Scan the QR code, or enter the details shown above.</li>
      <li>Check that the name matches before you send.</li>
    </ol>
  </section>
  <section class="entry"><h2>Questions</h2>
    <p>Call ${phoneLink()} or email ${mailLink()}.</p>
  </section>`,
  )

const contactPage = () =>
  inner(
    'Contact',
    'Call, email, or find our location in Bloomington.',
    `
  <section class="reach">
    <h2>${esc(ministry.legalName)}</h2>
    ${phoneLink(' class="big"')}
    ${mailLink(' class="mail"')}
  </section>
  <section class="visit" id="location">
    <div class="visit-art" aria-hidden="true">${art.church}</div>
    <div>
      <h2>Our location</h2>
      <p>Teaching and meetings take place here.</p>
      <address>${t(street)}<br>${esc(location.city)}</address>
      ${locationMap && `<a class="go" href="${locationMap}">Get directions${icon.arrow}</a>`}
    </div>
  </section>`,
  )

const bodies: Record<string, () => string> = {
  'index.html': home,
  'about.html': aboutPage,
  'faith.html': faithPage,
  'seminars.html': seminarsPage,
  'give.html': givePage,
  'contact.html': contactPage,
}

export const pageFiles = Object.keys(bodies)

/** Links to other websites open in a new tab, so visitors keep their place here. */
const newTabs = (html: string) => html.replace(/<a (?=[^>]*href="https?:)/g, '<a target="_blank" rel="noopener" ')

export const renderPage = (file: string) => newTabs(chrome(file) + bodies[file]())
