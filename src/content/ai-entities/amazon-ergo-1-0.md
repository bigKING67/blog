---
name: "Amazon Ergo 1.0"
kind: model
summary: "面向长时间软件工程和专业工作、已在 Bedrock 上线的开放权重 MoE。"
firstSeen: 2026-12-02
updated: 2026-12-02
status: research
tags: ["coding","agent","moe","open-weights"]
officialUrl: "https://huggingface.co/Amazon-FMR/Ergo"
githubUrl: ""
paperUrl: ""
relevancePi67: 94
relevanceAios: 75
maturity: 80
related: ["gemini-4-argon"]
timeline:
  - date: 2026-12-01
    title: "官方发布及公开材料"
    summary: "1.1T 总参数、55B 激活、1M 上下文，MXFP4 下载约 626GB。官方价格每百万输入/输出 token 1/3 美元，报告输出超过 400 token/s。自定义许可有可接受用途及特定 MaaS 收入条件，不是 MIT/Apache。"
    status: research
sources:
  - title: "官方模型卡"
    url: "https://huggingface.co/Amazon-FMR/Ergo"
  - title: "直接发布或权重资料"
    url: "https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/"
  - title: "官方许可证"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html"
---

## 技术事实与限制

1.1T 总参数、55B 激活、1M 上下文，MXFP4 下载约 626GB。官方价格每百万输入/输出 token 1/3 美元，报告输出超过 400 token/s。自定义许可有可接受用途及特定 MaaS 收入条件，不是 MIT/Apache。

## 工程判断

成熟度 80/100，按公开可获得性、工程评测就绪程度评估，并非模型质量排名。发布方实验未独立复现。

远程 Coding Agent 候选，比较成功率、延迟、单位成功任务成本及维护质量；不建议消费级单卡自托管。
