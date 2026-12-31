---
name: "FlashLVSM"
kind: paper
summary: "通过分组场景编码、检索、token 裁剪及混合精度降低新视角渲染开销。"
firstSeen: 2026-12-31
updated: 2026-12-31
status: research
tags: ["3d","vision","view-synthesis","retrieval"]
officialUrl: "https://arxiv.org/abs/2612.46632"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.46632"
relevancePi67: 67
relevanceAios: 90
maturity: 48
related: ["apple-flito","aios-visual-memory","aios-creative-engine"]
timeline:
  - date: 2026-12-31
    title: "12 月 29 日提交预印本"
    summary: "作者在 RTX 5090、DL3DV 140 个场景上报告 256×256 为 188 FPS、512×512 为 78 FPS，32 至 256 输入视图的渲染速度保持稳定；场景编码耗时与缓存大小仍随视图数增加。项目页提供代码链接，未审计代码、权重及许可证。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.46632"
    published: "2026-12-29"
  - title: "作者项目页"
    url: "https://younggeun-l.github.io/flashlvsm/"
---

## 工程判断

作者在 RTX 5090、DL3DV 140 个场景上报告 256×256 为 188 FPS、512×512 为 78 FPS，32 至 256 输入视图的渲染速度保持稳定；场景编码耗时与缓存大小仍随视图数增加。项目页提供代码链接，未审计代码、权重及许可证。

成熟度 48/100 · research，非独立性能认证。

## 研究启发

研究多视角资产索引、局部证据检索与预演；不能将新视角合成视作精确商品几何重建。
