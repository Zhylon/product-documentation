/**
 * Every Zhylon product with guides has exactly one entry here.
 *
 * Product without its own domain: add the folder sites/zhylon/<id>/ and an entry
 * with `site: 'zhylon'`. Sidebar, overview, product menu, footer, search and
 * sitemap follow from it. See README.md.
 */
export type Lang = 'de' | 'en'
export type Localized = Record<Lang, string>

/** The documentation sites, one per domain. Each has a folder in sites/. */
export const hosts = {
  zhylon: 'https://docs.zhylon.net',
  sitealarm: 'https://docs.sitealarm.app'
} as const
export type SiteId = keyof typeof hosts

export interface SidebarGroup {
  title: Localized
  /** Folder inside the product, with a trailing slash */
  folder: string
  /** File names without .md, '' is the index page. The label is the page's first heading. */
  pages: string[]
}

export interface Product {
  id: string
  name: string
  site: SiteId
  /** Path on the site, with a leading and a trailing slash */
  base: string
  /** Accent colour from shared/theme/tokens.css, see DESIGN.md §3.2 */
  accent: 'umbrella' | 'sitealarm' | 'captcha' | 'realtime'
  /** Product website */
  website: string
  /** One sentence for the product overview */
  tagline: Localized
  /** Default meta description of the product's pages, falls back to the tagline */
  description?: Localized
  /** URL of the API reference. Empty: the link is not shown. */
  apiReference?: string
  /** Falls back to the pages of ZhylonID */
  legal?: Legal
  sidebar: SidebarGroup[]
}

export interface Legal {
  imprint: string
  privacy: string
  terms: string
}

export const defaultLegal: Legal = {
  imprint: 'https://id.zhylon.net/imprint',
  privacy: 'https://id.zhylon.net/privacy-policy',
  terms: 'https://id.zhylon.net/terms-of-service'
}

export const products: Product[] = [
  {
    id: 'cloud',
    name: 'Zhylon Cloud',
    site: 'zhylon',
    base: '/cloud/',
    accent: 'umbrella',
    website: 'https://cloud.zhylon.net',
    tagline: {
      de: 'Die Dokumentation zum Server Management Tool.',
      en: 'The documentation for our server management tool.'
    },
    description: {
      de: 'Die API Dokumentation zu unserem Server Management Tool.',
      en: 'The documentation for our server management tool.'
    },
    apiReference: '',
    sidebar: [
      { title: { de: 'Allgemein', en: 'General' }, folder: 'general/', pages: ['', 'cli', 'sdk'] },
      {
        title: { de: 'Account', en: 'Account' },
        folder: 'accounts/',
        pages: ['', 'teams', 'source-control', 'ssh', 'api', 'tags']
      },
      {
        title: { de: 'Servers', en: 'Servers' },
        folder: 'servers/',
        pages: [
          'providers',
          'types',
          'management',
          'provisioning-process',
          'ssh',
          'php',
          'packages',
          'load-balancing',
          'nginx-templates',
          'backups',
          'monitoring',
          'cookbook'
        ]
      },
      {
        title: { de: 'Seiten', en: 'Sites' },
        folder: 'sites/',
        pages: [
          'the-basics',
          'applications',
          'deployments',
          'commands',
          'packages',
          'queues',
          'security-rules',
          'redirects',
          'ssl',
          'user-isolation',
          'monitoring'
        ]
      },
      { title: { de: 'Projekte', en: 'Projects' }, folder: 'projects/', pages: [''] },
      {
        title: { de: 'Ressourcen', en: 'Resources' },
        folder: 'resources/',
        pages: ['daemons', 'databases', 'caches', 'network', 'scheduler', 'integrations', 'cookbook']
      },
      { title: { de: 'API', en: 'API' }, folder: 'api/', pages: [''] }
    ]
  },
  {
    id: 'sitealarm',
    name: 'Sitealarm',
    site: 'sitealarm',
    base: '/',
    accent: 'sitealarm',
    website: 'https://sitealarm.app',
    tagline: {
      de: 'Die Dokumentation zum Monitoring Service.',
      en: 'The documentation for our monitoring services.'
    },
    description: {
      de: 'Die API Dokumentation zu unserem Monitoring Service.',
      en: 'The documentation for our monitoring services.'
    },
    apiReference: '',
    legal: {
      imprint: 'https://sitealarm.app/impressum',
      privacy: 'https://sitealarm.app/datenschutz',
      terms: 'https://sitealarm.app/agb'
    },
    sidebar: [
      {
        title: { de: 'Features', en: 'Features' },
        folder: 'features/',
        pages: [
          '',
          'monitoring',
          'certificates',
          'heartbeats',
          'app-health',
          'search',
          'domain-verification',
          'mixed-content',
          'broken-links'
        ]
      },
      {
        title: { de: 'FAQ', en: 'FAQ' },
        folder: 'faq/',
        pages: ['', 'robots-txt', 'user-agent', 'domain-verification', 'migrate-from-others']
      },
      { title: { de: 'API', en: 'API' }, folder: 'api/', pages: ['', 'plans', 'self-hosted-location'] }
    ]
  }
]
