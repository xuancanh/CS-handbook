import type { Module } from '@/types/content';
import { needfindingAndTaskAnalysisTopic } from './needfindingAndTaskAnalysis';
import { informationArchitectureAndPrototypingTopic } from './informationArchitectureAndPrototyping';
import { uiStatechartsAndRecoveryTopic } from './uiStatechartsAndRecovery';

export const hciModule03TaskAnalysisState: Module = {
  id: '03-needfinding-task-analysis-statecharts',
  number: 3,
  title: 'Needfinding, Task Analysis & UI Statecharts',
  subtitle:
    'Contextual inquiry (Master–Apprentice model), Hierarchical Task Analysis (HTA), Information Architecture (card sorting and tree testing), prototyping fidelity, and explicit UI statecharts for loading, empty, error, undo, and optimistic recovery.',
  prerequisites: 'Chapters 1–2 (Mental models, working memory, and basic interaction loops).',
  status: 'ready',
  topics: [
    needfindingAndTaskAnalysisTopic,
    informationArchitectureAndPrototypingTopic,
    uiStatechartsAndRecoveryTopic,
  ],
};
