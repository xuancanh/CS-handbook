import type { Module } from '@/types/content';
import { entropyAndJointChainRuleTopic } from './entropyAndJointChainRule';
import { klDivergenceAndMutualInfoTopic } from './klDivergenceAndMutualInfo';

export const infoModule01EntropyKlMutual: Module = {
  id: 'infotheory-01-entropy',
  number: 2,
  title: 'Surprisal, Shannon Entropy, KL Divergence & Mutual Information',
  subtitle:
    'Logarithmic surprisal (-log₂ p), Shannon Entropy H(X) & binary guessing bounds, Joint & Conditional Entropy + Chain Rule, Kullback–Leibler (KL) Divergence & Gibbs’ inequality, Cross-Entropy loss + Log-Sum-Exp stability, Mutual Information I(X; Y) + Data Processing Inequality, and EntropyKlDivergenceLab.',
  prerequisites:
    'Chapter 1 (infotheory-04-prob-log-basics): Surprisal (−log₂ p), Bits vs. Nats, Concavity & Jensen’s Inequality, Joint/Conditional Entropy Venn Diagrams, and Typical Sets (AEP).',
  status: 'ready',
  topics: [entropyAndJointChainRuleTopic, klDivergenceAndMutualInfoTopic],
};
