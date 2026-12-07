---
name: "NVIDIA AutoFA"
kind: tool
summary: "从 Agent 评测轨迹发现失败机制、生成可复用检测器，并以统一分类和证据进行归因。"
firstSeen: 2026-12-01
updated: 2026-12-01
status: research
tags: ["agent","evaluation","failure-analysis","harness"]
officialUrl: "https://huggingface.co/blog/nvidia/autofa"
githubUrl: "https://github.com/NVIDIA/AutoFA"
paperUrl: ""
relevancePi67: 98
relevanceAios: 94
maturity: 65
related: []
sources:
  - title: "NVIDIA 技术发布"
    url: "https://huggingface.co/blog/nvidia/autofa"
    published: "2026-11-30"
  - title: "NVIDIA AutoFA 源码"
    url: "https://github.com/NVIDIA/AutoFA"
timeline:
  - date: 2026-12-01
    title: "公开研究预览"
    summary: "支持 NeMo Gym 与 Harbor 等已完成评测轨迹；结合由下而上的机制发现和由上而下的分类，可产出 Python 检测器。代码及示例可获取；尚未独立测试。"
    status: research
---

## 当前关注点

值得研究失败归因、证据保留、检测器回归测试与模型/工具/评测器责任区分。研究预览不等同生产就绪；需隔离敏感轨迹，单独核验第三方许可。

成熟度 65/100 为工程就绪度判断，非模型质量排名。
