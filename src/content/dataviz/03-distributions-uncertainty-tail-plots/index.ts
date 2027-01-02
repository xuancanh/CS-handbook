import type { Module } from '@/types/content';
import { histogramsAndKdeTopic } from './histogramsAndKde';
import { distributionComparisonsTopic } from './distributionComparisons';
import { uncertaintyIdiomsTopic } from './uncertaintyIdioms';
import { heavyTailLatencyPlotsTopic } from './heavyTailLatencyPlots';

export const vizModule03DistributionsUncertainty: Module = {
  id: '03-distributions-uncertainty-tail-plots',
  number: 3,
  title: 'Distributions, Uncertainty & Heavy-Tail Plots',
  subtitle:
    'Histogram bin-width pitfalls (Freedman–Diaconis vs. Sturges), KDE bandwidth bias, ECDF/Q-Q/violin/ridgeline plots, uncertainty idioms (error bars vs. quantile dotplots, HOPs, fan charts), and log-log / CCDF / HdrHistogram tail-latency plots.',
  prerequisites: 'Chapters 1–2 (Visual Channels, Grammar of Graphics, Overplotting).',
  status: 'ready',
  topics: [
    histogramsAndKdeTopic,
    distributionComparisonsTopic,
    uncertaintyIdiomsTopic,
    heavyTailLatencyPlotsTopic,
  ],
};
