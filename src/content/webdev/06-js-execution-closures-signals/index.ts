import type { Module } from '@/types/content';
import { jsExecutionClosuresAsyncTopic } from './jsExecutionClosuresAsync';
import { stateSyncVdomSignalsCompilerTopic } from './stateSyncVdomSignalsCompiler';

export const webdevModule06JsExecutionSignals: Module = {
  id: 'webdev-06-js-signals',
  number: 3,
  title: 'JavaScript Execution, Closures, Async Semantics & UI Reactivity (VDOM vs. Signals)',
  subtitle:
    'From Execution Contexts, Heap-Allocated Closures, Prototype Chains & Promise/Async State Machines to Virtual DOM Reconciliation, React Fiber, Fine-Grained Signal Directed Acyclic Graphs (DAGs) in SolidJS, Svelte 5 Runes, and Technical Committee 39 (TC39, JavaScript standards committee) Signals, plus React Compiler.',
  prerequisites:
    'Chapters 1–2 (webdev-05-html-css-dom, webdev-01-pipeline): Semantic HTML/DOM Event Delegation & Browser Critical Rendering Path.',
  status: 'ready',
  topics: [jsExecutionClosuresAsyncTopic, stateSyncVdomSignalsCompilerTopic],
};
