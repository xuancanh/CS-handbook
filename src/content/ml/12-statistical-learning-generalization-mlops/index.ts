import type { Module } from '@/types/content';
import { statisticalLearningTheoryTopic } from './statisticalLearningTheory';
import { productionEvaluationAndMlopsTopic } from './productionEvaluationAndMlops';

export const mlModule12StatLearningMlops: Module = {
  id: 'ml-12-stat-learning-mlops',
  number: 2,
  title: 'Statistical Learning Theory, Generalization & Production MLOps',
  subtitle:
    'Bridge formal generalization theory to Staff-level Machine Learning Operations (MLOps): Empirical Risk Minimization (ERM), Hoeffding bounds, PAC sample complexity, VC Dimension, Rademacher complexity, Double Descent & SGD implicit bias, PR-AUC vs. ROC-AUC, ECE calibration, ASOF Feature Stores, PSI/KS drift monitors, and Shadow/Canary rollback gates.',
  prerequisites:
    'ml-11-classical-ml (Linear/Logistic Regression, Regularization, Bias–Variance, Decision Trees & Ensembles).',
  status: 'ready',
  topics: [statisticalLearningTheoryTopic, productionEvaluationAndMlopsTopic],
};
