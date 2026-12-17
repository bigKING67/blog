---
name: "NVIDIA Nemotron 3.5 Decision 8B"
kind: model
summary: "可本地部署和后训练的文本决策模型，输出选项概率与评分。"
firstSeen: 2026-12-17
updated: 2026-12-17
status: research
tags: ["decision-model","local-inference","routing"]
officialUrl: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 95
maturity: 74
related: ["gemini-decision-2","pi-67-local-agent","aios-decision-plane"]
timeline:
  - date: 2026-12-15
    title: "公开材料核验"
    summary: "12 月 15 日开放 BF16 与 NVFP4 权重，8.49B 参数、128K 输入上限，采用双向注意力。模型卡报告 BF16 权重约 17GB，Blackwell NVFP4 权重约 7.09GB，均不含运行开销。默认逐题读取，吞吐模式复用状态但可能降低准确率。许可为 OpenMDW 1.1，按条款评估商用；原生输入为文本/JSON，不是视频模型。"
    status: research
sources:
  - title: "NVIDIA 技术文章"
    url: "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/"
    published: "2026-12-15"
  - title: "NVFP4 模型卡"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4"
    published: "2026-12-15"
  - title: "BF16 模型卡"
    url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16"
    published: "2026-12-15"
---

## 工程判断

12 月 15 日开放 BF16 与 NVFP4 权重，8.49B 参数、128K 输入上限，采用双向注意力。模型卡报告 BF16 权重约 17GB，Blackwell NVFP4 权重约 7.09GB，均不含运行开销。默认逐题读取，吞吐模式复用状态但可能降低准确率。许可为 OpenMDW 1.1，按条款评估商用；原生输入为文本/JSON，不是视频模型。

可对本地、可控的封闭集合决策进行任务适配，而不依赖远程生成式模型。 工程成熟度 74/100 · research，未完成独立部署验证。

## 研究启发

研究任务路由、基于结构化证据的分类和低置信度升级；先测试量化显存、延迟、校准和错误放行率。
