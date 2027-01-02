import type { Module } from '@/types/content';
import { comparisonIdiomsTopic } from './comparisonIdioms';
import { timeseriesIdiomsTopic } from './timeseriesIdioms';
import { overplottingMitigationTopic } from './overplottingMitigation';
import { multidimensionalAndProjectionsTopic } from './multidimensionalAndProjections';

export const vizModule02ComparisonTimeseriesMulti: Module = {
  id: '02-comparison-timeseries-multidim-idioms',
  number: 2,
  title: 'Comparison, Time-Series & Multi-Dimensional Idioms',
  subtitle:
    'Bar/dot/lollipop/slope/bump comparisons, small multiples vs. spaghetti charts, horizon & calendar time-series plots, scatter overplotting mitigation (alpha, hexbin, 2D KDE), parallel coordinates, and PCA/t-SNE/UMAP distortion traps.',
  prerequisites: 'Chapter 1 (Visual Channels, Cleveland–McGill Ranking, OKLCH & Grammar of Graphics).',
  status: 'ready',
  topics: [
    comparisonIdiomsTopic,
    timeseriesIdiomsTopic,
    overplottingMitigationTopic,
    multidimensionalAndProjectionsTopic,
  ],
};
