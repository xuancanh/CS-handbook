import type { Module } from '@/types/content';
import { videoAttentionAndVideomaeTopic } from './videoAttentionAndVideomae';
import { clipSiglipAndVlmConnectorsTopic } from './clipSiglipAndVlmConnectors';

export const cvModule09VideoClipVlms: Module = {
  id: '09-video-understanding-clip-vlms',
  number: 9,
  title: 'Video Understanding, CLIP / SigLIP & Vision-Language Models',
  subtitle:
    'Spatiotemporal factorized attention (TimeSformer, ViViT) & VideoMAE 90% tube masking; CLIP InfoNCE vs. SigLIP pairwise sigmoid alignment; VLM connectors (MLP, Pixel Shuffle, Q-Former, Perceiver, Early Fusion); dynamic high-res OCR tiling; and POPE / MMVet hallucination diagnostics.',
  prerequisites:
    'Spatial Backbones (ViT, DINOv2, AnyRes) and Contrastive Self-Supervised Learning.',
  status: 'ready',
  topics: [videoAttentionAndVideomaeTopic, clipSiglipAndVlmConnectorsTopic],
};
