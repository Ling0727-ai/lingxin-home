import { SITE_LINKS } from '../config/site'

export interface ProjectItem {
  readonly name: string
  readonly description: string
  readonly meta: string
  readonly href: string
}

export interface AgentPluginLink {
  readonly name: string
  readonly href: string
}

export interface AgentPluginRow {
  readonly capability: string
  readonly antigravity: AgentPluginLink
  readonly codex: AgentPluginLink
  readonly deepSeekHarness: AgentPluginLink
}

function repoUrl(name: string): string {
  return `${SITE_LINKS.github}/${name}`
}

export const OPEN_SOURCE_PROJECTS: readonly ProjectItem[] = [
  {
    name: 'Laya-Go-Launcher',
    description: '本地决策模型推理服务启动器，为 Agent 插件提供快速的结构化判断能力。',
    meta: 'Go · GitHub',
    href: repoUrl('Laya-Go-Launcher'),
  },
  {
    name: 'spw-ramstream',
    description: 'Salt Player for Windows 的 WebDAV / SMB / HTTP(S) 流式播放插件，内置分块 LRU 内存缓存。',
    meta: 'Salt RAMStream · GitHub',
    href: repoUrl('spw-ramstream'),
  },
  {
    name: 'wordrec (词迹)',
    description: '轻量背单词平台，Go Gin + SQLite + React TypeScript。',
    meta: 'Go / TS · GitHub',
    href: repoUrl('wordrec'),
  },
  {
    name: 'typora-obsidian-callouts',
    description: '把 Obsidian 风格的 Callouts 语法与渲染带进 Typora。',
    meta: 'Typora Plugin · GitHub',
    href: repoUrl('typora-obsidian-callouts'),
  },
  {
    name: 'typora-canvas',
    description: '把 Obsidian 风格的画布体验带进 Typora。',
    meta: 'Typora Plugin · GitHub',
    href: repoUrl('typora-canvas'),
  },
  {
    name: 'dsh-bongo-whale',
    description: 'DeepSeek-Harness 生态下的小插件。',
    meta: 'TypeScript · GitHub',
    href: repoUrl('dsh-bongo-whale'),
  },
]

export const AGENT_PLUGIN_ROWS: readonly AgentPluginRow[] = [
  {
    capability: 'IDE Bridge',
    antigravity: { name: 'agy-ide-bridge', href: repoUrl('agy-ide-bridge') },
    codex: { name: 'codex-ide-bridge', href: repoUrl('codex-ide-bridge') },
    deepSeekHarness: { name: 'DSH-IDE-Bridge', href: repoUrl('DSH-IDE-Bridge') },
  },
  {
    capability: 'RTK Hooks',
    antigravity: { name: 'agy-rtk-hooks', href: repoUrl('agy-rtk-hooks') },
    codex: { name: 'codex-rtk-hooks', href: repoUrl('codex-rtk-hooks') },
    deepSeekHarness: { name: 'dsh-plugin-rtk-hooks', href: repoUrl('dsh-plugin-rtk-hooks') },
  },
  {
    capability: 'GeoGebra Pic',
    antigravity: { name: 'agy-geogebra-pic', href: repoUrl('agy-geogebra-pic') },
    codex: { name: 'codex-geogebra-pic', href: repoUrl('codex-geogebra-pic') },
    deepSeekHarness: { name: 'plugin-geogebra-pic', href: repoUrl('plugin-geogebra-pic') },
  },
  {
    capability: 'Falstad Circuit',
    antigravity: { name: 'agy-falstad-circuit', href: repoUrl('agy-falstad-circuit') },
    codex: { name: 'codex-falstad-circuit', href: repoUrl('codex-falstad-circuit') },
    deepSeekHarness: { name: 'falstad-circuit', href: repoUrl('falstad-circuit') },
  },
]
