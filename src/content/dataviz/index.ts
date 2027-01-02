import type { Subject } from '@/types/content';
import { vizModule01PerceptionGrammar } from './01-perception-color-grammar-of-graphics';
import { vizModule02ComparisonTimeseriesMulti } from './02-comparison-timeseries-multidim-idioms';
import { vizModule03DistributionsUncertainty } from './03-distributions-uncertainty-tail-plots';
import { vizModule04GeospatialNetworks } from './04-geospatial-networks-hierarchies';
import { vizModule05InteractiveAccessible } from './05-interactive-declarative-accessible-viz';
import { vizModule06HighVolumeDownsampling } from './06-high-volume-svg-canvas-webgl-downsampling';
import { vizModule07TelemetryFlameForensics } from './07-telemetry-dashboards-flamegraphs-forensics';

export const dataVisualizationSubject: Subject = {
  id: 'data-visualization',
  title: 'Data Visualization',
  shortTitle: 'Data Viz',
  description:
    'Complete 7-chapter Data Visualization course: Visual Perception, Color & Grammar of Graphics (preattentive features, Weber-Fechner & Stevens laws, Cleveland-McGill ranking, CIELAB/OKLCH & CVD-safe palettes), Comparison, Time-Series & Multi-Dimensional Idioms (small multiples, hexbin/KDE, PCA/t-SNE/UMAP distortion traps), Distributions, Uncertainty & Heavy-Tail Plots (Freedman-Diaconis, ECDF/QQ/violin, HOPs, log-log CCDF & HdrHistogram), Geospatial, Networks & Hierarchies (equal-area vs. Web Mercator, MAUP, adjacency matrices, Sankey & Treemaps), Interactive, Declarative & Accessible Visualization (linked brushing, Vega-Lite vs. D3 & WCAG chart a11y), High-Volume Browser Rendering & Time-Series Downsampling (SVG cliffs, Canvas 2D color-picking, WebGL instancing, DuckDB-WASM/Mosaic & LTTB/M4), and Telemetry Dashboards, Flame Graphs & Visual Forensics (Golden Signals, bimodal heatmaps, CPU/off-CPU flame graphs, trace waterfalls & lie-factor audits).',
  status: 'active',
  modules: [
    { ...vizModule01PerceptionGrammar, number: 1 },
    { ...vizModule02ComparisonTimeseriesMulti, number: 2 },
    { ...vizModule03DistributionsUncertainty, number: 3 },
    { ...vizModule04GeospatialNetworks, number: 4 },
    { ...vizModule05InteractiveAccessible, number: 5 },
    { ...vizModule06HighVolumeDownsampling, number: 6 },
    { ...vizModule07TelemetryFlameForensics, number: 7 },
  ],
};
