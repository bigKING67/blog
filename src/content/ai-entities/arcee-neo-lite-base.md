---
name: "Arcee Neo-Lite-Base"
kind: model
summary: "206B 总参数、4.07B 激活的开放权重 MoE 基础模型，512K 上下文。"
firstSeen: 2027-01-02
updated: 2027-01-02
status: research
tags: ["open-weight","moe","pretraining"]
officialUrl: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
githubUrl: ""
paperUrl: ""
relevancePi67: 86
relevanceAios: 70
maturity: 65
related: ["arcee-neo-flash-base","pi-67-evaluation"]
timeline:
  - date: 2027-01-02
    title: "本期核验公开发布与模型资料"
    summary: "1 月 1 日公开此前内部训练的 base 权重；作者称训练使用 65T token，512 个路由专家中选择四个及一个共享专家。"
    status: research
sources:
  - title: "官方发布"
    url: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
  - title: "官方模型卡"
    url: "https://huggingface.co/arcee-ai/Neo-Lite-Base"
---

## 工程判断与研究方向

65/100：公开模型卡及可测试权重，尚非指令模型；低激活参数不代表低权重内存。需验证后训练及 OpenMDW-1.1 许可。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
