import type { Subject } from '@/types/content';
import { webdevModule05HtmlCssDom } from './05-html-css-layout-dom-basics';
import { webdevModule01DomLayoutCompositor } from './01-browser-dom-layout-compositor';
import { webdevModule06JsExecutionSignals } from './06-js-execution-closures-signals';
import { webdevModule02EventLoopCwb } from './02-event-loop-v8-core-web-vitals';
import { webdevModule08EsmBundlersLocalFirst } from './08-esm-bundlers-routing-localfirst-microfe';
import { webdevModule03HttpCacheHydration } from './03-http-caching-ssr-hydration';
import { webdevModule04WorkersBrowserSec } from './04-workers-storage-browser-security';
import { webdevModule07A11yRealtime } from './07-accessibility-forms-realtime-webrtc';

export const webDevelopmentSubject: Subject = {
  id: 'web-development',
  title: 'Web Development',
  shortTitle: 'Web Dev',
  description:
    'Complete 8-chapter Web Systems course: Semantic HTML5, CSS Cascade/Box Model/Flexbox/Grid & DOM Events, Browser Critical Rendering Path & GPU Compositing, JavaScript Closures/Prototypes/Promises & VDOM vs. Fine-Grained Signals, Event Loop/V8 JIT & Core Web Vitals, ES Modules/Bundlers/Speculation Rules/Local-First Sync & Micro-Frontends, HTTP Caching & Streaming SSR Hydration, Web Workers/IndexedDB/CSP/CORS Security, and WCAG 2.2 AA Accessibility, Resumable Uploads, SSE/WebSockets & WebRTC.',
  status: 'active',
  modules: [
    { ...webdevModule05HtmlCssDom, number: 1 },
    { ...webdevModule01DomLayoutCompositor, number: 2 },
    { ...webdevModule06JsExecutionSignals, number: 3 },
    { ...webdevModule02EventLoopCwb, number: 4 },
    { ...webdevModule08EsmBundlersLocalFirst, number: 5 },
    { ...webdevModule03HttpCacheHydration, number: 6 },
    { ...webdevModule04WorkersBrowserSec, number: 7 },
    { ...webdevModule07A11yRealtime, number: 8 },
  ],
};
