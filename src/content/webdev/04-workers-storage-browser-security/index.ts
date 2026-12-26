import type { Module } from '@/types/content';
import { workersAndStorageTopic } from './workersAndStorage';
import { browserSecurityAndIsolationTopic } from './browserSecurityAndIsolation';

export const webdevModule04WorkersBrowserSec: Module = {
  id: 'webdev-04-workers-sec',
  number: 6,
  title: 'Web Workers, Client-Side Storage & Browser Security Isolation',
  subtitle:
    'Off-main-thread concurrency with Dedicated Web Workers, Transferable zero-copy handoff, and SharedArrayBuffer + Atomics; Service Worker lifecycle and Network-First vs. Stale-While-Revalidate (SWR) caching; IndexedDB vs. Origin Private File System (OPFS) for SQLite-over-WebAssembly; Content Security Policy (CSP) strict-dynamic, Trusted Types, and COOP/COEP cross-origin isolation.',
  prerequisites:
    'Chapters 2, 4 & 5 (webdev-01-pipeline, webdev-02-vitals, webdev-03-caching-ssr): Browser Rendering Pipeline, Event Loop & Core Web Vitals, and HTTP Caching & SSR Hydration.',
  status: 'ready',
  topics: [workersAndStorageTopic, browserSecurityAndIsolationTopic],
};
