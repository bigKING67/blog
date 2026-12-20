---
name: "INTELLECT-4"
kind: model
summary: "Prime Intellect 发布的文本 MoE 模型，针对递归语言模型执行环境和长程 Agent 工作进行联合后训练。"
firstSeen: 2026-12-20
updated: 2026-12-20
status: research
tags: ["agent","rlm","coding","reinforcement-learning"]
officialUrl: "https://www.primeintellect.ai/blog/intellect-4"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 88
maturity: 77
related: ["prime-agent"]
timeline:
  - date: 2026-12-18
    title: "公开发布"
    summary: "284B 总参数、13B 激活、1M 上下文，MIT 权重。以持久 Python 内核、程序化工具调用、子 Agent 和上下文压缩处理长期任务。模型卡提供专用 renderer；没有 Jinja chat template，vLLM 支持当时需 nightly。官方表中 APEX-Agents 1.1 为 64.3，DeepSWE 1.1 为 58.0，Terminal-Bench 2.1 为 81.0；不同模型使用不同 Harness，成绩不是同环境独立复现。"
    status: research
sources:
  - title: "Prime Intellect release"
    url: "https://www.primeintellect.ai/blog/intellect-4"
    published: "2026-12-18"
  - title: "Model card and weights"
    url: "https://huggingface.co/PrimeIntellect/INTELLECT-4"
    published: "2026-12-18"
---

## 工程判断

模型和执行环境可以共同训练；有效的上下文管理不只依靠更长输入。 284B 总参数、13B 激活、1M 上下文，MIT 权重。以持久 Python 内核、程序化工具调用、子 Agent 和上下文压缩处理长期任务。模型卡提供专用 renderer；没有 Jinja chat template，vLLM 支持当时需 nightly。官方表中 APEX-Agents 1.1 为 64.3，DeepSWE 1.1 为 58.0，Terminal-Bench 2.1 为 81.0；不同模型使用不同 Harness，成绩不是同环境独立复现。

成熟度 77/100（research）为工程准备度判断，并非性能排名。未完成独立部署或基准复现。

## 下一步

pi-67 可先以远程模型和独立 RLM 实验环境评估持久内核、工具结果引用、递归子任务、状态恢复、隔离及单位成功任务成本。AIOS 可借鉴长任务编排，但该模型是纯文本，不替代视觉感知。
