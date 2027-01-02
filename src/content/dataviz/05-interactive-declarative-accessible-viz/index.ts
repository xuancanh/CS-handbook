import type { Module } from '@/types/content';
import { shneidermanBrushingTopic } from './shneidermanBrushing';
import { declarativeVegaVsD3Topic } from './declarativeVegaVsD3';
import { accessibleChartsWcagTopic } from './accessibleChartsWcag';

export const vizModule05InteractiveAccessible: Module = {
  id: '05-interactive-declarative-accessible-viz',
  number: 5,
  title: 'Interactive, Declarative & Accessible Visualization',
  subtitle:
    'Shneiderman’s Visual Information-Seeking Mantra, overview+detail and focus+context, linked brushing and cross-filtering, declarative Vega-Lite specs vs. imperative D3 data-joins and reactive signals, object-constancy transitions, and WCAG contrast, keyboard, and screen-reader accessible charts.',
  prerequisites:
    'Chapters 1–4 (Visual perception, Grammar of Graphics, comparison/time-series idioms, distributions, and network/hierarchy layouts).',
  status: 'ready',
  topics: [
    shneidermanBrushingTopic,
    declarativeVegaVsD3Topic,
    accessibleChartsWcagTopic,
  ],
};
