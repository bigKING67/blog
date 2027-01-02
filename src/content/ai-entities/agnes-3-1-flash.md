---
name: "Agnes 3.1 Flash"
kind: model
summary: "开放权重稀疏视觉语言模型，约 42B 语言参数、4.4B 激活，另有主机内存中的 20B n-gram 表。"
firstSeen: 2027-01-02
updated: 2027-01-02
status: research
tags: ["multimodal","video-understanding","moe","open-weight"]
officialUrl: "https://huggingface.co/Agnes-AI/Agnes-3.1-Flash"
githubUrl: ""
paperUrl: ""
relevancePi67: 91
relevanceAios: 94
maturity: 68
related: ["qwen4-35b-a3b","aios-video-rag","pi-67-evaluation"]
timeline:
  - date: 2027-01-02
    title: "本期核验公开发布与模型资料"
    summary: "12 月 31 日公开模型卡及权重；支持文本、图像及视频帧输入、工具调用和 1M 配置上下文。模型卡标注 Apache 2.0，含自定义运行代码。"
    status: research
sources:
  - title: "官方模型卡及部署说明"
    url: "https://huggingface.co/Agnes-AI/Agnes-3.1-Flash"
---

## 工程判断与研究方向

68/100：作者建议约 84GB GPU 权重内存加约 41GB 主机 n-gram 表，实际缓存另计；需审计自定义代码及独立验证视觉、视频和 Agent 能力。作者编程评测不代表统一环境比较。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
