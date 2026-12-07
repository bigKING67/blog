---
name: "Inkling-2-Mini-pi-adapted"
kind: model
summary: "针对 Pi 高推理强度训练的 Inkling 2 Mini LoRA 检查点，主要改善时间预算内的执行效率。"
firstSeen: 2026-12-01
updated: 2026-12-01
status: research
tags: ["model","coding-agent","rl","lora","harness"]
officialUrl: "https://huggingface.co/harness-hub/Inkling-2-Mini-pi-adapted"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 78
maturity: 72
related: []
sources:
  - title: "发布方模型卡与配对实验"
    url: "https://huggingface.co/harness-hub/Inkling-2-Mini-pi-adapted"
  - title: "UltraTerminals 任务清单与许可"
    url: "https://huggingface.co/datasets/harness-hub/UltraTerminals"
timeline:
  - date: 2026-12-01
    title: "Pi 专用适配器公开"
    summary: "模型卡给出 Pi 高推理强度下的配对评测和执行轨迹；在一小时预算下平均成功率改善，四小时差异未达显著。此实体仅代表具体 LoRA 检查点，不重复基础模型或通用 Harness Adapters 项目。"
    status: research
---

## 当前关注点

可用于同模型同任务不同时间预算的效率评测。UltraTerminals 为混合许可任务库；并非每个任务均适合训练。应分离训练、评测与来源许可，并独立复测。

成熟度 72/100 为工程就绪度判断，非模型质量排名。
