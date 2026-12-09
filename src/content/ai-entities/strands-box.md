---
name: "Strands Box"
kind: project
summary: "开放 Agent 沙箱，结合操作系统隔离、Dogwood 策略、凭据代理和审计。"
firstSeen: 2026-12-09
updated: 2026-12-09
status: research
tags: ["agent","sandbox","security"]
officialUrl: "https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-runtime-strands-box/"
githubUrl: "https://github.com/strands-agents/box"
paperUrl: ""
relevancePi67: 98
relevanceAios: 93
maturity: 75
related: ["nvidia-openshell","mxc"]
timeline:
  - date: 2026-12-09
    title: "一手来源核验并纳入研究"
    summary: "12 月 1 日 AWS 公告 AgentCore Runtime 支持 Box，12 月 8 日发布部署详解。每会话 microVM，Box 进行策略控制，AgentCore Gateway 在隔离环境外注入工具凭据，并可配合私有 VPC。开源客户端仍为预览；策略和 OS 授权边界须独立验证，不能视为绝对安全。"
    status: research
sources:
  - title: "AWS 发布公告"
    url: "https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-runtime-strands-box/"
    published: "2026-12-01"
  - title: "AWS 部署技术文章"
    url: "https://aws.amazon.com/blogs/machine-learning/deploy-ai-agents-with-layered-policy-governed-isolation-using-strands-box-on-amazon-bedrock-agentcore-runtime/"
    published: "2026-12-08"
  - title: "官方仓库"
    url: "https://github.com/strands-agents/box"
---

## 工程判断

12 月 1 日 AWS 公告 AgentCore Runtime 支持 Box，12 月 8 日发布部署详解。每会话 microVM，Box 进行策略控制，AgentCore Gateway 在隔离环境外注入工具凭据，并可配合私有 VPC。开源客户端仍为预览；策略和 OS 授权边界须独立验证，不能视为绝对安全。

成熟度 75/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

研究与宿主无关的权限网关，按任务最小授权、拒绝优先、秘密外置与审计记录，使用隔离环境验证。
