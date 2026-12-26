---
name: "Apple FLiTo"
kind: model
summary: "单步或少步图生三维研究模型，输出 3D Gaussian 与网格，可在 Apple Silicon 上运行演示。"
firstSeen: 2026-12-26
updated: 2026-12-26
status: research
tags: ["3d","image-to-3d","generation","distillation"]
officialUrl: "https://huggingface.co/apple/FLiTo"
githubUrl: "https://github.com/apple-aiml-research/ml-flito"
paperUrl: "https://arxiv.org/abs/2612.29504"
relevancePi67: 70
relevanceAios: 95
maturity: 58
related: ["hi3d-v1","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-17
    title: "原始论文发表，后续核验源码与模型"
    summary: "2D 监督辅助蒸馏，生成 LiTo 潜在表示再解码为三维资产。官方卡 518×518 输入到 Gaussian 的平均耗时：单步 B200 0.2 秒、M5 Max 3.2 秒；不含去背景及文件保存。权重采用 Apple Machine Learning Research Model license，默认去背景组件仅非商业用途。隐藏面为估计，非精确重建。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.29504"
    published: "2026-12-17"
  - title: "官方源码"
    url: "https://github.com/apple-aiml-research/ml-flito"
  - title: "官方模型卡"
    url: "https://huggingface.co/apple/FLiTo"
  - title: "模型许可"
    url: "https://github.com/apple-aiml-research/ml-flito/blob/main/LICENSE_MODEL"
---

## 核心解读

2D 监督辅助蒸馏，生成 LiTo 潜在表示再解码为三维资产。官方卡 518×518 输入到 Gaussian 的平均耗时：单步 B200 0.2 秒、M5 Max 3.2 秒；不含去背景及文件保存。权重采用 Apple Machine Learning Research Model license，默认去背景组件仅非商业用途。隐藏面为估计，非精确重建。

## 工程判断

58/100 · research。研究原型，许可及工程适配限制生产评估。 尚未独立复现实验或完成业务验收。

## 研究行动

仅研究单图到可编辑三维工件的路径，核查许可后才考虑商业方案；需要多视角商品保真及材质验证。
