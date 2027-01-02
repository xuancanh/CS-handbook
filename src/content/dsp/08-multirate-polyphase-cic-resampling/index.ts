import type { Module } from '@/types/content';
import { dsp08PolyphaseAndNobleTopic } from './polyphaseAndNoble';
import { dsp08CicFarrowAndDdcTopic } from './cicFarrowAndDdc';

export const dspModule08MultiratePolyphase: Module = {
  id: '08-multirate-polyphase-cic-resampling',
  number: 8,
  title: 'Multirate DSP, Polyphase, CIC & Resampling',
  subtitle:
    'Decimation and interpolation, spectral folding and imaging, Noble Identities, polyphase decomposition for M× compute savings, multiplier-free CIC (Hogenauer) filters, fractional-rate Farrow/sinc resamplers, and SDR digital down-converters.',
  prerequisites:
    'Chapters 1–7 (Sampling Theorem, FIR/IIR Filtering, and z-Transform Identities).',
  status: 'ready',
  topics: [dsp08PolyphaseAndNobleTopic, dsp08CicFarrowAndDdcTopic],
};
