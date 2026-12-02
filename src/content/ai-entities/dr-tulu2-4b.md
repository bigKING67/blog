---
name: "DR Tulu 2 / DR-Tulu2-4B"
kind: model
summary: "Ai2 基于 Qwen3.5-4B 的深度研究 RL 模型与 DR-Anything 模拟搜索训练环境。"
firstSeen: 2026-12-02
updated: 2026-12-02
status: research
tags: ["deep-research","agent","rl"]
officialUrl: "https://huggingface.co/allenai/DR-Tulu2-4B"
githubUrl: "https://github.com/allenai/dr-tulu2"
paperUrl: "https://allenai.org/papers/dr-tulu2"
relevancePi67: 98
relevanceAios: 86
maturity: 72
related: ["longharness"]
timeline:
  - date: 2026-12-01
    title: "官方发布及公开材料"
    summary: "作者报告模拟与实时搜索训练的搜索 API 费用分别为 17.52 和 4548 美元，不含全部训练成本；九项基准有搜索时平均分从基座 31.4 至 48.8。公开代码、权重和环境，模型卡标注 Apache 2.0、英语及研究教育用途说明。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/allenai/DR-Tulu2-4B"
  - title: "直接发布或权重资料"
    url: "https://huggingface.co/blog/allenai/dr-tulu2"
  - title: "官方源码"
    url: "https://github.com/allenai/dr-tulu2"
---

## 技术事实与限制

作者报告模拟与实时搜索训练的搜索 API 费用分别为 17.52 和 4548 美元，不含全部训练成本；九项基准有搜索时平均分从基座 31.4 至 48.8。公开代码、权重和环境，模型卡标注 Apache 2.0、英语及研究教育用途说明。

## 工程判断

成熟度 72/100，按公开可获得性、工程评测就绪程度评估，并非模型质量排名。发布方实验未独立复现。

评测中文研究、引用准确率、预算、长上下文显存和工具稳定性；不视为通用编程或视频理解模型。
