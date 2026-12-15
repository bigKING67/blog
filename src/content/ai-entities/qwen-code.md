---
name: "Qwen Code"
kind: project
summary: "Apache 2.0 开源 Coding Agent；v0.30.0 改进会话隔离、ACP 进程分片及 Hook 治理。"
firstSeen: 2026-12-15
updated: 2026-12-15
status: research
tags: ["coding-agent","runtime","worktree","acp"]
officialUrl: "https://github.com/QwenLM/qwen-code"
githubUrl: "https://github.com/QwenLM/qwen-code"
paperUrl: ""
relevancePi67: 97
relevanceAios: 83
maturity: 85
related: ["pi-coding-agent","deepseek-harness","pi-67-runtime","aios-agent-workspace"]
timeline:
  - date: 2026-12-13
    title: "公开材料核验"
    summary: "12 月 13 日 v0.30.0 正式发布，子会话可基于父会话已提交 HEAD 创建独立 Git worktree；qwen serve 默认每个 ACP 子进程承载 8 个会话，工作区默认活跃会话上限从 32 提升到 128。Hook 支持持久禁用、会话级熔断及恢复，跨会话搜索支持最多 256 个工作区并对过期运行时拒绝执行。官方仓库标注 Apache 2.0。会话上限不是实测吞吐量，worktree 不是安全沙箱。此为既有项目版本更新而非新项目首发。"
    status: research
sources:
  - title: "官方 v0.30.0 Release"
    url: "https://github.com/QwenLM/qwen-code/releases/tag/v0.30.0"
    published: "2026-12-13"
  - title: "官方源码及许可"
    url: "https://github.com/QwenLM/qwen-code"
---

## 工程判断

12 月 13 日 v0.30.0 正式发布，子会话可基于父会话已提交 HEAD 创建独立 Git worktree；qwen serve 默认每个 ACP 子进程承载 8 个会话，工作区默认活跃会话上限从 32 提升到 128。Hook 支持持久禁用、会话级熔断及恢复，跨会话搜索支持最多 256 个工作区并对过期运行时拒绝执行。官方仓库标注 Apache 2.0。会话上限不是实测吞吐量，worktree 不是安全沙箱。此为既有项目版本更新而非新项目首发。

跨宿主 Agent 的并发治理需要将会话、工作区、隔离和故障恢复从模型逻辑中抽离。 工程成熟度 85/100 · research，不是独立性能认证。

## 研究启发

pi-67 可参考进程池和会话恢复设计，测试资源占用、工作树清理、冲突检测；AIOS 可研究隔离任务工作区和状态恢复。
