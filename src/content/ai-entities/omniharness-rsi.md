---
name: "OmniHarness-RSI"
kind: paper
summary: "保持基础模型权重不变，通过模态感知的失败归因与代码修改优化全模态理解 Harness。"
firstSeen: 2026-11-29
updated: 2026-11-29
status: watch
tags: ["multimodal","video-understanding","harness-evolution"]
officialUrl: ""
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2611.32951"
relevancePi67: 86
relevanceAios: 98
maturity: 37
related: []
sources:
  - title: "OmniHarness-RSI paper"
    url: "https://arxiv.org/abs/2611.32951"
    published: "2026-11-24"
timeline:
  - date: 2026-11-24
    title: "arXiv v1 提交"
    summary: "保持基础模型权重不变，通过模态感知的失败归因与代码修改优化全模态理解 Harness。"
    status: watch
---

## 当前关注点

将可编辑策略分为模态路由与协作、证据定位、专用感知。作者报告 WorldSense、Daily-Omni、OmniVideoBench 留出测试相对初始分解式 Harness 提升 8.86、8.13、6.23 个百分点，未独立复现；尚未核实公开完整实现。

## 工程启发

AIOS 可研究分模态失败归因、证据时间对齐和离线回归选择；pi-67 可将执行轨迹与候选策略评估统一。

成熟度 37/100，表示工程可评估程度，不是模型质量排名或生产采用结论。
