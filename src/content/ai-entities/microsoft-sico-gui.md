---
name: "Microsoft Sico-GUI"
kind: model
summary: "基于 Qwen3.5 的 0.8B、2B、4B、9B Android 操作模型系列，以状态机图和执行反馈迭代训练。"
firstSeen: 2026-12-05
updated: 2026-12-05
status: research
tags: ["computer-use","agent","state-machine","post-training"]
officialUrl: "https://huggingface.co/microsoft/Sico-GUI-0.8B"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 83
maturity: 72
related: []
sources:
  - title: "Microsoft Sico-GUI 0.8B 模型卡"
    url: "https://huggingface.co/microsoft/Sico-GUI-0.8B"
  - title: "Microsoft Sico-GUI 4B 模型卡"
    url: "https://huggingface.co/microsoft/Sico-GUI-4B"
timeline:
  - date: 2026-12-05
    title: "小型 GUI Agent 的数据与模型共同进化"
    summary: "2026-12-04 发布的一手材料已核验。官方模型卡标注 MIT、英语及 Android 任务；不等同于 Windows/macOS 桌面操作能力或形式化状态机验证。作者评测未独立复现。"
    status: research
---

## 核心解读

模型执行产生新轨迹，轨迹扩展应用状态机图，再生成覆盖任务与纠错数据，形成训练闭环。作者在 AndroidWorld 116 个任务上三次运行平均成功率：4B 37.4%→54.3%，9B 45.4%→61.5%。

## 工程判断

72/100，小模型专用训练可提升 GUI 操作能力；显式状态与失败轨迹比盲目增加 Agent 更值得研究。pi-67 可将 GUI 状态迁移、可执行动作、权限与回归测试分离，研究任务覆盖与失败反馈；AIOS 可参考状态化工作流测试。

官方模型卡标注 MIT、英语及 Android 任务；不等同于 Windows/macOS 桌面操作能力或形式化状态机验证。作者评测未独立复现。
