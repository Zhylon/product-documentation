import { defineSite } from '../../../shared/config'

export default defineSite({
  id: 'sitealarm',
  title: 'Sitealarm Docs ⏰',
  description: {
    de: 'Die API Dokumentation zu unserem Monitoring Service.',
    en: 'The documentation for our monitoring services.'
  },
  favicon: '/favicon.ico',
  nav: (lang) => {
    const base = lang === 'en' ? '/en' : ''
    return [
      { text: 'Features', link: `${base}/features/`, activeMatch: `^${base}/features/` },
      { text: 'FAQ', link: `${base}/faq/`, activeMatch: `^${base}/faq/` },
      { text: 'API', link: `${base}/api/`, activeMatch: `^${base}/api/` }
    ]
  }
})
