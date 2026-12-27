---
name: "Ideogram 4.6 Layerize"
kind: model
summary: "将平面设计拆成可编辑的背景、透明图像和文本图层的托管模型接口。"
firstSeen: 2026-12-24
updated: 2026-12-24
status: research
tags: ["image","editing","layerization"]
officialUrl: "https://developer.ideogram.ai/api-reference/images/layerize/ideogram-4-6"
githubUrl: ""
paperUrl: ""
relevancePi67: 70
relevanceAios: 98
maturity: 76
related: ["ideogram-4-6-dev","aios-creative-engine","aios-document-pipeline"]
timeline:
  - date: 2026-12-24
    title: "12 月 22–23 日报道新接口；12 月 24 日核验官方文档"
    summary: "输入单张设计图，可选提取指令与 editable_text，返回画布、按顺序排列的图层、坐标、字体及透明图片；支持 HTML 导出及部分文字 SVG。无法重建的文字仍保留为图片，整图 SVG 不保证提供。与已有 Dev 开放权重不是同一接口，不推定开放权重或商用条件相同。"
    status: research
sources:
  - title: "官方 Layerize API"
    url: "https://developer.ideogram.ai/api-reference/images/layerize/ideogram-4-6"
  - title: "官方模型与接口列表"
    url: "https://developer.ideogram.ai/ideogram-api/models"
---

## 工程判断

输入单张设计图，可选提取指令与 editable_text，返回画布、按顺序排列的图层、坐标、字体及透明图片；支持 HTML 导出及部分文字 SVG。无法重建的文字仍保留为图片，整图 SVG 不保证提供。与已有 Dev 开放权重不是同一接口，不推定开放权重或商用条件相同。

成熟度 76/100 · research，依据工程就绪度标准，非独立质量验证。

## 研究启发

研究统一 Design IR、图层重建误差、文字准确性、区域保真与授权；用实际报价验证成本。
