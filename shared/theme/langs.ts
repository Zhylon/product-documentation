import { useData } from 'vitepress'
import { computed } from 'vue'

/**
 * Replaces composables/langs of the default theme (see the alias in shared/config.ts).
 * Only difference: the link comes from `languageLink`, so it never leads to a missing page.
 */
export function useLangs({ correspondingLink = false } = {}) {
  const { site, localeIndex, frontmatter } = useData()
  const home = (key: string) => (key === 'root' ? '/' : `/${key}/`)

  const currentLang = computed(() => ({
    label: site.value.locales[localeIndex.value]?.label,
    link: home(localeIndex.value)
  }))
  const localeLinks = computed(() =>
    Object.entries(site.value.locales)
      .filter(([key]) => key !== localeIndex.value)
      .map(([key, { label }]) => ({
        text: label,
        link: (correspondingLink && frontmatter.value.languageLink) || home(key)
      }))
  )
  return { localeLinks, currentLang }
}
