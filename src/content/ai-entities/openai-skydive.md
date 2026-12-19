---
name: "OpenAI Skydive"
kind: product
summary: "基于连续屏幕与语音流的实时桌面操作交互。"
firstSeen: 2026-12-16
updated: 2026-12-19
status: research
tags: ["computer-use","agent","streaming"]
officialUrl: "https://openai.com/index/meet-skydive/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 83
maturity: 80
related: ["dexter-1","amphionlive","pi-67-computer-use","pi-67-runtime","inkling-interaction"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "12 月 14 日 OpenAI 发布 macOS 桌面端 Skydive，持续传入桌面视频与音频，支持语音、文本和用户即时接管。官方同模型动作响应测试 Default 为旧方案 17 倍、Fastest 为 26 倍；OSWorld 2.1 任务约 2 分钟对比 11 分钟，准确率相近。这是厂商实验，非所有应用表现。向符合地区条件的 Pro 及 Business Premium 用户逐步推出，Windows 在首发时尚未开放，12 月 18 日官方确认 Windows 桌面端已提供。官方称不保存屏幕图像/视频和麦克风音频，但安全触发时可能保留文字记录、画面摘要及动作记录。未核实独立 SDK 或开放权重。"
    status: research
  - date: 2026-12-18
    title: "Windows 桌面端开放"
    summary: "OpenAI 在原始公告追加 12 月 18 日更新，确认 Skydive 已在 Windows ChatGPT 桌面应用提供。账户资格及分批开放仍需实测；未核实独立 SDK。"
    status: research
sources:
  - title: "OpenAI 官方公告"
    url: "https://openai.com/index/meet-skydive/"
    published: "2026-12-14"
  - title: "官方使用指南"
    url: "https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac"
---

## 工程判断

12 月 14 日 OpenAI 发布 macOS 桌面端 Skydive，持续传入桌面视频与音频，支持语音、文本和用户即时接管。官方同模型动作响应测试 Default 为旧方案 17 倍、Fastest 为 26 倍；OSWorld 2.1 任务约 2 分钟对比 11 分钟，准确率相近。这是厂商实验，非所有应用表现。向符合地区条件的 Pro 及 Business Premium 用户逐步推出，Windows 尚未开放。官方称不保存屏幕图像/视频和麦克风音频，但安全触发时可能保留文字记录、画面摘要及动作记录。未核实独立 SDK 或开放权重。

桌面 Agent 的感知、推理和执行可以并行，低延迟同时要求独立安全检查及用户接管能力。 工程成熟度 80/100 · research，并非独立性能验证。

## 研究启发

pi-67 可研究连续观察、动作反馈、低延迟权限检查及明确取消；AIOS 可研究桌面交互辅助，而非用 GUI 替代稳定 API。
