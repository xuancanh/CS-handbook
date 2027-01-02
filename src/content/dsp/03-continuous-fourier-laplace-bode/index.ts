import type { Module } from '@/types/content';
import { fourierSeriesAndCftTopic } from './fourierSeriesAndCft';
import { laplaceAndBodeTopic } from './laplaceAndBode';

export const dspModule03FourierLaplace: Module = {
  id: '03-continuous-fourier-laplace-bode',
  number: 3,
  title: 'Continuous Fourier, Laplace & Bode Analysis',
  subtitle:
    'Fourier series orthogonality and Gibbs overshoot, CFT duality/modulation/Parseval and windowing trade-offs, Laplace s-plane poles/zeros/ROC and 2nd-order damping geometry, Bode gain & phase stability margins, s-to-z mapping via pre-warped Tustin biquads, and interactive LaplacePoleZeroBodeLab.',
  prerequisites:
    'Complex numbers (Euler formula e^(jθ)), single-variable calculus (derivatives/integrals of exp/sin/cos), and basic LTI systems (Chapter 2).',
  status: 'ready',
  topics: [fourierSeriesAndCftTopic, laplaceAndBodeTopic],
};
