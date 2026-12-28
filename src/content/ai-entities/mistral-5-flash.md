---
name: "Mistral 5 Flash Preview"
kind: model
summary: "Mistral 5 系列 422B 总参数、约 24B 激活的图文 MoE，面向复杂 Agent 与编程任务。"
firstSeen: 2026-12-19
updated: 2026-12-28
status: research
tags: ["moe","open-weights","coding","multimodal"]
officialUrl: "https://mistral.ai/news/mistral-5/"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 83
maturity: 77
related: ["mistral-large-4","mistral-5-nano","pi-67-evaluation"]
timeline:
  - date: 2026-12-17
    title: "公开发布及一手资料核验"
    summary: "官方发布 API 预览和权重，每百万输入、缓存输入、输出 Token 分别为 0.21、0.025、0.60 美元。官方从 200 个未用于训练的内部历史 PR 构建测试，报告 Flash 解决率 77%，Mistral Large 4 为 60%；不是独立复现或通用编程排行榜。权重使用定制开放许可，不等同 MIT，模型托管商业服务等需要核对条款。"
    status: research
  - date: 2026-12-26
    title: "Vibe Harness 组合评测变化"
    summary: "Artificial Analysis 当前 Vibe + Flash (Max) 指数 47、24.5 分钟、0.63 美元/任务；12 月 26 日媒体报道旧值 43、0.67 美元。是组合评测而非权重升级，具体 harness 变更待核验。"
    status: research
sources:
  - title: "Mistral 官方发布"
    url: "https://mistral.ai/news/mistral-5/"
  - title: "官方模型卡与权重"
    url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
  - title: "Artificial Analysis Vibe 直接评测页面"
    url: "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
  - title: "The Decoder 历史对照报道"
    url: "https://the-decoder.com/mistral-5-nano-jumps-11-points-in-coding-agent-test-after-vibe-update/"
    published: "2026-12-26"
---

## 工程判断

官方发布 API 预览和权重，每百万输入、缓存输入、输出 Token 分别为 0.21、0.025、0.60 美元。官方从 200 个未用于训练的内部历史 PR 构建测试，报告 Flash 解决率 77%，Mistral Large 4 为 60%；不是独立复现或通用编程排行榜。权重使用定制开放许可，不等同 MIT，模型托管商业服务等需要核对条款。

成熟度 77/100 · research：存在直接发布材料及可实际评测的工件或服务，尚未完成独立生产验收。

## 研究启发

以相同 Harness、任务、预算和验收器比较开放模型，记录质量、总延迟及单位合格任务成本。

## 12 月 26 日进展

Artificial Analysis 当前 Vibe + Flash (Max) 指数 47、24.5 分钟、0.63 美元/任务；12 月 26 日媒体报道旧值 43、0.67 美元。是组合评测而非权重升级，具体 harness 变更待核验。
