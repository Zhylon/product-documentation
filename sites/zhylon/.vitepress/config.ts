import { defineSite, guidesLink } from '../../../shared/config'
import { labels } from '../../../shared/labels'
import { products } from '../../../shared/products'

const pattern = 'https://github.com/zhylon/product-documentation/edit/main/sites/zhylon/:path'

export default defineSite({
  id: 'zhylon',
  title: 'Zhylon Docs 🚀',
  description: {
    de: 'Die Dokumentation aller Zhylon-Produkte.',
    en: 'The documentation for all Zhylon products.'
  },
  favicon: '/zhylon-mark.svg',
  logo: '/zhylon-mark.svg',
  nav: (lang) => [
    {
      text: labels[lang].products,
      items: [
        { text: labels[lang].overview, link: lang === 'en' ? '/en/' : '/' },
        ...products.map((product) => ({ text: product.name, link: guidesLink(product, lang, 'zhylon') }))
      ]
    }
  ],
  theme: { socialLinks: [{ icon: 'github', link: 'https://github.com/zhylon/issues' }] },
  themeLocales: {
    de: { editLink: { pattern, text: 'Bearbeite diese Seite auf GitHub' } },
    en: { editLink: { pattern, text: 'Edit this site on GitHub' } }
  }
})
