---
name: "IBM Granite Switch 4.1"
kind: model
summary: "模块化 Granite Switch 模型系列，4.1.2 更新决策适配器与可供其他模型调用的代理辅助能力。"
firstSeen: 2026-12-18
updated: 2026-12-18
status: research
tags: ["decision-model","adapter","routing","agent","mcp"]
officialUrl: "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 98
maturity: 76
related: ["gemini-decision-2","nemotron-3-5-decision","aios-decision-plane","pi-67-evaluation"]
timeline:
  - date: 2026-12-17
    title: "公开材料核验"
    summary: "10 月已有 4.1.0 和 4.1.1，本期为 12 月 17 日 4.1.2 进展。IBM 报告 Jev Decision Index 的 8B LoRA 从 48.2 到 64.4、30B 从 53.8 到 67.6；支持 vLLM /v1/systemone 与 aLoRA 缓存复用。AskIBM 实验室测试三适配器一轮中位 3.65 秒，对照原路由调用 8.5 秒；1000 个未见实际轮次路由与 Claude 一致率 85%，不是客观正确率。MCP 示例包含澄清、可回答性、幻觉检查、引用生成，公开访问条件仍需核查。"
    status: research
sources:
  - title: "IBM 原始发布"
    url: "https://huggingface.co/blog/ibm-granite/granite-switch-4-1-2"
    published: "2026-12-17"
  - title: "官方 8B 模型卡"
    url: "https://huggingface.co/ibm-granite/granite-switch-4.1-8b"
  - title: "官方 30B 模型卡"
    url: "https://huggingface.co/ibm-granite/granite-switch-4.1-30b"
---

## 核心解读

10 月已有 4.1.0 和 4.1.1，本期为 12 月 17 日 4.1.2 进展。IBM 报告 Jev Decision Index 的 8B LoRA 从 48.2 到 64.4、30B 从 53.8 到 67.6；支持 vLLM /v1/systemone 与 aLoRA 缓存复用。AskIBM 实验室测试三适配器一轮中位 3.65 秒，对照原路由调用 8.5 秒；1000 个未见实际轮次路由与 Claude 一致率 85%，不是客观正确率。MCP 示例包含澄清、可回答性、幻觉检查、引用生成，公开访问条件仍需核查。

把常见结构化判断作为可组合小模型能力，降低大型模型固定调用开销。

## 工程判断

76/100 · research：有直接发布和模型卡、适配器机制与厂商场景实验，尚无自身独立验证。 厂商和作者实验非独立验证。

## 研究行动

对路由、证据充足性、内容分类及置信度校准进行本地/云端对照；不能将模型 guardrail 替代独立权限控制。
