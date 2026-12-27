---
name: "nanolize"
kind: project
summary: "NVIDIA 等研究者的代码精简验证项目，近期扩展到可编辑三维场景及多 Agent 视频制作。"
firstSeen: 2026-12-09
updated: 2026-12-27
status: research
tags: ["coding","agent","evaluation"]
officialUrl: "https://nvlabs.github.io/nanolize/"
githubUrl: "https://github.com/NVlabs/nanolize"
paperUrl: "https://arxiv.org/abs/2612.10354"
relevancePi67: 98
relevanceAios: 88
maturity: 70
related: ["frontiercs-2","pi-coding-agent","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-09
    title: "一手来源核验并纳入研究"
    summary: "12 月 7 日提交论文。作者报告九个完整 Python 项目平均减少 45.3% 源码及配置 Token，715 项冻结检查通过；另 14 个项目平均减少 58.8%，603 项检查通过，其中部分仅覆盖选定功能。Detectron2 下游理解任务 Token 减少 36.5%。Apache 2.0 源码已公开，检查覆盖不等于全部行为等价，未独立复现。"
    status: research
  - date: 2026-12-27
    title: "新增 nano-code2video 研究预览"
    summary: "近期公开 Apache-2.0 Blender/Slurm 多 Agent 影视制作 harness；12 月 24 日候选版本测试，25 日媒体报道。40 秒 Rally 示例模型费用 4518.60 美元（不含 GPU），731.30 分配 GPU 小时，515 个有用量记录的会话。编辑工件有研究价值，不代表低成本全自动生产。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.10354"
    published: "2026-12-07"
  - title: "官方仓库"
    url: "https://github.com/NVlabs/nanolize"
  - title: "官方 harness 文档"
    url: "https://github.com/NVlabs/nanolize/blob/main/nano-code2video/harness/README.md"
  - title: "官方实验记录"
    url: "https://github.com/NVlabs/nanolize/blob/main/nano-code2video/harness/docs/RESULTS.md"
---

## 工程判断

12 月 7 日提交论文。作者报告九个完整 Python 项目平均减少 45.3% 源码及配置 Token，715 项冻结检查通过；另 14 个项目平均减少 58.8%，603 项检查通过，其中部分仅覆盖选定功能。Detectron2 下游理解任务 Token 减少 36.5%。Apache 2.0 源码已公开，检查覆盖不等于全部行为等价，未独立复现。

成熟度 70/100 · research，为工程就绪度判断，不代表独立性能认证。

## 研究启发

在隔离分支验证小模块重写；冻结行为、性能、兼容性、安全和异常路径测试，禁止自动替换原生产实现。

## 2026-12-27 补充

nano-code2video 将镜头需求、可编辑 Python/Blender 工件、预览评审与最终渲染分离，运行日志支持恢复。研究预览需要集群资源与付费模型会话；样例包含人工参与。保留原项目成熟度 70，不能将其等同于新组件生产成熟度。
