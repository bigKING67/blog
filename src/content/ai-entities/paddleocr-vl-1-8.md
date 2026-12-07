---
name: "PaddleOCR-VL-1.8"
kind: model
summary: "PaddleOCR 新版紧凑文档解析模型，使用 0.9B 视觉语言识别模型与 PP-DocLayoutV4。"
firstSeen: 2026-12-07
updated: 2026-12-07
status: research
tags: ["ocr","document","multimodal","open-weights"]
officialUrl: "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8"
githubUrl: "https://github.com/PaddlePaddle/PaddleOCR"
paperUrl: ""
relevancePi67: 83
relevanceAios: 94
maturity: 78
related: []
timeline:
  - date: 2026-12-07
    title: "核验一手来源并纳入研究"
    summary: "厂商报告 OmniDocBench v1.6 97.44、Wild-OmniDocBench 91.18、17 语言 MDPBench 91.02，单 A100 80GB 并发 160 时 4.34 页/秒；不代表消费卡性能或真实视频 OCR 准确率。"
    status: research
sources:
  - title: "Official model card"
    url: "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8"
  - title: "PaddlePaddle release article"
    url: "https://huggingface.co/blog/PaddlePaddle/paddleocr-vl-18-higher-accuracy-faster-inference-b"
    published: "2026-12-04"
---

## 核心解读

针对拍照文档、版面顺序、少见文字和并发服务优化，官方模型卡采用 Apache 2.0。

## 工程判断

78/100，research。厂商报告 OmniDocBench v1.6 97.44、Wild-OmniDocBench 91.18、17 语言 MDPBench 91.02，单 A100 80GB 并发 160 时 4.34 页/秒；不代表消费卡性能或真实视频 OCR 准确率。

## 研究启发

AIOS 可评测知识文档、图表、包装标签和字幕区域识别；将文字证据与视频时间索引关联，保留原图及位置，避免用生成式描述替代原文。
