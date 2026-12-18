---
name: "Oppi"
kind: project
summary: "基于 Pi 的轻量实验性扩展，通过执行轨迹分析改善工具反馈、日志截断及提示词。"
firstSeen: 2026-12-18
updated: 2026-12-18
status: research
tags: ["agent-harness","coding-agent","context-engineering","evaluation"]
officialUrl: "https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har"
githubUrl: "https://github.com/huggingface/oppi"
paperUrl: ""
relevancePi67: 99
relevanceAios: 85
maturity: 68
related: ["pi-coding-agent","pi-67-runtime","pi-67-evaluation"]
timeline:
  - date: 2026-12-17
    title: "公开材料核验"
    summary: "作者基于约 2.4TB 评测轨迹设计约 400 行扩展，覆盖 bash/read/edit/write 及系统提示。默认评测解决率由 50.4% 到 53.6%，固定每次调用开销约由 1480 到 820 Token；部分模型单次试验费用反而增加 2–36%。设计使用了同一评测任务的轨迹，不能视为严格留出测试；非直接压缩摘要加速。"
    status: research
sources:
  - title: "Harness Hub 原始技术文章"
    url: "https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har"
    published: "2026-12-17"
  - title: "官方源码"
    url: "https://github.com/huggingface/oppi"
---

## 核心解读

作者基于约 2.4TB 评测轨迹设计约 400 行扩展，覆盖 bash/read/edit/write 及系统提示。默认评测解决率由 50.4% 到 53.6%，固定每次调用开销约由 1480 到 820 Token；部分模型单次试验费用反而增加 2–36%。设计使用了同一评测任务的轨迹，不能视为严格留出测试；非直接压缩摘要加速。

同一模型的任务结果取决于 Harness 的错误反馈、工具协议与进程生命周期。

## 工程判断

68/100 · research：源码和公开评测轨迹可用于试验，但存在同题优化偏差，未核验商业许可或生产适配。 厂商和作者实验非独立验证。

## 研究行动

在独立测试环境对比工具协议兼容、编辑差异反馈、日志回查、进程清理及权限行为；再用未参与优化的真实任务衡量成功率和成本。
