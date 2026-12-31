import type { Module } from '@/types/content';
import { sliSloErrorBudgetsTopic } from './sliSloErrorBudgets';
import { burnRatePrrIcsPostmortemsTopic } from './burnRatePrrIcsPostmortems';
import { sloIcsPostmortemLabTopic } from './sloIcsPostmortemLabTopic';

export const sweModule07SloIcsPostmortem: Module = {
  id: '07-slos-error-budgets-ics-postmortem',
  number: 7,
  title: 'SLOs, Error Budgets, Incident Command (ICS) & Blameless Postmortems',
  subtitle:
    'Good/valid event SLIs, SLO-vs-SLA buffers, 30-day Error Budget math (99.9% = 43.2 min), Multi-Window Multi-Burn-Rate Alerting (1h/5m @ 14.4x & 6h/30m @ 6x), Production Readiness Reviews & <50% toil caps, 3 AM ICS command (IC/Ops/Comms), and Reason/Swiss-Cheese blameless postmortems.',
  prerequisites:
    'Chapters 1–6 (System Invariants, Evolvable APIs, Code Review & Trunk-Based Delivery, and Technical Debt Refactoring).',
  status: 'ready',
  topics: [
    sliSloErrorBudgetsTopic,
    burnRatePrrIcsPostmortemsTopic,
    sloIcsPostmortemLabTopic,
  ],
};
