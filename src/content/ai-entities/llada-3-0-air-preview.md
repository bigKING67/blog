---
name: "LLaDA3.0-Air-Preview"
kind: model
summary: "基于 Ling-3.2-Air 的视觉语言模型，结合块扩散草拟和自回归验证。"
firstSeen: 2026-12-31
updated: 2026-12-31
status: research
tags: ["diffusion","inference","multimodal","agent"]
officialUrl: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 86
maturity: 67
related: ["ling-3-2-air","pi-67-runtime","pi-67-evaluation"]
timeline:
  - date: 2026-12-31
    title: "12 月 30 日发布报道，31 日核验模型卡"
    summary: "官方模型卡标注 MIT 权重许可及 SGLang 路径，底座为 124B-A5.5B；同一 BF16 模型的 Self-Spec 与 AR 对比报告通用任务 3.27 倍、Agent 模型步骤平均 2.44 倍、视觉语言任务 2.58 倍提速。质量与速度分别测量；未核实实际权重分片下载、API 或完整端到端 Agent 耗时。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview"
---

## 工程判断

官方模型卡标注 MIT 权重许可及 SGLang 路径，底座为 124B-A5.5B；同一 BF16 模型的 Self-Spec 与 AR 对比报告通用任务 3.27 倍、Agent 模型步骤平均 2.44 倍、视觉语言任务 2.58 倍提速。质量与速度分别测量；未核实实际权重分片下载、API 或完整端到端 Agent 耗时。

成熟度 67/100 · research，非独立性能认证。

## 研究启发

研究解码加速和工具耗时分账，保持模型运行时可替换。
