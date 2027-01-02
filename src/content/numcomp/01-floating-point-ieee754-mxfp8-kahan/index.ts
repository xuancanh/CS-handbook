import type { Module } from '@/types/content';
import { ieee754FormatsTopic } from './ieee754Formats';
import { cancellationAndCompensationTopic } from './cancellationAndCompensation';

export const numModule01FloatingPoint: Module = {
  id: '01-floating-point-ieee754-mxfp8-kahan',
  number: 1,
  title: 'Floating-Point Arithmetic, MXFP8/NVFP4 & Compensated Summation',
  subtitle:
    'Binary sign/exponent/mantissa anatomy, machine epsilon, subnormals & FTZ cliffs, ULP error, catastrophic cancellation, Kahan–Babuška–Neumaier summation, TwoProd FMA, and 2024–2026 OCP MXFP8 / Blackwell NVFP4 microscaling.',
  prerequisites:
    'Basic binary representation and high-school algebra. Zero prior handbook chapters required.',
  status: 'ready',
  topics: [ieee754FormatsTopic, cancellationAndCompensationTopic],
};
