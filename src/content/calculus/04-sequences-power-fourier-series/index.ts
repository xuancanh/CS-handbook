import type { Module } from '@/types/content';
import { sequencesAndConvergenceTestsTopic } from './sequencesAndConvergenceTests';
import { powerAndFourierSeriesTopic } from './powerAndFourierSeries';

export const calcModule04SeriesFourier: Module = {
  id: 'calc-04-series-fourier',
  number: 4,
  title: 'Sequences, Power Series & Fourier L² Analysis',
  subtitle:
    'Monotone convergence and Cauchy sequences in ℝ, Ratio/Root/Integral/Alternating tests, Riemann rearrangement trap, power series radius and canonical Maclaurin expansions, uniform convergence & Weierstrass M-test, Fourier L² orthogonality, Parseval’s identity, Gibbs overshoot, spectral decay, and FourierGibbsConvergenceLab.',
  prerequisites:
    'Chapters 1–3 (calc-01-limits-continuity, calc-02-derivatives-taylor, calc-03-integrals-ftc): Completeness of ℝ, limits, derivatives, Taylor remainder intuition, Riemann/FTC integrals, and improper p-tests.',
  status: 'ready',
  topics: [sequencesAndConvergenceTestsTopic, powerAndFourierSeriesTopic],
};
