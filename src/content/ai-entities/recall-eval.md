---
name: "Hugging Face recall-eval"
kind: project
summary: "面向真实 Coding Agent 历史轨迹的消息级记忆检索评测。"
firstSeen: 2026-12-10
updated: 2026-12-10
status: research
tags: ["agent","memory","evaluation","retrieval"]
officialUrl: "https://huggingface.co/blog/recall-eval"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 92
maturity: 74
related: ["openviking","hindsight","pi-coding-agent"]
timeline:
  - date: 2026-12-10
    title: "一手来源核验并纳入研究"
    summary: "12 月 9 日发布技术介绍；包含英文、中文、葡萄牙语六组 676 个问题，提供消息级标准答案与评分器。作者实验中，纯 BM25 的前 30 个候选在代码 Agent 轨迹上漏掉 19%–33% 的答案；混合召回、交互轮次扩展及按消息类型配额值得研究。数据集标注 Apache 2.0，上游轨迹的权利和隐私须分别核查。尚未独立复现。"
    status: research
sources:
  - title: "作者发布文章"
    url: "https://huggingface.co/blog/recall-eval"
    published: "2026-12-09"
  - title: "数据集与评分器"
    url: "https://huggingface.co/datasets/huggingface/recall-eval"
---

## 工程判断

12 月 9 日发布技术介绍；包含英文、中文、葡萄牙语六组 676 个问题，提供消息级标准答案与评分器。作者实验中，纯 BM25 的前 30 个候选在代码 Agent 轨迹上漏掉 19%–33% 的答案；混合召回、交互轮次扩展及按消息类型配额值得研究。数据集标注 Apache 2.0，上游轨迹的权利和隐私须分别核查。尚未独立复现。

成熟度 74/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

pi-67 可在相同证据预算下比较跨宿主记忆工具的命中率、排序及返回长度；AIOS 可将类似评测用于事件和证据检索。不能仅凭对话问答基准判断工具轨迹记忆质量。
