---
name: "Grafana Gavel-1"
kind: model
summary: "用于 Agent 会话任务完成度判断的决策模型家族。"
firstSeen: 2026-12-12
updated: 2026-12-12
status: research
tags: ["decision-model","agent-evaluation","observability","open-weight"]
officialUrl: "https://grafana.com/blog/introducing-gavel-1/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 94
maturity: 74
related: ["perplexity-decider-v1-3","pi-67-evaluation","aios-decision-plane"]
timeline:
  - date: 2026-12-10
    title: "公开发布或论文提交"
    summary: "12 月 10 日发布。Flash 5B 和 Nano 2B 权重为 Apache 2.0，最大版本为 Grafana Cloud 私有预览。通过 LoRA 使用 81 项任务的 455 个合成会话训练，输出 fail、partial、pass 概率。作者 JudgeBench 有 94 项未训练任务和 538 个会话；Nano 放过 45% 的坏会话，不能用于单独放行。"
    status: research
sources:
  - title: "Grafana 发布文章"
    url: "https://grafana.com/blog/introducing-gavel-1/"
    published: "2026-12-10"
  - title: "Flash 模型卡"
    url: "https://huggingface.co/grafanalabs/gavel-1-flash"
  - title: "Nano 模型卡"
    url: "https://huggingface.co/grafanalabs/gavel-1-nano"
---

## 工程判断

12 月 10 日发布。Flash 5B 和 Nano 2B 权重为 Apache 2.0，最大版本为 Grafana Cloud 私有预览。通过 LoRA 使用 81 项任务的 455 个合成会话训练，输出 fail、partial、pass 概率。作者 JudgeBench 有 94 项未训练任务和 538 个会话；Nano 放过 45% 的坏会话，不能用于单独放行。

将业务质量与 HTTP 成功、延迟等运行指标区分，适合持续评测。 成熟度 74/100 · research，不代表独立性能认证。

## 研究启发

pi-67 与 AIOS 可将其作为低成本轨迹评分候选，结合确定性状态验收、独立抽样和阈值校准，不授予自动审批权限。
