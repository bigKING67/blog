---
name: "PrevisWorld"
kind: research
summary: "通过三层可编辑 Blender 预演代理评测视频生成的空间、动作、结构控制与成品质量。"
firstSeen: 2026-12-06
updated: 2026-12-06
status: research
tags: ["video-generation","3d","evaluation"]
officialUrl: ""
githubUrl: "https://github.com/PrevisWorld/PrevisWorld"
paperUrl: "https://arxiv.org/abs/2612.02018"
relevancePi67: 80
relevanceAios: 98
maturity: 62
related: ["hyperframes"]
sources:
  - title: "PrevisWorld paper"
    url: "https://arxiv.org/abs/2612.02018"
    published: "2026-12-01"
  - title: "PrevisWorld repository and dataset license"
    url: "https://github.com/PrevisWorld/PrevisWorld"
timeline:
  - date: 2026-12-01
    title: "发布多级 3D 预演基准论文"
    summary: "205 个创作任务、三种代理层级形成 615 个任务定义；公开评测实现。数据集为 CC BY-NC 4.0，不授予原始视频衍生授权。"
    status: research
  - date: 2026-12-06
    title: "纳入 AI Radar"
    summary: "核验一手来源，按工程成熟度标准评估；未独立复现。"
    status: research
---

## 当前判断

成熟度 62：论文、任务定义和评测实现可获取，但数据限非商业学术研究和评测，代码授权需单独核验，端到端结果未复现。

AIOS 可借鉴低精度空间布局、关节动作、局部几何三种代理表示，以及上游代理正确性与下游视频保真分离的评测方案。优先使用自行授权素材与自建评测，避免把原始公开视频视为可自由商用。
