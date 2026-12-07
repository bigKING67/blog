---
name: "SOV-Omni-1-Mini"
kind: model
summary: "Salesforce 开放权重的语音理解与执行模型，31.4B 参数，直接接受音频并输出文本或工具调用。"
firstSeen: 2026-12-04
updated: 2026-12-04
status: research
tags: ["audio","voice-agent","tool-use","routing"]
officialUrl: "https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini"
githubUrl: ""
paperUrl: ""
relevancePi67: 90
relevanceAios: 81
maturity: 71
related: ["embeddinggemma-2"]
timeline:
  - date: 2026-12-03
    title: "公开发布或研究更新"
    summary: "Salesforce 开放权重的语音理解与执行模型，31.4B 参数，直接接受音频并输出文本或工具调用。 基于 Whisper large-v3-turbo 和 Gemma 4 31B，提供基于 EmbeddingGemma 2 音频向量的推理路由器及 VAD/TTS 示例。官方 BF16 权重 62.8GB，建议 80GB GPU。英语限定、轮次式而非全双工、不原生生成音频。Apache 2.0。"
    status: research
sources:
  - title: "Salesforce launch"
    url: "https://huggingface.co/blog/salesforce-sovereign-intelligence/sov-omni-1-mini"
    published: "2026-12-03"
  - title: "Model card and cookbook"
    url: "https://huggingface.co/salesforce-sovereign-intelligence/SOV-Omni-1-Mini"
    published: "2026-12-03"
---

## 工程判断

基于 Whisper large-v3-turbo 和 Gemma 4 31B，提供基于 EmbeddingGemma 2 音频向量的推理路由器及 VAD/TTS 示例。官方 BF16 权重 62.8GB，建议 80GB GPU。英语限定、轮次式而非全双工、不原生生成音频。Apache 2.0。 语音可直接成为受控业务工具执行的输入，而不仅是转写文本。 成熟度 71/100 表示工程评测就绪程度，不代表模型质量排名；作者实验未在本知识库独立复现。

## 下一步

pi-67 研究语音工具调用与动态推理路由；AIOS 可研究语音交互的权限和结果验证，不建议替换专用中文 ASR 或音频分析模块。
