---
name: "Google DeepMind Security Oversight Agent"
kind: research
summary: "针对自主 Agent 的执行前混合安全监督，将确定性规则、选择性 AI 判断和数据来源跟踪结合，输出允许、请求批准或拒绝。"
firstSeen: 2026-12-23
updated: 2026-12-23
status: research
tags: ["agent","runtime-security","evaluation","governance"]
officialUrl: "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 92
maturity: 77
related: ["nvidia-openshell","pi-roam","openai-frontier-containment-2026"]
timeline:
  - date: 2026-12-21
    title: "12月21日公开早期评估及产品灰度"
    summary: "官方报告已覆盖内部大量开发者操作，并在 Antigravity Auto 和 Gemini 代码执行中逐步推出。厂商报告近99%内部操作无中断；不能解释为99%安全准确率。"
    status: research
sources:
  - title: "Google DeepMind: Bringing real-time security oversight to AI agents"
    url: "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/"
    published: "2026-12-21"
---

## 工程成熟度依据

77/100：已披露实际产品应用与第三方评测摘要，但没有核实独立可部署组件或完整外部测试报告。可研究独立执行权限层、来源标记、审批和最小权限；任何模型判断均不能替代系统隔离。

公开资料核验不等于独立复现；当前状态为 research，不代表生产采用。
