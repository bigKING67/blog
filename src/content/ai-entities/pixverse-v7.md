---
name: "PixVerse V7 / PixVerse-Omni"
kind: model
summary: "统一音视频生成与编辑架构，结合稀疏注意力、MoE 与低精度推理，支持多参考及多镜头生成。90 秒 2K 是研发能力，尚非普遍可用产品功能。"
firstSeen: 2026-12-22
updated: 2026-12-22
status: research
tags: ["video-generation","multimodal","audio","creative"]
officialUrl: "https://arxiv.org/abs/2612.25958"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.25958"
relevancePi67: 67
relevanceAios: 98
maturity: 75
related: ["kling-4-5-preview","meta-muse-video-2","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-18
    title: "V7 架构技术说明与长视频能力边界"
    summary: "12 月 16 日原始论文；12 月 18 日官方说明称当前有 60 秒 Beta，90 秒 2K 待后续开放。作者报告相比全精度服务计算约减少 60%，非 API 价格降幅；未独立复现。"
    status: research
sources:
  - title: "PixVerse technical report"
    url: "https://arxiv.org/abs/2612.25958"
    published: "2026-12-16"
  - title: "PixVerse architecture article"
    url: "https://pixverse.ai/en/blog/inside-pixverse-v7-architecture-ai-video-generation"
    published: "2026-12-18"
  - title: "PixVerse release"
    url: "https://pixverse.ai/en/blog/pixverse-unveils-v7"
---

## 工程判断与研究方向

测试多参考约束、跨镜头一致性、物理合理性及单位合格工件成本。官方 V-Pitfalls 300 个样本、15 类，由模型打分；外部榜单原始结果未独立读取。API 可用性、价格、授权和开放权重仍需核验。75/100 代表可评测产品及直接技术材料。
