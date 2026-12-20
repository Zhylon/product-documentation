<script setup lang="ts">
import DefaultTheme from 'vitepress/theme-without-fonts'
import { onMounted, watch } from 'vue'
import SiteFooter from './components/SiteFooter.vue'
import { useZhylon } from './useZhylon'

const { product } = useZhylon()

// The built HTML already carries the accent. This keeps it right when navigating between products.
onMounted(() => {
  watch(
    () => product.value?.accent ?? 'umbrella',
    (accent) => (document.documentElement.dataset.product = accent),
    { immediate: true }
  )
})
</script>

<template>
  <DefaultTheme.Layout>
    <template #layout-bottom><SiteFooter /></template>
  </DefaultTheme.Layout>
</template>
