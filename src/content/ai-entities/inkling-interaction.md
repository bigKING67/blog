---
name: "Inkling Interaction"
kind: model
summary: "Thinking Machines Lab 的实时多模态交互模型，利用并行解码和异步后端会话，在交流时持续处理任务。"
firstSeen: 2026-12-19
updated: 2026-12-19
status: research
tags: ["full-duplex","agent","multimodal","interaction"]
officialUrl: "https://thinkingmachines.ai/news/inkling-interaction/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 86
maturity: 55
related: ["amphionlive","openai-skydive","pi-67-runtime","aios-agent-workspace"]
timeline:
  - date: 2026-12-17
    title: "公开发布及一手资料核验"
    summary: "官方披露约 410B 总参数、11.6B 激活参数，以视觉编码器和 dMel 音频表示处理连续输入，可直接调用工具并启动、引导多个后端会话。美国成年人可通过验证支付方式试用 Playground，每日最多 15 次、每次最长 6 分钟；工件不能导出。API 仅向部分设计合作伙伴预览，开放候补名单。Playground 会话为安全目的记录保存，不用于训练。无已核实开放权重或公开通用 API。"
    status: research
sources:
  - title: "Thinking Machines Lab 原始公告"
    url: "https://thinkingmachines.ai/news/inkling-interaction/"
---

## 工程判断

官方披露约 410B 总参数、11.6B 激活参数，以视觉编码器和 dMel 音频表示处理连续输入，可直接调用工具并启动、引导多个后端会话。美国成年人可通过验证支付方式试用 Playground，每日最多 15 次、每次最长 6 分钟；工件不能导出。API 仅向部分设计合作伙伴预览，开放候补名单。Playground 会话为安全目的记录保存，不用于训练。无已核实开放权重或公开通用 API。

成熟度 55/100 · research：有限预览或早期可体验原型，尚未具备广泛集成验证条件。

## 研究启发

研究实时交互与长任务执行解耦、异步状态回传及明确取消；数据治理和授权仍需独立机制。
