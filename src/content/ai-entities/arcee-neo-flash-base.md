---
name: "Arcee Neo-Flash-Base"
kind: model
summary: "426B 稀疏 MoE 基础模型，采用共享权重的循环层，512K 上下文。"
firstSeen: 2027-01-02
updated: 2027-01-02
status: research
tags: ["open-weight","moe","looped-transformer"]
officialUrl: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
githubUrl: ""
paperUrl: ""
relevancePi67: 89
relevanceAios: 72
maturity: 66
related: ["nemotron-labs-dory2-0-4b","pi-67-evaluation"]
timeline:
  - date: 2027-01-02
    title: "本期核验公开发布与模型资料"
    summary: "1 月 1 日公开基础权重；作者称 18T 训练 token、48 层通过中间层循环形成 96 层有效深度，单次激活 7.04B、计入重复应用后 13.19B。尚非指令模型。"
    status: research
sources:
  - title: "官方发布"
    url: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
  - title: "官方模型卡"
    url: "https://huggingface.co/arcee-ai/Neo-Flash-Base"
---

## 工程判断与研究方向

66/100：模型卡提供 BF16 和 EP4 推理路径；权重规模限制本地部署。需验证后训练、实际成本及 OpenMDW-1.1 条款。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
