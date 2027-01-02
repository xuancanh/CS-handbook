import type { Module } from '@/types/content';
import { dsp07FirAndIirDesignTopic } from './firAndIirDesign';
import { dsp07SosFixedPointTopic } from './sosFixedPointAndLimitCycles';

export const dspModule07FirIirFixedPoint: Module = {
  id: '07-fir-iir-filter-design-fixed-point',
  number: 7,
  title: 'FIR & IIR Filter Design, SOS & Fixed-Point Math',
  subtitle:
    'Linear-phase FIR symmetry and Parks-McClellan/Remez equiripple design, Butterworth/Chebyshev/Elliptic IIR prototypes via the Bilinear Transform, Direct Form vs. SOS pole sensitivity, limit cycles, and Q15/Q31 fixed-point C implementations.',
  prerequisites:
    'Chapters 1–6 (z-Transform, Poles/Zeros, Frequency Response, and Discrete-Time Systems).',
  status: 'ready',
  topics: [dsp07FirAndIirDesignTopic, dsp07SosFixedPointTopic],
};
