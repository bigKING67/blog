---
name: "ABot-World-0.5"
kind: paper
summary: "以物理交互数据、事件对齐、失败驱动训练和模型专属 Prompt Harness 改善交互世界模型。"
firstSeen: 2026-12-05
updated: 2026-12-05
status: watch
tags: ["world-model","video-generation","physics","audiovisual"]
officialUrl: "https://arxiv.org/abs/2612.05986"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.05986"
relevancePi67: 66
relevanceAios: 96
maturity: 38
related: []
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.05986"
  - title: "完整技术报告"
    url: "https://arxiv.org/html/2612.05986v1"
timeline:
  - date: 2026-12-05
    title: "物理因果链与音视频世界模型"
    summary: "2026-12-03 发布的一手材料已核验。论文结果尚未独立复现，物理可靠性并非真实模拟器精度；本次未确认完整代码、权重与商业许可，不建议直接部署。"
    status: watch
---

## 核心解读

PhysTracer 保留动作前状态、动作及其后果；EventAlign 将事件描述与相应音画时间区间对齐。Iris-5B 面向视频，Halo-30B 联合生成音视频。作者报告 Iris 在 RTX 5090 的特定低精度配置达 21.05 FPS（不含网络及编码），Halo 的 720p 24 FPS 使用四张 B200。

## 工程判断

38/100，将视频生成质量进一步分解为动作执行、物理结果、场景持续性和音画同步等可评测维度。AIOS 可参考事件状态、交互后果及离线 Prompt 规则优化，以独立验收避免错误积累；pi-67 可研究配对回归评测。

论文结果尚未独立复现，物理可靠性并非真实模拟器精度；本次未确认完整代码、权重与商业许可，不建议直接部署。
