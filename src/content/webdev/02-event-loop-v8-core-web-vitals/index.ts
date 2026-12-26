import type { Module } from '@/types/content';
import { eventLoopAndFrameBudgetsTopic } from './eventLoopAndFrameBudgets';
import { coreWebVitalsAndInstrumentationTopic } from './coreWebVitalsAndInstrumentation';

export const webdevModule02EventLoopCwb: Module = {
  id: 'webdev-02-vitals',
  number: 4,
  title: 'Browser Event Loop, V8 Execution & Core Web Vitals',
  subtitle:
    'Trace Macrotasks vs. complete Microtask queue drains before requestAnimationFrame, derive 60 Hz (16.6 ms) and 120 Hz (8.3 ms) VSync frame budgets, diagnose V8 JIT deoptimizations and Orinoco GC Long Tasks, yield cleanly via scheduler.yield(), and instrument LCP, INP, and CLS with PerformanceObserver, LoAF, and bfcache-safe RUM beacons.',
  prerequisites:
    'Chapters 2–3 (webdev-01-pipeline, webdev-06-js-signals): Browser Rendering Pipeline (DOM, CSSOM, Layout/Paint/Compositor) and JavaScript Execution, Closures, Promises & UI Reactivity.',
  status: 'ready',
  topics: [eventLoopAndFrameBudgetsTopic, coreWebVitalsAndInstrumentationTopic],
};
