import type { Module } from '@/types/content';
import { zTransformAndRocTopic } from './zTransformAndRoc';
import { poleZeroGeometryPhaseTopic } from './poleZeroGeometryPhase';

export const dspModule04ZTransform: Module = {
  id: '04-z-transform-roc-pole-zero-analysis',
  number: 4,
  title: 'Z-Transform, ROC & Pole-Zero Analysis',
  subtitle:
    'Bilateral and unilateral Z-transforms, Region of Convergence (ROC) annuli vs. causality and BIBO stability, rational H(z) and DF-II-T biquad internals, unit-circle pole-zero geometry, minimum-phase/all-pass decomposition, modern Schur-lattice and SSM stability, and interactive ZPlaneRocStabilityLab.',
  prerequisites:
    'Chapters 1–3 (Signals, LTI Convolution, DTFT & Sampling): Complex exponentials r e^(jω), geometric series convergence, discrete-time convolution, and frequency-domain transfer functions.',
  status: 'ready',
  topics: [zTransformAndRocTopic, poleZeroGeometryPhaseTopic],
};
