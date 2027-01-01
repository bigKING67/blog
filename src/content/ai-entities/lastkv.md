---
name: "LastKV"
kind: research
summary: "跨层共享历史 KV 的训练/适配研究，覆盖语言、视频和新视角合成；近期公开 Qwen4 与 H3 检查点。"
firstSeen: 2027-01-01
updated: 2027-01-01
status: research
tags: ["kv-cache","inference","long-context","video-generation"]
officialUrl: "https://zefancai.com/en/blog/lastkv/"
githubUrl: "https://github.com/Zefan-Cai/LastKV"
paperUrl: ""
relevancePi67: 97
relevanceAios: 95
maturity: 65
related: ["qwen4-35b-a3b","pi-67-context-engine","pi-67-local-agent","aios-creative-engine"]
timeline:
  - date: 2027-01-01
    title: "12 月 30 日公开适配模型；本期核验模型卡"
    summary: "Qwen4 变体将 10 层全局 KV 共享为 1 层，作者报告 BF16 每 token 全局 KV 从 20 降为 2 KiB；H3 作者报告 60 秒历史缓存从 216.1 降至 7.34 GiB。仅指缓存，非完整显存或通用延迟；需要训练适配，质量可能下降。"
    status: research
sources:
  - title: "作者技术说明"
    url: "https://zefancai.com/en/blog/lastkv/"
  - title: "源码"
    url: "https://github.com/Zefan-Cai/LastKV"
  - title: "Qwen4 模型卡"
    url: "https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview"
  - title: "H3 模型卡"
    url: "https://huggingface.co/ZefanCai/LastKV-H3"
---

## 工程判断与研究方向

65/100：代码、权重及服务适配存在；需检查兼容性、实际显存、单请求延迟、并发、质量与独立结果。不能直接用于任意模型。

官方声明与作者实验不等于独立复现；research 不代表生产采用。
