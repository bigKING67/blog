---
name: "Agent-Controlled Visual Memory for Video Generation"
kind: paper
summary: "UCI 研究提出由 Agent 管理文本索引与历史画面参考的长视频生成记忆。"
firstSeen: 2026-12-09
updated: 2026-12-09
status: watch
tags: ["video","memory","creative-harness"]
officialUrl: "https://arxiv.org/abs/2612.09161"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.09161"
relevancePi67: 80
relevanceAios: 98
maturity: 37
related: ["codev","previsworld","agentic-longlive"]
timeline:
  - date: 2026-12-09
    title: "一手来源核验并纳入研究"
    summary: "12 月 5 日提交论文。Agent 将创作目标分段，保存画面及文字说明，按当前子目标回取历史帧，并验证和重规划。作者报告 ST-Bench 跨镜头 Overall 0.560 对 StoryMem 0.507；消融中 VideoMemory 目标达成率 81.1%，仅文字记忆 57.9%，但部分视觉一致性指标反而上升。并非全面质量提升，尚未核实完整公开实现。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.09161"
    published: "2026-12-05"
  - title: "论文全文"
    url: "https://arxiv.org/html/2612.09161v1"
---

## 工程判断

12 月 5 日提交论文。Agent 将创作目标分段，保存画面及文字说明，按当前子目标回取历史帧，并验证和重规划。作者报告 ST-Bench 跨镜头 Overall 0.560 对 StoryMem 0.507；消融中 VideoMemory 目标达成率 81.1%，仅文字记忆 57.9%，但部分视觉一致性指标反而上升。并非全面质量提升，尚未核实完整公开实现。

成熟度 37/100 · watch，为工程就绪度判断，不代表独立性能认证。

## 研究启发

设计按实体与状态检索的镜头参考记忆，独立验证动作、商品一致性及叙事进展；失败时局部重试，不能把生成帧作为真实证据。
