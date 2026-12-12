---
name: "GPT-6.3 Astra"
kind: model
summary: "OpenAI 新旗舰模型，支持音频直接理解、视频理解工具和长时间持续推理。"
firstSeen: 2026-12-12
updated: 2026-12-12
status: research
tags: ["frontier-model","coding-agent","audio","video","persistent-agent"]
officialUrl: "https://openai.com/index/introducing-gpt-6-3-astra/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 97
maturity: 85
related: ["gpt-6-2-astra","pi-67-evaluation","aios-video-rag"]
timeline:
  - date: 2026-12-11
    title: "公开发布或论文提交"
    summary: "12 月 11 日发布。官方报告可联合感知声音和动作，支持视频局部高帧率复查；Responses API 视频能力通过专门工具暴露。标准短上下文文本输入/缓存输入/输出每百万 Token 为 8/0.40/40 美元；超过 272K 输入采用长上下文价格。厂商评测和示例未独立复现；持续执行权限风险仍需治理。"
    status: research
sources:
  - title: "官方发布"
    url: "https://openai.com/index/introducing-gpt-6-3-astra/"
    published: "2026-12-11"
  - title: "模型文档"
    url: "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
  - title: "系统卡"
    url: "https://deploymentsafety.openai.com/gpt-6-3-astra"
---

## 工程判断

12 月 11 日发布。官方报告可联合感知声音和动作，支持视频局部高帧率复查；Responses API 视频能力通过专门工具暴露。标准短上下文文本输入/缓存输入/输出每百万 Token 为 8/0.40/40 美元；超过 272K 输入采用长上下文价格。厂商评测和示例未独立复现；持续执行权限风险仍需治理。

原生音画证据和持续执行为复杂多模态及研发任务提供新候选，不等于低成本批处理。 成熟度 85/100 · research，不代表独立性能认证。

## 研究启发

pi-67 可在隔离环境评价长任务完成率和成本；AIOS 可测试音画事件定位及疑难样本复核，不默认用于所有素材。
