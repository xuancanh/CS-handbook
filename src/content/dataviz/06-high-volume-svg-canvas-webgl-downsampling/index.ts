import type { Module } from '@/types/content';
import { browserRenderingCliffsTopic } from './browserRenderingCliffs';
import { webglInstancingMosaicTopic } from './webglInstancingMosaic';
import { spikePreservingDownsamplingTopic } from './spikePreservingDownsampling';

export const vizModule06HighVolumeDownsampling: Module = {
  id: '06-high-volume-svg-canvas-webgl-downsampling',
  number: 6,
  title: 'High-Volume Browser Rendering & Time-Series Downsampling',
  subtitle:
    'Browser SVG DOM node explosion cliffs, HTML5 2D Canvas batching and offscreen color-picking hit-testing, WebGL/WebGPU instanced rendering for 10M+ points (Deck.gl / Regl), DuckDB-WASM and Mosaic client-side crossfiltering, and spike-preserving time-series downsampling (LTTB, M4 SQL pixel binning).',
  prerequisites:
    'Chapter 5 (Interactive brushing, reactive signal graphs, and the 100ms perceptual latency budget).',
  status: 'ready',
  topics: [
    browserRenderingCliffsTopic,
    webglInstancingMosaicTopic,
    spikePreservingDownsamplingTopic,
  ],
};
