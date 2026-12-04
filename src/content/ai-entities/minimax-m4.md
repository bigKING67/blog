---
name: "MiniMax M4"
kind: model
summary: "原生多模态旗舰，官方文档列出 2.74T 总参数与 1M 上下文；API 已列出价格，开放权重尚未核实可下载。"
firstSeen: 2026-12-04
updated: 2026-12-04
status: research
tags: ["frontier-model","coding","multimodal","agent"]
officialUrl: "https://platform.minimax.io/docs/guides/models-intro"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 88
maturity: 78
related: []
timeline:
  - date: 2026-12-03
    title: "公开发布或研究更新"
    summary: "原生多模态旗舰，官方文档列出 2.74T 总参数与 1M 上下文；API 已列出价格，开放权重尚未核实可下载。 官方输入、输出、缓存读取单价分别为每百万 Token 0.80、3.10、0.05 美元。OpenRouter 列出 66B 激活参数及文本、图片、视频输入。不能将发布方的开放权重定位等同于权重已发布。"
    status: research
sources:
  - title: "MiniMax model overview"
    url: "https://platform.minimax.io/docs/guides/models-intro"
    published: "2026-12-03"
  - title: "MiniMax API pricing"
    url: "https://platform.minimax.io/docs/pricing/overview"
    published: "2026-12-03"
  - title: "OpenRouter model page"
    url: "https://openrouter.ai/minimax/minimax-m4"
    published: "2026-12-03"
---

## 工程判断

官方输入、输出、缓存读取单价分别为每百万 Token 0.80、3.10、0.05 美元。OpenRouter 列出 66B 激活参数及文本、图片、视频输入。不能将发布方的开放权重定位等同于权重已发布。 长程编码与复杂任务的新远程评测候选；实际单位成功任务成本比单价更重要。 成熟度 78/100 表示工程评测就绪程度，不代表模型质量排名；作者实验未在本知识库独立复现。

## 下一步

pi-67 在固定任务、工具、预算下比较模型与失败率；AIOS 可测试复杂创作规划和视频分析，但不应直接替代低成本感知模型。
