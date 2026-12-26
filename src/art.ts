/** Inline icons and the small pictures used on the site. */
const i = (d: string) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" aria-hidden="true">${d}</svg>`

export const icon = {
  home: i('<path d="M3 11.5L12 4l9 7.5M6 10v10h12V10"/>'),
  menu: i('<path d="M3 6h18M3 12h18M3 18h18"/>'),
  close: i('<path d="M5 5l14 14M19 5L5 19"/>'),
  arrow: i('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  left: i('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
  give: i('<path d="M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z"/>'),
  phone: i('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.5 1.5C10.5 20.5 3.5 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4z"/>'),
  mail: i('<path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7"/>'),
  pin: i('<path d="M12 21s-7-6.5-7-11.5a7 7 0 0 1 14 0C19 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.2"/>'),
}

/** A small sunlit scene: warm shapes on a light beige sky. */
const scene = (id: string, glow: string, body: string) =>
  `<svg class="art" viewBox="0 0 240 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${id}" cx="${glow}" cy=".62" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#fff0b8"/></radialGradient></defs><path fill="url(#${id})" d="M0 0h240v140H0z"/>${body}</svg>`

/** A grayscale photo from src/assets, cropped to fill whatever box it is in. */
const photo = (name: string) => `<img class="art photo" src="/src/assets/${name}.webp" alt="">`

export const art = {
  seedling: photo('seedling'),
  church: photo('church'),
  book: scene(
    'g-book',
    '.5',
    '<path fill="#a98238" d="M176 22h7v18h16v7h-16v52h-7V47h-16v-7h16zM0 122q120-10 150-20t90-6v44H0z"/><path fill="#a98238" d="M36 116l22-52 62 10 62-10 22 52-84 8z"/><path fill="#f3dfae" d="M120 78c-14-12-36-15-57-12l-19 44c26-3 56-2 76 8z"/><path fill="#fffaf0" d="M120 78c14-12 36-15 57-12l19 44c-26-3-56-2-76 8z"/><path fill="none" stroke="#c2a86c" stroke-width="1.5" d="M66 75q24-2 44 7M62 84q26-2 47 7M58 93q28-2 50 7M174 75q-24-2-44 7M178 84q-26-2-47 7M182 93q-28-2-50 7"/><path fill="#c9a04c" d="M118 78h4v50l-2-4-2 4z"/>',
  ),
}
