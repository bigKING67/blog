---
name: "SmolSwarm-9B"
kind: model
summary: "通过成功的团队协作轨迹自蒸馏训练 Qwen3.5-9B，使 Agent 学会共享证据和协作。"
firstSeen: 2026-12-18
updated: 2026-12-18
status: research
tags: ["multi-agent","self-distillation","training","open-weights"]
officialUrl: "https://huggingface.co/blog/smolswarm"
githubUrl: ""
paperUrl: ""
relevancePi67: 97
relevanceAios: 93
maturity: 70
related: ["pi-67-evaluation","aios-team-collaboration","artrl"]
timeline:
  - date: 2026-12-17
    title: "公开材料核验"
    summary: "作者使用 4119 条轨迹全参数 SFT，仅对目标 Agent 的自身输出计算损失。AoPS Bench 四个训练后 Agent 得 76.0%，平均 75600 输出 Token；16 个基座 Agent 得 74.6%，约 360000 Token。单人轨迹 SFT 在该实验提高单人分数却降低团队成绩。权重标注 Apache 2.0；数据权利另查。数学基准不能外推到软件或视频生产，延迟为推导值。"
    status: research
sources:
  - title: "Hugging Face 原始研究"
    url: "https://huggingface.co/blog/smolswarm"
    published: "2026-12-17"
  - title: "官方模型卡"
    url: "https://huggingface.co/HuggingFaceSwarms/SmolSwarm-9B"
---

## 核心解读

作者使用 4119 条轨迹全参数 SFT，仅对目标 Agent 的自身输出计算损失。AoPS Bench 四个训练后 Agent 得 76.0%，平均 75600 输出 Token；16 个基座 Agent 得 74.6%，约 360000 Token。单人轨迹 SFT 在该实验提高单人分数却降低团队成绩。权重标注 Apache 2.0；数据权利另查。数学基准不能外推到软件或视频生产，延迟为推导值。

协作策略本身是可训练能力，并非仅增加 Agent 数量。

## 工程判断

70/100 · research：有公开模型、训练数据说明与研究配方，尚未独立复现跨领域效果。 厂商和作者实验非独立验证。

## 研究行动

构建共享证据板，比较单 Agent、独立投票和协作在等预算留出任务上的结果；训练前先建立独立验证器。
