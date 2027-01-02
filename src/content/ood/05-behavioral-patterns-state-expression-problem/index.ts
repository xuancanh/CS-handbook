import type { Module } from '@/types/content';
import { strategyCommandObserverTopic } from './strategyCommandObserver';
import { stateVsTablesTopic } from './stateVsTables';
import { visitorExpressionProblemAlgebrasTopic } from './visitorExpressionProblemAlgebras';

export const oodModule05BehavioralExpression: Module = {
  id: '05-behavioral-patterns-state-expression-problem',
  number: 5,
  title: 'Behavioral Patterns, State & the Expression Problem',
  subtitle:
    'Strategy, Command with idempotency and undo, Observer/Pub-Sub lapsed-listener leaks, State pattern vs declarative transition tables and Typestate, Visitor double dispatch vs ADTs, Wadler’s Expression Problem, and Object Algebras.',
  prerequisites:
    'Chapters 1–4 (OOP fundamentals, interfaces, polymorphism, SOLID, and structural composition).',
  status: 'ready',
  topics: [
    strategyCommandObserverTopic,
    stateVsTablesTopic,
    visitorExpressionProblemAlgebrasTopic,
  ],
};
