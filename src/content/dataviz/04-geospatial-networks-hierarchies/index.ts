import type { Module } from '@/types/content';
import { projectionsAndMaupTopic } from './projectionsAndMaup';
import { choroplethsAndCartogramsTopic } from './choroplethsAndCartograms';
import { networkVisualizationTopic } from './networkVisualization';
import { flowsAndHierarchiesTopic } from './flowsAndHierarchies';

export const vizModule04GeospatialNetworks: Module = {
  id: '04-geospatial-networks-hierarchies',
  number: 4,
  title: 'Geospatial, Networks & Hierarchies',
  subtitle:
    'Equal-area vs. Web Mercator projection distortion, Modifiable Areal Unit Problem (MAUP), choropleth rate normalization & cartograms, force-directed node-link layouts vs. seriated adjacency matrices, and Sankey/Alluvial/Treemap/Icicle hierarchies.',
  prerequisites: 'Chapters 1–3 (Perception, Channel Accuracy, OKLCH Palettes, Distributions).',
  status: 'ready',
  topics: [
    projectionsAndMaupTopic,
    choroplethsAndCartogramsTopic,
    networkVisualizationTopic,
    flowsAndHierarchiesTopic,
  ],
};
