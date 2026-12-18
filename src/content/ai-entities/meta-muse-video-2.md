---
name: "Meta Muse Video 2"
kind: model
summary: "托管多参考音视频生成模型，支持逐镜头续接、视频编辑及同步声音。"
firstSeen: 2026-12-18
updated: 2026-12-18
status: research
tags: ["video-generation","multimodal","audio","creative","api"]
officialUrl: "https://research.meta.ai/blog/muse-video2-and-image2"
githubUrl: ""
paperUrl: ""
relevancePi67: 75
relevanceAios: 98
maturity: 79
related: ["meta-muse-image-2","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-16
    title: "公开材料核验"
    summary: "API 单次支持 4–30 秒视频及最多 20 张参考图、5 个参考视频、5 个参考音频；previous_video 续接前一片段，异步任务通常 1–4 分钟，完成后文件保留 30 天。输入及输出视频均按每秒 0.08 美元计费。官方明确角色和声音不保证完全一致，音乐延续可能变化。无已核验开放权重。"
    status: research
sources:
  - title: "Meta Research 官方发布"
    url: "https://research.meta.ai/blog/muse-video2-and-image2"
    published: "2026-12-16"
  - title: "官方视频 API 文档"
    url: "https://dev.meta.ai/docs/muse-video"
---

## 核心解读

API 单次支持 4–30 秒视频及最多 20 张参考图、5 个参考视频、5 个参考音频；previous_video 续接前一片段，异步任务通常 1–4 分钟，完成后文件保留 30 天。输入及输出视频均按每秒 0.08 美元计费。官方明确角色和声音不保证完全一致，音乐延续可能变化。无已核验开放权重。

可将参考、续接和局部编辑纳入明确的生成后端能力契约。

## 工程判断

79/100 · research：有明确 API 和限制说明，尚未完成独立业务测试。 厂商和作者实验非独立验证。

## 研究行动

与其他视频模型做同参考、同预算对照，统计合格镜头成本、商品外观、动作、音画与跨镜头一致性；核查 API 区域及权利要求。
