<script setup lang="ts">
import type { ProfileSummary } from '../profile_data'

defineProps<{
  profile: ProfileSummary
}>()
</script>

<template>
  <header class="profile-header">
    <div class="tag">{{ profile.badge }}</div>
    <h1>{{ profile.heading }}</h1>
    <p class="subtitle">{{ profile.bio }}</p>
    <nav class="quick-links" aria-label="Primary links">
      <a
        v-for="link in profile.quickLinks"
        :key="link.href"
        class="btn"
        :class="{ 'btn-primary': link.primary }"
        :href="link.href"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.profile-header {
  margin-bottom: 44px;
}

.tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 14px;
}

h1 {
  margin: 0 0 10px;
  font-size: clamp(2rem, 4.5vw, 3rem);
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.subtitle {
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 1.05rem;
  max-width: 68ch;
}
</style>
