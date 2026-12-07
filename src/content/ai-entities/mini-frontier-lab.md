---
name: "Mini-Frontier-Lab"
kind: project
summary: "Meta Research 开源的模型研发任务评测，包含 29 个独立任务和五阶段训练链。"
firstSeen: 2026-12-07
updated: 2026-12-07
status: research
tags: ["agent","evaluation","training"]
officialUrl: "https://mini-frontier-lab.ai/"
githubUrl: "https://github.com/facebookresearch/Mini-Frontier-Lab"
paperUrl: ""
relevancePi67: 98
relevanceAios: 92
maturity: 70
related: []
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "评测 Agent 是否能实际优化训练、数据、强化学习与推理工程，而非仅生成代码。仓库于 12 月 6 日创建，MIT 许可；多数核心任务需要八张 H100/H200，不能当作消费级 GPU 基准。未复现实验。"
    status: research
sources:
  - title: "Official repository"
    url: "https://github.com/facebookresearch/Mini-Frontier-Lab"
    published: "2026-12-06"
---

## 核心解读

使用 Harbor 任务与隔离沙箱，按固定计算和时间预算对照强参考配方。五阶段链由不同会话接续检查点及笔记。

## 工程判断

70/100，research。评测 Agent 是否能实际优化训练、数据、强化学习与推理工程，而非仅生成代码。仓库于 12 月 6 日创建，MIT 许可；多数核心任务需要八张 H100/H200，不能当作消费级 GPU 基准。未复现实验。

## 研究启发

pi-67 可借鉴任务定义、参考实现、隐藏验收和跨会话工件交接。AIOS 可建立小规模可验证的领域研发任务，先测质量与成本再允许自动优化。
