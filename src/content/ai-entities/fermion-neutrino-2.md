---
name: "Fermion Neutrino-2"
kind: model
summary: "基于 Inkling 2 Mini 的 26.4B 压缩文本推理模型，4.80 GB 权重，配套本地推理运行时。"
firstSeen: 2026-12-29
updated: 2026-12-29
status: research
tags: ["local-inference","quantization","reasoning","agent"]
officialUrl: "https://www.fermionresearch.com/models/neutrino-2/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 82
maturity: 65
related: ["inkling-2-mini","nemotron-labs-dory2-0-4b","pi-67-local-agent","pi-67-evaluation"]
timeline:
  - date: 2026-12-28
    title: "运行时 0.3.44 / 0.3.45 改进并发与低显存路径"
    summary: "模型为较早发布；28 日官方更新记录修复并发崩溃、增加重复工具调用检测并优化低显存路径。作者报告 4.80 GB 权重、九项基准平均 86.97% 对 88.01%，M5 Air 带草稿头 102.1 tok/s；L4 限制 12GB 的 0.3.45 测试空闲 6.1GB、131K 会话 7.5GB。非独立复现，不能外推其他显卡。Fermion Community License 1.1 对商业使用设门槛及注册要求。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/FermionResearch/Neutrino-2"
  - title: "官方技术报告"
    url: "https://www.fermionresearch.com/research/neutrino-2/"
  - title: "12 月 28 日运行时更新"
    url: "https://www.fermionresearch.com/changelog/"
    published: "2026-12-28"
---

## 工程判断

模型为较早发布；28 日官方更新记录修复并发崩溃、增加重复工具调用检测并优化低显存路径。作者报告 4.80 GB 权重、九项基准平均 86.97% 对 88.01%，M5 Air 带草稿头 102.1 tok/s；L4 限制 12GB 的 0.3.45 测试空闲 6.1GB、131K 会话 7.5GB。非独立复现，不能外推其他显卡。Fermion Community License 1.1 对商业使用设门槛及注册要求。

工程成熟度 65/100（research）：已有可研究工件及运行路径，未独立验收，不代表生产就绪。

## 研究启发

评估本地文本 Agent 的工具可靠性、长上下文、真实峰值内存与单位合格任务成本；模型卡仅为文本生成，不代替视频模型。
