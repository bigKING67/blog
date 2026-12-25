---
name: "Deepnote Data Apps Benchmark"
kind: research
summary: "对五种 Agent Harness 在 50 个数据应用任务上的 250 个工件进行人工和自动评价的公开基准研究。"
firstSeen: 2026-12-22
updated: 2026-12-25
status: research
tags: ["benchmark","agent-harness","data-intelligence","evaluation"]
officialUrl: "https://deepnote.com/research/data-apps-benchmark"
githubUrl: ""
paperUrl: ""
relevancePi67: 97
relevanceAios: 98
maturity: 64
related: ["pi-67-evaluation","aios-decision-plane","review-craft-evaluation"]
timeline:
  - date: 2026-12-25
    title: "核验近期公开基准"
    summary: "12 月 22 日发布消息，本期补录。原始研究页面未标明确日期；50 个任务、五个隐藏问题、250 个应用，只有 17 个应用完整清楚回答且未检出数据错误。"
    status: research
sources:
  - title: "Deepnote 原始研究及方法"
    url: "https://deepnote.com/research/data-apps-benchmark"
---

## 工程判断

Claude Code 总分 3.46/5，Codex 为 3.00/5，后者平均成本 0.35 美元、49 个可运行应用中 1 个严重数据错误。Claude Code 和 Snowflake Cortex Code 使用同一 Opus 5.5，严重错误率分别为 2/49 和 10/48；单次生成、合成业务数据、模型评审与不同运行时长限制外推。多重比较校正后该对比的胜率显著性不足，不应断言普遍排序。成熟度 64：公开方法和结果可用于设计独立评测，尚未完整复现。

## 研究启发

研究指标语义层、来源证据、确定性数据计算、隐藏验收题及人类可用性评价，把工件可用性与事实正确性分开。
