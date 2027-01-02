import type { Module } from '@/types/content';
import { dsp06StftAndGaborTopic } from './stftAndGabor';
import { dsp06WaveletsAndQmfTopic } from './waveletsAndQmf';

export const dspModule06StftWavelets: Module = {
  id: '06-time-frequency-stft-wavelets-filterbanks',
  number: 6,
  title: 'Time-Frequency, STFT, Wavelets & Filter Banks',
  subtitle:
    'Gabor uncertainty (Δt·Δf ≥ 1/4π), STFT spectrograms, COLA overlap-add, Mel and Constant-Q perceptual scales, CWT/DWT (Haar & Daubechies), and perfect-reconstruction two-channel QMF filter banks.',
  prerequisites:
    'Chapters 1–5 (Signals, Sampling, DFT/FFT, Windowing & Spectral Leakage).',
  status: 'ready',
  topics: [dsp06StftAndGaborTopic, dsp06WaveletsAndQmfTopic],
};
