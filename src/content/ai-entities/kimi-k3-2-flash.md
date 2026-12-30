---
name: "Kimi K3.2 Flash"
kind: model
summary: "Moonshot 面向高频任务的多模态 Flash 模型，支持 1M 上下文及原生图片、视频输入；产品与 API 已推出，权重开放尚待核验。"
firstSeen: 2026-12-23
updated: 2026-12-30
status: research
tags: ["multimodal","agent","coding","video-understanding"]
officialUrl: "https://www.kimi.com/en/blog/kimi-k3-2-flash"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 97
maturity: 78
related: ["deepseek-v4-1-flash","gemini-helium","aios-video-rag","pi-67-evaluation"]
timeline:
  - date: 2026-12-22
    title: "12月22日发布产品版本"
    summary: "官方预告每百万输入/输出 Token 0.30/1.20 美元，缓存命中输入 0.006 美元。模型易过度解释、Max 档过度思考；API 与权重尚未公开。"
    status: research
  - date: 2026-12-30
    title: "核验 API 已开放"
    summary: "12 月 28 日开放消息；12 月 29 日官方价格页确认可用，官方 API 文档列出 kimi-k3.2-flash、视频文件上传、严格 JSON Schema 和五级推理强度。未实际调用，权重、音频理解及视频实际计费待核验。"
    status: research
sources:
  - title: "Moonshot AI: Meet Kimi K3.2 Flash"
    url: "https://www.kimi.com/en/blog/kimi-k3-2-flash"
    published: "2026-12-22"
  - title: "Kimi 官方 API 快速开始"
    url: "https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart"
  - title: "Kimi 官方价格与可用性"
    url: "https://www.kimi.ai/resources/kimi-k3-2-flash-pricing"
    published: "2026-12-29"
---

## 工程成熟度依据

78/100：已公开产品及开发者 API，可按官方契约开展集成测试；尚未验证权重及真实视频计费、中文任务质量和延迟，不代表生产就绪。研究低/高推理档位、视频结构化理解、单位合格任务成本及明确执行边界。

公开资料核验不等于独立复现；当前状态为 research，不代表生产采用。
