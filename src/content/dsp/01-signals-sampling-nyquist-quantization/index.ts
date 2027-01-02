import type { Module } from '@/types/content';
import { signalsPhasorsImpulsesTopic } from './signalsPhasorsImpulses';
import { samplingAliasingQuantizationTopic } from './samplingAliasingQuantization';

export const dspModule01SamplingNyquist: Module = {
  id: '01-signals-sampling-nyquist-quantization',
  number: 1,
  title: 'Signals, Sampling, Nyquist & Quantization',
  subtitle:
    'Continuous vs. discrete signals, complex phasors and Euler identity, Dirac/Kronecker impulses and sifting, the Nyquist-Shannon sampling theorem, aliasing and anti-aliasing filters, ADC SQNR (6.02N+1.76 dB), TPDF dithering, and sigma-delta oversampling.',
  prerequisites:
    'High-school algebra, basic sine/cosine waves, and curiosity. Zero prior signal-processing or calculus courses required.',
  status: 'ready',
  topics: [signalsPhasorsImpulsesTopic, samplingAliasingQuantizationTopic],
};
