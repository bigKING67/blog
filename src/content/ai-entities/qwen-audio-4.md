---
name: "Qwen-Audio-4"
kind: model
summary: "QwenCloud 的 Live、ASR、流式 ASR 与 TTS 音频服务系列；实时语音前后台协同，转写支持说话人和时间证据。"
firstSeen: 2027-01-01
updated: 2027-01-01
status: research
tags: ["audio","asr","tts","full-duplex"]
officialUrl: "https://www.qwencloud.com/models/qwen-audio-4-live"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 97
maturity: 78
related: ["minicpm-o-5-5","pi-67-runtime","aios-video-rag","aios-creative-engine"]
timeline:
  - date: 2027-01-01
    title: "12 月 30 日官方模型日志上线；12 月 31 日公开发布报道"
    summary: "Live 分离前台语音和后台推理，可继续交谈及修改任务；官方国际价格 active 0.00065 美元/秒、standby 0.000325 美元/秒。ASR 文档列说话人、时间戳、热词与重叠语音；TTS 日志列时长及风格控制。"
    status: research
sources:
  - title: "官方模型变更日志"
    url: "https://docs.qwencloud.com/changelog/models"
  - title: "Live 价格及 API"
    url: "https://www.qwencloud.com/models/qwen-audio-4-live"
  - title: "ASR 官方文档"
    url: "https://docs.qwencloud.com/models/qwen-audio-4-asr"
---

## 工程判断与研究方向

78/100：官方服务及文档可查，尚未调用或独立验证准确率、实时延迟及区域限制；按系列统一建实体，后续有独立工程差异再拆分。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
