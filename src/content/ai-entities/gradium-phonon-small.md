---
name: "Gradium Phonon Small"
kind: model
summary: "三个轻量英语流式 TTS 模型，量化含 codec 下载体积约 11.5–22.1 MB。"
firstSeen: 2026-12-16
updated: 2026-12-16
status: research
tags: ["tts","audio","edge-ai"]
officialUrl: "https://huggingface.co/blog/phonon-small"
githubUrl: ""
paperUrl: ""
relevancePi67: 88
relevanceAios: 87
maturity: 69
related: ["amphionlive","cohere-transcribe-2","pi-67-local-agent","aios-creative-engine"]
timeline:
  - date: 2026-12-15
    title: "公开材料核验"
    summary: "12 月 15 日 Gradium 公布 4.5M、6.8M、13M 级模型，命名参数不含 codec；Q8 含 codec 体积 11.5、14.6、22.1 MB。作者在 M5 Pro 单 CPU 核报告 93.5、88.5、82 倍实时生成速度，非整应用实测。三个新模型英语专用、权重 CC BY-NC 4.0 且访问需要接受条件，运行时另为 MIT 或 Apache 2.0；既有 31M 英语权重为 Apache 2.0。自定义音色需授权，不能把新权重直接用于商用。"
    status: research
sources:
  - title: "Gradium 发布文章"
    url: "https://huggingface.co/blog/phonon-small"
    published: "2026-12-15"
  - title: "模型卡与家族许可"
    url: "https://huggingface.co/gradium/phonon-4.5m-en-9voices"
---

## 工程判断

12 月 15 日 Gradium 公布 4.5M、6.8M、13M 级模型，命名参数不含 codec；Q8 含 codec 体积 11.5、14.6、22.1 MB。作者在 M5 Pro 单 CPU 核报告 93.5、88.5、82 倍实时生成速度，非整应用实测。三个新模型英语专用、权重 CC BY-NC 4.0 且访问需要接受条件，运行时另为 MIT 或 Apache 2.0；既有 31M 英语权重为 Apache 2.0。自定义音色需授权，不能把新权重直接用于商用。

小型流式 TTS 可降低交互开销，但权重许可、语言覆盖和音频质量比参数规模更重要。 工程成熟度 69/100 · research，并非独立性能验证。

## 研究启发

pi-67 可研究端侧英语状态播报；AIOS 可评估授权英文配音的候选运行时，注意 TTS 不等于音频理解，商用优先审查 31M 版本。
