---
name: "Ideogram 4.6 Dev"
kind: model
summary: "以精细图片编辑为重点的开放权重图像生成模型。"
firstSeen: 2026-12-10
updated: 2026-12-10
status: research
tags: ["image","generation","editing","multimodal"]
officialUrl: "https://ideogram.ai/models/4.6-dev/"
githubUrl: ""
paperUrl: ""
relevancePi67: 65
relevanceAios: 96
maturity: 71
related: ["gpt-image-2-6","flux-3-image-klein"]
timeline:
  - date: 2026-12-10
    title: "一手来源核验并纳入研究"
    summary: "12 月 9 日开放 Dev 权重，9.3B 主模型，最高 4096×4096，12 步采样。完整下载 BF16 38GB、FP8 21GB、NF4 14GB，官方称量化版可在单张 24GB GPU 运行。托管 Precise Edit 排名不等于 Dev 权重表现。代码 Apache 2.0，权重为自定义协议：商业使用仅适用于满足低于 100 万美元年营收等条件的主体，托管服务需另行授权；以协议原文为准。未独立测试。"
    status: research
sources:
  - title: "官方发布页面"
    url: "https://ideogram.ai/models/4.6-dev/"
    published: "2026-12-09"
  - title: "官方模型卡"
    url: "https://huggingface.co/ideogram-ai/Ideogram-4.6-dev"
---

## 工程判断

12 月 9 日开放 Dev 权重，9.3B 主模型，最高 4096×4096，12 步采样。完整下载 BF16 38GB、FP8 21GB、NF4 14GB，官方称量化版可在单张 24GB GPU 运行。托管 Precise Edit 排名不等于 Dev 权重表现。代码 Apache 2.0，权重为自定义协议：商业使用仅适用于满足低于 100 万美元年营收等条件的主体，托管服务需另行授权；以协议原文为准。未独立测试。

成熟度 71/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

评估商品参考图的局部编辑、非目标区域保持、包装文字与多轮编辑累计退化；先审核商业授权，不直接纳入商业生产。
