import type { Module } from '@/types/content';
import { riemannAndFtcTopic } from './riemannAndFtc';
import { improperGaussianGammaTopic } from './improperGaussianGamma';

export const calcModule03IntegralsFtc: Module = {
  id: 'calc-03-integrals-ftc',
  number: 3,
  title: 'Integrals, FTC, Improper Tails & Stirling Bounds',
  subtitle:
    'Riemann and Darboux sums worked by hand, Fundamental Theorem of Calculus I & II, substitution and integration by parts, Trapezoid vs. Simpson quadrature, improper integrals and p-tests, Gaussian polar integral, Gamma function, Stirling bounds, continuous PDF tails, and RiemannFtcIntegralLab.',
  prerequisites:
    'Chapters 1–2 (calc-01-limits-continuity, calc-02-derivatives-taylor): Limits, uniform continuity, derivatives, chain/product rules, and Taylor error intuition.',
  status: 'ready',
  topics: [riemannAndFtcTopic, improperGaussianGammaTopic],
};
