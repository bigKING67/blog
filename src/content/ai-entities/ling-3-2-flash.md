---
name: "Ling-3.2-flash"
kind: model
summary: "inclusionAI 开放的 560B 总参数、25B 激活参数原生多模态 MoE，支持文本、图片和视频及 1M 上下文。"
firstSeen: 2026-12-08
updated: 2026-12-08
status: research
tags: ["model","moe","multimodal"]
officialUrl: "https://huggingface.co/inclusionAI/Ling-3.2-flash"
githubUrl: ""
paperUrl: ""
relevancePi67: 94
relevanceAios: 88
maturity: 76
related: ["ling-3-2-air"]
timeline:
  - date: 2026-12-08
    title: "核验一手来源并纳入研究"
    summary: "官方模型卡标记 MIT，FP8 文件目录约 575GB。作者报告 DeepSWE 72.1%，前代 59.7%；GDP.pdf 全通过率从 12.6% 到 24.8%。精确首发时间未核实，12 月 7 日公开报道后核验权重。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/inclusionAI/Ling-3.2-flash"
  - title: "官方权重目录"
    url: "https://huggingface.co/inclusionAI/Ling-3.2-flash/tree/main"
---

## 核心解读

inclusionAI 开放的 560B 总参数、25B 激活参数原生多模态 MoE，支持文本、图片和视频及 1M 上下文。

## 工程判断

76/100 · research。官方模型卡标记 MIT，FP8 文件目录约 575GB。作者报告 DeepSWE 72.1%，前代 59.7%；GDP.pdf 全通过率从 12.6% 到 24.8%。精确首发时间未核实，12 月 7 日公开报道后核验权重。 作者和厂商结果尚未独立复现。

## 研究启发

pi-67 可纳入远程 Coding Agent 评测；AIOS 可测复杂视频理解及结构化输出，不作为消费卡部署候选。
