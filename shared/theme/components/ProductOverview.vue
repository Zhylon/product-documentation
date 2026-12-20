<script setup lang="ts">
import { useZhylon } from '../useZhylon'

const { zhylon } = useZhylon()
</script>

<template>
  <ul class="zy-products">
    <li v-for="product in zhylon.products" :key="product.id" :data-product="product.accent">
      <a :href="product.guides">
        <h2>{{ product.name }}</h2>
        <p>{{ product.tagline }}</p>
        <span class="zy-products-more">{{ zhylon.labels.toGuides }} →</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.zy-products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: 1.5rem;
  max-width: calc(1152px + 3rem);
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
}
.zy-products a {
  display: block;
  height: 100%;
  padding: 1.5rem;
  border: 1px solid var(--zy-line);
  border-radius: 12px;
  background: var(--zy-surface);
}
.zy-products a:hover {
  border-color: var(--zy-a);
}
.zy-products h2 {
  font-size: 1.25rem;
  font-weight: 600;
}
.zy-products p {
  margin: 0.5rem 0 1rem;
  color: var(--zy-muted);
}
.zy-products-more {
  color: var(--zy-accent-text);
  font-weight: 600;
}
</style>
