---
name: "CodeV"
kind: paper
summary: "腾讯研究提出代码驱动的时空代理、执行验证与迭代修正，再以扩散模型生成真实视频。"
firstSeen: 2026-12-08
updated: 2026-12-08
status: watch
tags: ["video","creative-harness"]
officialUrl: "https://github.com/robingg1/CodeV"
githubUrl: "https://github.com/robingg1/CodeV"
paperUrl: "https://arxiv.org/abs/2612.07890"
relevancePi67: 79
relevanceAios: 98
maturity: 38
related: ["previsworld","domino-planner"]
timeline:
  - date: 2026-12-08
    title: "核验一手来源并纳入研究"
    summary: "12 月 4 日提交论文。作者在 60 项 CodeVid-Bench 请求中报告总分 0.791，Seedance 2.5 为 0.778；视觉质量分别为 0.808 和 0.826。官方仓库有 harness 目录，但完整渲染权重、基准及商业许可未核实。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.07890"
  - title: "官方仓库"
    url: "https://github.com/robingg1/CodeV"
---

## 核心解读

腾讯研究提出代码驱动的时空代理、执行验证与迭代修正，再以扩散模型生成真实视频。

## 工程判断

38/100 · watch。12 月 4 日提交论文。作者在 60 项 CodeVid-Bench 请求中报告总分 0.791，Seedance 2.5 为 0.778；视觉质量分别为 0.808 和 0.826。官方仓库有 harness 目录，但完整渲染权重、基准及商业许可未核实。 作者和厂商结果尚未独立复现。

## 研究启发

AIOS 可将镜头、动作、相机、状态约束编译为代理工件，先验收代理，再生成最终视频，优先用于复杂交互。
