---
name: "MS-SWIFT"
kind: framework
summary: "ModelScope 开源训练框架，5.0 开发线统一训练接口、外部 Harness 强化学习及异步采样。"
firstSeen: 2026-12-28
updated: 2026-12-28
status: research
tags: ["fine-tuning","multimodal","agent","rlvr"]
officialUrl: "https://github.com/modelscope/ms-swift"
githubUrl: "https://github.com/modelscope/ms-swift"
paperUrl: ""
relevancePi67: 97
relevanceAios: 96
maturity: 76
related: ["pi-67-evaluation","aios-video-rag","harness-adapters-qwen38-27b"]
timeline:
  - date: 2026-12-09
    title: "5.0 开发线发布"
    summary: "统一 Transformers/Megatron 及本地/Ray/远程接口，支持 Agentic RL、TrainBench；官方仍推荐既有脚本使用稳定 v4，v5 示例不全经过端到端验证。"
    status: research
sources:
  - title: "官方仓库与许可证"
    url: "https://github.com/modelscope/ms-swift"
  - title: "12 月 21 日技术说明"
    url: "https://huggingface.co/blog/tastelikefeet/ms-swift-50-a-training-framework-for-speed-and-age"
---

## 工程判断

12 月 21 日技术说明补录。支持监督微调、LoRA、可验证强化学习等，采样与训练解耦，保留采样 Token 和 logprob。Apache-2.0 框架不替代模型和数据的独立许可。成熟度 76：成熟项目的开发中版本，需固定版本验证模型兼容、成本和训练稳定性。
