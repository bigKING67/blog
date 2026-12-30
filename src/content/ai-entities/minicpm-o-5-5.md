---
name: "MiniCPM-o 5.5"
kind: model
summary: "OpenBMB 35B-A3B 全双工多模态模型，在连续音视频感知与语音交互期间支持工具调用；官方模型卡列 Apache 2.0 与多种量化格式。"
firstSeen: 2026-12-30
updated: 2026-12-30
status: research
tags: ["multimodal","full-duplex","agent","local-inference"]
officialUrl: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
githubUrl: "https://github.com/OpenBMB/MiniCPM-o"
paperUrl: ""
relevancePi67: 98
relevanceAios: 96
maturity: 73
related: ["gpt-live-1-2","duo-1-2","pi-67-runtime","aios-video-rag"]
timeline:
  - date: 2026-12-30
    title: "12 月 23 日 API 首发；本期核验公开模型卡及部署文档"
    summary: "官方说明 OmniAgent-Flow 将感知、语音、推理与工具调用交错在统一时间轴；LES 2.0 作者报告在 M4 iPad 的内存及延迟改善。模型卡列 BF16/GGUF/AWQ/GPTQ，Apache 2.0；权重文件列表本次未成功读取，未验证下载与运行。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
  - title: "官方技术文档"
    url: "https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md"
  - title: "官方仓库"
    url: "https://github.com/OpenBMB/MiniCPM-o"
---

## 工程判断与研究方向

73/100：已见官方模型卡、API 和部署路线，尚无独立运行验证；权重文件可下载性、端侧完整模态性能仍待验证。研究前台实时交互与后台执行分离、时间证据与事件触发，不将全双工交互成绩直接外推到离线视频定位。

官方资料不等于独立复现，research 不代表生产采用。
