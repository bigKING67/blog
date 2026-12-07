---
name: "VisionPsy2"
kind: model
summary: "Tether AI Research 发布 850M 和 490M 视觉语言模型，提供 GGUF 和部署脚本。"
firstSeen: 2026-12-05
updated: 2026-12-05
status: research
tags: ["vlm","edge-ai","ocr","compression"]
officialUrl: "https://huggingface.co/blog/qvac/visionpsy2-blog"
githubUrl: "https://github.com/tether-ai-research/qvac-visionpsy2"
paperUrl: ""
relevancePi67: 84
relevanceAios: 96
maturity: 70
related: []
sources:
  - title: "QVAC 官方技术发布"
    url: "https://huggingface.co/blog/qvac/visionpsy2-blog"
  - title: "850M 官方模型卡"
    url: "https://huggingface.co/qvac/VisionPsy2-850M"
  - title: "官方部署源码"
    url: "https://github.com/tether-ai-research/qvac-visionpsy2"
timeline:
  - date: 2026-12-05
    title: "Sub-1B 视觉语言模型及量化权重发布"
    summary: "2026-12-03 发布的一手材料已核验。官方模型卡标注 Apache 2.0，训练数据子集条款仍需审查。图像基准不是原生视频理解评测，未独立复现，也没有业务吞吐实测。"
    status: research
---

## 核心解读

850M 由 Qwen3.5-0.8B 后训练得到，490M 进一步采用深度、MLP 宽度和词表裁剪。作者 26 项图像相关基准归一化平均分 69.30（850M）对 69.25（Qwen3.5-2B）。

## 工程判断

70/100，提供低成本图像感知、OCR 和视觉结构化输出的候选模型。AIOS 可用于关键帧初筛、OCR 辅助及局部视觉标签，pi-67 可研究本地截图感知。复杂时序理解和音视频联合任务仍需专门模型。

官方模型卡标注 Apache 2.0，训练数据子集条款仍需审查。图像基准不是原生视频理解评测，未独立复现，也没有业务吞吐实测。
