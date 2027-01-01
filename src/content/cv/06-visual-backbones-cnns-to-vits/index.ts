import type { Module } from '@/types/content';
import { cnnInductiveBiasAndViTTopic } from './cnnInductiveBiasAndViT';
import { hierarchicalSelfSupervisedAndAnyResTopic } from './hierarchicalSelfSupervisedAndAnyRes';

export const cvModule06VisualBackbones: Module = {
  id: '06-visual-backbones-cnns-to-vits',
  number: 6,
  title: 'Visual Backbones: CNNs to Vision Transformers',
  subtitle:
    'Inductive biases (translation equivariance, spatial pyramids) in ResNet & ConvNeXt vs. Vision Transformers (ViT) patch embeddings (O(N²) scaling), DeiT distillation, shifted-window Swin Transformer, DINOv2 self-supervised parts + registers, and AnyRes / NaViT dynamic native-resolution packing.',
  prerequisites:
    'Chapters 1–5 (2D convolutions, receptive fields, and deep learning basics).',
  status: 'ready',
  topics: [cnnInductiveBiasAndViTTopic, hierarchicalSelfSupervisedAndAnyResTopic],
};
