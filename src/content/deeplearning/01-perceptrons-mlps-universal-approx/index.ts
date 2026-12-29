import type { Module } from '@/types/content';
import { perceptronsAndMlpArchitecturesTopic } from './perceptronsLinearSeparabilityAndMlps';
import { universalApproxAndModernFfnsTopic } from './universalApproximationDepthAndModernFfns';

export const dlModule01PerceptronsMlps: Module = {
  id: 'dl-01-perceptrons-mlps',
  number: 1,
  title: 'Perceptrons, MLPs, Nonlinearities & Universal Approximation Theory',
  subtitle:
    'Linear separability & XOR impossibility, Rosenblatt–Novikoff convergence theorem, ReLU/GELU/SiLU/SwiGLU piecewise-linear convex polytopes, Cybenko/Hornik Universal Approximation Theorems, Telgarsky exponential depth-vs.-width separation, Dead-ReLU pathologies, SwiGLU LLM FFN width scaling, worked forward/backward numerical MLP traces, and MlpDecisionBoundaryLab.',
  prerequisites: 'None — Chapter 1 starts from vectors/dot products and multivariable gradients.',
  status: 'ready',
  topics: [perceptronsAndMlpArchitecturesTopic, universalApproxAndModernFfnsTopic],
};
