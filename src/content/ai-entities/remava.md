---
name: "ReMAVA — Reflective Dual-level Memory-augmented Agent"
kind: paper
summary: "将视频持久化时间索引与查询专属工作记忆分开，并按需回看原始音画。"
firstSeen: 2026-12-13
updated: 2026-12-13
status: watch
tags: ["video","memory","multimodal-rag","retrieval"]
officialUrl: "https://arxiv.org/abs/2612.10379"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.10379"
relevancePi67: 89
relevanceAios: 98
maturity: 37
related: ["revive-video-memory","video-relook","aios-video-rag","pi-67-context-memory"]
timeline:
  - date: 2026-12-07
    title: "公开进展核验"
    summary: "12 月 7 日论文，周末补录。离线记录器为视频片段生成带时间边界的文本记录，在线 Agent 利用查询工作记忆与局部音视频工具补充证据。作者表 6 中 ReMAVA 的 QA 准确率为 35.3%、每查询 30.8K 多模态 Token、205.4 秒；OmniAgent 为 25.2%、31.5K、109.9 秒。离线预处理成本未包含在在线数值中。尚未核实可运行代码、权重及许可。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.10379"
    published: "2026-12-07"
  - title: "论文全文"
    url: "https://arxiv.org/html/2612.10379"
---

## 工程判断

12 月 7 日论文，周末补录。离线记录器为视频片段生成带时间边界的文本记录，在线 Agent 利用查询工作记忆与局部音视频工具补充证据。作者表 6 中 ReMAVA 的 QA 准确率为 35.3%、每查询 30.8K 多模态 Token、205.4 秒；OmniAgent 为 25.2%、31.5K、109.9 秒。离线预处理成本未包含在在线数值中。尚未核实可运行代码、权重及许可。

复用预计算索引与主动证据回看，有助于减少重复编码，但当前研究在线延迟仍高。 工程成熟度 37/100 · watch，不代表独立性能认证。

## 研究启发

AIOS 可研究持久化事件索引与查询级证据缓存、局部复核及原始证据不可访问时的降级；pi-67 可借鉴长期记忆与任务工作记忆分离。
