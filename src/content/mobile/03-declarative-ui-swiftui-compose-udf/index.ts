import type { Module } from '@/types/content';
import { swiftuiAndComposeInternalsTopic } from './swiftuiAndComposeInternals';
import { udfMviAndNavigationTopic } from './udfMviAndNavigation';

export const mobModule03DeclarativeUdf: Module = {
  id: '03-declarative-ui-swiftui-compose-udf',
  number: 3,
  title: 'Declarative UI: SwiftUI, Compose & UDF',
  subtitle:
    'SwiftUI AttributeGraph lazy DAG & structural identity, Jetpack Compose Gap-Buffer Slot Table & MVCC Snapshot state, Strong Skipping Mode, Unidirectional Data Flow (UDF/MVI), and type-safe serializable navigation back stacks.',
  prerequisites:
    'Chapters 1–2 (process death, state restoration bundles, and basic tree/array data structures).',
  status: 'ready',
  topics: [
    swiftuiAndComposeInternalsTopic,
    udfMviAndNavigationTopic,
  ],
};
