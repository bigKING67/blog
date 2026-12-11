---
name: "REVIVE"
kind: paper
summary: "可修订的版本化事件记忆控制器，用于固定预算下的流式视频理解。"
firstSeen: 2026-12-11
updated: 2026-12-11
status: watch
tags: ["video","memory","retrieval","streaming"]
officialUrl: "https://arxiv.org/abs/2612.12422"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.12422"
relevancePi67: 91
relevanceAios: 98
maturity: 38
related: ["videotapestry","video-relook","videojson"]
timeline:
  - date: 2026-12-11
    title: "核验一手来源并纳入研究"
    summary: "12 月 8 日提交论文。使用临时事件账本、旧事件子空间、可追溯边界证据与风险预算；支持移动、拆分、合并和重开事件。作者在三种冻结视觉模型上报告同等 6K Token 预算下优于 HERMES；消融中 OVO Backward Tracing 提高 2.62 点，修订遗憾由 18 降至 7 点。结果未独立复现。论文列出代码地址但本次无法访问，未核实可运行实现及许可。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.12422"
    published: "2026-12-08"
  - title: "完整技术报告"
    url: "https://arxiv.org/html/2612.12422v1"
---

## 工程判断

12 月 8 日提交论文。使用临时事件账本、旧事件子空间、可追溯边界证据与风险预算；支持移动、拆分、合并和重开事件。作者在三种冻结视觉模型上报告同等 6K Token 预算下优于 HERMES；消融中 OVO Backward Tracing 提高 2.62 点，修订遗憾由 18 降至 7 点。结果未独立复现。论文列出代码地址但本次无法访问，未核实可运行实现及许可。

早期错误的事件归属可能比遗忘更隐蔽；可修订状态减少不可逆信息组织错误。 成熟度 38/100 · watch，为工程就绪判断，不代表独立性能认证。

## 研究启发

AIOS 视频检索可保存事件 ID、原始时间证据、版本及修订原因，并用局部回看纠正边界；pi-67 可借鉴有来源的可修订记忆。流式评测结果不能直接外推离线短视频。
