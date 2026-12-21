---
name: "GPT-Live-1.2"
kind: model
summary: "实时音视频交互模型，可同时感知音画和输出语音，并将复杂任务委托给后端。"
firstSeen: 2026-12-21
updated: 2026-12-21
status: research
tags: ["voice-agent","video","realtime","multimodal"]
officialUrl: "https://openai.com/index/introducing-gpt-live-1-2/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 90
maturity: 82
related: ["inkling-interaction","amphionlive","pi-67-runtime","aios-agent-workspace"]
timeline:
  - date: 2026-12-18
    title: "公开进展"
    summary: "12 月 18 日发布。官方 API 指南支持 WebRTC、WebSocket、后端 Responses 或客户端委托；speech_eagerness 控制回应时机，语音会话按时长计费，后端模型与工具另计。官方指出快速动作、小字和步骤完成判断仍可能出错。不是批量离线视频分析的直接替代，也未独立验证厂商评测。"
    status: research
sources:
  - title: "OpenAI release"
    url: "https://openai.com/index/introducing-gpt-live-1-2/"
    published: "2026-12-18"
  - title: "GPT-Live API guide"
    url: "https://developers.openai.com/api/docs/guides/live"
---

## 工程判断

12 月 18 日发布。官方 API 指南支持 WebRTC、WebSocket、后端 Responses 或客户端委托；speech_eagerness 控制回应时机，语音会话按时长计费，后端模型与工具另计。官方指出快速动作、小字和步骤完成判断仍可能出错。不是批量离线视频分析的直接替代，也未独立验证厂商评测。

工程成熟度 82/100 · research，不代表独立性能认证。

## 研究启发

pi-67 可评估客户端委托、打断和任务取消的独立状态；AIOS 可研究交互式视觉指导和人工辅助审片，独立核验最终操作。
