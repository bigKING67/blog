---
name: EmbeddingGemma 2
kind: model
summary: 轻量多模态 Embedding 候选，重点用于 AIOS 素材库、视频 RAG 与本地检索。
firstSeen: 2026-10-07
updated: 2026-12-09
status: test
tags: [embedding, multimodal, video-rag, local-model]
officialUrl: "https://deepmind.google/models/gemma/embeddinggemma/"
githubUrl: ""
paperUrl: ""
relevancePi67: 86
relevanceAios: 98
maturity: 80
related: [gemini-decision-1]
timeline:
  - date: 2026-10-07
    title: 首次进入 AI 简报 / 技术研究
    summary: 历史提及记录已从此前简报回填到 AI Radar；后续更新时应重新核验一手来源与成熟度。
    status: test
  - date: 2026-10-15
    title: 一手来源核验
    summary: 已通过官方产品页、官方文档或官方模型资料确认该实体真实存在，并补充长期可追溯来源。
    status: test
  - date: 2026-12-09
    title: "端侧结构化决策与视频动作重排"
    summary: "12 月 8 日 Google 发布端侧 Decisions：MediaPipe Decision Maker 支持 EmbeddingGemma 2 等模型；可缓存选项，对已有视频向量进行动作排序。Android ML Kit Decisions API 为 Alpha；官方性能不代表目标设备实测。"
    status: test
sources:
  - title: "EmbeddingGemma 2 Developer Guide"
    url: "https://developers.googleblog.com/embeddinggemma-2-the-developer-guide/"
  - title: "Google DeepMind EmbeddingGemma"
    url: "https://deepmind.google/models/gemma/embeddinggemma/"
  - title: "Google AI Edge with EmbeddingGemma 2"
    url: "https://developers.googleblog.com/google-ai-edge-with-embeddinggemma-2/"
  - title: "Google AI Edge: On-device structured decisions"
    url: "https://developers.googleblog.com/on-device-structured-decisions-in-google-ai-edge-gallery/"
    published: "2026-12-08"
---

## 历史导入说明

这是从此前 AI 深度简报中回填的历史实体。当前条目先保存“曾被关注以及为什么被关注”的事实，不把旧简报中的所有技术细节直接视为永久有效结论。

后续每日 Intelligence Pipeline 再遇到该实体时，应优先补充一手来源、更新成熟度、状态和时间线，而不是重复创建新条目。

## 当前关注点

轻量多模态 Embedding 候选，重点用于 AIOS 素材库、视频 RAG 与本地检索。

## 2026-12-09 研究更新

12 月 8 日 Google 发布端侧 Decisions：MediaPipe Decision Maker 支持 EmbeddingGemma 2 等模型；可缓存选项，对已有视频向量进行动作排序。Android ML Kit Decisions API 为 Alpha；官方性能不代表目标设备实测。 成熟度保留 80/100；新端侧接口需独立验证准确率、校准、延迟及模型兼容性。现有 test 状态不代表新功能已经实测。
