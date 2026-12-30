<script setup lang="ts">
import { SITE_LINKS } from './config/site'
import ProfileHeader from './profile/components/ProfileHeader.vue'
import FeaturedProduct from './profile/components/FeaturedProduct.vue'
import { FEATURED_PRODUCT, PROFILE_SUMMARY } from './profile/profile_data'
import ProjectGrid from './projects/components/ProjectGrid.vue'
import AgentPluginMatrix from './projects/components/AgentPluginMatrix.vue'
import { AGENT_PLUGIN_ROWS, OPEN_SOURCE_PROJECTS } from './projects/projects_data'
</script>

<template>
  <main class="container">
    <ProfileHeader :profile="PROFILE_SUMMARY" />
    <FeaturedProduct :product="FEATURED_PRODUCT" />
    <ProjectGrid :projects="OPEN_SOURCE_PROJECTS" />
    <AgentPluginMatrix :rows="AGENT_PLUGIN_ROWS" />
    <footer>
      <span>{{ PROFILE_SUMMARY.motto }}</span>
      <nav aria-label="Footer links">
        <a :href="SITE_LINKS.qualityScalerSite">QualityScaler-Go</a>
        <a :href="SITE_LINKS.qualityScalerModels">Hugging Face</a>
        <a :href="SITE_LINKS.github">GitHub</a>
        <a :href="SITE_LINKS.qualityScalerSteam">Steam</a>
      </nav>
    </footer>
  </main>
</template>
