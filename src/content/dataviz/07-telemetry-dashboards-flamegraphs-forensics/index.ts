import type { Module } from '@/types/content';
import { sreTelemetryHeatmapsTopic } from './sreTelemetryHeatmaps';
import { flameGraphsAndAiEvalsTopic } from './flameGraphsAndAiEvals';
import { visualLieFactorForensicsTopic } from './visualLieFactorForensics';

export const vizModule07TelemetryFlameForensics: Module = {
  id: '07-telemetry-dashboards-flamegraphs-forensics',
  number: 7,
  title: 'Telemetry Dashboards, Flame Graphs & Visual Forensics',
  subtitle:
    'SRE Golden Signals and bimodal latency heatmaps, Brendan Gregg CPU/off-CPU Flame Graphs and Icicle Graphs, distributed trace waterfalls, ML/AI eval and calibration dashboards, and visual lie-factor forensics (truncated axes, dual-axis manipulation, Simpson aggregation).',
  prerequisites:
    'Chapters 4–6 (Heavy-tail distributions, interactive exploration, and spike-preserving downsampling).',
  status: 'ready',
  topics: [
    sreTelemetryHeatmapsTopic,
    flameGraphsAndAiEvalsTopic,
    visualLieFactorForensicsTopic,
  ],
};
