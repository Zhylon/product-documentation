import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme, type HeadConfig, type UserConfig } from 'vitepress'
import { labels, searchLabels, themeLabels } from './labels'
import { defaultLegal, hosts, products, type Lang, type Localized, type Product, type SiteId } from './products'

const repo = fileURLToPath(new URL('..', import.meta.url))
const prefix: Record<Lang, string> = { de: '', en: 'en/' }

interface SiteOptions {
  id: SiteId
  title: string
  /** Meta description of pages that belong to no product, e.g. the overview */
  description: Localized
  favicon: string
  logo?: DefaultTheme.ThemeableImage
  nav: (lang: Lang) => DefaultTheme.NavItem[]
  /** Additional theme options for this site */
  theme?: DefaultTheme.Config
  themeLocales?: Partial<Record<Lang, DefaultTheme.Config>>
}

/** Builds the complete VitePress config of one domain. */
export function defineSite(site: SiteOptions): UserConfig<DefaultTheme.Config> {
  const host = hosts[site.id]
  const srcDir = join(repo, 'sites', site.id)
  const own = products.filter((product) => product.site === site.id)
  const exists = (page: string) => existsSync(join(srcDir, page))

  /** The same page in the other language, or undefined if there is no real translation */
  const translationOf = (page: string) => {
    const other = page.startsWith('en/') ? page.slice(3) : `en/${page}`
    const isTranslation = (file: string) =>
      exists(file) && !/^translation: false$/m.test(readFileSync(join(srcDir, file), 'utf8'))
    return isTranslation(other) && isTranslation(page) ? other : undefined
  }

  /** Target of the language switch: the same page or the closest index page above it */
  const languageLink = (page: string) => {
    let other = page.startsWith('en/') ? page.slice(3) : `en/${page}`
    while (!exists(other)) {
      const parts = other.replace(/(^|\/)index\.md$/, '').split('/')
      other = [...parts.slice(0, -1), 'index.md'].join('/')
    }
    return toUrl(other)
  }

  const sidebar = (lang: Lang): DefaultTheme.SidebarMulti =>
    Object.fromEntries(
      own.map((product) => {
        const groups: DefaultTheme.SidebarItem[] = product.sidebar
          .map((group) => {
            const path = product.base.slice(1) + group.folder
            return {
              text: group.title[lang],
              collapsed: false,
              items: group.pages
                .map((page) => `${prefix[lang]}${path}${page || 'index'}.md`)
                // A wrong page name must not disappear silently. Only translations may be missing.
                .filter((file) => lang === 'de' || exists(file))
                .map((file) => ({ text: heading(join(srcDir, file)), link: toUrl(file) }))
            }
          })
          .filter((group) => group.items.length)
        if (groups.length && product.apiReference) {
          groups.push({ text: labels[lang].apiReference, link: product.apiReference })
        }
        return [`/${prefix[lang]}${product.base.slice(1)}`, groups]
      })
    )

  const themeFor = (lang: Lang) =>
    ({
      ...themeLabels[lang],
      ...site.themeLocales?.[lang],
      nav: site.nav(lang),
      sidebar: sidebar(lang),
      zhylon: {
        lang,
        site: site.id,
        labels: labels[lang],
        products: products.map((product) => ({
          id: product.id,
          name: product.name,
          accent: product.accent,
          local: product.site === site.id,
          base: product.base,
          guides: guidesLink(product, lang, site.id),
          website: product.website,
          tagline: product.tagline[lang],
          apiReference: product.apiReference,
          legal: product.legal ?? defaultLegal
        }))
      }
    }) as DefaultTheme.Config

  return defineConfig({
    title: site.title,
    description: site.description.de,
    outDir: join(repo, 'builds', site.id),
    // Keep .html in the URLs: the Sitealarm pages are indexed that way
    cleanUrls: false,
    // Light is the default, dark is a toggle (DESIGN.md §1). The type only knows 'dark'.
    appearance: { initialValue: 'light' as 'dark' },
    head: [['link', { rel: 'icon', href: site.favicon }]],
    locales: {
      root: { label: 'Deutsch', lang: 'de', description: site.description.de, themeConfig: themeFor('de') },
      en: { label: 'English', lang: 'en', description: site.description.en, themeConfig: themeFor('en') }
    },
    themeConfig: {
      logo: site.logo,
      search: { provider: 'local', options: { locales: searchLabels } },
      ...site.theme
    },
    markdown: {
      // VuePress numbered repeated headings from 2 (#request, #request-2). Existing links rely on it.
      anchor: { uniqueSlugStartIndex: 2 }
    },
    sitemap: {
      hostname: host,
      transformItems: (items) =>
        items.map((item) => ({ ...item, links: alternates(host, toFile(item.url)) }))
    },
    transformPageData(page) {
      if (!exists(page.relativePath)) return
      const product = productOf(own, page.relativePath)
      const lang: Lang = page.relativePath.startsWith('en/') ? 'en' : 'de'
      page.description ||= (product && (product.description ?? product.tagline)[lang]) || site.description[lang]
      page.frontmatter.languageLink = languageLink(page.relativePath)
    },
    transformHead({ page }) {
      if (!exists(page)) return
      return [
        ['link', { rel: 'canonical', href: host + toUrl(page) }],
        ...alternates(host, page).map(
          ({ lang, url }): HeadConfig => ['link', { rel: 'alternate', hreflang: lang, href: url }]
        )
      ]
    },
    transformHtml(html, _id, { page }) {
      const accent = productOf(own, page)?.accent
      if (accent && accent !== 'umbrella') return html.replace('<html ', `<html data-product="${accent}" `)
    },
    vite: {
      resolve: {
        alias: [
          // The default switch links to the same path in the other language, even if that page
          // does not exist. Our version uses `languageLink` from above.
          {
            find: /^\.{1,2}\/composables\/langs$/,
            replacement: join(repo, 'shared/theme/langs.ts')
          }
        ]
      }
    }
  })

  function alternates(hostname: string, page: string) {
    const other = translationOf(page)
    if (!other) return []
    const [de, en] = page.startsWith('en/') ? [other, page] : [page, other]
    return [
      { lang: 'de', url: hostname + toUrl(de) },
      { lang: 'en', url: hostname + toUrl(en) },
      { lang: 'x-default', url: hostname + toUrl(de) }
    ]
  }
}

/** Link to a product's guides, seen from the given site */
export function guidesLink(product: Product, lang: Lang, from: SiteId) {
  const english = existsSync(join(repo, 'sites', product.site, 'en', product.base, 'index.md'))
  const path = (lang === 'en' && english ? '/en' : '') + product.base
  return product.site === from ? path : hosts[product.site] + path
}

/** 'en/faq/index.md' → '/en/faq/', 'faq/robots-txt.md' → '/faq/robots-txt.html' */
function toUrl(file: string) {
  return '/' + file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
}

function toFile(url: string) {
  return url.replace(/(^|\/)$/, '$1index.md').replace(/\.html$/, '.md')
}

function productOf(list: Product[], page: string) {
  const path = '/' + page.replace(/^en\//, '')
  return list.find((product) => path.startsWith(product.base))
}

function heading(file: string) {
  const text = readFileSync(file, 'utf8').match(/^# (.+)$/m)?.[1]
  if (!text) throw new Error(`${file} has no "# heading" for the sidebar`)
  return text.trim()
}
