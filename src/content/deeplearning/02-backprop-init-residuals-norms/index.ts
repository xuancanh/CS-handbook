import type { Module } from '@/types/content';
import { backpropAndInitializationTopic } from './backpropAndInitialization';
import { residualsNormsAndStabilityTopic } from './residualsNormsAndStability';

export const dlModule02BackpropInitNorms: Module = {
  id: 'dl-02-backprop-init-norms',
  number: 2,
  title: 'Backpropagation, Initialization, Residual Flows & Normalization Geometry',
  subtitle:
    'Computational DAG reverse-mode VJP, Jacobian singular-value product vanishing/exploding physics, Xavier/Glorot & Kaiming/He variance preservation, μP width scaling, residual (x + F(x)) identity superhighways, BatchNorm vs. LayerNorm vs. RMSNorm (Pre-LN, Post-LN, DeepNorm, QK-Norm, DyT), gradient-clipping geometry, loss-spike forensics, and BackpropVarianceFlowLab.',
  prerequisites: 'Chapter 1 (Perceptrons, MLPs & Piecewise Linear Functions).',
  status: 'ready',
  topics: [backpropAndInitializationTopic, residualsNormsAndStabilityTopic],
};
