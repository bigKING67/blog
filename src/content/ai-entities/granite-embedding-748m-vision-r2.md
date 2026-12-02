---
name: "Granite Embedding 748M Vision R2"
kind: model
summary: "IBM 视觉文档检索编码器，一次编码产生单向量及晚交互多向量。"
firstSeen: 2026-12-02
updated: 2026-12-02
status: research
tags: ["embedding","multimodal-rag","document-ai","late-interaction"]
officialUrl: "https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2611.35217"
relevancePi67: 86
relevanceAios: 94
maturity: 74
related: ["embeddinggemma-2","lightonocr-3"]
timeline:
  - date: 2026-11-30
    title: "官方发布及公开材料"
    summary: "748M 参数，768 维单向量、128 维多向量；作者报告八项基准平均 nDCG 0.721，H200 35.3 页/s；向量体积 1.5 与 147 KiB/页，不含索引开销。Apache 2.0，对齐训练含中文。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2"
  - title: "直接发布或权重资料"
    url: "https://huggingface.co/blog/ibm-granite/granite-embedding-748m-vision-r2"
---

## 技术事实与限制

748M 参数，768 维单向量、128 维多向量；作者报告八项基准平均 nDCG 0.721，H200 35.3 页/s；向量体积 1.5 与 147 KiB/页，不含索引开销。Apache 2.0，对齐训练含中文。

## 工程判断

成熟度 74/100，按公开可获得性、工程评测就绪程度评估，并非模型质量排名。发布方实验未独立复现。

测试中文 PDF、图表、幻灯片和两阶段检索；双表示可作为视频检索设计参考，但非原生视频模型。
