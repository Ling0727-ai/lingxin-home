import { SITE_LINKS } from '../config/site'

export interface ActionLink {
  readonly label: string
  readonly href: string
  readonly primary?: boolean
}

export interface ProfileSummary {
  readonly badge: string
  readonly heading: string
  readonly bio: string
  readonly motto: string
  readonly quickLinks: readonly ActionLink[]
}

export interface FeaturedProduct {
  readonly name: string
  readonly badges: readonly { readonly label: string; readonly tone: 'default' | 'steam' | 'hf' }[]
  readonly summary: string
  readonly actions: readonly ActionLink[]
}

export const PROFILE_SUMMARY: ProfileSummary = {
  badge: 'lingxin · Ling0727-ai',
  heading: "Hi, I'm lingxin ฅ^•ﻌ•^ฅ",
  bio: 'Building local AI apps, agent plugins, and cozy dev utilities. 折腾 Go / Python / TypeScript / AI 工具链，偏好轻量、本地化、开箱即用的工具。',
  motto: '写点能跑的工具，顺便摸会儿鱼 (=^･ω･^=)',
  quickLinks: [
    { label: 'QualityScaler-Go 官网', href: SITE_LINKS.qualityScalerSite, primary: true },
    { label: 'Steam 正式版', href: SITE_LINKS.qualityScalerSteam },
    { label: 'Hugging Face 模型', href: SITE_LINKS.qualityScalerModels },
    { label: 'GitHub 主页', href: SITE_LINKS.github },
  ],
}

export const FEATURED_PRODUCT: FeaturedProduct = {
  name: 'QualityScaler-Go',
  badges: [
    { label: 'Steam 已上架', tone: 'steam' },
    { label: 'HF 模型仓库', tone: 'hf' },
    { label: 'Windows 本地 AI', tone: 'default' },
  ],
  summary:
    'Windows 本地 AI 图片放大与视频超分软件，支持 Real-ESRGAN / BSRGAN / Real-CUGAN、人脸修复、降噪、去模糊与批量处理，提供 ONNX CPU / CUDA / DirectML 与 TensorRT 加速版本。Steam 正式版处理结果无盲水印，GitHub Releases 提供免费试用版。',
  actions: [
    { label: '中文官网', href: SITE_LINKS.qualityScalerSite, primary: true },
    { label: 'English', href: SITE_LINKS.qualityScalerEn },
    { label: '用户手册', href: SITE_LINKS.qualityScalerDoc },
    { label: '在 Steam 查看', href: SITE_LINKS.qualityScalerSteam },
    { label: '模型权重 (Hugging Face)', href: SITE_LINKS.qualityScalerModels },
    { label: '免费试用版下载', href: SITE_LINKS.qualityScalerReleases },
  ],
}
