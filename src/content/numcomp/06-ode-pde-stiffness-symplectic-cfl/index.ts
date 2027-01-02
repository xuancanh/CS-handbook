import type { Module } from '@/types/content';
import { rkAndStiffOdeTopic } from './rkAndStiffOde';
import { symplecticIntegratorsTopic } from './symplecticIntegrators';
import { pdeStencilsCflFemSpectralTopic } from './pdeStencilsCflFemSpectral';

export const numModule06OdePdeCfl: Module = {
  id: '06-ode-pde-stiffness-symplectic-cfl',
  number: 6,
  title: 'ODEs, Stiffness, Symplectic Integrators & PDE Stability',
  subtitle:
    'Explicit vs. implicit Euler, RK4 & adaptive Dormand–Prince (RK45), A-stability & L-stability for stiff ODEs, symplectic Stormer–Verlet energy conservation, PDE finite-difference stencils & CFL condition, and FEM vs. spectral intuition.',
  prerequisites:
    'Chapter 2 (Conditioning & backward error) and Chapter 5 (Finite-difference truncation error).',
  status: 'ready',
  topics: [
    rkAndStiffOdeTopic,
    symplecticIntegratorsTopic,
    pdeStencilsCflFemSpectralTopic,
  ],
};
