---
name: "OpenAI Agents SDK"
kind: framework
summary: "OpenAI Python Agents SDK，包含 0.x 运行时及嵌入 Codex Agent loop 的 v1 预览路线。"
firstSeen: 2026-12-07
updated: 2026-12-27
status: research
tags: ["agent","runtime","codex","sdk"]
officialUrl: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4"
githubUrl: "https://github.com/openai/openai-agents-python"
paperUrl: ""
relevancePi67: 98
relevanceAios: 90
maturity: 72
related: ["pi-67-runtime","pi-67-context-engine","aios-agent-platform"]
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "官方提供多平台编译 wheel，支持跨 worker 恢复；仍为 alpha，接口有破坏性变化，不能认定生产稳定或任意模型可用。"
    status: research
  - date: 2026-12-27
    title: "Python SDK 0.30.0 版本进展"
    summary: "12 月 24 日版本修复恢复时待交接输入与压缩状态问题；官方当前文档说明 RunInputQueue 支持追加与可安全重放时的纠偏，进程本地队列不随 RunState 保存。0.x 与 v1 alpha 路线分开看待。"
    status: research
sources:
  - title: "v1.0.0-alpha.3 release"
    url: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.3"
    published: "2026-12-02"
  - title: "v1.0.0-alpha.4 release"
    url: "https://github.com/openai/openai-agents-python/releases/tag/v1.0.0-alpha.4"
    published: "2026-12-04"
  - title: "v0.30.0 release"
    url: "https://github.com/openai/openai-agents-python/releases/tag/v0.30.0"
    published: "2026-12-24"
  - title: "官方 RunConfig 文档"
    url: "https://openai.github.io/openai-agents-python/ref/run_config/"
---

## 核心解读

alpha.4 增加最终输出 JSON Schema 校验、工具策略、MCP、A2A、Redis checkpoint 与 OpenTelemetry；自定义 instructions 默认替换 Codex 基础提示词。

## 工程判断

72/100，research。官方提供多平台编译 wheel，支持跨 worker 恢复；仍为 alpha，接口有破坏性变化，不能认定生产稳定或任意模型可用。

## 研究启发

pi-67 可研究可嵌入运行时、会话检查点、权限接口和跨宿主适配；AIOS 可参考可恢复的任务执行，但不应将业务状态和数据模型绑定单一 SDK。

## 2026-12-27 补充

0.x SDK 现有运行中输入队列值得研究；已接受工具调用可能继续执行，不能安全重放时仅排队，未消费消息需另行持久化。保留成熟度 72，不将 0.x 的能力误归入 Codex v1 alpha。
