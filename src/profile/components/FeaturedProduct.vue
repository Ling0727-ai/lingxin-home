<script setup lang="ts">
import type { FeaturedProduct } from '../profile_data'

defineProps<{
  product: FeaturedProduct
}>()
</script>

<template>
  <section aria-labelledby="featured-app">
    <h2 id="featured-app">主推项目</h2>
    <article class="spotlight">
      <div class="spotlight-head">
        <h3>{{ product.name }}</h3>
        <div class="badges">
          <span
            v-for="badge in product.badges"
            :key="badge.label"
            class="pill"
            :class="{
              'pill-steam': badge.tone === 'steam',
              'pill-hf': badge.tone === 'hf',
            }"
          >
            {{ badge.label }}
          </span>
        </div>
      </div>
      <p>{{ product.summary }}</p>
      <div class="quick-links">
        <a
          v-for="action in product.actions"
          :key="action.href"
          class="btn"
          :class="{ 'btn-primary': action.primary }"
          :href="action.href"
        >
          {{ action.label }}
        </a>
      </div>
    </article>
  </section>
</template>

<style scoped>
.spotlight {
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  padding: 24px;
}

.spotlight-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.spotlight h3 {
  margin: 0;
  font-size: 1.35rem;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  font-size: 12px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--badge-bg);
  color: var(--muted);
}

.pill-steam {
  color: var(--steam);
  background: var(--accent-soft);
}

.pill-hf {
  color: var(--hf);
}

.spotlight p {
  margin: 0 0 16px;
  color: var(--muted);
}
</style>
