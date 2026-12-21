---
name: "VMSA — Video Memory Skill Agent"
kind: paper
summary: "视频片段、实体事件与跨时段 episode 记忆结合可复用的证据检索策略。"
firstSeen: 2026-12-21
updated: 2026-12-21
status: watch
tags: ["video","memory","retrieval","skills"]
officialUrl: "https://arxiv.org/abs/2611.27381"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2611.27381"
relevancePi67: 94
relevanceAios: 98
maturity: 35
related: ["remava","videoledger","beyond-recall","aios-video-rag","pi-67-context-memory"]
timeline:
  - date: 2026-11-20
    title: "原始论文（本期补录）"
    summary: "11 月 20 日 v1 论文，本期周末补录而非新发表。作者以三类记忆配合检索、复看及验证，从成功轨迹提炼和合并检索技能。作者报告在七个长视频问答基准上达到最佳或有竞争力的成绩，Ego-R1 相较最强基线最多改善 9.4%；原始实验未复现，未核实公开实现、权重和许可。"
    status: watch
sources:
  - title: "Original preprint"
    url: "https://arxiv.org/abs/2611.27381"
    published: "2026-11-20"
  - title: "Paper PDF"
    url: "https://arxiv.org/pdf/2611.27381"
---

## 工程判断

11 月 20 日 v1 论文，本期周末补录而非新发表。作者以三类记忆配合检索、复看及验证，从成功轨迹提炼和合并检索技能。作者报告在七个长视频问答基准上达到最佳或有竞争力的成绩，Ego-R1 相较最强基线最多改善 9.4%；原始实验未复现，未核实公开实现、权重和许可。

工程成熟度 35/100 · watch，不代表独立性能认证。

## 研究启发

AIOS 可测试实体事件、局部片段、跨时段摘要及检索策略的独立消融；pi-67 可借鉴从成功轨迹提炼通用检索流程，避免把未经核验结论写入长期记忆。
