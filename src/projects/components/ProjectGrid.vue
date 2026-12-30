<script setup lang="ts">
import type { ProjectItem } from '../projects_data'

defineProps<{
  projects: readonly ProjectItem[]
}>()
</script>

<template>
  <section aria-labelledby="projects">
    <h2 id="projects">开源项目</h2>
    <div class="grid">
      <a
        v-for="project in projects"
        :key="project.href"
        class="card"
        :href="project.href"
      >
        <span class="card-title">{{ project.name }}</span>
        <p class="card-desc">{{ project.description }}</p>
        <span class="card-meta">{{ project.meta }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  transition: border-color 0.15s ease, background 0.15s ease;
}

.card:hover {
  text-decoration: none;
  border-color: var(--border-strong);
  background: var(--surface-hover);
}

.card-title {
  font-weight: 600;
  font-size: 15px;
  color: var(--text);
}

.card-desc {
  font-size: 13.5px;
  color: var(--muted);
  margin: 0;
}

.card-meta {
  margin-top: auto;
  padding-top: 6px;
  font-size: 12px;
  color: var(--muted);
}
</style>
