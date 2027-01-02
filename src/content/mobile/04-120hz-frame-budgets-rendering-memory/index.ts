import type { Module } from '@/types/content';
import { frameBudgetsAndCompositorsTopic } from './frameBudgetsAndCompositors';
import { bitmapMemoryAndOomTopic } from './bitmapMemoryAndOom';

export const mobModule04Rendering120Hz: Module = {
  id: '04-120hz-frame-budgets-rendering-memory',
  number: 4,
  title: '120 Hz Frame Budgets, Rendering & Bitmap Memory',
  subtitle:
    'ProMotion/LTPO 8.33 ms VSync budgets, Android SurfaceFlinger vs. iOS CoreAnimation rendering pipelines, triple buffering, UI jank & Hitch Time Ratio, ARGB_8888 bitmap memory math, and OOM prevention.',
  prerequisites:
    'Chapters 1–3 (Jetsam/LMKD dirty memory pressure and declarative UI phase invalidation).',
  status: 'ready',
  topics: [
    frameBudgetsAndCompositorsTopic,
    bitmapMemoryAndOomTopic,
  ],
};
