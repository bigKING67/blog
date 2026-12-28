---
name: "Mistral 5 Nano Preview"
kind: model
summary: "Mistral 与 NVIDIA 联合预训练的图文 MoE，95.2B 总参数、6.7B 激活；开放权重及低价 API 预览。"
firstSeen: 2026-12-19
updated: 2026-12-28
status: research
tags: ["moe","open-weights","coding","multimodal"]
officialUrl: "https://mistral.ai/news/mistral-5/"
githubUrl: ""
paperUrl: ""
relevancePi67: 95
relevanceAios: 81
maturity: 76
related: ["mistral-large-4","mistral-5-flash","pi-67-evaluation"]
timeline:
  - date: 2026-12-17
    title: "公开发布及一手资料核验"
    summary: "官方模型卡说明 1M 上下文、MXFP4 权重与 H100/H200 单卡部署路径；不能把激活量当作显存需求。API 每百万输入、缓存输入、输出 Token 分别为 0.105、0.0125、0.30 美元。采用定制 Mistral 5 Ecosystem Open-Weight License，模型托管商业服务或年营收超过 10 亿美元的组织需另签协议。预览阶段，厂商评测未独立复现。"
    status: research
  - date: 2026-12-26
    title: "Vibe Harness 组合评测变化"
    summary: "12 月 26 日媒体引用 Artificial Analysis 结果：新版 Vibe 中 Nano 指数由 31 增至 42，估算 API 费用由 0.35 增至 0.42 美元/任务；旧值及 Nano 细项来自二手报道。未核实具体 harness 版本对应关系，不归因于权重升级。"
    status: research
sources:
  - title: "Mistral 官方发布"
    url: "https://mistral.ai/news/mistral-5/"
  - title: "官方模型卡与权重"
    url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
  - title: "Artificial Analysis Vibe 直接评测页面"
    url: "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
  - title: "The Decoder 历史对照报道"
    url: "https://the-decoder.com/mistral-5-nano-jumps-11-points-in-coding-agent-test-after-vibe-update/"
    published: "2026-12-26"
---

## 工程判断

官方模型卡说明 1M 上下文、MXFP4 权重与 H100/H200 单卡部署路径；不能把激活量当作显存需求。API 每百万输入、缓存输入、输出 Token 分别为 0.105、0.0125、0.30 美元。采用定制 Mistral 5 Ecosystem Open-Weight License，模型托管商业服务或年营收超过 10 亿美元的组织需另签协议。预览阶段，厂商评测未独立复现。

成熟度 76/100 · research：存在直接发布材料及可实际评测的工件或服务，尚未完成独立生产验收。

## 研究启发

评测单位成功编程任务成本、工具调用与图文理解；不直接外推原生视频能力，不作为普通消费级单卡部署候选。

## 12 月 26 日进展

12 月 26 日媒体引用 Artificial Analysis 结果：新版 Vibe 中 Nano 指数由 31 增至 42，估算 API 费用由 0.35 增至 0.42 美元/任务；旧值及 Nano 细项来自二手报道。未核实具体 harness 版本对应关系，不归因于权重升级。
