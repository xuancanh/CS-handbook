import type { Subject } from '@/types/content';
import { webdevModule01DomLayoutCompositor } from './01-browser-dom-layout-compositor';
import { webdevModule02EventLoopCwb } from './02-event-loop-v8-core-web-vitals';
import { webdevModule03HttpCacheHydration } from './03-http-caching-ssr-hydration';
import { webdevModule04WorkersBrowserSec } from './04-workers-storage-browser-security';

export const webDevelopmentSubject: Subject = {
  id: 'web-development',
  title: 'Web Development',
  shortTitle: 'Web Dev',
  description:
    'Browser Critical Rendering Path (DOM/CSSOM, Layout Thrashing, GPU Composite Layers), Event Loop Microtasks, V8 Hidden Classes/Inline Caches/GC & Core Web Vitals (LCP/INP/CLS), HTTP Caching/ETags, Streaming SSR & Selective Hydration, and Web Workers, IndexedDB, CSP, CORS & Trusted Types.',
  status: 'active',
  modules: [
    webdevModule01DomLayoutCompositor,
    webdevModule02EventLoopCwb,
    webdevModule03HttpCacheHydration,
    webdevModule04WorkersBrowserSec,
  ],
};
