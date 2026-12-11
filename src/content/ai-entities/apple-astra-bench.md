---
name: "Apple ASTRA-bench"
kind: project
summary: "结合随时间演化的个人上下文、工具状态和复杂意图的 Agent 执行评测。"
firstSeen: 2026-12-11
updated: 2026-12-11
status: research
tags: ["agent","evaluation","context","tool-use"]
officialUrl: "https://machinelearning.apple.com/research/astra-bench"
githubUrl: "https://github.com/apple-aiml-research/ml-astra"
paperUrl: "https://arxiv.org/abs/2603.01357"
relevancePi67: 98
relevanceAios: 91
maturity: 71
related: ["recall-eval","statebench","frontiercs-2"]
timeline:
  - date: 2026-12-11
    title: "核验一手来源并纳入研究"
    summary: "Apple 研究页标注 2026 年 12 月，12 月 10 日有新报道；论文实际初稿 3 月 2 日、11 月 5 日修订，不是本周新论文。论文称 2413 场景、4 个模拟人物；仓库说明 2000+ 场景、5 个模拟人物及 5 个非英语版本，口径不一致。作者发现复杂情境下工具参数生成是主要瓶颈。代码为 Apple Sample Code License，数据为 CC BY-NC-ND 4.0，商业使用须审查。未独立运行。"
    status: research
sources:
  - title: "Apple 研究页"
    url: "https://machinelearning.apple.com/research/astra-bench"
  - title: "官方评测仓库"
    url: "https://github.com/apple-aiml-research/ml-astra"
  - title: "论文 v2"
    url: "https://arxiv.org/abs/2603.01357v2"
    published: "2026-11-05"
---

## 工程判断

Apple 研究页标注 2026 年 12 月，12 月 10 日有新报道；论文实际初稿 3 月 2 日、11 月 5 日修订，不是本周新论文。论文称 2413 场景、4 个模拟人物；仓库说明 2000+ 场景、5 个模拟人物及 5 个非英语版本，口径不一致。作者发现复杂情境下工具参数生成是主要瓶颈。代码为 Apple Sample Code License，数据为 CC BY-NC-ND 4.0，商业使用须审查。未独立运行。

工具选对不代表参数与上下文正确，应该分别验收实体解析、动作及最终状态。 成熟度 71/100 · research，为工程就绪判断，不代表独立性能认证。

## 研究启发

pi-67 可参考里程碑式状态验收、信息不足及错误前提场景，建立自主授权的跨宿主测试；AIOS 可用同类评测检查业务工具参数与状态变化，不直接使用受限数据集进行商业训练。
