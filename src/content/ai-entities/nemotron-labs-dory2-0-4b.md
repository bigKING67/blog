---
name: "NVIDIA Nemotron-Labs Dory2.0 4B"
kind: model
summary: "4B 循环混合语言模型，通过每请求一至四次共享层迭代调节推理计算预算。"
firstSeen: 2026-12-27
updated: 2026-12-27
status: research
tags: ["model","inference","latent-space","local-agent"]
officialUrl: "https://research.nvidia.com/labs/nemotron/dory2.0/"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 81
maturity: 66
related: ["pi-67-local-agent","pi-67-evaluation","sage-ncp-preview-9b"]
timeline:
  - date: 2026-12-27
    title: "补录 12 月 22 日公开模型"
    summary: "官方发布 BF16、NVFP4、GGUF 权重，支持 256K 上下文；共享层可执行一至四轮，作者报告 AIME25 74.8→94.6、SWE-bench Verified 47.1→65.5，四轮输出 Token 减少 44%。未独立复现，英语为模型卡所列语言；OpenMDW-1.1 许可须审查。"
    status: research
sources:
  - title: "NVIDIA 原始技术报告"
    url: "https://research.nvidia.com/labs/nemotron/dory2.0/"
    published: "2026-12-22"
  - title: "官方 GGUF 模型卡"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-GGUF"
    published: "2026-12-22"
---

## 工程判断

66/100 · research。公开权重和推理路径允许实际试验，但循环增加每 Token 计算量，具体硬件、运行时及长上下文开销未独立测试。官方报告两轮在 13 个基准中的 10 个降低单位成功任务成本，不保证所有任务如此。

## 研究启发

研究按任务复杂度选择循环次数、单位成功任务延迟与成本、中文能力和工具调用可靠性。纯文本模型，不替代多模态感知。
