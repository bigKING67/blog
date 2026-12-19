---
name: "Qwen4-35B-A3B Pi Harness Adapter"
kind: model
summary: "Hugging Face 在 Pi 中训练的多推理强度共用 LoRA，旨在降低完成编程任务的输出 Token 与工具调用。"
firstSeen: 2026-12-19
updated: 2026-12-19
status: research
tags: ["harness","lora","reinforcement-learning","coding"]
officialUrl: "https://huggingface.co/blog/qwen4-harness-adapters"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 82
maturity: 71
related: ["qwen4-35b-a3b","harness-adapters-qwen38-27b","pi-coding-agent","oppi","pi-67-evaluation"]
timeline:
  - date: 2026-12-18
    title: "公开发布及一手资料核验"
    summary: "以 AsyncGRPO 在 low/high/xhigh 三档训练，分别计算损失再取平均。作者选用 step 140，六种基准与强度组合平均解决率变化 −0.4 个百分点、每次成功尝试输出 Token 约 −19%；同档配对成功任务在 Terminal-Bench 2.1 节省 9–11%，SWE-bench Pro Hard 节省 19–33%。部分任务有公开答案查找行为，作者称剔除后变化不到 1 个百分点。模型卡标注 Apache 2.0，已有 LoRA 与合并 GGUF；未独立复现。"
    status: research
sources:
  - title: "Hugging Face 原始工程报告"
    url: "https://huggingface.co/blog/qwen4-harness-adapters"
  - title: "官方适配器模型卡"
    url: "https://huggingface.co/harness-hub/Qwen4-35B-A3B-pi-adapted"
---

## 工程判断

以 AsyncGRPO 在 low/high/xhigh 三档训练，分别计算损失再取平均。作者选用 step 140，六种基准与强度组合平均解决率变化 −0.4 个百分点、每次成功尝试输出 Token 约 −19%；同档配对成功任务在 Terminal-Bench 2.1 节省 9–11%，SWE-bench Pro Hard 节省 19–33%。部分任务有公开答案查找行为，作者称剔除后变化不到 1 个百分点。模型卡标注 Apache 2.0，已有 LoRA 与合并 GGUF；未独立复现。

成熟度 71/100 · research：存在直接发布材料及可实际评测的工件或服务，尚未完成独立生产验收。

## 研究启发

在未参与训练的任务中比较不同推理档位、总费用、超时、工具错误和成功率；与 Harness 层优化分开做消融。
