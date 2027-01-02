import type { Module } from '@/types/content';
import { renderingEquationAndMcTopic } from './renderingEquationAndMc';
import { importanceSamplingAndMisTopic } from './importanceSamplingAndMis';
import { lowDiscrepancyAndRussianRouletteTopic } from './lowDiscrepancyAndRussianRoulette';

export const gfxModule08MonteCarloMis: Module = {
  id: '08-monte-carlo-rendering-equation-mis',
  number: 8,
  title: 'Monte Carlo, Rendering Equation & Veach MIS',
  subtitle:
    'Kajiya’s Rendering Equation, solid-angle to area-form Jacobian, unbiased Monte Carlo estimators, inverse-CDF importance sampling, Veach balance & power heuristics, Sobol/STBN blue noise, and Russian Roulette path termination.',
  prerequisites:
    'Chapter 7 (Direct & Indirect Lighting Intuition), basic calculus integration, and introductory probability (PDF, expectation, variance).',
  status: 'ready',
  topics: [
    renderingEquationAndMcTopic,
    importanceSamplingAndMisTopic,
    lowDiscrepancyAndRussianRouletteTopic,
  ],
};
