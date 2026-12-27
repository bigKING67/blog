---
name: "Ling-3.3-flash"
kind: model
summary: "inclusionAI 的原生多模态 MoE 新版本，支持图文、视频和 1M 上下文，公开 MIT 权重。"
firstSeen: 2026-12-26
updated: 2026-12-26
status: research
tags: ["model","moe","multimodal","video"]
officialUrl: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
githubUrl: ""
paperUrl: ""
relevancePi67: 94
relevanceAios: 94
maturity: 76
related: ["ling-3-2-flash","pi-67-evaluation","aios-video-rag"]
timeline:
  - date: 2026-12-25
    title: "公开模型卡及推理方案"
    summary: "12 月 24 日上传权重、25 日更新模型卡。约 560B 总参数、25B 激活，72 层混合线性 MoE（63 KDA + 9 CSA）。官方卡报告 AutomationBench-AA 64.4→78.7，GDP.pdf 全通过率 24.8→38.0；未独立复现。SGLang 提供多 GPU 部署指引，未确认公开 API、价格、音频输入及业务质量。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
    published: "2026-12-25"
  - title: "权重提交记录"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash/commits/main"
  - title: "SGLang 部署指南"
    url: "https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash"
---

## 核心解读

12 月 24 日上传权重、25 日更新模型卡。约 560B 总参数、25B 激活，72 层混合线性 MoE（63 KDA + 9 CSA）。官方卡报告 AutomationBench-AA 64.4→78.7，GDP.pdf 全通过率 24.8→38.0；未独立复现。SGLang 提供多 GPU 部署指引，未确认公开 API、价格、音频输入及业务质量。

## 工程判断

76/100 · research。有公开实现或部署路径，具有实际试验价值。 尚未独立复现实验或完成业务验收。

## 研究行动

作为远程复杂视频理解及 Agent 评测候选，区分闭集判断与开放式描述；总权重规模不适合消费级单卡。
