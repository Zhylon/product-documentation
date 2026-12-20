import { useData } from 'vitepress'
import { computed } from 'vue'
import type { labels } from '../labels'
import type { Lang, Legal, Product, SiteId } from '../products'

interface ThemeProduct extends Pick<Product, 'id' | 'name' | 'accent' | 'base' | 'website' | 'apiReference'> {
  local: boolean
  guides: string
  tagline: string
  legal: Legal
}

interface ZhylonTheme {
  lang: Lang
  site: SiteId
  labels: (typeof labels)[Lang]
  products: ThemeProduct[]
}

/** Products and labels from shared/config.ts, plus the product of the current page */
export function useZhylon() {
  const { theme, page } = useData()
  const zhylon = computed(() => theme.value.zhylon as ZhylonTheme)
  const product = computed(() => {
    const path = '/' + page.value.relativePath.replace(/^en\//, '')
    return zhylon.value.products.find((item) => item.local && path.startsWith(item.base))
  })
  return { zhylon, product }
}
