---
name: "Beyond Recall"
kind: paper
summary: "跨会话图片、视频及文档的细粒度 Agent 长期记忆评测。"
firstSeen: 2026-12-15
updated: 2026-12-15
status: research
tags: ["memory","multimodal","benchmark","evaluation"]
officialUrl: "https://beyond-recall.github.io/"
githubUrl: "https://github.com/Moritze-Chenyu/BeyondRecall"
paperUrl: "https://arxiv.org/abs/2612.18117"
relevancePi67: 98
relevanceAios: 97
maturity: 64
related: ["recall-eval","multimodal-agent-memory-evolution","pi-67-context-memory","aios-multimodal-rag"]
timeline:
  - date: 2026-12-11
    title: "公开材料核验"
    summary: "论文于 12 月 11 日提交，作者标注 AAAI-27 主会接收。含 11 类任务、1163 条对话轨迹、1269 组问答、23775 个带时间戳会话。作者报告各检索和记忆系统平均完整证据获取率 70%，但在证据完整样本上的平均回答准确率仅 40.7%。官方已发布评测代码及数据；当前数据采用裁剪 PDF，与早期全文 PDF 结果不完全可比，数据卡记载原创贡献许可仍待确定，上游媒体权利须单独审查。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.18117"
    published: "2026-12-11"
  - title: "作者项目页"
    url: "https://beyond-recall.github.io/"
  - title: "评测代码"
    url: "https://github.com/Moritze-Chenyu/BeyondRecall"
  - title: "数据及许可说明"
    url: "https://huggingface.co/datasets/Moritze-Chenyu/BeyondRecall"
---

## 工程判断

论文于 12 月 11 日提交，作者标注 AAAI-27 主会接收。含 11 类任务、1163 条对话轨迹、1269 组问答、23775 个带时间戳会话。作者报告各检索和记忆系统平均完整证据获取率 70%，但在证据完整样本上的平均回答准确率仅 40.7%。官方已发布评测代码及数据；当前数据采用裁剪 PDF，与早期全文 PDF 结果不完全可比，数据卡记载原创贡献许可仍待确定，上游媒体权利须单独审查。

证据被检索到不等于被正确理解或组合，单一 Recall 指标不能充分衡量长期记忆。 工程成熟度 64/100 · research，不是独立性能认证。

## 研究启发

pi-67 可分别评估检索、跨会话推理、记忆管理；AIOS 可使用自主授权样本评估跨视频、文档和图片的时序证据组合，记录证据完整率与条件回答准确率。
