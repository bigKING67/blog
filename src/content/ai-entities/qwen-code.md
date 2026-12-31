---
name: "Qwen Code"
kind: project
summary: "Apache 2.0 Coding Agent；v0.35.0 增强运行时资源治理、实验性 Swarm 及可审计技能草稿安装。"
firstSeen: 2026-12-15
updated: 2026-12-31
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
  - date: 2026-12-28
    title: "v0.33.1 运行时与会话治理"
    summary: "官方 Release 新增 macOS arm64 与 glibc Linux x64/arm64 独立可执行文件构建路径、ACP 会话接口、待审批问题可见性及只读 Harness 记录；加密备份是内部基础设施，尚未启动用户备份。保留成熟度 85，未实测。"
    status: research
  - date: 2026-12-30
    title: "v0.35.0 运行时资源与受控技能学习"
    summary: "支持空闲运行时释放、运行中插入用户消息、压缩与模型切换事件可见性、默认关闭的实验性 Swarm，以及学习到的技能草稿可审计安装和回滚。保留成熟度 85，未进行独立测试。"
    status: research
sources:
  - title: "官方 v0.35.0 Release"
    url: "https://github.com/QwenLM/qwen-code/releases/tag/v0.35.0"
    published: "2026-12-30"
  - title: "官方 v0.33.1 Release"
    url: "https://github.com/QwenLM/qwen-code/releases/tag/v0.33.1"
    published: "2026-12-28"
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

## 2026-12-29 更新

12 月 28 日发布的 v0.33.1 将 CLI、daemon、serve 的独立打包及会话接口继续统一。研究客户端与运行时解耦、会话审批和跨平台分发；构建支持不意味着所有平台已有预编译成品。内部加密备份尚未成为可用用户功能，工作区隔离仍须验证。

## 2026-12-31 更新

研究学习策略的草稿、审核、安装、回滚及执行轨迹的分离。实验性 Swarm 默认关闭，不代表已经具备生产级多人隔离或故障恢复。
