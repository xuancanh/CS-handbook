import type { Module } from '@/types/content';
import { esmAndBundlerArchitectureTopic } from './esmAndBundlerArchitecture';
import { localFirstMicroFeAndDesignSystemsTopic } from './localFirstMicroFeAndDesignSystems';

export const webdevModule08EsmBundlersLocalFirst: Module = {
  id: 'webdev-08-esm-localfirst',
  number: 5,
  title: 'ES Modules, Bundlers, Speculative Navigation, Local-First Sync & Micro-Frontends',
  subtitle:
    'Eliminate Total Blocking Time (TBT) and Interaction to Next Paint (INP) bundle stalls with ECMAScript Module (ESM) live bindings and sound tree-shaking, flatten nested dynamic import() waterfalls with modulepreload, route cleanly via the Navigation API and Speculation Rules + View Transitions, build offline-capable SQLite WebAssembly (SQLite-WASM) over Origin Private File System (OPFS) local-first sync engines, govern Micro-Frontends & Design Systems via Module Federation singletons and CSS @layer, and audit waterfalls in BundlerSpeculationLab.',
  prerequisites:
    'Chapters 3–4 (webdev-06-js-signals, webdev-02-vitals): JS Execution/Signals and Browser Event Loop, V8 JIT & Core Web Vitals (TBT, INP, LCP).',
  status: 'ready',
  topics: [esmAndBundlerArchitectureTopic, localFirstMicroFeAndDesignSystemsTopic],
};
