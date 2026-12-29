import type { Module } from '@/types/content';
import { superpositionAndSparseAutoencodersTopic } from './superpositionAndSparseAutoencoders';
import { circuitsSteeringAndModelMergingTopic } from './circuitsSteeringAndModelMerging';

export const dlModule14MechInterpSaesMerging: Module = {
  id: 'dl-14-mechanistic-interp-saes-merging',
  number: 14,
  title: 'Mechanistic Interpretability, Superposition, SAEs, Model Merging & Steering',
  subtitle:
    'Privileged bases vs. rotation-invariant spaces, Johnson–Lindenstrauss geometry & Elhage et al. Toy Models of Superposition, Sparse Autoencoders (ReLU+L₁, Gated, TopK, JumpReLU STE) & Cross-Layer Transcoders, Causal Circuit Discovery (Logit/Tuned Lens, DLA, Activation/Path Patching, Hydra self-repair, EAP-IG, 2025 Attribution Graphs), Linear Representation Hypothesis & CAA/RepE steering, Model Merging (Task Arithmetic, TIES-Merging, DARE, DELLA, TSV), and SuperpositionSaeLab.',
  prerequisites: 'Chapters 1–6 & 11–13 (Linear Geometry, Transformers, Post-Training).',
  status: 'ready',
  topics: [superpositionAndSparseAutoencodersTopic, circuitsSteeringAndModelMergingTopic],
};
