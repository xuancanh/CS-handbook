import type { Module } from '@/types/content';
import { estimationFailureModesTopic } from './estimationFailureModes';
import { flowQueueingCostOfDelayTopic } from './flowQueueingCostOfDelay';
import { probabilisticForecastingCriticalPathTopic } from './probabilisticForecastingCriticalPath';

export const sweModule04EstimationPlanning: Module = {
  id: '04-estimation-brooks-risk-planning',
  number: 4,
  title: "Software Estimation, Brooks's Law & Risk-Driven Planning",
  subtitle:
    "Cone of Uncertainty, Hofstadter's Law, right-skewed tail uncertainty, Brooks's Law quadratic communication & mentorship tax, Little's Law queueing & WIP limits, Cost of Delay / WSJF, PERT & Monte Carlo forecasting (p50 vs. p85/p95), and critical-path de-risking.",
  prerequisites:
    'Chapters 1–3 (Requirements & RFCs, Modularity & Coupling, and Evolvable APIs).',
  status: 'ready',
  topics: [
    estimationFailureModesTopic,
    flowQueueingCostOfDelayTopic,
    probabilisticForecastingCriticalPathTopic,
  ],
};
