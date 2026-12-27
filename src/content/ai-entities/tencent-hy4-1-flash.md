---
name: "Tencent Hy4.1 flash"
kind: model
summary: "腾讯 220B 总参数、约 12B 激活的图文 MoE 模型，结合混合注意力、LatentMoE、Engram 与内置推测解码。"
firstSeen: 2026-12-24
updated: 2026-12-25
status: research
tags: ["multimodal","coding","computer-use","moe","harness"]
officialUrl: "https://hunyuan.tencent.com/model/hy-model/update-log"
githubUrl: ""
paperUrl: ""
relevancePi67: 96
relevanceAios: 89
maturity: 76
related: ["tencent-hy4","pi-67-runtime","pi-67-evaluation","aios-document-pipeline"]
timeline:
  - date: 2026-12-24
    title: "Hy4.1 flash 与 INT4 开放权重"
    summary: "官方确认权重发布，将 WorkBuddy Harness 纳入强化学习后训练；官方 OSWorld 2.1 成绩 74.9%，较 Hy4 flash 高 6.8 个百分点。"
    status: research
sources:
  - title: "腾讯官方更新日志"
    url: "https://hunyuan.tencent.com/model/hy-model/update-log"
    published: "2026-12-24"
  - title: "官方模型卡"
    url: "https://huggingface.co/tencent/Hy4.1-flash"
---

## 工程判断

模型卡描述 220B 总参数包含约 64B Engram，1M 上下文，原生图文输入、文本输出。混合稀疏/滑窗注意力和共享 KV 缓存的 DFly2.1 支持长上下文推测解码。官方称 Flash 价格维持不变；本次未核验实际 API 报价、INT4 文件及完整许可证，也不认定原生视频或音频输入。成熟度 76：有正式产品和模型卡，部署与任务效果待独立核验。

## 研究启发

研究 Harness 联合训练、文档工件、前端生成及 GUI 任务。按相同任务比较完成率、独立数据校验、延迟与成本；激活参数不是显存预算。
