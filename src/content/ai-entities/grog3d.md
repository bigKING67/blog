---
name: "Meta Grog3D"
kind: model
summary: "融合多视角几何重建与生成式三维补全，从少量图片产生完整场景网格。"
firstSeen: 2026-12-13
updated: 2026-12-13
status: research
tags: ["3d","scene-reconstruction","creative-engine","research-license"]
officialUrl: "https://arxiv.org/abs/2612.16782"
githubUrl: "https://github.com/facebookresearch/grog3d"
paperUrl: "https://arxiv.org/abs/2612.16782"
relevancePi67: 65
relevanceAios: 91
maturity: 62
related: ["previsworld","codev","aios-creative-engine","aios-visual-memory"]
timeline:
  - date: 2026-12-10
    title: "公开进展核验"
    summary: "12 月 10 日提交论文，模型卡提供权重与官方 PyTorch 实现。利用 VGGT-Ω 重建的点约束 TRELLIS.2 式生成流程，推断不可见区域并可输出纹理 GLB。官方称在三个稀疏视角重建数据集上取得最佳 F1；未独立复现。命令行本地运行推荐至少 48GB NVIDIA 显存，Grog3D 权重及 VGGT-Ω 受 FAIR 非商业研究许可约束。"
    status: research
sources:
  - title: "原始论文"
    url: "https://arxiv.org/abs/2612.16782"
    published: "2026-12-10"
  - title: "官方模型卡及许可"
    url: "https://huggingface.co/facebook/grog3d"
  - title: "官方实现"
    url: "https://github.com/facebookresearch/grog3d"
---

## 工程判断

12 月 10 日提交论文，模型卡提供权重与官方 PyTorch 实现。利用 VGGT-Ω 重建的点约束 TRELLIS.2 式生成流程，推断不可见区域并可输出纹理 GLB。官方称在三个稀疏视角重建数据集上取得最佳 F1；未独立复现。命令行本地运行推荐至少 48GB NVIDIA 显存，Grog3D 权重及 VGGT-Ω 受 FAIR 非商业研究许可约束。

将观测几何与生成补全区分，可能帮助可控镜头预演；不可见区域属于推断而非真实证据。 工程成熟度 62/100 · research，不代表独立性能认证。

## 研究启发

AIOS 可研究稀疏参考图到三维代理场景的流程，用于镜头规划方法研究；不要直接将受限权重用于商业生产。pi-67 可研究几何工件与来源记录。
