---
name: "Gemini Decision 2"
kind: model
summary: "面向原生多模态输入的闭集决策模型，支持对共享证据批量评分。"
firstSeen: 2026-12-17
updated: 2026-12-17
status: research
tags: ["decision-model","multimodal","evaluation"]
officialUrl: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
githubUrl: ""
paperUrl: ""
relevancePi67: 95
relevanceAios: 99
maturity: 83
related: ["gemini-decision-1","pi-67-evaluation","aios-decision-plane"]
timeline:
  - date: 2026-12-15
    title: "公开材料核验"
    summary: "Google 12 月 15 日发布 gemini-decision-2，支持文字、图片、音频、视频、PDF，最长 256K 上下文。官方报告 AA Decision Index 79 分、端到端延迟 120–170ms；输入每百万 Token 0.10 美元、输出不收费，同一请求共享输入计费一次。指标未经独立复测，不代表长视频端到端延迟。"
    status: research
sources:
  - title: "Google 官方发布"
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
    published: "2026-12-15"
---

## 工程判断

Google 12 月 15 日发布 gemini-decision-2，支持文字、图片、音频、视频、PDF，最长 256K 上下文。官方报告 AA Decision Index 79 分、端到端延迟 120–170ms；输入每百万 Token 0.10 美元、输出不收费，同一请求共享输入计费一次。指标未经独立复测，不代表长视频端到端延迟。

一份证据可复用给多个有明确选项的判断，减少逐题生成和解析开销。 工程成熟度 83/100 · research，未完成独立部署验证。

## 研究启发

研究多模态内容分类、质量初筛和工具路由；以目标任务校准阈值，开放式理解及独立权限控制仍需其他组件。
