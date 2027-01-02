import type { Module } from '@/types/content';
import { odeSolversAndLinearSystemsTopic } from './odeSolversAndLinearSystems';
import { stabilityStiffnessAndSymplecticTopic } from './stabilityStiffnessAndSymplectic';

export const calcModule07OdesStability: Module = {
  id: 'calc-07-odes-stability',
  number: 7,
  title: 'ODEs, Dynamical Systems, Stability & Symplectic Solvers',
  subtitle:
    'First- and second-order ODEs, integrating factors, damped/driven oscillators and resonance, Picard–Lindelöf uniqueness, state-space conversion, matrix exponentials e^(At), the Trace–Determinant phase plane, Hartman–Grobman linearization, Lyapunov stability functions, stiff ODE blow-ups, Implicit Euler, Symplectic Verlet integration, and PhasePortraitSymplecticLab.',
  prerequisites:
    'Chapters 2, 3 & 5 (calc-02-derivatives-taylor, calc-03-integrals-ftc, calc-05-multivariable-jacobians): Derivatives, integration, multivariable Jacobians, and Taylor error bounds.',
  status: 'ready',
  topics: [odeSolversAndLinearSystemsTopic, stabilityStiffnessAndSymplecticTopic],
};
