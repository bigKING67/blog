---
name: "Nemotron 3.5 Parse"
kind: model
summary: "小型文档解析模型，提供结构化页面、表格和图表识别及可验证奖励训练方案。"
firstSeen: 2026-11-30
updated: 2026-11-30
status: research
tags: ["document-ai","ocr","rlvr","inference"]
officialUrl: "https://huggingface.co/nvidia/Nemotron-3.5-Parse"
githubUrl: ""
paperUrl: ""
relevancePi67: 83
relevanceAios: 92
maturity: 75
related: ["lightonocr-3"]
timeline:
  - date: 2026-11-26
    title: "公开训练数据和加速方案"
    summary: "小型文档解析模型，提供结构化页面、表格和图表识别及可验证奖励训练方案。"
    status: research
  - date: 2026-11-30
    title: "AI Radar 一手来源核验"
    summary: "官方发布合成图表、表格和多语言 OCR 数据、SFT/RLVR 训练配方及 DFlash2 推测解码。模型和配方可获取，作者报告的吞吐来自 H200，不可直接外推至其他硬件。建议验证中文表格单元格、图表数值和自然结束率，核验商业许可。"
    status: research
sources:
  - title: "NVIDIA 模型卡"
    url: "https://huggingface.co/nvidia/Nemotron-3.5-Parse"
  - title: "NVIDIA 数据、训练及推理技术文章"
    url: "https://huggingface.co/blog/nvidia/building-on-nemotron-35-parse-open-data-fine-tunin"
    published: "2026-11-26"
---

## 工程关注点

官方发布合成图表、表格和多语言 OCR 数据、SFT/RLVR 训练配方及 DFlash2 推测解码。模型和配方可获取，作者报告的吞吐来自 H200，不可直接外推至其他硬件。建议验证中文表格单元格、图表数值和自然结束率，核验商业许可。

成熟度 75/100 为工程就绪程度，不是能力排名。
