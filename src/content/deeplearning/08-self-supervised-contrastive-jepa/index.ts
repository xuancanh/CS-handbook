import type { Module } from '@/types/content';
import { contrastiveInfoNceClipSiglipTopic } from './contrastiveInfoNceClipSiglip';
import { nonContrastiveDinoMaeJepaTopic } from './nonContrastiveDinoMaeJepa';

export const dlModule08SslContrastiveJepa: Module = {
  id: 'dl-08-ssl-contrastive-jepa',
  number: 8,
  title: 'Self-Supervised, Contrastive (CLIP/DINOv2), Masked Autoencoders & JEPA World Models',
  subtitle:
    'Why pixel reconstruction wastes bits on high-frequency entropy; InfoNCE contrastive learning & log(K) mutual information bounds (SimCLR, MoCo, CLIP, SigLIP / SigLIP 2); alignment vs. uniformity on the unit hypersphere; representation collapse modes & non-contrastive symmetry breaking (BYOL, SimSiam, Barlow Twins, VICReg); self-distillation centering/sharpening (DINO, DINOv2 + Registers, DINOv3 Gram anchoring); Masked Autoencoders (BERT / MAE); and I-JEPA / V-JEPA 2 / V-JEPA 2.1 latent-space predictive world models with ContrastiveJepaLab.',
  prerequisites: 'Chapters 4, 6–7 (CNNs, Transformers & Representation Geometry).',
  status: 'ready',
  topics: [contrastiveInfoNceClipSiglipTopic, nonContrastiveDinoMaeJepaTopic],
};
