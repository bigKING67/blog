---
name: "EfficientStream"
kind: model
summary: "以增量缓存与磁盘 KV 回收支持实时视频理解，提供 0.8B、2B、4B 三种规格。"
firstSeen: 2026-12-14
updated: 2026-12-14
status: research
tags: ["video","streaming","memory","local-model"]
officialUrl: "https://huggingface.co/pythn/EfficientStream"
githubUrl: "https://github.com/ahmedheakl/EfficientStream"
paperUrl: "https://arxiv.org/abs/2612.17232"
relevancePi67: 88
relevanceAios: 98
maturity: 66
related: ["remava","halotok","aios-video-rag","aios-multimodal-rag"]
timeline:
  - date: 2026-12-10
    title: "公开研究及发布材料核验"
    summary: "论文于 12 月 10 日提交；此次核验到模型卡与评测源码。0.8B/2B 基于 Qwen3.5，4B 基于 Qwen3-VL。每秒输入一块视频，输出静默、观察、事件总结或回答状态。混合架构的注意力层将过期 KV 保存到磁盘，查询历史时按需召回。作者报告 0.8B GPU 缓存相较重建上下文提速 2.6 倍；iPhone 17 Pro 一小时实验耗电 8%，首 Token 0.12 秒。4B 在 AMD MI210 的问题到回答结束延迟为 1.64 秒。模型卡标注 MIT，代码及上游材料许可须分别检查；训练代码尚未核实完整发布。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.17232"
    published: "2026-12-10"
  - title: "作者源码及评测"
    url: "https://github.com/ahmedheakl/EfficientStream"
  - title: "模型卡"
    url: "https://huggingface.co/pythn/EfficientStream"
---

## 工程判断

论文于 12 月 10 日提交；此次核验到模型卡与评测源码。0.8B/2B 基于 Qwen3.5，4B 基于 Qwen3-VL。每秒输入一块视频，输出静默、观察、事件总结或回答状态。混合架构的注意力层将过期 KV 保存到磁盘，查询历史时按需召回。作者报告 0.8B GPU 缓存相较重建上下文提速 2.6 倍；iPhone 17 Pro 一小时实验耗电 8%，首 Token 0.12 秒。4B 在 AMD MI210 的问题到回答结束延迟为 1.64 秒。模型卡标注 MIT，代码及上游材料许可须分别检查；训练代码尚未核实完整发布。

重复编码是长视频处理的重要成本来源；状态化推理与缓存恢复值得评估，但作者速度并非离线批量吞吐或业务准确率。 工程成熟度 66/100 · research，不是独立性能认证。

## 研究启发

AIOS 可用相同样本比较全量抽帧、增量推理与事件索引，记录端到端成本、时间边界误差和证据召回；pi-67 可研究主动视觉感知。
