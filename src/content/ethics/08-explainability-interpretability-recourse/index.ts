import type { Module } from '@/types/content';
import { featureAttributionAndShapTopic } from './featureAttributionAndShap';
import { gradientsRecourseManifoldTopic } from './gradientsRecourseAndManifoldTraps';
import { mechanisticTransparencyComplianceTopic } from './mechanisticTransparencyAndCompliance';

export const ethicsModule08ExplainabilityRecourse: Module = {
  id: '08-explainability-interpretability-recourse',
  number: 8,
  title: 'Explainability, Interpretability & Algorithmic Recourse',
  subtitle:
    'Local vs. global and intrinsic vs. post-hoc attribution, cooperative Shapley axioms (worked 3-player game), LIME, Integrated Gradients, counterfactual recourse optimization, off-manifold SHAP fairwashing, Rashomon multiplicity, Sparse Autoencoders (SAEs), and FCRA/EU AI Act adverse-action pipelines.',
  prerequisites:
    'Chapters 1–7 (Ethics Foundations, Differential Privacy, Fairness Metrics & Impossibility Theorems) and basic multivariable gradients.',
  status: 'ready',
  topics: [
    featureAttributionAndShapTopic,
    gradientsRecourseManifoldTopic,
    mechanisticTransparencyComplianceTopic,
  ],
};
