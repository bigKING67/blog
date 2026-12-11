---
name: "Program2Video"
kind: paper
summary: "以可编辑视觉 DSL 和编译后的控制视频约束生成模型的时空行为。"
firstSeen: 2026-12-11
updated: 2026-12-11
status: watch
tags: ["video","dsl","creative-harness"]
officialUrl: "https://arxiv.org/abs/2612.13678"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.13678"
relevancePi67: 83
relevanceAios: 98
maturity: 36
related: ["codev","previsworld","domino-planner"]
timeline:
  - date: 2026-12-11
    title: "核验一手来源并纳入研究"
    summary: "12 月 8 日提交 arXiv。把身份、位置、运动、时序、遮挡顺序与相机运动组织为程序，编译为可预览的控制视频；使用运动图形模板训练扩散模型 LoRA。作者报告 Physics-IQ Verified 相比 Wan 2.2 提高 12 点，尚未独立复现。论文称代码与基准将在接收后发布，项目页本次不可访问。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.13678"
    published: "2026-12-08"
---

## 工程判断

12 月 8 日提交 arXiv。把身份、位置、运动、时序、遮挡顺序与相机运动组织为程序，编译为可预览的控制视频；使用运动图形模板训练扩散模型 LoRA。作者报告 Physics-IQ Verified 相比 Wan 2.2 提高 12 点，尚未独立复现。论文称代码与基准将在接收后发布，项目页本次不可访问。

控制程序可先验证、后生成，且比逐帧密集控制更易编辑。 成熟度 36/100 · watch，为工程就绪判断，不代表独立性能认证。

## 研究启发

AIOS 可先实现轻量镜头约束 DSL 和代理渲染，按镜头验证位置、动作、时序；pi-67 可测试代码生成与约束检查闭环。实际后端是否接受控制视频需分别验证。
