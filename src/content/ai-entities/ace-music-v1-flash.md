---
name: "ACE Music V1 Flash"
kind: model
summary: "以循环语言模型、扩散 Transformer 和音频解码器实现本地流式音乐生成。"
firstSeen: 2026-12-13
updated: 2026-12-13
status: research
tags: ["audio","music-generation","local-inference","open-weight"]
officialUrl: "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
githubUrl: "https://github.com/ACE-Music/ACE-Music-V1-Flash"
paperUrl: ""
relevancePi67: 72
relevanceAios: 95
maturity: 72
related: ["zonos3-mini","aios-creative-engine","aios-multimodal-rag"]
timeline:
  - date: 2026-12-11
    title: "公开进展核验"
    summary: "12 月 11 日初始 GitHub Release，12 月 12 日有 v0.1.1 发布资产。模型卡称支持最长 10 分钟 48kHz 立体声、30 种语言或纯音乐、最低 8GB GPU，并提供 HTTP API。作者报告 RTX 5090 首段音频 4.4 秒。代码 Apache 2.0，权重为自定义社区许可：年营收超过 50 万美元有通知及另行许可要求，主要用途为音乐生成的对外服务另需许可，其他产品内附属音乐功能例外仍受营收条款约束；输出及训练使用有其他条件。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
  - title: "源码"
    url: "https://github.com/ACE-Music/ACE-Music-V1-Flash"
  - title: "发布记录"
    url: "https://github.com/ACE-Music/ACE-Music-V1-Flash/releases"
    published: "2026-12-11"
  - title: "权重许可原文"
    url: "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE"
---

## 工程判断

12 月 11 日初始 GitHub Release，12 月 12 日有 v0.1.1 发布资产。模型卡称支持最长 10 分钟 48kHz 立体声、30 种语言或纯音乐、最低 8GB GPU，并提供 HTTP API。作者报告 RTX 5090 首段音频 4.4 秒。代码 Apache 2.0，权重为自定义社区许可：年营收超过 50 万美元有通知及另行许可要求，主要用途为音乐生成的对外服务另需许可，其他产品内附属音乐功能例外仍受营收条款约束；输出及训练使用有其他条件。

本地 BGM 与可编辑音乐表示值得研究；代码和权重许可不同，不能直接认定可商用。 工程成熟度 72/100 · research，不代表独立性能认证。

## 研究启发

AIOS 可在许可允许的测试范围内比较纯音乐生成、节奏与镜头匹配、时长控制及合格音轨成本；pi-67 可评估其本地服务接口。
