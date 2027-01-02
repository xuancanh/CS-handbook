import type { Module } from '@/types/content';
import { dsp10BeamformingAndMusicTopic } from './beamformingAndMusic';
import { dsp10IqSdrRealtimeAndNeuralTopic } from './iqSdrRealtimeAndNeural';

export const dspModule10BeamformingSdr: Module = {
  id: '10-beamforming-iq-sdr-neural-dsp',
  number: 10,
  title: 'Beamforming, IQ SDR, Real-Time Audio & Neural DSP',
  subtitle:
    'Delay-and-sum vs. MVDR/Capon adaptive beamforming, MUSIC super-resolution DOA, complex IQ baseband and Costas PLL carrier recovery, lock-free SPSC audio rings, WebRTC AEC3, and hybrid neural-DSP (RNNoise, DAC/RVQ codecs, FMCW radar).',
  prerequisites:
    'Chapters 1–9 (Complex Exponentials, Covariance Matrices, STFT, and NLMS Adaptive Filters).',
  status: 'ready',
  topics: [dsp10BeamformingAndMusicTopic, dsp10IqSdrRealtimeAndNeuralTopic],
};
