import type { Module } from '@/types/content';
import { normalizingFlowsAndVaesTopic } from './normalizingFlowsAndVaes';
import { gansDiagnosticsAndLabTopic } from './gansDiagnosticsAndLab';

export const dlModule09FlowsVaesGans: Module = {
  id: 'dl-09-flows-vaes-gans',
  number: 9,
  title: 'Latent-Variable & Adversarial Generative Models: Flows, VAEs & GANs',
  subtitle:
    'Exact-likelihood Normalizing Flows (change-of-variables |det J|⁻¹, RealNVP/Glow affine coupling, Neural ODE CNFs/FFJORD, TarFlow/STARFlow/JetFormer), Variational Inference & exact ELBO derivation, Reparameterization Trick, posterior collapse & β-VAE, discrete VQ-VAE vs. FSQ/LFQ/BSQ tokenizers, GAN minimax JS equilibrium & disjoint-manifold vanishing gradients, WGAN-GP Kantorovich–Rubinstein duality, Spectral Normalization, R3GAN/ADD/LADD, FID & Precision–Recall diagnostics, and ElboVaeGanLab.',
  prerequisites: 'Chapters 2–4 & 8 (Backprop, Latent Representations & Information/KL intuition).',
  status: 'ready',
  topics: [normalizingFlowsAndVaesTopic, gansDiagnosticsAndLabTopic],
};
