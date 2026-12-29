---
name: "DT-OCR-1.0"
kind: model
summary: "蚂蚁数科 0.8B 文档识别模型，结合 PP-DocLayoutV4 进行版面分析、表格与公式重建。"
firstSeen: 2026-12-29
updated: 2026-12-29
status: research
tags: ["ocr","document-ai","multimodal","local-inference"]
officialUrl: "https://huggingface.co/inclusionAI/DT-OCR-1.0"
githubUrl: "https://github.com/ant-research/DT-OCR"
paperUrl: ""
relevancePi67: 88
relevanceAios: 98
maturity: 74
related: ["lightonocr-3","paddleocr-vl-1-8","aios-document-pipeline","aios-multimodal-rag"]
timeline:
  - date: 2026-12-28
    title: "源码及权重开放"
    summary: "12 月 21 日发布，28 日开放代码与权重，模型卡标注 Apache 2.0。官方双阶段流水线报告 OmniDocBench v1.6 97.83、Real5 94.07，A800 并发 160 时 4.09 页/秒；非独立复现、非消费卡实测。技术报告待发布。"
    status: research
sources:
  - title: "官方源码及评测"
    url: "https://github.com/ant-research/DT-OCR"
    published: "2026-12-28"
  - title: "官方模型卡"
    url: "https://huggingface.co/inclusionAI/DT-OCR-1.0"
---

## 工程判断

12 月 21 日发布，28 日开放代码与权重，模型卡标注 Apache 2.0。官方双阶段流水线报告 OmniDocBench v1.6 97.83、Real5 94.07，A800 并发 160 时 4.09 页/秒；非独立复现、非消费卡实测。技术报告待发布。

工程成熟度 74/100（research）：已有可研究工件及运行路径，未独立验收，不代表生产就绪。

## 研究启发

将版面检测、区域识别与结构化文档证据分开；对表格结构、中文文字和跨页阅读顺序建立独立测试。
