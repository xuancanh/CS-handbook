import type { Module } from '@/types/content';
import { httpCachingAndCdnShieldingTopic } from './httpCachingAndCdnShielding';
import { ssrStreamingHydrationAndStateTopic } from './ssrStreamingHydrationAndState';

export const webdevModule03HttpCacheHydration: Module = {
  id: 'webdev-03-caching-ssr',
  number: 6,
  title: 'HTTP Caching, CDN Edge Shielding, SSR Streaming & Optimistic Hydration',
  subtitle:
    'Master RFC 9111 Cache-Control directives (max-age, s-maxage, stale-while-revalidate, immutable, no-cache vs. no-store), Entity Tag (ETag) validation, Vary cache-key explosion traps, CDN Origin Shielding with request collapsing, CSR vs. SSR vs. Streaming SSR + Selective Hydration, React Server Components (RSC), and concurrency-safe Optimistic UI state reconciliation.',
  prerequisites:
    'Chapters 2, 4 & 5 (webdev-01-pipeline, webdev-02-vitals, webdev-08-esm-localfirst): Browser Rendering Pipeline (DOM, CSSOM, Render Tree, Layout/Paint/Compositor), Event Loop, V8 Execution & Core Web Vitals, and ES Modules, Bundlers & Speculative Navigation.',
  status: 'ready',
  topics: [httpCachingAndCdnShieldingTopic, ssrStreamingHydrationAndStateTopic],
};
