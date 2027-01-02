import type { Module } from '@/types/content';
import { dftLeakageAndWindowsTopic } from './dftLeakageAndWindows';
import { fftOverlapAndSimdTopic } from './fftOverlapAndSimd';

export const dspModule05DftWindowsFft: Module = {
  id: '05-dft-spectral-leakage-windows-fft',
  number: 5,
  title: 'DFT, Spectral Leakage, Windows & FFT Engineering',
  subtitle:
    'DFT orthogonality, zero-padding vs. Rayleigh resolution, Hann/Hamming/Blackman/Kaiser trade-offs, overlap-add/save fast convolution, and FFTW/PocketFFT SIMD internals.',
  prerequisites:
    'Complex exponentials, basic linear algebra inner products, sampling theorem & aliasing, and familiarity with CPU caches/SIMD.',
  status: 'ready',
  topics: [dftLeakageAndWindowsTopic, fftOverlapAndSimdTopic],
};
