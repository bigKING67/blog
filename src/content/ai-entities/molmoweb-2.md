---
name: "MolmoWeb 2"
kind: model
summary: "Ai2 的开放视觉网页 Agent 系列，提供 4B、9B、27B 模型与训练代码。"
firstSeen: 2026-12-03
updated: 2026-12-03
status: research
tags: ["computer-use","browser-agent","open-weights","rl"]
officialUrl: "https://huggingface.co/blog/allenai/molmoweb2"
githubUrl: "https://github.com/allenai/molmoweb"
paperUrl: ""
relevancePi67: 98
relevanceAios: 85
maturity: 76
related: []
timeline:
  - date: 2026-12-02
    title: "公开发布或论文提交"
    summary: "发布第二代模型、数据、SFT/RL 代码与网页评测工具。"
    status: research
sources:
  - title: "Ai2 release"
    url: "https://huggingface.co/blog/allenai/molmoweb2"
  - title: "Official repository"
    url: "https://github.com/allenai/molmoweb"
  - title: "Official model collection"
    url: "https://huggingface.co/collections/allenai/molmoweb2"
---

## 当前判断

Ai2 的开放视觉网页 Agent 系列，提供 4B、9B、27B 模型与训练代码。

4B、9B 基于 Qwen3.5，27B 基于 Qwen3.6。官方仓库报告 Online-Mind2Web 成功率分别为 60.3%、66.8%、75.3%，Odysseys 完美完成率分别为 30.5%、38.5%、46.0%。评测环境和裁判影响结果，不能视为跨模型统一独立排名。仓库标注 Apache 2.0；模型和数据的具体许可仍需逐项核查。成熟度 76 为公开权重与训练实现可评测。

## 下一步

在隔离浏览器中比较 4B/9B 的只读任务成功率、步数、显存、页面变化与权限边界；高风险写操作独立授权。
