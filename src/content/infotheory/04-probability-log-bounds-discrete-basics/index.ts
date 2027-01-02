import type { Module } from '@/types/content';
import { measuringInfoSurpriseAndJensenTopic } from './measuringInfoSurpriseAndJensen';
import { jointConditionalChainAndAepTopic } from './jointConditionalChainAndAep';

export const infoModule04ProbLogBasics: Module = {
  id: 'infotheory-04-prob-log-basics',
  number: 1,
  title: 'Mathematical Foundations: Surprisal, Log Bounds & Typical Sets',
  subtitle:
    'Build Information Theory from first principles: independent additivity and -log₂ p surprisal, 20-questions binary trees, Bits vs. Nats, small 4-symbol prefix codes, Concavity and Jensen’s Inequality proving Gibbs’ Inequality and Maximum Entropy, worked 4-outcome KL divergence, Joint/Conditional Entropy Venn diagrams (plus the 3-variable trap), Entropy Chain Rules, and Typical Sets / Asymptotic Equipartition Property (AEP).',
  prerequisites:
    'None — mathematical foundations entry chapter. Basic discrete probability (coin flips, expectation) and logarithms assumed.',
  status: 'ready',
  topics: [measuringInfoSurpriseAndJensenTopic, jointConditionalChainAndAepTopic],
};
