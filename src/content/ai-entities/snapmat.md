---
name: "SnapMat"
kind: paper
summary: "将 SAM2 时序目标传播与原分辨率稀疏 alpha 细化分离的视频抠像研究。"
firstSeen: 2026-12-01
updated: 2026-12-01
status: watch
tags: ["video","matting","computer-vision","compositing"]
officialUrl: ""
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2611.37667"
relevancePi67: 45
relevanceAios: 96
maturity: 35
related: []
sources:
  - title: "SnapMat 原始论文"
    url: "https://arxiv.org/abs/2611.37667"
    published: "2026-11-27"
timeline:
  - date: 2026-12-01
    title: "原始论文公开"
    summary: "首帧目标 mask 引导粗 alpha 时序传播，再在选定区域预测高分辨率残差；作者报告 RTX 5090 上 4K 21.76 FPS、峰值已分配显存 2.11 GB。未确认公开权重和完整实现。"
    status: watch
---

## 当前关注点

适合研究商品与人物边缘、透明度、跨帧稳定性及背景替换。论文指标不是消费级其他显卡或真实业务素材的实测；需验证授权、遮挡和复杂背景。

成熟度 35/100 为工程就绪度判断，非模型质量排名。
