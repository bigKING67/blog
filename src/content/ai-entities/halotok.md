---
name: "HaloTok"
kind: paper
summary: "INSAIT 与牛津大学研究者提出物体及其邻域视觉 Token 保留策略。"
firstSeen: 2026-12-07
updated: 2026-12-07
status: watch
tags: ["video","multimodal","token-pruning"]
officialUrl: ""
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.06293"
relevancePi67: 59
relevanceAios: 97
maturity: 35
related: []
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "作者在两个合成基准和 Perception Test 上报告约一半 Token、最高约两倍训练速度，精度接近全 Token 模型；并非通用免训练推理加速，项目主页本次无法读取，完整代码未核实。"
    status: watch
sources:
  - title: "Original paper"
    url: "https://arxiv.org/abs/2612.06293"
    published: "2026-12-03"
---

## 核心解读

视觉编码器会把部分物体信息传播到邻域 Token；保留物体与邻域，并在编码前剪除其他 patch。方法使用训练后的定位头与适配过的模型。

## 工程判断

35/100，watch。作者在两个合成基准和 Perception Test 上报告约一半 Token、最高约两倍训练速度，精度接近全 Token 模型；并非通用免训练推理加速，项目主页本次无法读取，完整代码未核实。

## 研究启发

AIOS 可测试全帧、物体区域、带边缘上下文的区域三种取证方式，保留必要全局帧，评价短事件召回、时间边界及成本。裁图只是可测试的近似，不是论文算法复现。
