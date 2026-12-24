---
name: "GLM-5.4"
kind: model
summary: "智谱旗舰循环 Transformer，将基座 28 层重复执行两次，面向通用编程与视觉辅助任务。"
firstSeen: 2026-11-24
updated: 2026-12-24
status: research
tags: ["coding","loop-transformer","multimodal"]
officialUrl: "https://z.ai/blog/glm-5.4"
githubUrl: ""
paperUrl: ""
relevancePi67: 95
relevanceAios: 77
maturity: 77
related: ["gemini-4-argon","pi-67-evaluation","pi-67-runtime"]
timeline:
  - date: 2026-11-24
    title: "一手来源核验并纳入长期观察"
    summary: "首发时（11 月 23 日）Coding Plan、ZCode、Chat 可用，通用 API 和开放权重尚待发布。750B 级基座的共享层循环增加计算深度，不等于增加权重。厂商关于 2T–3T 等效智能的主张缺少独立验证；视频演示属于代码驱动生产，并非原生视频生成能力。"
    status: watch
  - date: 2026-12-23
    title: "开放权重与部署支持"
    summary: "12 月 23 日开放权重的报道与官方模型卡一致，官方权重目录约 780 GB、754B 参数，支持 SGLang、vLLM、TokenSpeed、Transformers，API 文档已公开。模型卡标注自定义许可（other），完整许可条款仍需审查。由 watch 转 research；部署可行性改善，但消费级单机不适合完整模型，循环深度增加推理计算。"
    status: research
sources:
  - title: "Z.ai technical announcement"
    url: "https://z.ai/blog/glm-5.4"
    published: "2026-11-23"
  - title: "官方模型卡"
    url: "https://huggingface.co/zai-org/GLM-5.4"
  - title: "官方权重目录"
    url: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - title: "官方 API 文档"
    url: "https://docs.z.ai/guides/llm/glm-5.4"
---

## 工程判断

官方 11 月 23 日发布，Coding Plan、ZCode、Chat 可用；通用 API 和开放权重尚待发布。750B 级基座的共享层循环增加计算深度，不等于增加权重。厂商关于 2T–3T 等效智能的主张缺少独立验证；视频演示属于代码驱动生产，并非原生视频生成能力。

12 月 23 日开放权重的报道与官方模型卡一致，官方权重目录约 780 GB、754B 参数，支持 SGLang、vLLM、TokenSpeed、Transformers，API 文档已公开。模型卡标注自定义许可（other），完整许可条款仍需审查。由 watch 转 research；部署可行性改善，但消费级单机不适合完整模型，循环深度增加推理计算。

成熟度 77/100，依据仓库工程就绪度规则，非独立模型质量排名。
