---
name: "Sage-NCP-Preview-9B"
kind: model
summary: "InternLM 的 8.9B 文本模型家族，联合下一 Token 和四 Token 概念预测，公开 Instruct 与 Agent 等检查点。"
firstSeen: 2026-12-26
updated: 2026-12-26
status: research
tags: ["model","latent-space","long-context","agent"]
officialUrl: "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2609.10715"
relevancePi67: 96
relevanceAios: 82
maturity: 64
related: ["pi-67-local-agent","pi-67-context-engine","pi-67-evaluation"]
timeline:
  - date: 2026-12-26
    title: "核验近期公开模型家族"
    summary: "9 月 9 日方法论文，12 月 23 日后训练权重发布据媒体记录，精确提交日期未直接核实。Apache-2.0；8+16+8 层，概念层每四个 Token 处理一个位置，Agent/Instruct 支持 262144 Token。官方 Agent 卡的 H200 高吞吐对照引用 Base 而非 Agent；Agent 在 AutomationBench 15.17 对 Qwen3.5-9B 4.67，而 Terminal-Bench 16.46 对 30.38，结果有取舍。参考 Transformers 路径每步重算前缀，优化路径使用 LMDeploy。"
    status: research
sources:
  - title: "官方 Agent 模型卡"
    url: "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent"
  - title: "官方 Instruct 模型卡"
    url: "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct"
  - title: "原始方法论文"
    url: "https://arxiv.org/abs/2609.10715"
    published: "2026-09-09"
---

## 核心解读

9 月 9 日方法论文，12 月 23 日后训练权重发布据媒体记录，精确提交日期未直接核实。Apache-2.0；8+16+8 层，概念层每四个 Token 处理一个位置，Agent/Instruct 支持 262144 Token。官方 Agent 卡的 H200 高吞吐对照引用 Base 而非 Agent；Agent 在 AutomationBench 15.17 对 Qwen3.5-9B 4.67，而 Terminal-Bench 16.46 对 30.38，结果有取舍。参考 Transformers 路径每步重算前缀，优化路径使用 LMDeploy。

## 工程判断

64/100 · research。有公开实现或部署路径，具有实际试验价值。 尚未独立复现实验或完成业务验收。

## 研究行动

研究长上下文成本、工具调用成功率及本地部署可行性，不能将位置压缩等同于端到端提速；纯文本，不替代视觉模型。
