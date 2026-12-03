---
name: "VideoCoEvo"
kind: paper
summary: "冻结模型权重，联合优化视频理解执行 Harness 与失败诊断策略。"
firstSeen: 2026-12-03
updated: 2026-12-03
status: watch
tags: ["video-understanding","harness","evaluation"]
officialUrl: "https://arxiv.org/abs/2612.01732"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.01732"
relevancePi67: 93
relevanceAios: 98
maturity: 37
related: []
timeline:
  - date: 2026-12-01
    title: "公开发布或论文提交"
    summary: "公开论文提出诊断问题卡、配对验证与诊断策略共同进化。"
    status: watch
sources:
  - title: "arXiv original paper"
    url: "https://arxiv.org/abs/2612.01732"
  - title: "Full paper"
    url: "https://arxiv.org/html/2612.01732"
---

## 当前判断

冻结模型权重，联合优化视频理解执行 Harness 与失败诊断策略。

作者报告五项长视频基准平均准确率由 76.48% 升至 80.28%，较固定诊断策略高 1.30 个百分点；前十轮验证退化率相对下降 21.7%。这是作者实验，尚未独立复现。候选修订推理 API 成本上限为父版本的 1.5 倍，不意味着整体成本下降。未确认完整开源实现；成熟度 37 为早期论文。

## 下一步

研究视频事件与边界的失败归因，建立配对留出集、成本预算和回归门槛；不直接采用其云端模型组合。
