---
name: "Molmo 3"
kind: model
summary: "Ai2 的 4B/8B 视觉语言模型系列，面向空间推理、视觉定位、分割及跨视角对应，同时保留图像和视频理解能力。"
firstSeen: 2026-12-04
updated: 2026-12-20
status: research
tags: ["multimodal","spatial-reasoning","video","grounding"]
officialUrl: "https://huggingface.co/blog/allenai/molmo3"
githubUrl: "https://github.com/allenai/molmo3"
paperUrl: ""
relevancePi67: 76
relevanceAios: 96
maturity: 67
related: []
timeline:
  - date: 2026-12-03
    title: "公开发布或研究更新"
    summary: "Ai2 的 4B/8B 视觉语言模型系列，面向空间推理、视觉定位、分割及跨视角对应，同时保留图像和视频理解能力。 将视觉语义和可定位的空间证据结合；官方模型卡提供推理代码和权重，但独立训练仓库仍标注代码即将发布。4B 模型英语为主，长视频能力有所下降，非原生音频模型。权重 Apache 2.0，训练数据含非商业研究限制，需单独审查。"
    status: research
  - date: 2026-12-17
    title: "vLLM-Omni 定位和分割插件"
    summary: "由粗到细的注意力定位头输出位置 ID，分割头输出掩码；借助 vLLM-Omni 的请求状态管理保存视觉特征、位置映射与解码状态。当前插件不支持 prefix caching、pipeline parallelism、speculative decoding、beam search 和部分编译模式。无独立吞吐验证，保留原成熟度。"
    status: research
sources:
  - title: "Ai2 release"
    url: "https://huggingface.co/blog/allenai/molmo3"
    published: "2026-12-03"
  - title: "4B model card"
    url: "https://huggingface.co/allenai/Molmo3-4B"
    published: "2026-12-03"
  - title: "Code repository"
    url: "https://github.com/allenai/molmo3"
    published: "2026-12-03"
  - title: "Ai2 engineering report"
    url: "https://huggingface.co/blog/allenai/molmo3-vllm"
    published: "2026-12-17"
  - title: "vLLM plugin"
    url: "https://github.com/allenai/molmo3-vllm"
    published: "2026-12-17"
---

## 工程判断

将视觉语义和可定位的空间证据结合；官方模型卡提供推理代码和权重，但独立训练仓库仍标注代码即将发布。4B 模型英语为主，长视频能力有所下降，非原生音频模型。权重 Apache 2.0，训练数据含非商业研究限制，需单独审查。 把视频描述扩展为可校验的空间证据。作者报告 4B 七项空间推理基准均分 64.5，对比 Qwen3.8-27B 的 55.1，不是通用视频理解排名。 成熟度 67/100 表示工程评测就绪程度，不代表模型质量排名；作者实验未在本知识库独立复现。

## 下一步

AIOS 可测试对象定位、局部分割、商品交互证据和视频检索重排；pi-67 可研究空间证据表示，不能视为已训练的 Computer Use 模型。

## 2026-12-20 更新

AIOS 可测试商品定位、掩码、关键帧证据与检索重排，并对多请求隔离、重试及坐标还原进行验收；pi-67 可参考运行时接口与模型架构解耦。 成熟度保留 67/100。
