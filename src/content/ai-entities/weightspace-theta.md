---
name: "Theta (Weight Space Labs)"
kind: model
summary: "面向神经网络权重的条件变分自编码模型，研究权重嵌入、重建及潜空间优化。"
firstSeen: 2026-12-09
updated: 2026-12-09
status: research
tags: ["model","weight-space","research"]
officialUrl: "https://weightspacelabs.ai/theta/"
githubUrl: "https://github.com/weightspacelabs/theta"
paperUrl: ""
relevancePi67: 78
relevanceAios: 85
maturity: 61
related: ["mini-frontier-lab"]
timeline:
  - date: 2026-12-09
    title: "一手来源核验并纳入研究"
    summary: "12 月 8 日发布 200M、1B、3B 版本，使用 5 万个筛选模型训练。作者报告 ResNet-50 原始准确率 76.3%，重建后 60.4%，十步潜空间细化后 67.4%；小 CNN 达到 66% 准确率所需中位步数为 2822 对 Adam 的 7934。非同等时间或 FLOPs 对比，不证明可无损压缩或替代大模型训练。权重及示例已公开，未独立复现。"
    status: research
sources:
  - title: "发布原文"
    url: "https://weightspacelabs.ai/theta/"
    published: "2026-12-08"
  - title: "官方代码"
    url: "https://github.com/weightspacelabs/theta"
  - title: "模型集合"
    url: "https://huggingface.co/collections/weightspacelabs/theta"
---

## 工程判断

12 月 8 日发布 200M、1B、3B 版本，使用 5 万个筛选模型训练。作者报告 ResNet-50 原始准确率 76.3%，重建后 60.4%，十步潜空间细化后 67.4%；小 CNN 达到 66% 准确率所需中位步数为 2822 对 Adam 的 7934。非同等时间或 FLOPs 对比，不证明可无损压缩或替代大模型训练。权重及示例已公开，未独立复现。

成熟度 61/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

研究模型指纹、谱系与小网络优化，先验证独立模型及真实计算成本；不直接用于生产模型压缩。
