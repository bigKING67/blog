---
name: "Gemini DemoLab"
kind: project
summary: "Gemini 团队发布的实验性 Agent Skills 库，包含并行研究及前端设计技能。"
firstSeen: 2026-11-29
updated: 2026-11-29
status: research
tags: ["deep-research","agent-skills","context-engineering"]
officialUrl: ""
githubUrl: "https://github.com/google-gemini/demolab"
paperUrl: ""
relevancePi67: 96
relevanceAios: 86
maturity: 64
related: []
sources:
  - title: "Gemini DemoLab repository"
    url: "https://github.com/google-gemini/demolab"
  - title: "Deep Research SKILL.md"
    url: "https://github.com/google-gemini/demolab/blob/main/skills/deep-research/SKILL.md"
timeline:
  - date: 2026-11-29
    title: "核验 Deep Research 技能源码与仓库说明"
    summary: "Gemini 团队发布的实验性 Agent Skills 库，包含并行研究及前端设计技能。"
    status: research
---

## 当前关注点

研究技能要求先定范围，复杂任务分为 3–5 个互不重叠子问题，每个子任务约 8–12 次搜索或工具操作，核查原始来源，处理慢任务及未解决问题。README 声称超过 90% 的盲评偏好，但未独立复现；该仓库不是 Google 正式支持产品。

## 工程启发

pi-67 可研究跨宿主的研究工作流契约、任务预算、证据记录与停止条件；AIOS 可用于公开技术研究的实验评测。

成熟度 64/100，表示工程可评估程度，不是模型质量排名或生产采用结论。
