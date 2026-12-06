---
name: "FrontierCS 2"
kind: project
summary: "以真实计算机科学论文的实现为参照，要求 Agent 在固定预算内通过可测量的系统改进超越原实现。"
firstSeen: 2026-12-06
updated: 2026-12-06
status: research
tags: ["coding-agent","evaluation","research"]
officialUrl: "https://bair.berkeley.edu/blog/2026/12/02/fcs2/"
githubUrl: "https://github.com/FrontierCS/FrontierCS-2"
paperUrl: "https://arxiv.org/abs/2610.29932"
relevancePi67: 98
relevanceAios: 89
maturity: 73
related: ["swe-critix","reviewbench"]
sources:
  - title: "BAIR release article"
    url: "https://bair.berkeley.edu/blog/2026/12/02/fcs2/"
    published: "2026-12-02"
  - title: "FrontierCS 2 source and tasks"
    url: "https://github.com/FrontierCS/FrontierCS-2"
  - title: "Research paper"
    url: "https://arxiv.org/abs/2610.29932"
timeline:
  - date: 2026-12-02
    title: "BAIR 发布基准工程介绍"
    summary: "48 个任务、13 个领域，五小时时间预算；只有最终补丁在隐藏工作负载与指标上均超越参考实现才通过。"
    status: research
  - date: 2026-12-06
    title: "纳入 AI Radar"
    summary: "核验一手来源，按工程成熟度标准评估；未独立复现。"
    status: research
---

## 当前判断

成熟度 73：有公开任务、评测和执行记录，适合认真评测，但计算资源成本、第三方资产许可和污染风险需独立处理。仓库 CC BY 4.0，任务上游资产各自保留原许可。

pi-67 可借鉴固定预算、限制修改范围、独立隐藏评测和实际性能提升验收。AIOS 可设计成本、延迟、召回等不退化的系统优化任务。
