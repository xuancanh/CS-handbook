import type { Module } from '@/types/content';
import { diffusionScoreSdesAndGuidanceTopic } from './diffusionScoreSdesAndGuidance';
import { flowMatchingDistillationAndDitTopic } from './flowMatchingDistillationAndDit';

export const dlModule10DiffusionFlow: Module = {
  id: 'dl-10-diffusion-flow',
  number: 10,
  title: 'Diffusion Models, Score-Based SDEs, Flow Matching & Latent DiT',
  subtitle:
    'DDPM variance-preserving Markov noising & closed-form q(x_t|x_0), ELBO → ε/v-prediction, zero-terminal-SNR & Min-SNR schedule forensics, Tweedie’s formula & Denoising Score Matching, Song et al. Itô forward/reverse SDEs & the Probability-Flow ODE (DDIM, DPM-Solver, EDM), Classifier-Free Guidance & its 2024–2025 fixes, Flow Matching & Rectified Flows (v = x₁ − x₀, reflow, logit-normal t), Progressive Distillation & Consistency Models (iCT/ECT/sCM, DMD2, Shortcut, MeanFlow), Latent DiT adaLN-Zero & SD3/FLUX MMDiT joint attention, and DiffusionFlowSdeLab.',
  prerequisites: 'Chapters 6 & 9 (Transformers & Variational Latent Generative Models).',
  status: 'ready',
  topics: [diffusionScoreSdesAndGuidanceTopic, flowMatchingDistillationAndDitTopic],
};
