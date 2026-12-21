---
name: "Gemini Helium"
kind: model
summary: "Google 面向高频 Agent 工作流及并行子任务的快速模型。"
firstSeen: 2026-12-21
updated: 2026-12-21
status: research
tags: ["coding","agent","model-routing","efficiency"]
officialUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
githubUrl: ""
paperUrl: ""
relevancePi67: 97
relevanceAios: 90
maturity: 84
related: ["gemini-4-hydrogen","gemini-4-neon","pi-67-evaluation","aios-decision-plane"]
timeline:
  - date: 2026-12-18
    title: "公开进展"
    summary: "官方公布 1M 上下文，每百万输入/输出 Token 分别 1.50/7.50 美元，API 和 AI Studio 开放。Google 内部报告默认推理档位可在达到 Hydrogen 顶级智能分数时少用超过 40% 输出 Token；中档内部编码成本估计降低 20–30%。不同评测协议及厂商报告均需复测，不能据此直接判断业务视频理解质量。"
    status: research
sources:
  - title: "Google official release"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
    published: "2026-12-18"
---

## 工程判断

官方公布 1M 上下文，每百万输入/输出 Token 分别 1.50/7.50 美元，API 和 AI Studio 开放。Google 内部报告默认推理档位可在达到 Hydrogen 顶级智能分数时少用超过 40% 输出 Token；中档内部编码成本估计降低 20–30%。不同评测协议及厂商报告均需复测，不能据此直接判断业务视频理解质量。

工程成熟度 84/100 · research，不代表独立性能认证。

## 研究启发

pi-67 可评测多推理档位与并行子任务；AIOS 可测试结构化提取和工具路由，先核验实际模态支持与计费。
