---
name: "Agentic Geometric Perception"
kind: paper
summary: "NVIDIA 等研究者让 Coding Agent 针对单个视觉样本组合几何工具、执行程序并验证中间结果。"
firstSeen: 2026-12-07
updated: 2026-12-07
status: watch
tags: ["vision","geometry","agent","video"]
officialUrl: "https://agentic-geometric-perception.github.io/"
githubUrl: "https://github.com/NVlabs/SpatialClaw/tree/main/agentic_geometric_perception"
paperUrl: "https://arxiv.org/abs/2612.06322"
relevancePi67: 86
relevanceAios: 96
maturity: 38
related: []
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "作者报告 GPT-6 Astra 在 16 个设置中 15 个超越最强既有方法，涵盖 12 类任务；单样本需数分钟至数十分钟，视频预算可达 90 分钟，实验使用 H100。公开子目录只有 README 与复现说明，完整实现未核实。"
    status: watch
sources:
  - title: "Original paper"
    url: "https://arxiv.org/abs/2612.06322"
    published: "2026-12-03"
  - title: "Project README and reproduction specification"
    url: "https://github.com/NVlabs/SpatialClaw/tree/main/agentic_geometric_perception"
---

## 核心解读

在隔离容器中使用既有深度、跟踪、相机标定和几何模型；按输入动态决定程序而非固定流程。

## 工程判断

38/100，watch。作者报告 GPT-6 Astra 在 16 个设置中 15 个超越最强既有方法，涵盖 12 类任务；单样本需数分钟至数十分钟，视频预算可达 90 分钟，实验使用 H100。公开子目录只有 README 与复现说明，完整实现未核实。

## 研究启发

AIOS 可把该方法用作困难样本离线分析、伪标签生成及固定感知管线的优化参考，而不是所有视频的实时默认流程。
