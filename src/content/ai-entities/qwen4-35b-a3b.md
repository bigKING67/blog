---
name: "Qwen4-35B-A3B"
kind: model
summary: "35B 主参数、约 3.8B 激活及约 20.5B PLE 参数的混合 MoE；支持文本、图片、视频和百万 Token 上下文。"
firstSeen: 2026-12-05
updated: 2026-12-19
status: research
tags: ["multimodal","moe","video","local-inference"]
officialUrl: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
githubUrl: ""
paperUrl: ""
relevancePi67: 94
relevanceAios: 96
maturity: 78
related: ["qwen4-35b-a3b-pi-adapted"]
sources:
  - title: "Qwen 官方模型卡"
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
  - title: "官方 FP8 权重"
    url: "https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8"
  - title: "Hugging Face 联合发布技术文章"
    url: "https://huggingface.co/blog/qwen4"
  - title: "Hugging Face 多推理档位适配器发布"
    url: "https://huggingface.co/blog/qwen4-harness-adapters"
    published: "2026-12-18"
timeline:
  - date: 2026-12-05
    title: "Qwen4 开放原生多模态权重"
    summary: "2026-12-04 发布的一手材料已核验。Apache 2.0 权重，BF16 与 FP8 已公开。以官方模型卡与合作发布材料为据；未完成独立质量与性能复现。"
    status: research
  - date: 2026-12-18
    title: "第三方 Pi 多推理档位适配器"
    summary: "Hugging Face 公布 Qwen4-35B-A3B-pi-adapted 的多档 RL LoRA 与合并 GGUF，属于独立适配器而非基座官方更新。详见独立实体。"
    status: research
---

## 核心解读

混合 Gated DeltaNet 与 Qwen Sparse Attention；PLE 通过稀疏查表增加表示能力。激活参数不等于权重体积，完整规模约 56B。

## 工程判断

78/100，首批 Qwen4 开放权重具有多推理引擎支持，值得作为多模态和长程 Agent 的候选基线。pi-67 可对照长任务、工具调用及单位成功任务成本；AIOS 可评测视频结构化理解。不能将 3.8B 激活量视为可在 12GB 显卡全量驻留的小模型；量化、CPU 卸载、上下文和视频预处理均需实测。

Apache 2.0 权重，BF16 与 FP8 已公开。以官方模型卡与合作发布材料为据；未完成独立质量与性能复现。
