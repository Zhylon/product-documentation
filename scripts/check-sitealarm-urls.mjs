// Confirms that every URL and every anchor of the old Sitealarm docs still exists.
// The baseline was taken from https://docs.sitealarm.app on 2026-12-20, before the move to VitePress.
import { readFileSync } from 'node:fs'
import { readSite } from './html.mjs'

const baseline = JSON.parse(readFileSync(new URL('./baseline/sitealarm.json', import.meta.url), 'utf8'))
const { pages } = readSite('sitealarm')

const errors = []
let anchors = 0
for (const [url, ids] of Object.entries(baseline)) {
  const page = pages.get(url)
  if (!page) {
    errors.push(`missing page: ${url}`)
    continue
  }
  for (const id of ids) {
    anchors++
    if (!page.ids.has(id)) errors.push(`missing anchor: ${url}#${id}`)
  }
}

errors.forEach((error) => console.error(error))
console.log(`${Object.keys(baseline).length} URLs and ${anchors} anchors checked, ${errors.length} errors`)
process.exit(errors.length ? 1 : 0)
