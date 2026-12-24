---
name: "Nod"
kind: project
summary: "n8n Labs 的独立个人 Agent，具有本地虚拟机、浏览器、记忆、定时任务和多个专用 Bot。"
firstSeen: 2026-12-24
updated: 2026-12-24
status: research
tags: ["agent","memory","desktop","sandbox"]
officialUrl: "https://blog.n8n.io/meet-nod/"
githubUrl: "https://github.com/n8n-io/nod"
paperUrl: ""
relevancePi67: 96
relevanceAios: 85
maturity: 65
related: ["pi-67-context-memory","pi-67-runtime-security","pi-roam"]
timeline:
  - date: 2026-12-24
    title: "12 月 23 日 v0.11.3 发布"
    summary: "11 月 10 日首次研究预览，12 月 10 日版本引入专用 Bot。12 月 23 日版本改善记忆浏览、纠错、开销分类、工具输出保留期和运行失败恢复。官方称 Apache-2.0、每安装单一所有者；审批检查自身可能出错，不将多个 Bot 等同于多人企业租户或强隔离。"
    status: research
sources:
  - title: "官方发布"
    url: "https://blog.n8n.io/meet-nod/"
    published: "2026-11-10"
  - title: "官方版本记录"
    url: "https://github.com/n8n-io/nod/releases"
    published: "2026-12-23"
---

## 工程判断

11 月 10 日首次研究预览，12 月 10 日版本引入专用 Bot。12 月 23 日版本改善记忆浏览、纠错、开销分类、工具输出保留期和运行失败恢复。官方称 Apache-2.0、每安装单一所有者；审批检查自身可能出错，不将多个 Bot 等同于多人企业租户或强隔离。

成熟度 65/100 · research，依据工程就绪度标准，非独立质量验证。

## 研究启发

研究可编辑记忆、任务开销、受控执行、主动任务的透明度及 Bot 级工作区边界；独立核验安全隔离。
