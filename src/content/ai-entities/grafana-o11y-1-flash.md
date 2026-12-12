---
name: "Grafana O11y-1 Flash"
kind: model
summary: "基于 Qwen3.8-27B 的可自托管可观测性专用模型。"
firstSeen: 2026-12-12
updated: 2026-12-12
status: research
tags: ["observability","agent","open-weight","tool-use"]
officialUrl: "https://grafana.com/blog/introducing-grafana-o11y-1-flash/"
githubUrl: ""
paperUrl: ""
relevancePi67: 92
relevanceAios: 88
maturity: 72
related: ["grafana-gavel-1","pi-67-runtime","aios-agent-platform"]
timeline:
  - date: 2026-12-10
    title: "公开发布或论文提交"
    summary: "12 月 10 日发布，官方确认 BF16 和 FP8 开放权重采用 Apache 2.0，面向 Grafana MCP 的指标查询、日志、仪表板和事件调查。厂商报告部分任务改善，但基座和微调模型使用不同推理供应商，尚未独立复现。"
    status: research
sources:
  - title: "Grafana 官方模型发布"
    url: "https://grafana.com/blog/introducing-grafana-o11y-1-flash/"
    published: "2026-12-10"
  - title: "官方产品公告"
    url: "https://grafana.com/whats-new/2026-12-10-introducing-grafana-o11y-1-flash--an-open-weight-model-for-observability/"
---

## 工程判断

12 月 10 日发布，官方确认 BF16 和 FP8 开放权重采用 Apache 2.0，面向 Grafana MCP 的指标查询、日志、仪表板和事件调查。厂商报告部分任务改善，但基座和微调模型使用不同推理供应商，尚未独立复现。

专用工具轨迹训练可以改善面向特定基础设施的 Agent 能力。 成熟度 72/100 · research，不代表独立性能认证。

## 研究启发

pi-67 与 AIOS 可研究只读遥测诊断及工具错误恢复；实际生产变更由单独授权和验证控制。
