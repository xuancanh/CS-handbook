import type { Module } from '@/types/content';
import { methodOfTypesAndSanovTopic } from './methodOfTypesAndSanov';
import { infoGeometryAndDivergenceSotaTopic } from './infoGeometryAndDivergenceSota';

export const infoModule07TypesSanovGeometry: Module = {
  id: 'infotheory-07-types-sanov-geometry',
  number: 3,
  title: 'Method of Types, Sanov’s Theorem, Hypothesis Testing & Information Geometry',
  subtitle:
    'Empirical concentration & polynomial type counts |𝒫ₙ| ≤ (n+1)^|𝒳|, Sanov’s large-deviations rate D(P*‖Q), Pinsker’s Inequality, Maximum Entropy & I-Projection, Chernoff–Stein & Chernoff Information, Bregman Divergences, Fisher Information Metric & Amari Natural Gradient, Wasserstein vs. f-divergences, 2024–2026 Rényi DP & RLHF/DPO mode-seeking, plus TypesSanovGeometryLab.',
  prerequisites:
    'Chapters 1 & 2 (Typical Sets & the Asymptotic Equipartition Property, Jensen’s Inequality, Shannon Entropy H(X), KL Divergence D_KL(P ‖ Q), and Mutual Information I(X; Y)). Earlier concepts are recalled inline on first use so this chapter reads cleanly on its own.',
  status: 'ready',
  topics: [methodOfTypesAndSanovTopic, infoGeometryAndDivergenceSotaTopic],
};
