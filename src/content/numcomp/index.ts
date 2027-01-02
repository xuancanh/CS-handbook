import type { Subject } from '@/types/content';
import { numModule01FloatingPoint } from './01-floating-point-ieee754-mxfp8-kahan';
import { numModule02ConditioningStability } from './02-conditioning-backward-stability-mixed-prec';
import { numModule03DenseNla } from './03-dense-nla-lu-qr-svd-tsqr';
import { numModule04RootsSplines } from './04-root-finding-interpolation-splines';
import { numModule05QuadFft } from './05-numerical-diff-quadrature-fft';
import { numModule06OdePdeCfl } from './06-ode-pde-stiffness-symplectic-cfl';
import { numModule07SparseKrylovAmg } from './07-sparse-solvers-reordering-krylov-amg';
import { numModule08AiNumericsOnline } from './08-ai-low-precision-numerics-online-algos';

export const numericalComputingSubject: Subject = {
  id: 'numerical-computing',
  title: 'Numerical Computing',
  shortTitle: 'Numerical',
  description:
    'Complete 8-chapter Numerical Computing course: IEEE 754 Floating-Point Arithmetic, Subnormals, Catastrophic Cancellation, Kahan–Babuška–Neumaier Summation, TwoProd FMA & OCP MXFP8/NVFP4 Microscaling; Conditioning, Backward Stability, Higham γ_n Bounds, Stochastic Rounding, Mixed-Precision Iterative Refinement (GMRES-IR) & Ozaki Tensor Core Emulation; Dense Numerical Linear Algebra (LU Growth Factor, Cholesky, Sign-Safe Householder QR, Golub–Kahan SVD, syevd, Communication-Avoiding TSQR & BLAS-3 Compact WY); Root Finding, Chebyshev Interpolation, Cubic/B-Splines & Minimax Remez Polynomials; Numerical Differentiation & Complex-Step, Gauss–Legendre/Clenshaw–Curtis/Tanh–Sinh Quadrature, Sobol/Halton QMC & Cooley–Tukey FFT Error; Stiff ODEs (A/L-Stability, RK45), Symplectic Störmer–Verlet Integrators & PDE Stencils/CFL/FEM/Spectral Stability; Sparse Solvers (COO/CSR/CSC/BSR/ELL, RCM & Nested Dissection, Multifrontal Direct, Reorthogonalized Krylov, AMG & H-Matrices); and AI Low-Precision Numerics (Online Softmax/FlashAttention, Welford/Chan Variance, FP8/FP4 Accumulation Drift, Kahan BF16 Optimizers, Denormal CPU Stalls & Bitwise GPU Reproducibility).',
  status: 'active',
  modules: [
    { ...numModule01FloatingPoint, number: 1 },
    { ...numModule02ConditioningStability, number: 2 },
    { ...numModule03DenseNla, number: 3 },
    { ...numModule04RootsSplines, number: 4 },
    { ...numModule05QuadFft, number: 5 },
    { ...numModule06OdePdeCfl, number: 6 },
    { ...numModule07SparseKrylovAmg, number: 7 },
    { ...numModule08AiNumericsOnline, number: 8 },
  ],
};
