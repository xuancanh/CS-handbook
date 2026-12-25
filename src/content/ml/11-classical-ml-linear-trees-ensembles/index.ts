import type { Module } from '@/types/content';
import { supervisedLinearLogisticRegularizationTopic } from './supervisedLinearLogisticRegularization';
import { treesEnsemblesSvmUnsupervisedTopic } from './treesEnsemblesSvmUnsupervised';

export const mlModule11ClassicalMl: Module = {
  id: 'ml-11-classical-ml',
  number: 1,
  title: 'Classical ML Foundations — Linear Models, Ensembles & Unsupervised Learning',
  subtitle:
    'Start from labeled pairs and inductive bias: data leakage traps, Ordinary Least Squares vs. Gradient Descent, Logistic Binary Cross-Entropy convexity, exact Bias–Variance decomposition, L1/L2 regularization geometry, CART trees, Random Forests, XGBoost/LightGBM/CatBoost, SVMs, k-Means/GMM/PCA, and tabular production engineering.',
  prerequisites:
    'Basic programming and high-school algebra/calculus intuition. Zero ML jargon assumed.',
  status: 'ready',
  topics: [
    supervisedLinearLogisticRegularizationTopic,
    treesEnsemblesSvmUnsupervisedTopic,
  ],
};
