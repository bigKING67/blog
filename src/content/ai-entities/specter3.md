---
name: "Ai2 SPECTER3"
kind: model
summary: "用于科研文献及专利检索的领域专用嵌入模型系列。"
firstSeen: 2026-12-10
updated: 2026-12-10
status: research
tags: ["embedding","research","retrieval"]
officialUrl: "https://huggingface.co/blog/allenai/specter3"
githubUrl: "https://github.com/allenai/specter3"
paperUrl: ""
relevancePi67: 94
relevanceAios: 85
maturity: 76
related: ["embeddinggemma-2","dr-tulu2-4b"]
timeline:
  - date: 2026-12-10
    title: "一手来源核验并纳入研究"
    summary: "12 月 8 日发布四种模型，规模从 270M 到 4B，支持指令化检索、最长约 32K 文本及压缩感知训练。作者报告 base 在 48 个测试集上的 Recall@100 为 82.4%，SPECTER2 为 67.1%，Harrier-0.6B 为 79.6%。排名评测使用部分 LLM 标注负例，结果未独立复现。不是视频编码器。"
    status: research
sources:
  - title: "Ai2 发布文章"
    url: "https://huggingface.co/blog/allenai/specter3"
    published: "2026-12-08"
  - title: "官方训练与评测代码"
    url: "https://github.com/allenai/specter3"
---

## 工程判断

12 月 8 日发布四种模型，规模从 270M 到 4B，支持指令化检索、最长约 32K 文本及压缩感知训练。作者报告 base 在 48 个测试集上的 Recall@100 为 82.4%，SPECTER2 为 67.1%，Harrier-0.6B 为 79.6%。排名评测使用部分 LLM 标注负例，结果未独立复现。不是视频编码器。

成熟度 76/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

pi-67 可评估论文检索与研究证据发现；AIOS 可借鉴领域相关性训练、假负例过滤及向量压缩评测。不要将科研检索成绩直接外推到商品或视频检索。
