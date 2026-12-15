---
name: "DeepSeek V4.1 Flash"
kind: model
summary: "12 月 14 日发布 1214 权重更新，改善并行工具调用、长任务和图形界面操作。"
firstSeen: 2026-12-15
updated: 2026-12-15
status: research
tags: ["model","agent","computer-use","coding"]
officialUrl: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 88
maturity: 84
related: ["deepseek-harness","pi-67-evaluation","pi-67-computer-use"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "官方公告确认 Web、App 与 API 已更新，原 deepseek-flash 调用方式及价格不变；模型卡标注 MIT 权重。作者在 Terminal-Bench 4.1 报告 61.1（1017 版 39.2），Terminal-Bench Science 0.1 为 46.5（11.3），OSWorld V2.1 离线 82 题子集为 83.3（74.9）。编码评测新版采用 Claude Code harness，不能直接视为同条件独立比较。官方称并行工具调用在相近输出长度下缩短任务等待；HF 页面标注总参数约 763B，不能视为小型本地模型。Computer Use 由客户端执行，需要独立权限和状态校验。"
    status: research
sources:
  - title: "官方 1214 发布"
    url: "https://api-docs.deepseek.com/news/news261214/"
    published: "2026-12-14"
  - title: "官方模型卡与权重"
    url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
  - title: "Computer Use 指南"
    url: "https://api-docs.deepseek.com/guides/computer_use/"
---

## 工程判断

官方公告确认 Web、App 与 API 已更新，原 deepseek-flash 调用方式及价格不变；模型卡标注 MIT 权重。作者在 Terminal-Bench 4.1 报告 61.1（1017 版 39.2），Terminal-Bench Science 0.1 为 46.5（11.3），OSWorld V2.1 离线 82 题子集为 83.3（74.9）。编码评测新版采用 Claude Code harness，不能直接视为同条件独立比较。官方称并行工具调用在相近输出长度下缩短任务等待；HF 页面标注总参数约 763B，不能视为小型本地模型。Computer Use 由客户端执行，需要独立权限和状态校验。

评价 Agent 的核心指标应包括端到端成功率、耗时与工具往返，而非只有生成速度。API 更新与开放权重为研究提供路径，不等于业务验证。 工程成熟度 84/100 · research，不是独立性能认证。

## 研究启发

pi-67 可对比固定任务、相同 Harness、并行工具策略和失败恢复；AIOS 可评估其图像理解及复杂任务规划，但不能从 GUI 评测推导原生视频音频能力。
