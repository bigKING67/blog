---
name: "Anthropic Rattle"
kind: project
summary: "Rust 风格的依赖类型研究语言，使用 AnTT 表达函数契约并将 MIR 证明延伸到 x86 Linux 二进制；尚未经安全审计且不维护。"
firstSeen: 2026-12-22
updated: 2026-12-22
status: research
tags: ["formal-verification","compiler","rust","software-correctness"]
officialUrl: "https://github.com/anthropics/rattle"
githubUrl: "https://github.com/anthropics/rattle"
paperUrl: ""
relevancePi67: 97
relevanceAios: 88
maturity: 46
related: ["ibm-programmatic-inference","pi-67-runtime-security","review-craft-evaluation"]
timeline:
  - date: 2026-12-17
    title: "公开研究代码；本期补录"
    summary: "GitHub 仓库创建日期为 12 月 17 日；README 明确研究预览、不维护、不接受贡献。前端源代码到 MIR 转换仍属可信假设，不能称整个链路无条件正确。"
    status: research
sources:
  - title: "Rattle official repository"
    url: "https://github.com/anthropics/rattle"
  - title: "Rattle language README"
    url: "https://github.com/anthropics/rattle/blob/main/rattle/README.md"
---

## 工程判断与研究方向

借鉴显式契约、状态不变量及独立证明检查，先用于小型隔离实验；不迁移生产系统。仓库 Apache-2.0，但无安全审计，作者禁止用于部署或验证不可信代码。46/100 属于研究原型。
