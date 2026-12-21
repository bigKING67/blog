---
name: "Tela"
kind: project
summary: "原生 C++20/CUDA 生成推理引擎，支持 MiniMax H3 视频音频、图像编辑和超分。"
firstSeen: 2026-12-21
updated: 2026-12-21
status: research
tags: ["cuda","video-generation","local-ai","inference"]
officialUrl: "https://github.com/sfumato-ai/tela"
githubUrl: "https://github.com/sfumato-ai/tela"
paperUrl: ""
relevancePi67: 83
relevanceAios: 99
maturity: 63
related: ["pika-h3-flex","ideogram-4-6-dev","diffusers-js","aios-creative-engine","pi-67-local-agent"]
timeline:
  - date: 2026-12-18
    title: "公开进展"
    summary: "12 月 18 日 v0.5.25 修复分块音频杂音、注意力统计和热路径问题，增加只读 Hugging Face 缓存解析。项目报告在 RTX 4090 上生成相同种子的 8 秒 736×1312 Ref2VA 视频时，12 GB 档 77.6 秒，3 GB 档 89.5 秒；属于作者特定设置，非其他 GPU 或质量保证。以分层流式权重调度及 NVMe 溢出降低驻留显存，仍需测磁盘、内存、画质和冷启动。源码采用 BUSL-1.1，生产授权门槛涉及集团合并营收、融资和年度预算最高项低于 100 万美元及托管用途限制；模型权重独立授权。项目自述 beta。"
    status: research
sources:
  - title: "Project repository and benchmarks"
    url: "https://github.com/sfumato-ai/tela"
  - title: "v0.5.25 release"
    url: "https://github.com/sfumato-ai/tela/releases/tag/v0.5.25"
    published: "2026-12-18"
  - title: "License"
    url: "https://github.com/sfumato-ai/tela/blob/main/LICENSE"
---

## 工程判断

12 月 18 日 v0.5.25 修复分块音频杂音、注意力统计和热路径问题，增加只读 Hugging Face 缓存解析。项目报告在 RTX 4090 上生成相同种子的 8 秒 736×1312 Ref2VA 视频时，12 GB 档 77.6 秒，3 GB 档 89.5 秒；属于作者特定设置，非其他 GPU 或质量保证。以分层流式权重调度及 NVMe 溢出降低驻留显存，仍需测磁盘、内存、画质和冷启动。源码采用 BUSL-1.1，生产授权门槛涉及集团合并营收、融资和年度预算最高项低于 100 万美元及托管用途限制；模型权重独立授权。项目自述 beta。

工程成熟度 63/100 · research，不代表独立性能认证。

## 研究启发

AIOS 可在授权范围内评测本地草稿、局部编辑与超分后端，比较单位合格镜头成本；pi-67 可研究任务接口、进度和资源治理。未取得许可前不作为商业依赖。
