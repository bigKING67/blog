---
name: "Perplexity Hydra 1 Flash"
kind: model
summary: "基于 GLM-5.3-Flash 的 321B MoE 研究模型，异步强化学习训练单体及共享消息板的多 Agent 研究。"
firstSeen: 2026-12-18
updated: 2026-12-18
status: research
tags: ["multi-agent","deep-research","reinforcement-learning","open-weights"]
officialUrl: "https://huggingface.co/perplexity-ai/hydra-1-flash"
githubUrl: "https://github.com/perplexityai/hydra"
paperUrl: ""
relevancePi67: 98
relevanceAios: 89
maturity: 72
related: ["smolswarm-9b","pi-67-deep-research","pi-67-evaluation"]
timeline:
  - date: 2026-12-16
    title: "公开材料核验"
    summary: "官方模型卡披露 MIT 权重、FP8-GPTQ 格式，288 专家中每 Token 激活 8 个。WANDR 高推理强度从单体 65.5% 平均奖励提升至四 Agent 80.6%，建模延迟从 97 降至 69.3 分钟。作者另引用 Vals AI 外部评测，原始外部报告本次未独立读取。模型规模不适合消费级单卡；可单独研究 Rust Harness、JavaScript 执行及异步消息板。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/perplexity-ai/hydra-1-flash"
  - title: "官方 Harness 和 CLI"
    url: "https://github.com/perplexityai/hydra"
  - title: "官方研究公告"
    url: "https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research"
---

## 核心解读

官方模型卡披露 MIT 权重、FP8-GPTQ 格式，288 专家中每 Token 激活 8 个。WANDR 高推理强度从单体 65.5% 平均奖励提升至四 Agent 80.6%，建模延迟从 97 降至 69.3 分钟。作者另引用 Vals AI 外部评测，原始外部报告本次未独立读取。模型规模不适合消费级单卡；可单独研究 Rust Harness、JavaScript 执行及异步消息板。

通过共同奖励与异步证据交换，探索更有效的研究型 Agent 团队。

## 工程判断

72/100 · research：有开放权重与 Harness，模型规模及复杂任务成本限制部署，未独立复测。 厂商和作者实验非独立验证。

## 研究行动

先用可替换模型接入消息板和证据验证，测量重复搜索率、证据覆盖、引用质量及任务总成本；执行环境须隔离。
