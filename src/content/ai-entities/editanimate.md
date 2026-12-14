---
name: "EditAnimate"
kind: paper
summary: "以指令对比训练让角色动画保留参考动作的同时修改指定动作属性。"
firstSeen: 2026-12-14
updated: 2026-12-14
status: watch
tags: ["video","animation","motion-editing","research"]
officialUrl: "https://editanimate.github.io/"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.15464"
relevancePi67: 70
relevanceAios: 98
maturity: 36
related: ["codev","program2video","aios-creative-engine","pi-67-evaluation"]
timeline:
  - date: 2026-12-09
    title: "公开研究及发布材料核验"
    summary: "12 月 9 日提交论文。作者将同一角色和参考动作对应的不同文本指令进行对比，在 flow matching 目标中约束预测速度差异，缓解模型忽略编辑要求而照抄参考动作的捷径。项目页在 435 项真实视频编辑请求上报告编辑与动作保持双通过率 76%，MiniMax H3 与 Gemini Omni Flash 1.2 均为 61%；评判依赖视觉语言模型，未独立复现。代码、权重及商业许可尚未核实。"
    status: watch
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.15464"
    published: "2026-12-09"
  - title: "作者项目页及评测"
    url: "https://editanimate.github.io/"
---

## 工程判断

12 月 9 日提交论文。作者将同一角色和参考动作对应的不同文本指令进行对比，在 flow matching 目标中约束预测速度差异，缓解模型忽略编辑要求而照抄参考动作的捷径。项目页在 435 项真实视频编辑请求上报告编辑与动作保持双通过率 76%，MiniMax H3 与 Gemini Omni Flash 1.2 均为 61%；评判依赖视觉语言模型，未独立复现。代码、权重及商业许可尚未核实。

将动作改变与其余动作保持分别验收，比只判断参考视频相似更符合精细编辑需求；当前证据不支持直接生产部署。 工程成熟度 36/100 · watch，不是独立性能认证。

## 研究启发

AIOS 可研究结构化动作约束、保持项和变更项的独立评测，并使用有授权的对照素材；pi-67 可借鉴对比任务设计与独立验证。
