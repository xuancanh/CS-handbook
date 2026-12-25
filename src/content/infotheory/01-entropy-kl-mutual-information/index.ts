import type { Module } from '@/types/content';
import { entropyAndJointChainRuleTopic } from './entropyAndJointChainRule';
import { klDivergenceAndMutualInfoTopic } from './klDivergenceAndMutualInfo';

export const infoModule01EntropyKlMutual: Module = {
  id: 'infotheory-01-entropy',
  number: 1,
  title: 'Surprisal, Shannon Entropy, KL Divergence & Mutual Information',
  subtitle:
    'Logarithmic surprisal (-log₂ p), Shannon Entropy H(X) & binary guessing bounds, Joint & Conditional Entropy + Chain Rule, Kullback–Leibler (KL) Divergence & Gibbs’ inequality, Cross-Entropy loss + Log-Sum-Exp stability, Mutual Information I(X; Y) + Data Processing Inequality, and EntropyKlDivergenceLab.',
  prerequisites:
    'None — entry chapter of Information Theory. Assumes basic discrete probability (PMFs, expectations) and logarithms.',
  status: 'ready',
  topics: [entropyAndJointChainRuleTopic, klDivergenceAndMutualInfoTopic],
};
