import type { Module } from '@/types/content';
import { latentDynamicsAndJepaWorldModelsTopic } from './latentDynamicsAndJepaWorldModels';
import { videoSimulatorsDiffusionForcingAndVlaTopic } from './videoSimulatorsDiffusionForcingAndVla';

export const dlModule15WorldModelsVla: Module = {
  id: 'dl-15-world-models-vla',
  number: 15,
  title: 'World Models, Generative Video Simulators & Vision-Language-Action (VLA) Architectures',
  subtitle:
    'V-M-C & POMDP latent transitions, DreamerV3 RSSM (32×32 categoricals, 0.8/0.2 KL balancing, 1-nat free bits, symlog two-hot targets), V-JEPA 2 & V-JEPA 2-AC invariant planning vs. 3D Causal VAE + Spacetime-Patch DiT (Sora, Cosmos), unsupervised Latent Action Models (Genie / Genie 2), game-engine diffusion (DIAMOND, Oasis), Diffusion Forcing per-token noise schedules, CausVid distillation & 3DGS camera-pose spatial grounding, rollout failure forensics, VLA architectures (RT-2, OpenVLA, π0 Flow-Matching Action Chunking), and WorldModelRolloutLab.',
  prerequisites: 'Chapters 5, 6, 8 & 10 (SSMs/Mamba, Transformers, JEPA Energy Models & Diffusion/Flow Matching DiT).',
  status: 'ready',
  topics: [latentDynamicsAndJepaWorldModelsTopic, videoSimulatorsDiffusionForcingAndVlaTopic],
};
