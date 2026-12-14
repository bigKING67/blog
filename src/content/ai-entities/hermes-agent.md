---
name: Hermes Agent
kind: project
summary: Nous Research 的开放 Agent 项目，适合作为长期记忆、Skill 与跨平台 Gateway 的研究对象。
firstSeen: 2026-10-08
updated: 2026-12-14
status: research
tags: [agent, memory, skills, gateway]
officialUrl: "https://hermes-agent.nousresearch.com/"
githubUrl: "https://github.com/NousResearch/hermes-agent"
paperUrl: ""
relevancePi67: 93
relevanceAios: 89
maturity: 88
related: ["pi-67-runtime","pi-67-context-memory"]
timeline:
  - date: 2026-10-08
    title: 首次进入 AI 简报 / 技术研究
    summary: 历史提及记录已从此前简报回填到 AI Radar；后续更新时应重新核验一手来源与成熟度。
    status: research
  - date: 2026-10-15
    title: 一手来源核验
    summary: 已通过官方站点、官方 GitHub 或官方文档确认该实体真实存在，并补充长期可追溯来源。
    status: research
  - date: 2026-11-20
    title: Hermes Agent v0.23.3 正式补丁发布
    summary: 官方 Release 记录 Prompt Cache 生命周期控制、工具结果归档和主动裁剪、可替换持久化接口及 SQLite 后端；因缺少独立的大规模生产评测，将此前 90 分谨慎调整为 88 分，并保留 research 状态。
    status: research
  - date: 2026-12-12
    title: "Hermes Agent v1.0.3 正式补丁"
    summary: "12 月 12 日正式发布，覆盖桌面、CLI、Docker 与云端渠道，合并 372 个 PR。官方披露预先准备上下文压缩摘要、目标阻塞复查与恢复、插件热重载；Windows 新版本更新时会先排空 Gateway。发布记录明确有一项 Linux Desktop E2E 失败被豁免，不能认定全部测试通过。成熟度保留 88，research 不变。"
    status: research
sources:
  - title: "Hermes Agent official site"
    url: "https://hermes-agent.nousresearch.com/"
  - title: "Hermes Agent GitHub"
    url: "https://github.com/NousResearch/hermes-agent"
  - title: "Hermes Agent v0.23.3 official release"
    url: "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.3"
    published: "2026-11-20"
  - title: "Hermes Agent v1.0.3 官方 Release"
    url: "https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3"
    published: "2026-12-12"
---

## 历史导入说明

这是从此前 AI 深度简报中回填的历史实体。当前条目先保存“曾被关注以及为什么被关注”的事实，不把旧简报中的所有技术细节直接视为永久有效结论。

后续每日 Intelligence Pipeline 再遇到该实体时，应优先补充一手来源、更新成熟度、状态和时间线，而不是重复创建新条目。

## 当前关注点

Nous Research 的开放 Agent 项目，适合作为长期记忆、Skill 与跨平台 Gateway 的研究对象。11 月 20 日 v0.23.3 的重要新证据是缓存生命周期管理、工具结果裁剪与归档、以及存储层抽象；官方更新说明仍不是独立性能复现。

## 2026-12-14 更新

12 月 12 日正式发布，覆盖桌面、CLI、Docker 与云端渠道，合并 372 个 PR。官方披露预先准备上下文压缩摘要、目标阻塞复查与恢复、插件热重载；Windows 新版本更新时会先排空 Gateway。发布记录明确有一项 Linux Desktop E2E 失败被豁免，不能认定全部测试通过。成熟度保留 88，research 不变。
