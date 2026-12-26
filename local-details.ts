/**
 * Fills in src/details.ts from private/details.json, only while the site is
 * running locally. Builds never read it, so what gets published stays blank.
 * vite.config.ts must import this before the page templates.
 */
import { existsSync, readFileSync } from 'node:fs'
import { details } from './src/details.ts'

const file = 'private/details.json'
if (!process.argv.includes('build') && existsSync(file)) {
  Object.assign(details, JSON.parse(readFileSync(file, 'utf8')))
}
