---
name: "Pi Roam"
kind: product
summary: "Earendil 的自托管多人 Agent 工作空间与应用平台，基于 Pi Durable，提供浏览器访问、共享状态、角色和插件；公开 Alpha 尚需隔离执行。"
firstSeen: 2026-12-22
updated: 2026-12-22
status: research
tags: ["agent-harness","collaboration","durable-execution","self-hosting"]
officialUrl: "https://earendil.com/posts/announcing-roam-and-seed/"
githubUrl: ""
paperUrl: ""
relevancePi67: 99
relevanceAios: 94
maturity: 58
related: ["pi-coding-agent","pi-67-runtime","pi-67-runtime-security","aios-team-collaboration","aios-agent-workspace"]
timeline:
  - date: 2026-12-21
    title: "Pi Roam 公开 Alpha 与 2500 万美元种子轮"
    summary: "官方公布基于 Pi Durable 的多人平台与可选 Radius 远程访问服务，种子轮由 USV、Accel、Balderton 领投。角色约束不等同于操作系统沙箱；目前仅建议隔离环境研究，不直接部署生产。"
    status: research
sources:
  - title: "Earendil announcement"
    url: "https://earendil.com/posts/announcing-roam-and-seed/"
    published: "2026-12-21"
  - title: "Pi Roam docs"
    url: "https://docs.earendil.com/pi/latest/roam"
    published: "2026-12-21"
  - title: "Pi Roam product"
    url: "https://pi.dev/roam"
  - title: "Pi downloads"
    url: "https://pi.dev/download"
---

## 工程判断与研究方向

研究共享工作区、可继承角色、会话与应用插件的组合。对不可信执行独立实施进程、文件、网络和凭据隔离，角色模型不能替代沙箱。成熟度 58 反映可用 Alpha 与尚未生产验证的治理能力。
