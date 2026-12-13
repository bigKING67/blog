---
name: "Steelman Labs Dexter-1 0.8B"
kind: model
summary: "面向 GUI 鼠标操作的小型视觉语言动作模型，可作为上层规划 Agent 的执行器。"
firstSeen: 2026-12-13
updated: 2026-12-13
status: research
tags: ["computer-use","vla","local-agent","open-weight"]
officialUrl: "https://huggingface.co/SteelmanLabs/Dexter-1-0.8B"
githubUrl: "https://github.com/Steelman-Labs/dexter"
paperUrl: ""
relevancePi67: 98
relevanceAios: 84
maturity: 68
related: ["molmoweb-2","microsoft-sico-gui","pi-67-computer-use","pi-67-local-agent"]
timeline:
  - date: 2026-12-10
    title: "公开进展核验"
    summary: "模型卡标注 12 月 10 日发布，基于 Holo-3.1-0.8B。输入包含近期屏幕帧、光标局部画面与鼠标状态，输出动作及任务状态；代码和权重标注 Apache 2.0。官方提供 Pi、Claude Code、Codex 接入。HardBench 92.1% 是 GPT-6.2-Sol 与 Dexter 的联合结果，费用未含 GPU；Mac MLX 路径延迟达 700ms 以上，部分手势失败。Windows 客户端能力及本地性能尚待核实。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/SteelmanLabs/Dexter-1-0.8B"
    published: "2026-12-10"
  - title: "源码与接入说明"
    url: "https://github.com/Steelman-Labs/dexter"
---

## 工程判断

模型卡标注 12 月 10 日发布，基于 Holo-3.1-0.8B。输入包含近期屏幕帧、光标局部画面与鼠标状态，输出动作及任务状态；代码和权重标注 Apache 2.0。官方提供 Pi、Claude Code、Codex 接入。HardBench 92.1% 是 GPT-6.2-Sol 与 Dexter 的联合结果，费用未含 GPU；Mac MLX 路径延迟达 700ms 以上，部分手势失败。Windows 客户端能力及本地性能尚待核实。

将高频细粒度动作从高成本通用规划模型分离；有代码、权重及运行说明，适合原型试验，尚无独立验证。 工程成熟度 68/100 · research，不代表独立性能认证。

## 研究启发

pi-67 可评估规划器与受约束的 GUI 执行器分层；AIOS 可在授权测试环境比较点击、拖动成功率、端到端延迟与实际状态验收，不能以模型判断代替权限。
