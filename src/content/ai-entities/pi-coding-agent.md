---
name: Pi Coding Agent
kind: project
summary: 开源 Coding Agent 与可扩展 Agent Harness，近期 v1.4.0 改进多模态分类、会话压缩、Codemode 并发和 Windows 兼容性。
firstSeen: 2026-10-26
updated: 2026-12-26
status: research
tags: [coding-agent, agent-harness, context-engineering, session, cross-platform]
officialUrl: "https://pi.dev/"
githubUrl: "https://github.com/earendil-works/pi"
paperUrl: ""
relevancePi67: 99
relevanceAios: 61
maturity: 87
related: ["goose","oppi","pi-roam","ling-harness"]
timeline:
  - date: 2026-10-21
    title: Pi v1.4.0 发布
    summary: 官方版本记录新增多模态分类器图像输入、模型配置参考、弹性摘要输出上限、Codemode 等待空闲 worker 和 Windows 相关修复。
  - date: 2026-10-26
    title: 首次纳入 AI Radar 长期跟踪
    summary: 依据官方版本记录建立项目实体，维持 RESEARCH；工程成熟度代表已有可评测代码与版本迭代，不代表目标产品已完成集成验证。
    status: research
  - date: 2026-12-17
    title: "Harness Hub 第三方 Oppi 扩展"
    summary: "公开扩展通过工具反馈及系统提示优化 Pi；作者使用同一排行榜轨迹进行设计，未做严格留出验证。并非 Pi 核心版本发布，保留原成熟度。"
    status: research
  - date: 2026-12-21
    title: "Pi Roam 与 Pi Durable 生态进展"
    summary: "12 月 21 日 Earendil 发布独立 Pi Roam Alpha 并披露种子轮；不是 Pi CLI 核心版本更新。"
    status: research
  - date: 2026-12-24
    title: "Ling-Harness 第三方派生项目"
    summary: "12 月 24 日 inclusionAI 发布独立 Pi 派生项目 Ling-Harness，面向长任务恢复、保真压缩与可选验证。并非 Pi 官方核心版本更新；保留成熟度 87。"
    status: research
sources:
  - title: "Ling-Harness 官方版本记录"
    url: "https://github.com/inclusionAI/Ling-Harness/releases"
    published: "2026-12-24"
  - title: "Earendil announcement"
    url: "https://earendil.com/posts/announcing-roam-and-seed/"
    published: "2026-12-21"
  - title: "Harness Hub: Oppi"
    url: "https://huggingface.co/blog/harness-hub/introducing-oppi-a-pi-plugin-optimized-for-the-har"
    published: "2026-12-17"
  - title: "Pi v1.4.0 official release"
    url: "https://github.com/earendil-works/pi/releases/tag/v1.4.0"
    published: "2026-10-21"
  - title: "Pi official repository"
    url: "https://github.com/earendil-works/pi"
---

## 核心解读

把分类、并发、会话摘要和模型路由放在可组合的 Agent Harness 层，可以避免把每个任务都交给大型通用模型。1.4.0 修复了长推理内容导致摘要输出触顶、Codemode worker 繁忙时直接失败等工程问题。

## 评测建议

评测会话恢复、上下文压缩一致性、并发排队、Windows 交互和自定义模型适配。现有项目与版本均通过官方仓库直接来源核验；没有独立测量目标工程中的稳定性。

## 2026-12-22 补充

Pi Roam 是独立的协作产品，保留 Pi Coding Agent 原成熟度 87；生产隔离能力需单独评测。

## 2026-12-26 补充

12 月 24 日 inclusionAI 发布独立 Pi 派生项目 Ling-Harness，面向长任务恢复、保真压缩与可选验证。并非 Pi 官方核心版本更新；保留成熟度 87。
