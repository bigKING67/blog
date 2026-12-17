---
name: "GCPU"
kind: project
summary: "探索把 Agent 调度、部分工具和写时复制工作区放进 GPU 的开源运行时。"
firstSeen: 2026-12-17
updated: 2026-12-17
status: research
tags: ["gpu","agent-runtime","sandbox"]
officialUrl: "https://github.com/Generated-Computers/GCPU"
githubUrl: "https://github.com/Generated-Computers/GCPU"
paperUrl: ""
relevancePi67: 97
relevanceAios: 80
maturity: 54
related: ["strands-box","nvidia-openshell","pi-67-runtime","pi-67-runtime-security"]
timeline:
  - date: 2026-12-16
    title: "公开材料核验"
    summary: "仓库创建于 12 月 9 日，12 月 16 日媒体关注。Apache 2.0 源码提供 CUDA Graph 内调度、GPU 工具执行、写时复制和可选主机隔离 worker。作者 A100 实验中 1000 次隔离工具轮次 0.72 秒对照 bwrap 94 秒；16 用户首 Token 80ms 对照 vLLM 193ms。非完整任务提速，原生构建与网络操作仍有限，硬件机密计算认证尚待验证，不能据自报测试断言安全隔离。"
    status: research
sources:
  - title: "GCPU 官方源码与实验"
    url: "https://github.com/Generated-Computers/GCPU"
---

## 工程判断

仓库创建于 12 月 9 日，12 月 16 日媒体关注。Apache 2.0 源码提供 CUDA Graph 内调度、GPU 工具执行、写时复制和可选主机隔离 worker。作者 A100 实验中 1000 次隔离工具轮次 0.72 秒对照 bwrap 94 秒；16 用户首 Token 80ms 对照 vLLM 193ms。非完整任务提速，原生构建与网络操作仍有限，硬件机密计算认证尚待验证，不能据自报测试断言安全隔离。

Agent 的工具执行和分支回滚可能成为独立的系统优化对象。 工程成熟度 54/100 · research，未完成独立部署验证。

## 研究启发

研究短生命周期执行、可回滚工作区和 GPU/CPU 调度边界；先独立复测功能、安全和显存开销，不用于未经验证的敏感生产任务。
