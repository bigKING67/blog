---
name: "Qwen-Image-3.5"
kind: model
summary: "统一图像生成和多轮编辑的托管模型，支持多参考及透明输出。"
firstSeen: 2026-12-31
updated: 2026-12-31
status: research
tags: ["image","editing","multimodal"]
officialUrl: "https://qwen.ai/blog?id=qwen-image-3.5"
githubUrl: ""
paperUrl: ""
relevancePi67: 74
relevanceAios: 98
maturity: 78
related: ["ideogram-4-6-layerize","gpt-image-2-6","aios-creative-engine"]
timeline:
  - date: 2026-12-31
    title: "12 月 30 日发布"
    summary: "支持最多十张参考图、区域编辑及 RGBA 透明输出；官方声称百轮以上编辑仍保持像素级一致性，未独立验证。所查新加坡页面列输入每张 0.008 美元、1K/2K 输出每张 0.012/0.024 美元。未核实开放权重、账户调用及实际商品保真。"
    status: research
sources:
  - title: "官方发布"
    url: "https://qwen.ai/blog?id=qwen-image-3.5"
    published: "2026-12-30"
  - title: "官方模型与价格"
    url: "https://www.qwencloud.com/models/qwen-image-3.5?region=ap-southeast-1"
    published: "2026-12-30"
  - title: "API 文档"
    url: "https://docs.qwencloud.com/models/qwen-image-3-5"
---

## 工程判断

支持最多十张参考图、区域编辑及 RGBA 透明输出；官方声称百轮以上编辑仍保持像素级一致性，未独立验证。所查新加坡页面列输入每张 0.008 美元、1K/2K 输出每张 0.012/0.024 美元。未核实开放权重、账户调用及实际商品保真。

成熟度 78/100 · research，非独立性能认证。

## 研究启发

研究局部编辑、版本差分、透明资产和单位合格工件成本。
