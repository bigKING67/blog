---
name: "Google LiteRT-LM"
kind: framework
summary: "跨平台端侧模型推理运行时；12 月 4 日发布 Qwen4-35B-A3B 转换包与本地 Agent 接入指南。"
firstSeen: 2026-12-06
updated: 2026-12-06
status: research
tags: ["local-inference","agent","multimodal"]
officialUrl: "https://developers.google.com/edge/litert-lm"
githubUrl: "https://github.com/google-ai-edge/LiteRT-LM"
paperUrl: ""
relevancePi67: 96
relevanceAios: 87
maturity: 83
related: []
sources:
  - title: "LiteRT-LM source"
    url: "https://github.com/google-ai-edge/LiteRT-LM"
  - title: "Qwen 4 LiteRT-LM integration guide"
    url: "https://huggingface.co/blog/litert-community/qwen4-in-litertlm"
    published: "2026-12-04"
  - title: "Converted model card"
    url: "https://huggingface.co/litert-community/Qwen4-35B-A3B"
timeline:
  - date: 2026-12-04
    title: "Qwen4 首日适配"
    summary: "提供 Apache 2.0 转换模型及本地兼容接口；团队建议 Apple Silicon 36GB+、Windows/Linux GPU 24GB+。百万上下文结果为作者报告，未独立复现。"
    status: research
  - date: 2026-12-06
    title: "纳入 AI Radar"
    summary: "核验一手来源，按工程成熟度标准评估；未独立复现。"
    status: research
---

## 当前判断

成熟度 83：运行时已有公开实现、文档和可获取模型，足以进入严肃工程评测；新模型适配使用 nightly，尚未完成本地稳定性验证。指南验证文本、图片与工具调用，不据此认定原生视频 API 已完整支持。

pi-67 / AIOS 可测试本地模型服务适配、长上下文实际内存、工具调用及跨平台一致性，与 MLX、llama.cpp 等在同一任务预算下比较。
