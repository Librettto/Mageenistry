import { basename } from 'node:path'
import { defineConfig } from 'vite'
import './local-details.ts' // before the templates, so they see the filled-in details
import { pageFiles, renderPage } from './src/render.ts'

// https://vite.dev/config/
export default defineConfig({
  // Relative URLs work both at <user>.github.io/<repo>/ and on a custom domain.
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  build: { rolldownOptions: { input: pageFiles } },
  plugins: [
    {
      name: 'render-pages',
      // Editing the private details refreshes the local site, like editing any other wording.
      configureServer: (server) => {
        server.watcher.on('change', (file) => {
          if (basename(file) === 'details.json') void server.restart()
        })
      },
      transformIndexHtml: {
        order: 'pre',
        handler: (html, ctx) => html.replace('<!--page-->', () => renderPage(basename(ctx.filename))),
      },
    },
  ],
})
