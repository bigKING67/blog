---
name: "AMaSa2VA"
kind: paper
summary: "对象中心记忆、稀疏历史检索及门控融合增强视频分割和理解。"
firstSeen: 2026-12-15
updated: 2026-12-15
status: research
tags: ["video","segmentation","object-memory","multimodal"]
officialUrl: "https://github.com/18180000/AMaSa2VA"
githubUrl: "https://github.com/18180000/AMaSa2VA"
paperUrl: "https://arxiv.org/abs/2612.16148"
relevancePi67: 73
relevanceAios: 96
maturity: 52
related: ["efficientstream","revive-video-memory","aios-video-rag","aios-visual-memory"]
timeline:
  - date: 2026-12-10
    title: "公开材料核验"
    summary: "12 月 10 日论文提出以掩码条件目标特征构建历史记忆，按任务取回 Top-K 并抑制不相容证据；冻结 Sa2VA 与 SAM2，训练轻量适配器。作者仓库报告 1B 版本 ReVOS J&F 47.6 到 54.6，3B Qwen2.5-VL 版本 Video-MME 55.0 到 57.3，长视频子集 47.3 到 48.0。公开源码和训练入口，但预训练权重与数据未随仓库提供，适配器完整权重、部署及商业许可尚未核实。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.16148"
    published: "2026-12-10"
  - title: "作者源码与评测"
    url: "https://github.com/18180000/AMaSa2VA"
---

## 工程判断

12 月 10 日论文提出以掩码条件目标特征构建历史记忆，按任务取回 Top-K 并抑制不相容证据；冻结 Sa2VA 与 SAM2，训练轻量适配器。作者仓库报告 1B 版本 ReVOS J&F 47.6 到 54.6，3B Qwen2.5-VL 版本 Video-MME 55.0 到 57.3，长视频子集 47.3 到 48.0。公开源码和训练入口，但预训练权重与数据未随仓库提供，适配器完整权重、部署及商业许可尚未核实。

针对对象保存历史视觉状态，有望提高遮挡、快速动作和外观变化下的目标连续性；不能仅凭作者基准认定通用视频理解质量。 工程成熟度 52/100 · research，不是独立性能认证。

## 研究启发

AIOS 可研究目标级事件索引、遮挡后的重新匹配及掩码证据，比较全帧检索与目标级检索；pi-67 可借鉴视觉历史稀疏取回。
