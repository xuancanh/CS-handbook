import type { Module } from '@/types/content';
import { ethicalFrameworksDualUseTopic } from './ethicalFrameworksDualUse';
import { darkPatternsAccessibilityCultureTopic } from './darkPatternsAccessibilityCulture';
import { aiDualUsePostmortemsTopic } from './aiDualUsePostmortems';

export const ethicsModule01DualUseHarm: Module = {
  id: '01-computing-ethics-dual-use-harm',
  number: 1,
  title: 'Computing Ethics, Dual-Use & Engineering Safety Culture',
  subtitle:
    'Consequentialist, deontological, and rights-based frameworks, dual-use uplift matrices and 90-day CVD, dark patterns and WCAG exclusion, institutional incentive conflicts, 2024–2026 AI bio/cyber evals, and Therac-25, MCAS, and Dieselgate postmortems.',
  prerequisites:
    'None — self-contained starting chapter; basic familiarity with software releases and product metrics is helpful.',
  status: 'ready',
  topics: [
    ethicalFrameworksDualUseTopic,
    darkPatternsAccessibilityCultureTopic,
    aiDualUsePostmortemsTopic,
  ],
};
