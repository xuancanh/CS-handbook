import type { Module } from '@/types/content';
import { convArithmeticAndReceptiveFieldsTopic } from './convArithmeticAndReceptiveFields';
import { modernConvnetsAndGroupEquivarianceTopic } from './modernConvnetsAndGroupEquivariance';

export const dlModule04CnnsEquivariance: Module = {
  id: 'dl-04-cnns-equivariance',
  number: 4,
  title: 'Convolutional Neural Networks, Receptive Fields & Spatial Equivariance',
  subtitle:
    '2D cross-correlation & Toeplitz weight sharing, stride/dilation/transposed/depthwise-separable FLOPs & checkerboard mitigation, exact Effective Receptive Field (ERF) Gaussian O(√L) decay, translation equivariance vs. pooling invariance & Zhang anti-aliased BlurPool, ResNet bottlenecks → ConvNeXt macro/micro modernization & ConvNeXt V2 GRN, Cohen–Welling G-CNNs & Weiler–Cesa E(2)-steerable CNNs, and ConvReceptiveFieldLab.',
  prerequisites: 'Chapters 1–3 (MLPs, Backprop, Normalization & Feature Learning).',
  status: 'ready',
  topics: [convArithmeticAndReceptiveFieldsTopic, modernConvnetsAndGroupEquivarianceTopic],
};
