---
name: "Rover"
kind: model
summary: "NVIDIA 等提出保持交互关系的视频重拍，给定原始视频和目标相机轨迹生成新视角，保留接触、动作与状态变化。"
firstSeen: 2026-12-04
updated: 2026-12-04
status: research
tags: ["video-generation","camera-control","geometry","video-editing"]
officialUrl: "https://research.nvidia.com/labs/sil/projects/rover/"
githubUrl: "https://github.com/nv-tlabs/rover"
paperUrl: "https://arxiv.org/abs/2612.04354"
relevancePi67: 51
relevanceAios: 97
maturity: 65
related: []
timeline:
  - date: 2026-12-03
    title: "公开发布或研究更新"
    summary: "NVIDIA 等提出保持交互关系的视频重拍，给定原始视频和目标相机轨迹生成新视角，保留接触、动作与状态变化。 以原视频和几何重投影共同约束生成；ObjAlive 含 1.35 万条筛选后的合成视频。原论文四选一盲评中交互保真度获票 71.6% 和 63.6%，不是成功率。代码和权重已发布，官方测试 A100；权重仅限非商业研究或评估。"
    status: research
sources:
  - title: "Original paper (submitted Dec 2)"
    url: "https://arxiv.org/abs/2612.04354"
    published: "2026-12-02"
  - title: "Inference repository"
    url: "https://github.com/nv-tlabs/rover"
    published: "2026-12-03"
  - title: "Checkpoint and license"
    url: "https://huggingface.co/chaoyue7/Rover"
    published: "2026-12-03"
---

## 工程判断

以原视频和几何重投影共同约束生成；ObjAlive 含 1.35 万条筛选后的合成视频。原论文四选一盲评中交互保真度获票 71.6% 和 63.6%，不是成功率。代码和权重已发布，官方测试 A100；权重仅限非商业研究或评估。 可控视角变换与动作一致性是生成式创作的重要能力；不能将合成新视角当作真实拍摄证据。 成熟度 65/100 表示工程评测就绪程度，不代表模型质量排名；作者实验未在本知识库独立复现。

## 下一步

AIOS 可研究相机轨迹、接触关系与生成后验证；不将受限权重用于商业生产。pi-67 可借鉴几何计算与生成模型解耦。
