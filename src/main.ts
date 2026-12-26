import '@fontsource/bebas-neue/latin-400.css'
import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import './style.css'
import { startNavigation } from './navigate.ts'
import { collectLayers, startParallax } from './parallax.ts'

const menu = document.querySelector<HTMLDialogElement>('dialog.menu')
document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu?.showModal())
document.querySelector('[data-menu-close]')?.addEventListener('click', () => menu?.close())

function setUpCarousel() {
  const carousel = document.querySelector<HTMLElement>('[data-carousel]')
  if (!carousel) return
  const slides = [...carousel.querySelectorAll<HTMLElement>('article')]
  const thumbs = [...carousel.querySelectorAll<HTMLButtonElement>('[data-go]')]
  let active = 0

  const show = (index: number) => {
    active = (index + slides.length) % slides.length
    slides.forEach((slide, i) => (slide.hidden = i !== active))
    // The two thumbnails are always the slides you are not looking at.
    thumbs.forEach((thumb, i) => {
      thumb.hidden = i === active
      thumb.style.order = String((i - active + slides.length) % slides.length)
    })
  }

  carousel.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((button) =>
    button.addEventListener('click', () => show(active + Number(button.dataset.step))),
  )
  thumbs.forEach((thumb, i) =>
    thumb.addEventListener('click', () => {
      show(i)
      // The clicked thumbnail has just been hidden, so keep keyboard focus nearby.
      carousel.querySelector<HTMLElement>('[data-step="1"]')?.focus()
    }),
  )
}

setUpCarousel()
startParallax()
startNavigation()
document.addEventListener('pagechange', () => {
  setUpCarousel()
  collectLayers()
})
