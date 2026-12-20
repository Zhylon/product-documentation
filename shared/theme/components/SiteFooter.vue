<script setup lang="ts">
import { useData } from 'vitepress'
import { useSidebar } from 'vitepress/theme-without-fonts'
import { computed } from 'vue'
import { useZhylon } from '../useZhylon'

const { frontmatter } = useData()
const { hasSidebar } = useSidebar()
const { zhylon, product } = useZhylon()

const columns = computed(() => {
  const { labels, products, lang, site } = zhylon.value
  const text = labels.footer
  const current = product.value
  const legal = current?.legal ?? products.find((item) => item.id === 'cloud')!.legal
  const home = lang === 'en' ? '/en/' : '/'

  return [
    current && {
      title: text.product,
      links: [
        { text: `${current.name} ${text.website}`, href: current.website },
        { text: text.guides, href: current.guides },
        ...(current.apiReference ? [{ text: labels.apiReference, href: current.apiReference }] : [])
      ]
    },
    {
      title: text.ecosystem,
      links: [
        { text: 'Zhylon', href: 'https://www.zhylon.net' },
        { text: 'ZhylonID', href: 'https://id.zhylon.net' },
        { text: 'Zhylon Cloud', href: 'https://cloud.zhylon.net' },
        { text: 'Sitealarm', href: 'https://sitealarm.app' },
        { text: 'Zhylon Captcha', href: 'https://captcha.zhylon.net' }
      ]
    },
    {
      title: text.resources,
      links: [
        { text: text.allGuides, href: site === 'zhylon' ? home : `https://docs.zhylon.net${home}` },
        { text: text.support, href: 'https://support.zhylon.net' }
      ]
    },
    {
      title: text.legal,
      links: [
        { text: text.imprint, href: legal.imprint },
        { text: text.privacy, href: legal.privacy },
        { text: text.terms, href: legal.terms }
      ]
    }
  ].filter((column) => !!column)
})
</script>

<template>
  <footer class="zy-footer" :class="{ 'has-sidebar': hasSidebar }">
    <div class="zy-footer-inner">
      <nav v-for="column in columns" :key="column.title" :aria-label="column.title">
        <p class="zy-footer-title">{{ column.title }}</p>
        <ul>
          <li v-for="link in column.links" :key="link.href">
            <a :href="link.href">{{ link.text }}</a>
          </li>
        </ul>
      </nav>
    </div>
    <p class="zy-footer-note">
      <span v-if="frontmatter.credits">{{ frontmatter.credits }}</span>
      <span>Made in Germany · Hosted in the EU</span>
    </p>
  </footer>
</template>

<style scoped>
.zy-footer {
  position: relative;
  z-index: 11; /* above the fade-out at the end of the page outline */
  padding: 3rem 1.5rem 1.5rem;
  background: var(--zy-soft);
  border-top: 1px solid var(--zy-line);
  color: var(--zy-muted);
  font-size: 0.875rem;
}
.zy-footer-inner {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 2rem;
  max-width: 1140px;
  margin: 0 auto;
}
.zy-footer-title {
  margin-bottom: 0.5rem;
  color: var(--zy-text);
  font-weight: 600;
}
.zy-footer li {
  padding: 0.25rem 0;
}
.zy-footer a:hover {
  color: var(--zy-accent-text);
  text-decoration: underline;
}
.zy-footer-note {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 2rem;
  max-width: 1140px;
  margin: 2rem auto 0;
  padding-top: 1.5rem;
  border-top: 1px solid var(--zy-line);
}

/* The sidebar of the default theme is fixed, so leave its width free */
@media (min-width: 960px) {
  .zy-footer.has-sidebar {
    padding-left: calc(var(--vp-sidebar-width) + 2rem);
    padding-right: 2rem;
  }
}
@media (min-width: 1440px) {
  .zy-footer.has-sidebar {
    padding-left: calc((100vw - var(--vp-layout-max-width)) / 2 + var(--vp-sidebar-width) + 2rem);
  }
}
</style>
