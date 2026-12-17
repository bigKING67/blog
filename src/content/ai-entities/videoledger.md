---
name: "VideoLedger"
kind: paper
summary: "免额外训练的长时视频记忆框架，以时间戳文本索引导航，必要时回看原始视频。"
firstSeen: 2026-12-17
updated: 2026-12-17
status: research
tags: ["video-understanding","memory","retrieval"]
officialUrl: "https://code-kunkun.github.io/VideoLedger/"
githubUrl: "https://github.com/Code-kunkun/VideoLedger"
paperUrl: "https://arxiv.org/abs/2612.22519"
relevancePi67: 92
relevanceAios: 98
maturity: 61
related: ["remava","revive-video-memory","aios-video-rag","pi-67-context-engine"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "12 月 14 日预印本提出将新增片段的视觉描述和语音转写写入 Markdown 时间轴，通过文件查找与局部读取定位候选，再回看原片段。作者在十个视频问答基准上实验；Gemini-3.1-Pro 在 EgoLifeQA 由 46.6 到 79.6，VideoOdyssey-AV 由 53.8 到 76.1，后者平均延迟由 109.7 到 65.2 秒。数字为作者实验且非完整入库成本。公开评测源码、数据快照和运行说明；快照不含视频，源码许可未核实。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.22519"
    published: "2026-12-14"
  - title: "作者项目页"
    url: "https://code-kunkun.github.io/VideoLedger/"
  - title: "公开评测源码"
    url: "https://github.com/Code-kunkun/VideoLedger"
---

## 工程判断

12 月 14 日预印本提出将新增片段的视觉描述和语音转写写入 Markdown 时间轴，通过文件查找与局部读取定位候选，再回看原片段。作者在十个视频问答基准上实验；Gemini-3.1-Pro 在 EgoLifeQA 由 46.6 到 79.6，VideoOdyssey-AV 由 53.8 到 76.1，后者平均延迟由 109.7 到 65.2 秒。数字为作者实验且非完整入库成本。公开评测源码、数据快照和运行说明；快照不含视频，源码许可未核实。

把持久化知识与活跃上下文分开，支持上下文压缩后继续检索，且保留回到原始证据的路径。 工程成熟度 61/100 · research，未完成独立部署验证。

## 研究启发

研究视频时间轴索引、按需证据复核和文本/向量混合召回；若原视频无法获取，应标记证据不可复核。先核查许可和数据权利。
