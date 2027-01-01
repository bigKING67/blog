---
name: "River-1-Base"
kind: model
summary: "River AI 的 2.66T 开放权重 MoE 基础模型，标称每 token 激活 52.8B，原生 1M 上下文。"
firstSeen: 2027-01-01
updated: 2027-01-01
status: research
tags: ["open-weight","moe","pretraining","long-context"]
officialUrl: "https://river.ai/river-1-base"
githubUrl: ""
paperUrl: ""
relevancePi67: 84
relevanceAios: 80
maturity: 62
related: ["deepseek-v4-1-flash","pi-67-evaluation"]
timeline:
  - date: 2027-01-01
    title: "12 月 31 日官方发布基础检查点"
    summary: "作者报告四人团队约 60 天完成开发与训练、57% MFU；权重为 base 而非聊天/工具调用模型。River Open Model License 对分发衍生模型的命名有要求。"
    status: research
sources:
  - title: "官方发布"
    url: "https://river.ai/river-1-base"
  - title: "官方权重与模型卡"
    url: "https://huggingface.co/riverai-org/River-1-Base"
---

## 工程判断与研究方向

62/100：官方模型卡与公开权重路径可查；约 5.32TB 的理想 BF16 权重规模限制独立复现，后训练、部署、许可证全文及任务表现待验证。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
