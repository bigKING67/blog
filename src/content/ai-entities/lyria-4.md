---
name: "Lyria 4"
kind: model
summary: "Google 的音乐创作模型，先构建带时间戳的歌曲结构，再生成或局部编辑音频，支持参考音频及音轨调整。"
firstSeen: 2026-12-20
updated: 2026-12-20
status: research
tags: ["audio","music","generation","editing"]
officialUrl: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
githubUrl: ""
paperUrl: ""
relevancePi67: 65
relevanceAios: 95
maturity: 74
related: ["ace-music-v1-flash"]
timeline:
  - date: 2026-12-15
    title: "公开发布"
    summary: "官方介绍 45 秒至 5 分钟歌曲计划、段落和乐器音轨编辑，48 kHz 输出；Flow Music 和 Gemini API 等渠道分阶段开放。API 目前只支持器乐参考上传，不支持带人声上传；部分细粒度混音和发音仍有限。输出带 SynthID。未核验开放权重、完整 API 价格和商业使用条款。"
    status: research
sources:
  - title: "Google DeepMind release"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
    published: "2026-12-15"
  - title: "Flow Music release"
    url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/"
    published: "2026-12-15"
---

## 工程判断

可编辑的音乐结构有助于减少整体重生成，音频工件也可以纳入可验证的创作流程。 官方介绍 45 秒至 5 分钟歌曲计划、段落和乐器音轨编辑，48 kHz 输出；Flow Music 和 Gemini API 等渠道分阶段开放。API 目前只支持器乐参考上传，不支持带人声上传；部分细粒度混音和发音仍有限。输出带 SynthID。未核验开放权重、完整 API 价格和商业使用条款。

成熟度 74/100（research）为工程准备度判断，并非性能排名。未完成独立部署或基准复现。

## 下一步

AIOS 可研究授权 BGM、分段时间轴、节拍对齐及局部编辑；生成模型不能替代精确 DSP 分析。先验证实际 API 能力、商用权利和输出质量，再考虑生产。
