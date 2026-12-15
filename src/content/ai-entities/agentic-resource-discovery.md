---
name: "Agentic Resource Discovery (ARD)"
kind: protocol
summary: "开放 Agent 资源发现协议，以 AI Catalog 为基础进行运行时查询和跨目录发现。"
firstSeen: 2026-12-15
updated: 2026-12-15
status: research
tags: ["agent","protocol","discovery","context-engineering"]
officialUrl: "https://agenticresourcediscovery.org/"
githubUrl: ""
paperUrl: ""
relevancePi67: 98
relevanceAios: 95
maturity: 77
related: ["pi-67-context-engine","pi-67-runtime-security","aios-agent-platform"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "12 月 14 日 Google 公布与 MIT Media Lab、Cisco 相关的联邦发现研究及生态采用进展。AI Catalog 通过 well-known JSON 提供类型化资源目录，ARD 在调用前查询资源、解析标识并转介其他发现服务；可覆盖 MCP、A2A、Skills、Plugins。AI Catalog 当前为 v0.9 RC，ARD 规范页标注 Apache 2.0；Google 称 SAP Agent Gateway 的相关集成已 GA。签名可校验身份及声明来源，不证明工具安全，发现也不等于调用授权。此次并非协议首次发布。"
    status: research
sources:
  - title: "Google 技术公告"
    url: "https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/"
    published: "2026-12-14"
  - title: "ARD 规范"
    url: "https://agenticresourcediscovery.org/"
  - title: "AI Catalog 规范"
    url: "https://ai-catalog.io/"
---

## 工程判断

12 月 14 日 Google 公布与 MIT Media Lab、Cisco 相关的联邦发现研究及生态采用进展。AI Catalog 通过 well-known JSON 提供类型化资源目录，ARD 在调用前查询资源、解析标识并转介其他发现服务；可覆盖 MCP、A2A、Skills、Plugins。AI Catalog 当前为 v0.9 RC，ARD 规范页标注 Apache 2.0；Google 称 SAP Agent Gateway 的相关集成已 GA。签名可校验身份及声明来源，不证明工具安全，发现也不等于调用授权。此次并非协议首次发布。

工具注册表可以从固定配置演进到按任务发现的联邦目录，并保留组织自己的权威目录与权限边界。 工程成熟度 77/100 · research，不是独立性能认证。

## 研究启发

pi-67 可研究目录解析适配器、信任策略、按需加载及版本锁定；AIOS 可借鉴分域资源发现与独立授权机制，不公开内部资源。
