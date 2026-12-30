---
name: "Amazon Bedrock Managed Agents for OpenAI"
kind: product
summary: "AWS 托管 Codex harness 的预览服务，推理与会话状态由 Bedrock 管理，工具执行位于客户控制的计算环境。"
firstSeen: 2026-12-30
updated: 2026-12-30
status: research
tags: ["agent","harness","durable-execution","cloud"]
officialUrl: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 94
maturity: 76
related: ["openai-agents-sdk","pi-67-runtime","pi-67-runtime-security","aios-agent-platform"]
timeline:
  - date: 2026-12-30
    title: "12 月 28 日公开预览"
    summary: "AWS 公布持久会话、压缩、可选子 Agent、运行中纠偏、事件与持久记录；客户可选择自托管执行、AgentCore 或无执行环境。IAM 权限分离，数据保留与工作区删除由客户按文档治理。预览无独立服务费用，推理和资源另计。"
    status: research
sources:
  - title: "AWS 官方公告"
    url: "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/"
    published: "2026-12-28"
  - title: "OpenAI 官方说明"
    url: "https://developers.openai.com/api/docs/guides/agents-api/bedrock-managed-agents"
  - title: "AWS IAM 安全文档"
    url: "https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-security.html"
---

## 工程判断与研究方向

76/100：已提供预览及明确集成契约，尚未验证区域可用性、故障恢复及成本。研究控制面与执行面解耦、持久事件、权限隔离和多宿主适配，避免绑定单一服务。

官方资料不等于独立复现，research 不代表生产采用。
