---
name: "AmphionLive"
kind: project
summary: "将全双工语音交互前端与异步 Coding Agent 后端解耦，支持多种 Agent 宿主。"
firstSeen: 2026-12-14
updated: 2026-12-14
status: research
tags: ["voice","agent","full-duplex","runtime"]
officialUrl: "https://amphionlive.github.io/"
githubUrl: "https://github.com/AmphionTeam/AmphionLive"
paperUrl: "https://arxiv.org/abs/2612.13684"
relevancePi67: 98
relevanceAios: 85
maturity: 74
related: ["pi-coding-agent","sov-omni-1-mini","pi-67-runtime","pi-67-local-agent"]
timeline:
  - date: 2026-12-08
    title: "公开研究及发布材料核验"
    summary: "12 月 8 日提交论文，仓库 12 月 9 日记录技术报告。官方提供 0.6B、1.7B、4B、9B 模型，80ms 交互帧、并行监听和说话、任务委托与打断；EmiliaDuplex 包含作者报告的 5.58 万小时生成式双通道对话。Pi、Claude Code、Codex CLI、DeepSeek Harness 有接入说明。官方单次调用 A100 测得 1.7B+NF4 Talker 峰值 13.3 GiB、4B BF16 19.9 GiB；另有 Apple Silicon MLX 路径。代码和权重声明 Apache 2.0，上游组件及数据许可应单独检查。"
    status: research
sources:
  - title: "技术报告"
    url: "https://arxiv.org/abs/2612.13684"
    published: "2026-12-08"
  - title: "官方仓库与部署说明"
    url: "https://github.com/AmphionTeam/AmphionLive"
---

## 工程判断

12 月 8 日提交论文，仓库 12 月 9 日记录技术报告。官方提供 0.6B、1.7B、4B、9B 模型，80ms 交互帧、并行监听和说话、任务委托与打断；EmiliaDuplex 包含作者报告的 5.58 万小时生成式双通道对话。Pi、Claude Code、Codex CLI、DeepSeek Harness 有接入说明。官方单次调用 A100 测得 1.7B+NF4 Talker 峰值 13.3 GiB、4B BF16 19.9 GiB；另有 Apple Silicon MLX 路径。代码和权重声明 Apache 2.0，上游组件及数据许可应单独检查。

语音对话与长任务执行的时间尺度不同，独立前端能在后台工作期间维持可打断的交流；尚无独立延迟、取消及安全验证。 工程成熟度 74/100 · research，不是独立性能认证。

## 研究启发

pi-67 可测试统一语音适配器、取消语义与进度事件；AIOS 可研究语音工作入口，但它不是素材音色、BGM 或音效分析模型。
