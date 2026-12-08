---
name: "Cohere Transcribe 2 / Nano"
kind: model
summary: "Cohere 12 月 7 日发布 2B 与 450M 两款 Apache 2.0 ASR 模型，覆盖 14 种语言，支持转写和时间对齐。"
firstSeen: 2026-12-08
updated: 2026-12-08
status: research
tags: ["audio","asr","alignment"]
officialUrl: "https://docs.cohere.com/v1/changelog/transcribe-2"
githubUrl: ""
paperUrl: ""
relevancePi67: 75
relevanceAios: 90
maturity: 75
related: ["sov-omni-1-mini"]
timeline:
  - date: 2026-12-08
    title: "核验一手来源并纳入研究"
    summary: "官方模型卡报告英文九项 Open ASR 集合 WER 为 4.97%（2B）、5.77%（Nano）、6.72%（旧模型）。支持原样或清洁转写、语言识别、强制对齐；中文日文按 token 对齐。吞吐宣传非单流延迟；Transformers 支持目前在主分支。"
    status: research
sources:
  - title: "官方发布"
    url: "https://docs.cohere.com/v1/changelog/transcribe-2"
  - title: "2B 模型卡"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0"
  - title: "Nano 模型卡"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano"
---

## 核心解读

Cohere 12 月 7 日发布 2B 与 450M 两款 Apache 2.0 ASR 模型，覆盖 14 种语言，支持转写和时间对齐。

## 工程判断

75/100 · research。官方模型卡报告英文九项 Open ASR 集合 WER 为 4.97%（2B）、5.77%（Nano）、6.72%（旧模型）。支持原样或清洁转写、语言识别、强制对齐；中文日文按 token 对齐。吞吐宣传非单流延迟；Transformers 支持目前在主分支。 作者和厂商结果尚未独立复现。

## 研究启发

AIOS 可用作多语字幕时间对齐和海外本地化评测候选，不必替换成熟 ASR；单独验证中文、音乐干扰和时间戳误差。
