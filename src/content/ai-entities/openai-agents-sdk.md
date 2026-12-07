---
name: "OpenAI Agents SDK"
kind: framework
summary: "OpenAI Agents SDK v1 预览将 Codex CLI 的 Agent loop 嵌入 Python 进程，应用控制工具、权限和存储。"
firstSeen: 2026-12-07
updated: 2026-12-07
status: research
tags: ["agent","runtime","codex","sdk"]
officialUrl: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4"
githubUrl: "https://github.com/openai/openai-agents-python"
paperUrl: ""
relevancePi67: 98
relevanceAios: 90
maturity: 72
related: []
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "官方提供多平台编译 wheel，支持跨 worker 恢复；仍为 alpha，接口有破坏性变化，不能认定生产稳定或任意模型可用。"
    status: research
sources:
  - title: "v1.0.0-alpha.3 release"
    url: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3"
    published: "2026-12-02"
  - title: "v1.0.0-alpha.4 release"
    url: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4"
    published: "2026-12-04"
---

## 核心解读

alpha.4 增加最终输出 JSON Schema 校验、工具策略、MCP、A2A、Redis checkpoint 与 OpenTelemetry；自定义 instructions 默认替换 Codex 基础提示词。

## 工程判断

72/100，research。官方提供多平台编译 wheel，支持跨 worker 恢复；仍为 alpha，接口有破坏性变化，不能认定生产稳定或任意模型可用。

## 研究启发

pi-67 可研究可嵌入运行时、会话检查点、权限接口和跨宿主适配；AIOS 可参考可恢复的任务执行，但不应将业务状态和数据模型绑定单一 SDK。
