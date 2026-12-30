<script setup lang="ts">
import type { AgentPluginRow } from '../projects_data'

defineProps<{
  rows: readonly AgentPluginRow[]
}>()
</script>

<template>
  <section aria-labelledby="agent-plugins">
    <h2 id="agent-plugins">Agent 插件套件</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>能力</th>
            <th>Antigravity</th>
            <th>Codex</th>
            <th>DeepSeek-Harness</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.capability">
            <td>{{ row.capability }}</td>
            <td><a :href="row.antigravity.href">{{ row.antigravity.name }}</a></td>
            <td><a :href="row.codex.href">{{ row.codex.name }}</a></td>
            <td><a :href="row.deepSeekHarness.href">{{ row.deepSeekHarness.name }}</a></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

th,
td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

tr:last-child td {
  border-bottom: none;
}

th {
  color: var(--muted);
  font-weight: 600;
  font-size: 13px;
}
</style>
