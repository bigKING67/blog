---
name: "Inworld Voice Isolator"
kind: project
summary: "Apache-2.0 代码及权重的 48kHz 人声隔离工具，v1.5 离线模型支持主讲人、全部语音和立体声人声分离。"
firstSeen: 2026-11-18
updated: 2026-12-25
status: research
tags: ["audio","source-separation","denoising","local-inference"]
officialUrl: "https://inworld.ai/blog/introducing-voice-isolator"
githubUrl: "https://github.com/inworld-ai/voice-isolator"
paperUrl: ""
relevancePi67: 83
relevanceAios: 96
maturity: 73
related: ["aios-creative-engine","aios-video-rag","pi-67-local-agent"]
timeline:
  - date: 2026-11-18
    title: "Voice Isolator 首发"
    summary: "官方发布离线及实时 48kHz 降噪模型，代码和权重 Apache-2.0。"
    status: research
  - date: 2026-12-25
    title: "核验 v1.5 当前版本"
    summary: "官方模型卡确认离线 131M 模型含 64M 语音路径和独立歌声分支，支持 foreground、both、vocals；12 月 23 日版本日期来自发布追踪，本次未核实具体首发时间。"
    status: research
sources:
  - title: "Inworld 首发公告"
    url: "https://inworld.ai/blog/introducing-voice-isolator"
    published: "2026-11-18"
  - title: "官方源码及当前模型说明"
    url: "https://github.com/inworld-ai/voice-isolator"
  - title: "官方模型卡"
    url: "https://huggingface.co/inworld/voice-isolator?library=inworld-voice-isolation"
---

## 工程判断

离线 v1.5 保留自然混响，实时仍用 58M 模型；CUDA、Apple Silicon、CPU 可用。高音量鼓声下可能损失高频，持续或重度处理的人声可能丢失。VIBE 内部数据集不公开，不能独立复现作者排名。成熟度 73：模型及工具可下载，目标音频保真和吞吐待评测。

## 研究启发

研究原始音轨、去噪人声、伴奏与 ASR 的并行证据；与现有分离器盲测，保留原轨，避免把分离输出误作原始真实音频。
