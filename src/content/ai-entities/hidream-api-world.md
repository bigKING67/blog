---
name: "HiDream-A1 / API World"
kind: project
summary: "将可执行的 Godot 世界状态与生成视频分离，以支持连续干预、物理与因果约束。"
firstSeen: 2026-12-16
updated: 2026-12-16
status: research
tags: ["video","world-model","simulation"]
officialUrl: "https://arxiv.org/abs/2612.22396"
githubUrl: "https://github.com/HiDream-ai/API-World"
paperUrl: "https://arxiv.org/abs/2612.22396"
relevancePi67: 82
relevanceAios: 98
maturity: 63
related: ["codev","previsworld","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "12 月 14 日论文将原生音画生成 HiDream-O1-Video 与可编程世界 HiDream-A1 分开。后者通过 Coding Agent 建立 Godot 4 场景、行为与状态，输出可恢复世界、语义轨迹及深度，交由条件视频模型渲染。API World Bench 含 38 类任务、1064 个 episode；作者表 4 中 A1 为 82.7，O1 为 62.4，Seedance 2.5 为 55.6，但不同系统输入及执行方式不同，非独立对照。源码及基准资产 MIT，SAM 3 和生成后端另有许可；尚未核实完整视频渲染权重。O1-Video-1.1 官方 API 文档支持 5–16 秒、多参考输入，不应与论文中的研究规格混淆。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.22396"
    published: "2026-12-14"
  - title: "官方源码与基准"
    url: "https://github.com/HiDream-ai/API-World"
  - title: "O1 官方 API 文档"
    url: "https://hiharness.ai/docs/hidream_o/video/introduction.html"
---

## 工程判断

12 月 14 日论文将原生音画生成 HiDream-O1-Video 与可编程世界 HiDream-A1 分开。后者通过 Coding Agent 建立 Godot 4 场景、行为与状态，输出可恢复世界、语义轨迹及深度，交由条件视频模型渲染。API World Bench 含 38 类任务、1064 个 episode；作者表 4 中 A1 为 82.7，O1 为 62.4，Seedance 2.5 为 55.6，但不同系统输入及执行方式不同，非独立对照。源码及基准资产 MIT，SAM 3 和生成后端另有许可；尚未核实完整视频渲染权重。O1-Video-1.1 官方 API 文档支持 5–16 秒、多参考输入，不应与论文中的研究规格混淆。

显式世界状态可以先验证再渲染，视频模型无需独自承担所有物理与跨镜头状态约束。 工程成熟度 63/100 · research，并非独立性能验证。

## 研究启发

AIOS 可研究可恢复场景、动作约束与局部重建；pi-67 可研究隔离的程序化场景执行。
