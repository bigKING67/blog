---
name: "Evidence-Grounded Trajectory Diagnosis"
kind: research
summary: "将视觉事件、任务进展、执行决策、可能原因和独立证据校验分离的机器人 Harness 失败诊断工作流。"
firstSeen: 2026-12-06
updated: 2026-12-06
status: research
tags: ["agent-harness","failure-analysis","video-understanding"]
officialUrl: ""
githubUrl: "https://github.com/hesd10/trajectory-diagnosis"
paperUrl: "https://arxiv.org/abs/2612.05648"
relevancePi67: 94
relevanceAios: 96
maturity: 60
related: []
sources:
  - title: "Trajectory Diagnosis paper"
    url: "https://arxiv.org/abs/2612.05648"
    published: "2026-12-03"
  - title: "Reproduction repository"
    url: "https://github.com/hesd10/trajectory-diagnosis"
timeline:
  - date: 2026-12-03
    title: "发布证据约束的四阶段失败诊断方法"
    summary: "在 44 项 RoboCasa 任务的 193 次失败执行中评估报告覆盖率和无依据确定性断言；诊断质量不等于控制策略实际改善。"
    status: research
  - date: 2026-12-06
    title: "纳入 AI Radar"
    summary: "核验一手来源，按工程成熟度标准评估；未独立复现。"
    status: research
---

## 当前判断

成熟度 60：公开代码、复现说明和证据材料索引，代码 Apache 2.0，外部数据和资产许可需分别核验。实验依赖强模型和模型辅助评分，实际成本与迁移质量尚未独立验证。

pi-67 可将工具执行证据、观察到的结果、因果假设和验证结论分别记录；AIOS 可借鉴时间化事件证据与失败归因，先验证报告质量，再做针对性修改与回归测试。
