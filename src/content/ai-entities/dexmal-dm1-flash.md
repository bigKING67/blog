---
name: "Dexmal DM1-Flash"
kind: model
summary: "约 5B 的具身模型，统一显式推理和机器人动作策略，支持 Thinking / Non-Thinking 两种执行方式。"
firstSeen: 2026-12-29
updated: 2026-12-29
status: research
tags: ["robotics","multimodal","agent","embodied-ai"]
officialUrl: "https://github.com/dexmal/opendm"
githubUrl: "https://github.com/dexmal/opendm"
paperUrl: ""
relevancePi67: 87
relevanceAios: 81
maturity: 65
related: ["openmoss-eta-rl-27b","pi-67-evaluation","aios-visual-memory"]
timeline:
  - date: 2026-12-28
    title: "DM1-Flash 发布与 vLLM-Omni 支持"
    summary: "官方仓库记录约 5B 模型、跨机器人动作表示、视觉反馈纠偏以及单 GPU vLLM-Omni 支持。Dexinf 示例在 RTX 4090 测试；H100 仅验证检测。未成功直接读取权重卡与技术博客，许可及性能不作已验证结论。"
    status: research
sources:
  - title: "官方仓库及 12 月 28 日发布记录"
    url: "https://github.com/dexmal/opendm"
    published: "2026-12-28"
---

## 工程判断

官方仓库记录约 5B 模型、跨机器人动作表示、视觉反馈纠偏以及单 GPU vLLM-Omni 支持。Dexinf 示例在 RTX 4090 测试；H100 仅验证检测。未成功直接读取权重卡与技术博客，许可及性能不作已验证结论。

工程成熟度 65/100（research）：已有可研究工件及运行路径，未独立验收，不代表生产就绪。

## 研究启发

研究将动作计划、观测、执行与独立验收组织成闭环；不把具身任务效果外推为电商视频理解能力。
