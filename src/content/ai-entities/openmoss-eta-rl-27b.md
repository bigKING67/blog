---
name: "OpenMOSS ETA-RL-27B"
kind: model
summary: "基于 Qwen3.8-27B 的多模态具身任务 Agent，使用可验证强化学习；公开 BF16 权重与标准化仿真评测。"
firstSeen: 2026-12-28
updated: 2026-12-28
status: research
tags: ["multimodal","agent","rlvr","robotics"]
officialUrl: "https://huggingface.co/OpenMOSS-Team/ETA-RL-27B"
githubUrl: ""
paperUrl: ""
relevancePi67: 93
relevanceAios: 78
maturity: 63
related: ["pi-coding-agent","pi-67-evaluation","aios-visual-memory"]
timeline:
  - date: 2026-12-26
    title: "公开具身 Agent 权重"
    summary: "模型卡报告 438 项任务的 2190 次仿真中成功 1736 次（79.27%）；未见 VLABench 五轨 190/250（76%）。作者自报，未独立复现。发布日来自 12 月 26 日报道。"
    status: research
sources:
  - title: "官方模型卡与权重"
    url: "https://huggingface.co/OpenMOSS-Team/ETA-RL-27B"
  - title: "12 月 26 日发布报道"
    url: "https://www.monoscoops.com/story/openmoss-eta-rl-robot-agent-model-f3747083/"
---

## 工程判断

官方卡标注 Apache-2.0，27B BF16、262144 上下文，支持多视角观察和机器人状态；不等于消费级单卡可部署，也不等于真实机器人安全。成熟度 63：有可下载工件和明确评测，但未独立验证。研究可验证任务、环境状态和独立验收，优先仿真。
