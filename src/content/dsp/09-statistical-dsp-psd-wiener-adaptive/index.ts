import type { Module } from '@/types/content';
import { dsp09PsdAndWienerTopic } from './psdAndWiener';
import { dsp09AdaptiveFiltersTopic } from './adaptiveFilters';

export const dspModule09AdaptiveWiener: Module = {
  id: '09-statistical-dsp-psd-wiener-adaptive',
  number: 9,
  title: 'Statistical DSP, PSD, Wiener & Adaptive Filtering',
  subtitle:
    'Random processes and wide-sense stationarity, Wiener-Khinchin theorem, Welch/Multitaper vs. AR/Burg PSD estimation, MMSE Wiener optimal filters, and LMS/NLMS/RLS adaptive acoustic echo and noise cancellation.',
  prerequisites:
    'Chapters 1–8 (Linear Algebra basics, Probability/Expectation, Convolution, and FIR Filtering).',
  status: 'ready',
  topics: [dsp09PsdAndWienerTopic, dsp09AdaptiveFiltersTopic],
};
