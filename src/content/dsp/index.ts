import type { Subject } from '@/types/content';
import { dspModule01SamplingNyquist } from './01-signals-sampling-nyquist-quantization';
import { dspModule02LtiConvolution } from './02-lti-systems-convolution-stability';
import { dspModule03FourierLaplace } from './03-continuous-fourier-laplace-bode';
import { dspModule04ZTransform } from './04-z-transform-roc-pole-zero-analysis';
import { dspModule05DftWindowsFft } from './05-dft-spectral-leakage-windows-fft';
import { dspModule06StftWavelets } from './06-time-frequency-stft-wavelets-filterbanks';
import { dspModule07FirIirFixedPoint } from './07-fir-iir-filter-design-fixed-point';
import { dspModule08MultiratePolyphase } from './08-multirate-polyphase-cic-resampling';
import { dspModule09AdaptiveWiener } from './09-statistical-dsp-psd-wiener-adaptive';
import { dspModule10BeamformingSdr } from './10-beamforming-iq-sdr-neural-dsp';

export const signalProcessingSubject: Subject = {
  id: 'signal-processing',
  title: 'Signal Processing',
  shortTitle: 'Signal Proc',
  description:
    'Complete 10-chapter Signal Processing course: Signals, Sampling, Nyquist & Quantization (Complex Phasors, Euler Identity, Dirac/Kronecker Impulses, Aliasing, SQNR 6.02N+1.76 dB, TPDF Dither & Sigma-Delta ADCs), LTI Systems, Convolution & Stability (Causality, BIBO Stability, Linear vs. Circular Convolution & Complex Exponential Eigenfunctions), Continuous Fourier, Laplace & Bode Analysis (Fourier Series, CFT Duality/Parseval, s-Plane Poles/Zeros/ROC, Stability Margins & Pre-Warped Tustin Biquads), Z-Transform, ROC & Pole-Zero Analysis (Annular ROCs, DF-II-T Biquads, Minimum-Phase/All-Pass Decomposition, Schur-Lattice & SSM Stability), DFT, Spectral Leakage, Windows & FFT Engineering (Rayleigh Resolution, Hann/Hamming/Blackman/Kaiser Windows, Overlap-Add/Save & FFTW/PocketFFT SIMD), Time-Frequency, STFT, Wavelets & Filter Banks (Gabor Uncertainty, COLA, Mel/Constant-Q, Haar/Daubechies DWT & QMF), FIR & IIR Filter Design, SOS & Fixed-Point Math (Parks-McClellan/Remez, Bilinear Transform, Limit Cycles & Q15/Q31), Multirate DSP, Polyphase, CIC & Resampling (Noble Identities, Polyphase Decomposition, Hogenauer CIC, Farrow Resamplers & DDCs), Statistical DSP, PSD, Wiener & Adaptive Filtering (WSS Processes, Wiener-Khinchin, Welch/Multitaper/Burg PSD, MMSE Wiener & LMS/NLMS/RLS), and Beamforming, IQ SDR, Real-Time Audio & Neural DSP (MVDR/Capon, MUSIC DOA, Costas PLL, Lock-Free SPSC Rings, WebRTC AEC3, RNNoise, DAC/RVQ Codecs & FMCW Radar).',
  status: 'active',
  modules: [
    { ...dspModule01SamplingNyquist, number: 1 },
    { ...dspModule02LtiConvolution, number: 2 },
    { ...dspModule03FourierLaplace, number: 3 },
    { ...dspModule04ZTransform, number: 4 },
    { ...dspModule05DftWindowsFft, number: 5 },
    { ...dspModule06StftWavelets, number: 6 },
    { ...dspModule07FirIirFixedPoint, number: 7 },
    { ...dspModule08MultiratePolyphase, number: 8 },
    { ...dspModule09AdaptiveWiener, number: 9 },
    { ...dspModule10BeamformingSdr, number: 10 },
  ],
};
