---
name: "Muse Glimmer 1.5"
kind: model
summary: "Meta 的 30B dense 多模态模型更新，面向本地编程、Agent 任务及图像视频理解，配套量化权重和独立推理引擎。"
firstSeen: 2026-12-20
updated: 2026-12-20
status: research
tags: ["multimodal","local-agent","coding","video"]
officialUrl: "https://research.meta.ai/blog/muse-glimmer-1-5"
githubUrl: "https://github.com/meta-models/muse-inference"
paperUrl: ""
relevancePi67: 97
relevanceAios: 95
maturity: 78
related: ["qwen4-35b-a3b","molmo3"]
timeline:
  - date: 2026-12-18
    title: "公开发布"
    summary: "官方提供 INT4、NVFP4、GGUF 等权重及 muse-inference。官方表中 VideoMME v2 为 66.0、DeepSWE v1.1 为 74.1，前代分别为 52.3、4.4；比较的推理强度不同，不能视为严格同条件提升。官方估算 INT4 权重加 1M 量化 KV 为约 22.1 GiB，另需 2.5–3.5 GiB 运行缓冲。24 GiB GPU 的满上下文需视觉编码器卸载；视频质量、量化损失、部署成本待实测。"
    status: research
sources:
  - title: "Meta release"
    url: "https://research.meta.ai/blog/muse-glimmer-1-5"
    published: "2026-12-18"
  - title: "Official checkpoints"
    url: "https://huggingface.co/collections/meta-models/muse-glimmer-15"
    published: "2026-12-18"
  - title: "Inference engine"
    url: "https://github.com/meta-models/muse-inference"
    published: "2026-12-18"
---

## 工程判断

视觉理解和 Agent 执行可由同一个本地模型提供，但显存容量、延迟和任务质量须一起测量。 官方提供 INT4、NVFP4、GGUF 等权重及 muse-inference。官方表中 VideoMME v2 为 66.0、DeepSWE v1.1 为 74.1，前代分别为 52.3、4.4；比较的推理强度不同，不能视为严格同条件提升。官方估算 INT4 权重加 1M 量化 KV 为约 22.1 GiB，另需 2.5–3.5 GiB 运行缓冲。24 GiB GPU 的满上下文需视觉编码器卸载；视频质量、量化损失、部署成本待实测。

成熟度 78/100（research）为工程准备度判断，并非性能排名。未完成独立部署或基准复现。

## 下一步

pi-67 可评测本地 Agent，AIOS 可把视频理解与文档图像任务分开评测，优先测时序定位和视觉证据，不把通用视频分数当作业务质量。
