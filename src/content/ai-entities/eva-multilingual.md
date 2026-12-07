---
name: "EVA-Multilingual"
kind: research
summary: "EVA-Bench 多语言扩展，在九种语言的 213 个企业场景上比较六种语音 Agent 系统。"
firstSeen: 2026-12-04
updated: 2026-12-04
status: research
tags: ["evaluation","voice-agent","multilingual","localization"]
officialUrl: "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual"
githubUrl: "https://github.com/ServiceNow/eva"
paperUrl: ""
relevancePi67: 91
relevanceAios: 92
maturity: 68
related: []
timeline:
  - date: 2026-12-02
    title: "公开发布或研究更新"
    summary: "EVA-Bench 多语言扩展，在九种语言的 213 个企业场景上比较六种语音 Agent 系统。 使用语言感知评分和本地化场景，揭示英文表现不能直接外推其他语言。作者报告没有系统在九种语言全部通过的准确性场景占比超过 12%。未覆盖普通话，使用模拟用户，英语三次试验、其他语言一次。"
    status: research
sources:
  - title: "ServiceNow research announcement"
    url: "https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual"
    published: "2026-12-02"
  - title: "Evaluation framework"
    url: "https://github.com/ServiceNow/eva"
    published: "2026-12-02"
---

## 工程判断

使用语言感知评分和本地化场景，揭示英文表现不能直接外推其他语言。作者报告没有系统在九种语言全部通过的准确性场景占比超过 12%。未覆盖普通话，使用模拟用户，英语三次试验、其他语言一次。 跨语言部署必须验证实际业务动作、标识符、语言和区域约束，而不仅是转写正确率。 成熟度 68/100 表示工程评测就绪程度，不代表模型质量排名；作者实验未在本知识库独立复现。

## 下一步

pi-67 建立按语言拆分的任务评测；AIOS 可借鉴本地化术语、数字、语义保留与音画时长验收，不能直接把语音 Agent 基准当作视频本地化指标。
