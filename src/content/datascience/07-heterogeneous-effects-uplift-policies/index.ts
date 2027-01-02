import type { Module } from '@/types/content';
import { cateAndMetaLearnersTopic } from './cateAndMetaLearners';
import { upliftEvaluationAndPoliciesTopic } from './upliftEvaluationAndPolicies';

export const dsModule07UpliftCatePolicies: Module = {
  id: '07-heterogeneous-effects-uplift-policies',
  number: 7,
  title: 'Heterogeneous Effects, Uplift & Policy Optimization',
  subtitle:
    'Estimating CATE τ(x) across Persuadables, Sure Things, Lost Causes, and Sleeping Dogs; Meta-Learners (S/T/X/R-Learners) with Robinson orthogonalization; Causal Forests & honest splitting; Qini/AUUC evaluation, BLP & RATE tests; budget-constrained knapsack ROI & Policytree optimization; and UpliftQiniPolicyLab.',
  prerequisites:
    'Chapters 5 & 6 (Potential Outcomes, AIPW / DML Cross-Fitting, Experimentation Platforms & CUPED).',
  status: 'ready',
  topics: [cateAndMetaLearnersTopic, upliftEvaluationAndPoliciesTopic],
};
