---
name: "Tazo Decision v1"
kind: model
summary: "基于 Qwen2.5-Omni-7B 的音频选项评分模型，通过音频编码器 LoRA、MixLoRA 和决策 Token 单次前向计算概率。"
firstSeen: 2026-12-19
updated: 2026-12-19
status: research
tags: ["audio","decision-model","lora","voice-agent"]
officialUrl: "https://huggingface.co/blog/tazolabs/introducing-tazo-decision-v1-an-open-audio-decisio"
githubUrl: ""
paperUrl: ""
relevancePi67: 90
relevanceAios: 97
maturity: 64
related: ["gemini-decision-2","amphionlive","aios-decision-plane","aios-multimodal-rag"]
timeline:
  - date: 2026-12-18
    title: "公开发布及一手资料核验"
    summary: "模型卡提供约 78M 训练参数、311MB 适配器及加载代码，仍需完整基座。输入音频、问题、可选文本和最多 32 个选项，不生成自由文本。作者报告 EARS-bench 由 53.92 到 59.05、流式子集由 46.65 到 56.09；音高、响度、时长比较及音乐细粒度感知仍有不足，部分有长文字上下文的任务退化。训练参数与代码标注 Apache 2.0，上游基座许可证另查。尚未独立校准概率或确认中文业务效果。"
    status: research
sources:
  - title: "Tazo Labs 原始技术文章"
    url: "https://huggingface.co/blog/tazolabs/introducing-tazo-decision-v1-an-open-audio-decisio"
  - title: "官方模型卡和加载代码"
    url: "https://huggingface.co/tazolabs/tazo-decision-v1"
---

## 工程判断

模型卡提供约 78M 训练参数、311MB 适配器及加载代码，仍需完整基座。输入音频、问题、可选文本和最多 32 个选项，不生成自由文本。作者报告 EARS-bench 由 53.92 到 59.05、流式子集由 46.65 到 56.09；音高、响度、时长比较及音乐细粒度感知仍有不足，部分有长文字上下文的任务退化。训练参数与代码标注 Apache 2.0，上游基座许可证另查。尚未独立校准概率或确认中文业务效果。

成熟度 64/100 · research：存在直接发布材料及可实际评测的工件或服务，尚未完成独立生产验收。

## 研究启发

对授权音频开展语气、声学事件、语音轮次及音乐粗分类评测，与 ASR、DSP 及现有音频理解方案互补；不要用概率替代事实或权限判断。
