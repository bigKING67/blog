---
name: "ModernELECTRA / EdgeCoder"
kind: model
summary: "小型文本编码器预训练方法，结合替换词检测和边界窗口重建。"
firstSeen: 2026-11-30
updated: 2026-11-30
status: research
tags: ["text-encoder","embedding","classification"]
officialUrl: "https://huggingface.co/knowledgator/EdgeCoder-Multilingual-61M"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2611.31495"
relevancePi67: 90
relevanceAios: 91
maturity: 68
related: ["embeddinggemma-2"]
timeline:
  - date: 2026-11-26
    title: "作者公开技术解读"
    summary: "小型文本编码器预训练方法，结合替换词检测和边界窗口重建。"
    status: research
  - date: 2026-11-30
    title: "AI Radar 一手来源核验"
    summary: "公开 31M 英文和 61M 多语言编码器，后者模型卡声明 Apache 2.0、支持中文及 8192 tokens。检索成绩来自进一步对比学习后的模型而非原始检查点。适合文本分类与检索适配实验，不承担视觉或视频编码；尚未独立验证。"
    status: research
sources:
  - title: "ModernELECTRA 原始论文"
    url: "https://arxiv.org/abs/2611.31495"
    published: "2026-11-23"
  - title: "EdgeCoder 多语言模型卡"
    url: "https://huggingface.co/knowledgator/EdgeCoder-Multilingual-61M"
  - title: "作者技术文章"
    url: "https://huggingface.co/blog/knowledgator/modernelectra"
    published: "2026-11-26"
---

## 工程关注点

公开 31M 英文和 61M 多语言编码器，后者模型卡声明 Apache 2.0、支持中文及 8192 tokens。检索成绩来自进一步对比学习后的模型而非原始检查点。适合文本分类与检索适配实验，不承担视觉或视频编码；尚未独立验证。

成熟度 68/100 为工程就绪程度，不是能力排名。
