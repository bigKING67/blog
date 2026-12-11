---
name: "FLUX 3.1 Video"
kind: model
summary: "Black Forest Labs 的多参考音视频生成及编辑模型，支持图像、视频和音频联合条件。"
firstSeen: 2026-12-11
updated: 2026-12-11
status: research
tags: ["video","generation","multimodal"]
officialUrl: "https://bfl.ai/blog/flux-3-1-video"
githubUrl: ""
paperUrl: ""
relevancePi67: 76
relevanceAios: 98
maturity: 78
related: ["seedance-2-5-flash","agent-controlled-visual-memory","flux-3-image-klein"]
timeline:
  - date: 2026-12-11
    title: "核验一手来源并纳入研究"
    summary: "12 月 9 日发布，提供 Fast 与 Quality API。官方引用 Design Arena 两个参考视频榜首，双图生成 5 秒 720p 视频耗时 28.1 秒；未独立复现。官方价格页显示截至 12 月 23 日限时五折，HD 参考生成 Fast/Quality 为 0.055/0.065 美元每输出秒。12 月 10 日厂商公告收购 mimic robotics；这是相邻物理 AI 战略进展，不证明视频模型具备可靠物理模拟能力。尚未核实本版本开放权重。"
    status: research
sources:
  - title: "官方发布"
    url: "https://bfl.ai/blog/flux-3-1-video"
    published: "2026-12-09"
  - title: "官方定价"
    url: "https://bfl.ai/pricing?category=flux+3+video"
  - title: "官方收购公告"
    url: "https://bfl.ai/blog/black-forest-labs-acquires-mimic-robotics"
    published: "2026-12-10"
---

## 工程判断

12 月 9 日发布，提供 Fast 与 Quality API。官方引用 Design Arena 两个参考视频榜首，双图生成 5 秒 720p 视频耗时 28.1 秒；未独立复现。官方价格页显示截至 12 月 23 日限时五折，HD 参考生成 Fast/Quality 为 0.055/0.065 美元每输出秒。12 月 10 日厂商公告收购 mimic robotics；这是相邻物理 AI 战略进展，不证明视频模型具备可靠物理模拟能力。尚未核实本版本开放权重。

参考角色、商品、运动及声音可在同一请求指定，有利于跨镜头复用。 成熟度 78/100 · research，为工程就绪判断，不代表独立性能认证。

## 研究启发

AIOS 可将其纳入多参考生成后端对照，分别评估商品保真、动作保持、音画同步、重试后单位合格镜头成本；pi-67 可借鉴异步任务及供应商适配接口。
