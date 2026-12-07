---
name: "Baidu Unlimited-SVG"
kind: model
summary: "百度基于 DeepSeek-OCR 的图像到结构化 SVG 模型。"
firstSeen: 2026-12-02
updated: 2026-12-02
status: research
tags: ["multimodal","svg","creative","open-weights"]
officialUrl: "https://huggingface.co/baidu/Unlimited-SVG"
githubUrl: "https://github.com/baidu/Unlimited-SVG"
paperUrl: ""
relevancePi67: 83
relevanceAios: 95
maturity: 66
related: ["hyperframes","artcraft"]
timeline:
  - date: 2026-12-01
    title: "官方发布及公开材料"
    summary: "官方称将 2048×2048 图像压缩成 1024 个视觉 token，解码激活约 0.5B 参数；权重文件约 6.67GB，非实际显存。MIT 许可，提供 Transformers/vLLM 示例。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/baidu/Unlimited-SVG"
  - title: "直接发布或权重资料"
    url: "https://huggingface.co/baidu/Unlimited-SVG/tree/main"
  - title: "官方源码"
    url: "https://github.com/baidu/Unlimited-SVG"
---

## 技术事实与限制

官方称将 2048×2048 图像压缩成 1024 个视觉 token，解码激活约 0.5B 参数；权重文件约 6.67GB，非实际显存。MIT 许可，提供 Transformers/vLLM 示例。

## 工程判断

成熟度 66/100，按公开可获得性、工程评测就绪程度评估，并非模型质量排名。发布方实验未独立复现。

测试图标、图表和视频叠加层的可编辑性、字体及几何误差；净化 SVG，渲染对照；不能保证恢复原始图层。
