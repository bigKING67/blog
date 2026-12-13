---
name: "Meta / Berkeley ArtRL"
kind: framework
summary: "在强化学习期间依据当前策略的执行轨迹动态调整训练任务难度的异步 SDK。"
firstSeen: 2026-12-13
updated: 2026-12-13
status: research
tags: ["agent-training","reinforcement-learning","evaluation","self-improvement"]
officialUrl: "https://github.com/facebookresearch/ArtRL"
githubUrl: "https://github.com/facebookresearch/ArtRL"
paperUrl: ""
relevancePi67: 97
relevanceAios: 93
maturity: 66
related: ["mini-frontier-lab","harness-adapters-safe-rl","pi-67-evaluation","review-craft-evaluation"]
timeline:
  - date: 2026-12-13
    title: "公开进展核验"
    summary: "12 月 11–12 日公开传播，本次核验官方源码，精确首发时间未确认。对全成功或全失败的采样组异步修改任务；独立验证器在新沙箱检查修改后的任务，版本化任务池热加载。作者报告 Terminal-Bench 2.1 avg@5：Qwen3.5-9B 固定任务 RL 31.0%，ArtRL 40.2%；35B-A3B 为 39.6% 和 46.1%；122B-A10B 在第 200 步为 50.8% 和 56.0%。源码 BSD-3-Clause，提供测试和复现说明。未独立运行。"
    status: research
sources:
  - title: "官方代码与实验说明"
    url: "https://github.com/facebookresearch/ArtRL"
---

## 工程判断

12 月 11–12 日公开传播，本次核验官方源码，精确首发时间未确认。对全成功或全失败的采样组异步修改任务；独立验证器在新沙箱检查修改后的任务，版本化任务池热加载。作者报告 Terminal-Bench 2.1 avg@5：Qwen3.5-9B 固定任务 RL 31.0%，ArtRL 40.2%；35B-A3B 为 39.6% 和 46.1%；122B-A10B 在第 200 步为 50.8% 和 56.0%。源码 BSD-3-Clause，提供测试和复现说明。未独立运行。

使训练难度适应学习进度，避免组内奖励无差异的样本持续浪费训练预算；仍需防范奖励投机和测试泄漏。 工程成熟度 66/100 · research，不代表独立性能认证。

## 研究启发

pi-67 可研究基于失败轨迹生成难度适当的可验证任务；AIOS 可借鉴动态困难样本课程，先建立隔离验收集，再考虑专用模型训练。
