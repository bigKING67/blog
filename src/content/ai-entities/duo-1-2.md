---
name: "inclusionAI Duo 1.2"
kind: model
summary: "全双工音视频交互研究模型，分离交互意图与音画生成，提供因果基础包及四步蒸馏、FP8 变体。"
firstSeen: 2026-12-29
updated: 2026-12-29
status: research
tags: ["world-model","video-generation","full-duplex","multimodal"]
officialUrl: "https://huggingface.co/inclusionAI/Duo-1.2-causal-base"
githubUrl: "https://github.com/inclusionAI/Duo"
paperUrl: ""
relevancePi67: 91
relevanceAios: 95
maturity: 62
related: ["gpt-live-1-2","amphionlive","aios-creative-engine","pi-67-runtime"]
timeline:
  - date: 2026-12-28
    title: "核验 1.2 蒸馏与量化变体"
    summary: "基础包和四步蒸馏及 FP8 模型卡已可见；12 月 28 日更新日期见报道，旧官方 README 快照仍列蒸馏待发布。蒸馏包依赖完整基础包，权重采用 MiniMax H3 社区许可相关条款，非 Apache 2.0 权重。默认离线参考路径为两张 CUDA GPU；未实测实时延迟、长期稳定性或商业授权。"
    status: research
sources:
  - title: "官方源码及流式架构"
    url: "https://github.com/inclusionAI/Duo"
  - title: "基础包模型卡"
    url: "https://huggingface.co/inclusionAI/Duo-1.2-causal-base"
  - title: "四步蒸馏模型卡"
    url: "https://huggingface.co/inclusionAI/Duo-1.2-distill"
  - title: "FP8 模型卡"
    url: "https://huggingface.co/inclusionAI/Duo-1.2-distill-quant"
  - title: "12 月 28 日报道"
    url: "https://atlas.lorm.ai/news/inclusionai-s-duo-v1-2-adds-longer-distillation-and-multi-turn-dialogue-training"
    published: "2026-12-28"
---

## 工程判断

基础包和四步蒸馏及 FP8 模型卡已可见；12 月 28 日更新日期见报道，旧官方 README 快照仍列蒸馏待发布。蒸馏包依赖完整基础包，权重采用 MiniMax H3 社区许可相关条款，非 Apache 2.0 权重。默认离线参考路径为两张 CUDA GPU；未实测实时延迟、长期稳定性或商业授权。

工程成熟度 62/100（research）：已有可研究工件及运行路径，未独立验收，不代表生产就绪。

## 研究启发

研究交互意图与媒体生成分离、时间对齐、可打断会话；不将交互世界模型等同于离线视频理解或低成本商业视频生成。
