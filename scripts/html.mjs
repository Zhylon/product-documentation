import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const builds = fileURLToPath(new URL('../builds/', import.meta.url))

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
export const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => entities[name])

/** All built pages of a site: URL → { html, ids } */
export function readSite(site) {
  const root = join(builds, site)
  if (!existsSync(root)) {
    console.error(`builds/${site} is missing. Run "npm run build:${site}" first.`)
    process.exit(1)
  }
  const pages = new Map()
  for (const file of readdirSync(root, { recursive: true })) {
    if (!file.endsWith('.html')) continue
    const html = readFileSync(join(root, file), 'utf8')
    const url = '/' + file.replaceAll('\\', '/').replace(/(^|\/)index\.html$/, '$1')
    const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => decode(match[1])))
    pages.set(url, { html, ids })
  }
  return { root, pages }
}
