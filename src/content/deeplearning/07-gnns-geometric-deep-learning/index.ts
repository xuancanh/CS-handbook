import type { Module } from '@/types/content';
import { geometricBlueprintAndMpnnTopic } from './geometricBlueprintAndMpnn';
import { pathologiesExpressivityAndEquivarianceTopic } from './pathologiesExpressivityAndEquivariance';

export const dlModule07GnnsGeometric: Module = {
  id: 'dl-07-gnns-geometric',
  number: 7,
  title: 'Graph Neural Networks, Message Passing & Geometric Deep Learning',
  subtitle:
    'Klein/Bronstein Geometric Deep Learning blueprint (symmetry groups, DeepSets permutation equivariance), MPNN paradigm (GCN normalized Laplacian, GraphSAGE, GAT/GATv2, GraphGPS, Exphormer & Graph-Mamba), over-smoothing Dirichlet collapse, over-squashing & Balanced Forman / Ollivier–Ricci curvature rewiring (SDRF/FoSR/BORF), 1-WL expressivity ceiling & GIN, E(3)/SE(3)-equivariant networks (EGNN, NequIP spherical harmonics, MACE, EquiformerV2, eSEN, UMA, AlphaFold 3), and GnnMessagePassingLab.',
  prerequisites: 'Chapters 1–6 (Equivariance, Normalization & Attention).',
  status: 'ready',
  topics: [geometricBlueprintAndMpnnTopic, pathologiesExpressivityAndEquivarianceTopic],
};
