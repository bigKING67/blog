---
name: "GigaChat 4 708B-A41B"
kind: model
summary: "Sber GigaChat 4 旗舰开放权重语言模型，708B 总参数、41B 活跃参数，MIT 许可。"
firstSeen: 2026-11-29
updated: 2026-11-29
status: research
tags: ["open-weights","moe","coding","long-context"]
officialUrl: "https://huggingface.co/ai-sage/GigaChat4-708B-A41B"
githubUrl: ""
paperUrl: ""
relevancePi67: 86
relevanceAios: 62
maturity: 73
related: []
sources:
  - title: "GigaChat 4 708B model card"
    url: "https://huggingface.co/ai-sage/GigaChat4-708B-A41B"
  - title: "GigaChat 4 37B model card"
    url: "https://huggingface.co/ai-sage/GigaChat4-37B-A4B"
timeline:
  - date: 2026-11-29
    title: "核验近期开放权重及模型许可、部署和评测说明"
    summary: "Sber GigaChat 4 旗舰开放权重语言模型，708B 总参数、41B 活跃参数，MIT 许可。"
    status: research
---

## 当前关注点

结合 DSA 与 Gated DeltaNet，支持约百万 token 上下文及两种推理模式。作者报告 SWE-bench Verified 80.89%、DeepSWE 35.40%，均为特定设置结果，非独立验证。FP8 官方部署示例使用 16 张 H100 80GB；37B-A4B 同系列权重使用个人非商业许可证，不应混同。

## 工程启发

pi-67 可在合规远程环境中纳入统一代码、工具和成本评测；AIOS 不应将其视为小型本地视频理解模型。

成熟度 73/100，表示工程可评估程度，不是模型质量排名或生产采用结论。
