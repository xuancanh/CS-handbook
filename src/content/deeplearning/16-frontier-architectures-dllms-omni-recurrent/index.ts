import type { Module } from '@/types/content';
import { discreteDiffusionAndHybridMemoryTopic } from './discreteDiffusionAndHybridMemory';
import { omniModalAndRecurrentDepthTopic } from './omniModalAndRecurrentDepth';

export const dlModule16FrontierArchitectures: Module = {
  id: 'dl-16-frontier-architectures',
  number: 16,
  title:
    'Frontier Architectures (2025–2026): Discrete Diffusion LLMs, Unified Omni-Modal, Hybrid Mamba–Titans & Recurrent-Depth Reasoning',
  subtitle:
    'Discrete & masked diffusion LLMs (D3PM CTMC, SEDD score entropy, Rao-Blackwellized MDLM, BD3-LM block diffusion with KV caching, LLaDA, Dream 7B, Mercury), hybrid SSM–Attention (Jamba, Zamba, Hymba), Titans surprise-driven test-time MLP memory, trainable block-sparse attention (DeepSeek NSA & MoBA), Manifold-Constrained Hyper-Connections (mHC Birkhoff stability), native omni-modal unification (Chameleon QK-Norm/z-loss, VAR Next-Scale Prediction, Transfusion & Show-o), latent recurrent-depth reasoning (Coconut & Huginn), Staff Architecture Selection Matrix, and FrontierArchitectureLab.',
  prerequisites:
    'Chapters 5, 6, 10, 12 & 15 (SSMs/Mamba-2, Attention/GQA/MLA, Continuous Diffusion/Flow Matching, Test-Time Compute & World Models).',
  status: 'ready',
  topics: [discreteDiffusionAndHybridMemoryTopic, omniModalAndRecurrentDepthTopic],
};
