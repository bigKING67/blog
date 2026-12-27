---
name: "SenseNova Decision 4B"
kind: model
summary: "基于 Qwen3.5 视觉语言骨干的非自回归多模态决策与定位模型，输出概率、评分、框和时间区间。"
firstSeen: 2026-12-23
updated: 2026-12-25
status: research
tags: ["decision-model","video-understanding","temporal-grounding","local-inference"]
officialUrl: "https://huggingface.co/sensenova/SenseNova-Decision-4B"
githubUrl: "https://github.com/OpenSenseNova/SenseNova-Decision"
paperUrl: ""
relevancePi67: 95
relevanceAios: 99
maturity: 76
related: ["aios-decision-plane","aios-video-rag","pi-67-evaluation","gemini-decision-2"]
timeline:
  - date: 2026-12-23
    title: "发布模型与推理代码"
    summary: "官方披露 4B、256K 上下文及文本、图像、视频输入；通过专用预测头一次前向输出闭集预测与定位结果。"
    status: research
  - date: 2026-12-24
    title: "量化权重开放"
    summary: "GGUF 卡确认 Q8/Q4 均可下载，主文件约 4.502/2.763 GB，另需 0.672 GB 视觉投影器；实际显存随上下文及输入变化。"
    status: research
sources:
  - title: "官方 BF16 模型卡"
    url: "https://huggingface.co/sensenova/SenseNova-Decision-4B"
    published: "2026-12-23"
  - title: "官方 GGUF 模型卡"
    url: "https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF"
    published: "2026-12-24"
  - title: "官方源码"
    url: "https://github.com/OpenSenseNova/SenseNova-Decision"
---

## 工程判断

官方模型卡报告 Decision Index Vision 79.02、Text 75.80，Video-187 时间定位 mIoU 65.07%；均为作者实验，不是独立验证。支持一次视频输入，180 秒以内最多抽 64 帧，可能错过短暂事件；不生成开放式描述，也未确认原生音频支持。GGUF 卡标 Apache-2.0，使用项目专用运行时及视觉投影器。工程成熟度 76：权重、源码、结构化接口可测试，目标数据质量、置信度校准与端到端速度未验证。

## 研究启发

研究本地闭集视频标签、事件定位、质量初筛和证据复核；开放式理解仍交给通用 VLM。以人工标注检验时间 IoU、短事件召回、校准与单位成功任务成本。
