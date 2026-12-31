import type { Module } from '@/types/content';
import { techDebtEconomicsAndHotspotsTopic } from './techDebtEconomicsAndHotspots';
import { characterizationAndStranglerFigTopic } from './characterizationAndStranglerFig';
import { lastTenPercentDeletionCodemodsTopic } from './lastTenPercentDeletionCodemods';

export const sweModule06TechDebtStrangler: Module = {
  id: '06-tech-debt-legacy-strangler-fig',
  number: 6,
  title: 'Technical Debt Economics, Legacy Modernization & Strangler Fig',
  subtitle:
    "Ward Cunningham's debt metaphor vs. reckless cruft, churn × coupling hotspot ROI, Michael Feathers's characterization tests, Strangler Fig routing & shadow-traffic diffing, finishing the last 10% (escaping the 2× ops burden), safe tombstone deletion, and multi-million-LOC AST/CST codemods.",
  prerequisites:
    'Chapters 1–5 (Specs, Modularity, Evolvable APIs, Flow Economics, and Trunk/Feature Flags).',
  status: 'ready',
  topics: [
    techDebtEconomicsAndHotspotsTopic,
    characterizationAndStranglerFigTopic,
    lastTenPercentDeletionCodemodsTopic,
  ],
};
