---
name: "Sand AI MAGI-2"
kind: model
summary: "482B 总参数、约 27B 激活的音视频联合生成 MoE，开放权重及推理代码，但商业用途和内部商业评估均需书面授权。"
firstSeen: 2026-12-30
updated: 2026-12-30
status: research
tags: ["video-generation","audio-generation","multimodal","moe"]
officialUrl: "https://huggingface.co/sand-ai/MAGI-2"
githubUrl: "https://github.com/SandAI-org/MAGI-2"
paperUrl: ""
relevancePi67: 60
relevanceAios: 96
maturity: 62
related: ["seedance-2-6","pixverse-v7","aios-creative-engine"]
timeline:
  - date: 2026-12-30
    title: "12 月 28 日发布报道；12 月 29 日许可文本"
    summary: "官方模型卡和代码提供 16 步采样、540p/720p、25/12.5fps 和联合立体声音频。原生 BF16 参考路径为 8 张约 240GB 显存 GPU；权重约 965GB。社区许可要求任何商业用途先签书面协议，且禁止未经许可用模型及输出训练其他模型。"
    status: research
sources:
  - title: "官方权重"
    url: "https://huggingface.co/sand-ai/MAGI-2"
  - title: "官方推理代码"
    url: "https://github.com/SandAI-org/MAGI-2"
  - title: "官方许可"
    url: "https://huggingface.co/sand-ai/MAGI-2/blob/main/LICENSE"
    published: "2026-12-29"
---

## 工程判断与研究方向

62/100：公开权重、推理路径及明确限制，运行资源要求高，商业许可与实际质量未验收。仅作公开技术研究参考，不建议未经授权进行企业内部评估、生产或蒸馏。

官方资料不等于独立复现，research 不代表生产采用。
