---
name: "nanolize"
kind: project
summary: "NVIDIA 等研究者提出通过冻结行为规格及隔离验证，将代码库重写为更精简的实现。"
firstSeen: 2026-12-09
updated: 2026-12-09
status: research
tags: ["coding","agent","evaluation"]
officialUrl: "https://nvlabs.github.io/nanolize/"
githubUrl: "https://github.com/NVlabs/nanolize"
paperUrl: "https://arxiv.org/abs/2612.10354"
relevancePi67: 98
relevanceAios: 88
maturity: 70
related: ["frontiercs-2","pi-coding-agent"]
timeline:
  - date: 2026-12-09
    title: "一手来源核验并纳入研究"
    summary: "12 月 7 日提交论文。作者报告九个完整 Python 项目平均减少 45.3% 源码及配置 Token，715 项冻结检查通过；另 14 个项目平均减少 58.8%，603 项检查通过，其中部分仅覆盖选定功能。Detectron2 下游理解任务 Token 减少 36.5%。Apache 2.0 源码已公开，检查覆盖不等于全部行为等价，未独立复现。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.10354"
    published: "2026-12-07"
  - title: "官方仓库"
    url: "https://github.com/NVlabs/nanolize"
---

## 工程判断

12 月 7 日提交论文。作者报告九个完整 Python 项目平均减少 45.3% 源码及配置 Token，715 项冻结检查通过；另 14 个项目平均减少 58.8%，603 项检查通过，其中部分仅覆盖选定功能。Detectron2 下游理解任务 Token 减少 36.5%。Apache 2.0 源码已公开，检查覆盖不等于全部行为等价，未独立复现。

成熟度 70/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

在隔离分支验证小模块重写；冻结行为、性能、兼容性、安全和异常路径测试，禁止自动替换原生产实现。
