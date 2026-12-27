---
name: "Ling-Harness"
kind: project
summary: "蚂蚁 inclusionAI 基于 Pi 的长程终端 Agent，提供输出异常恢复、保真压缩、确定性工具语义及可选独立验证。"
firstSeen: 2026-12-26
updated: 2026-12-26
status: research
tags: ["agent-harness","coding-agent","context-engineering","evaluation"]
officialUrl: "https://github.com/inclusionAI/Ling-Harness"
githubUrl: "https://github.com/inclusionAI/Ling-Harness"
paperUrl: ""
relevancePi67: 99
relevanceAios: 92
maturity: 65
related: ["pi-coding-agent","oppi","pi-67-runtime","pi-67-context-engine","pi-67-evaluation"]
timeline:
  - date: 2026-12-24
    title: "v1.0.0 首次公开版本"
    summary: "MIT；保留 Pi Agent loop，内置插件可单独关闭，验证循环需主动启用。任务锚定、逐字保留摘要片段、日志首尾保留，配合超时、退出码与工作目录语义改善长任务。支持 SDK/RPC 及多平台二进制。没有内建权限隔离，未实测压缩延迟、任务成功率或兼容性。"
    status: research
sources:
  - title: "官方源码"
    url: "https://github.com/inclusionAI/Ling-Harness"
  - title: "官方版本记录"
    url: "https://github.com/inclusionAI/Ling-Harness/releases"
    published: "2026-12-24"
  - title: "上游归属 NOTICE"
    url: "https://github.com/inclusionAI/Ling-Harness/blob/main/NOTICE"
---

## 核心解读

MIT；保留 Pi Agent loop，内置插件可单独关闭，验证循环需主动启用。任务锚定、逐字保留摘要片段、日志首尾保留，配合超时、退出码与工作目录语义改善长任务。支持 SDK/RPC 及多平台二进制。没有内建权限隔离，未实测压缩延迟、任务成功率或兼容性。

## 工程判断

65/100 · research。有公开实现或部署路径，具有实际试验价值。 尚未独立复现实验或完成业务验收。

## 研究行动

对照 Pi 和 Oppi 测试长任务证据保留、工具失败恢复、独立验收及成本；在隔离环境实验，不直接替换生产运行时。
