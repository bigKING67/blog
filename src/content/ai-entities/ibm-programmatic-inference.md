---
name: "IBM Programmatic Inference (ProgInf)"
kind: paper
summary: "将有限范围自然语言需求编译为带局部验证与修复的可执行程序。"
firstSeen: 2026-12-16
updated: 2026-12-16
status: watch
tags: ["agent","inference","verification"]
officialUrl: "https://huggingface.co/blog/ibm-research/programmatic-inference"
githubUrl: ""
paperUrl: "https://arxiv.org/abs/2612.08326"
relevancePi67: 98
relevanceAios: 97
maturity: 37
related: ["apple-astra-bench","grafana-gavel-1","pi-67-evaluation","aios-decision-plane"]
timeline:
  - date: 2026-12-14
    title: "公开材料核验"
    summary: "论文 12 月 4 日提交，IBM 12 月 14 日发布工程说明。生成器将请求转换为 Python 程序、模型调用、条件检查及修复策略，Mellea 在受限环境运行。作者十项基准平均分 Granite 4.1 3B 从 42.8 到 47.2，8B 从 48.4 到 53.4；七项指令遵循平均分别改善 4.7 和 5.3 分。检查遗漏的需求不会自动被发现，预算耗尽仍可能返回未通过项。已有托管演示及基础开源库，专用 adapter 与完整工具包仍待发布。"
    status: watch
sources:
  - title: "IBM 工程说明"
    url: "https://huggingface.co/blog/ibm-research/programmatic-inference"
    published: "2026-12-14"
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.08326"
    published: "2026-12-04"
  - title: "Mellea 基础运行库"
    url: "https://github.com/generative-computing/mellea"
---

## 工程判断

论文 12 月 4 日提交，IBM 12 月 14 日发布工程说明。生成器将请求转换为 Python 程序、模型调用、条件检查及修复策略，Mellea 在受限环境运行。作者十项基准平均分 Granite 4.1 3B 从 42.8 到 47.2，8B 从 48.4 到 53.4；七项指令遵循平均分别改善 4.7 和 5.3 分。检查遗漏的需求不会自动被发现，预算耗尽仍可能返回未通过项。已有托管演示及基础开源库，专用 adapter 与完整工具包仍待发布。

局部修复与执行轨迹比整段重新生成更易定位失败，但模型生成的检查不能替代独立验收。 工程成熟度 37/100 · watch，并非独立性能验证。

## 研究启发

pi-67 可研究可验证任务契约、有限重试和沙箱；AIOS 可研究对结构化输出与工件进行确定性校验，只重做失败步骤。
