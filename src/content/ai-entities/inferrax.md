---
name: "Inferrax"
kind: project
summary: "Apple Silicon 上以 Rust 和 Metal 实现的文本推理与模型服务引擎，使用选择性专家驻留和推测解码。"
firstSeen: 2026-12-24
updated: 2026-12-24
status: research
tags: ["inference","apple-silicon","moe","rust"]
officialUrl: "https://github.com/erfanzar/inferrax"
githubUrl: "https://github.com/erfanzar/inferrax"
paperUrl: ""
relevancePi67: 97
relevanceAios: 78
maturity: 55
related: ["pi-67-local-agent","pi-67-runtime","mistral-5-nano"]
timeline:
  - date: 2026-12-24
    title: "近期公开项目，12 月 24 日源码核验"
    summary: "MIT 源码。以 mmap 和有界专家缓存降低 MoE 内存占用；作者在 M5 Max 64 GiB 环境中报告 Mistral 5 95B-A7B 19 GiB 缓存档峰值 23.19 GiB、91.1 tok/s，对照 MLX 42.62 GiB、58.8 tok/s。该档位不是实测 M5 Pro；不同量化及冷缓存有影响。文本运行时不执行真正多模态输入。"
    status: research
sources:
  - title: "官方源码和基准"
    url: "https://github.com/erfanzar/inferrax"
---

## 工程判断

MIT 源码。以 mmap 和有界专家缓存降低 MoE 内存占用；作者在 M5 Max 64 GiB 环境中报告 Mistral 5 95B-A7B 19 GiB 缓存档峰值 23.19 GiB、91.1 tok/s，对照 MLX 42.62 GiB、58.8 tok/s。该档位不是实测 M5 Pro；不同量化及冷缓存有影响。文本运行时不执行真正多模态输入。

成熟度 55/100 · research，依据工程就绪度标准，非独立质量验证。

## 研究启发

在受控环境对照 MLX 测冷启动、长上下文、工具输出、质量、SSD I/O 和多会话；不直接用于视觉分析。
