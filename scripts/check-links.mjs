// Checks the built sites: internal links, anchors, canonical URLs, and that no page loads files
// from other servers. Links between our own sites are checked as well.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { decode, readSite } from './html.mjs'

const hosts = { sitealarm: 'https://docs.sitealarm.app', zhylon: 'https://docs.zhylon.net' }
const sites = Object.fromEntries(Object.keys(hosts).map((site) => [site, readSite(site)]))

const errors = new Set()
let links = 0
for (const [site, { root, pages }] of Object.entries(sites)) {
  for (const [url, { html }] of pages) {
    const where = `${site} ${url}`

    for (const [, value] of html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
      const target = new URL(decode(value), hosts[site] + url)
      const targetSite = Object.keys(hosts).find((key) => hosts[key] === target.origin)
      if (!targetSite) continue
      links++
      const path = decodeURIComponent(target.pathname)
      const page = sites[targetSite].pages.get(path)
      if (!page && !existsSync(join(sites[targetSite].root, path))) errors.add(`${where}: dead link ${value}`)
      const id = decodeURIComponent(target.hash.slice(1))
      if (page && id && !page.ids.has(id)) errors.add(`${where}: missing anchor ${value}`)
    }

    for (const [tag] of html.matchAll(/<(?:script|img|link|iframe|source)\s[^>]*>/g)) {
      if (/rel="(canonical|alternate)"/.test(tag)) continue
      if (/(?:src|href)="(?:https?:)?\/\//.test(tag)) errors.add(`${where}: external file ${tag}`)
    }

    if (url !== '/404.html' && !html.includes(`<link rel="canonical" href="${hosts[site]}${url}">`)) {
      errors.add(`${where}: wrong or missing canonical URL`)
    }
  }

  for (const file of readdirSync(root, { recursive: true })) {
    if (file.endsWith('.css') && /url\(["']?(?:https?:)?\/\//.test(readFileSync(join(root, file), 'utf8'))) {
      errors.add(`${site} ${file}: external file in CSS`)
    }
  }
  console.log(`${site}: ${pages.size} pages`)
}

errors.forEach((error) => console.error(error))
console.log(`${links} internal links checked, ${errors.size} errors`)
process.exit(errors.size ? 1 : 0)
