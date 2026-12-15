---
name: DeepSeek Harness
kind: project
summary: Coding Agent Harness，重点关注 Worktree、Session State、Working Directory 与远程执行。
firstSeen: 2026-10-12
updated: 2026-12-15
status: research
tags: [agent-harness, worktree, remote-runtime]
officialUrl: "https://www.deepseek.com/en/harness/"
githubUrl: "https://github.com/deepseek-ai/deepseek-harness"
paperUrl: ""
relevancePi67: 95
relevanceAios: 84
maturity: 65
related: [dsh-superagent-prototype, deepseek-v4-1-flash]
timeline:
  - date: 2026-10-12
    title: 首次进入 AI 简报 / 技术研究
    summary: 历史提及记录已从此前简报回填到 AI Radar；后续更新时应重新核验一手来源与成熟度。
    status: research
  - date: 2026-10-15
    title: 一手来源核验
    summary: 已通过官方站点、官方 GitHub 或官方文档确认该实体真实存在，并补充长期可追溯来源。
    status: research
  - date: 2026-11-07
    title: 关联 dsh-superagent 公开研究原型
    summary: DeepSeek Harness 团队发布 GitHub/飞书事件驱动的单仓库主动式 Coding Agent 原型；仅供研究参考，不能据此提升 Harness 整体成熟度或宣称官方正式产品。
    status: research
  - date: 2026-12-14
    title: "1214 模型与 Computer Use 集成"
    summary: "官方指南记录 DSH 内置 Computer Use 插件默认关闭，支持 Windows 与 macOS 授权操作。该能力依赖模型、宿主与实际权限；保留既有成熟度，未独立验证安全性。"
    status: research
sources:
  - title: "DeepSeek Harness official page"
    url: "https://www.deepseek.com/en/harness/"
  - title: "DeepSeek Harness GitHub"
    url: "https://github.com/deepseek-ai/deepseek-harness"
  - title: "DeepSeek dsh-superagent research prototype"
    url: "https://github.com/deepseek-ai/dsh-superagent-prototype"
    published: "2026-10-31"
  - title: "官方 Computer Use 指南"
    url: "https://api-docs.deepseek.com/guides/computer_use/"
  - title: "1214 官方发布"
    url: "https://api-docs.deepseek.com/news/news261214/"
    published: "2026-12-14"
---

## 历史导入说明

这是从此前 AI 深度简报中回填的历史实体。当前条目先保存“曾被关注以及为什么被关注”的事实，不把旧简报中的所有技术细节直接视为永久有效结论。

后续每日 Intelligence Pipeline 再遇到该实体时，应优先补充一手来源、更新成熟度、状态和时间线，而不是重复创建新条目。

## 当前关注点

Coding Agent Harness，重点关注 Worktree、Session State、Working Directory 与远程执行。
