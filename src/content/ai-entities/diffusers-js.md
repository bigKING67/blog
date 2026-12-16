---
name: "Diffusers.js"
kind: framework
summary: "Hugging Face 的浏览器端扩散推理库，支持图像、短视频和音乐生成。"
firstSeen: 2026-12-16
updated: 2026-12-16
status: research
tags: ["webgpu","local-ai","generation"]
officialUrl: "https://huggingface.co/blog/diffusersjs"
githubUrl: "https://github.com/huggingface/diffusers.js"
paperUrl: ""
relevancePi67: 91
relevanceAios: 96
maturity: 65
related: ["litert-lm","ideogram-4-6-dev","aios-creative-engine","pi-67-local-agent"]
timeline:
  - date: 2026-12-15
    title: "公开材料核验"
    summary: "12 月 15 日公开预览基于 JavaScript 与 WebGPU 内核，直接载入受支持的 safetensors、GGUF、MLX、NF4 权重，支持 LoRA、CPU offload、取消及进度事件。作者在 M4 Max 上报告 Qwen-Image 2.1 Turbo 去噪单步 5.77 秒，对照 PyTorch MPS 为 6.56 秒；Wan 2.1 均为 6.63 秒。测试排除加载、编译、编码及解码，且使用实验性 WebGPU 特性，不是端到端结果。首轮下载通常数 GB，仅支持预选 checkpoint，单 pipeline 串行执行。代码 Apache 2.0，各模型许可独立。"
    status: research
sources:
  - title: "Hugging Face 发布"
    url: "https://huggingface.co/blog/diffusersjs"
    published: "2026-12-15"
  - title: "官方源码"
    url: "https://github.com/huggingface/diffusers.js"
---

## 工程判断

12 月 15 日公开预览基于 JavaScript 与 WebGPU 内核，直接载入受支持的 safetensors、GGUF、MLX、NF4 权重，支持 LoRA、CPU offload、取消及进度事件。作者在 M4 Max 上报告 Qwen-Image 2.1 Turbo 去噪单步 5.77 秒，对照 PyTorch MPS 为 6.56 秒；Wan 2.1 均为 6.63 秒。测试排除加载、编译、编码及解码，且使用实验性 WebGPU 特性，不是端到端结果。首轮下载通常数 GB，仅支持预选 checkpoint，单 pipeline 串行执行。代码 Apache 2.0，各模型许可独立。

将一部分生成推理从服务端移到用户设备，可能改善隐私、交互和服务器资源使用。 工程成熟度 65/100 · research，并非独立性能验证。

## 研究启发

AIOS 可研究本地预览与轻量图像编辑，pi-67 可研究浏览器 GPU 能力探测、取消与资源回收；不将初期预览视为稳定生产依赖。
