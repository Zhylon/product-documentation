import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import '@fontsource-variable/inter'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import './tokens.css'
import './style.css'
import Layout from './Layout.vue'
import ProductOverview from './components/ProductOverview.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ProductOverview', ProductOverview)
  }
} satisfies Theme
