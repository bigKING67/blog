---
name: "Nanbeige4.3-3B"
kind: model
summary: "采用循环 Transformer 与在线策略蒸馏的轻量文本 Agent 模型。"
firstSeen: 2026-12-10
updated: 2026-12-10
status: research
tags: ["local-model","agent","coding","distillation"]
officialUrl: "https://huggingface.co/Nanbeige/Nanbeige4.3-3B"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 88
maturity: 72
related: ["lfm3-model-family","harness-adapters-safe-rl"]
timeline:
  - date: 2026-12-10
    title: "一手来源核验并纳入研究"
    summary: "12 月 8–9 日公开进展；官方模型卡称非嵌入参数 3B，Hub 标注约 4B 完整参数，最大上下文 524288 Token，Apache 2.0。基于 Nanbeige4.2-3B，在 SFT 与 RL 间引入来自 33B 教师的 on-policy distillation。提供 GGUF 等量化权重与多种推理运行时说明。厂商跨 Harness 评测未独立复现，精确首发时刻未核实；512K 支持不保证低显存下可用。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/Nanbeige/Nanbeige4.3-3B"
  - title: "官方模型集合"
    url: "https://huggingface.co/collections/Nanbeige/nanbeige43-3b"
---

## 工程判断

12 月 8–9 日公开进展；官方模型卡称非嵌入参数 3B，Hub 标注约 4B 完整参数，最大上下文 524288 Token，Apache 2.0。基于 Nanbeige4.2-3B，在 SFT 与 RL 间引入来自 33B 教师的 on-policy distillation。提供 GGUF 等量化权重与多种推理运行时说明。厂商跨 Harness 评测未独立复现，精确首发时刻未核实；512K 支持不保证低显存下可用。

成熟度 72/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

在相同模型预算下测试工具调用、中文结构化输出、停止策略、延迟及跨宿主表现；优先用于文本决策，不把它视为视频理解模型。
