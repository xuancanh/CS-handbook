import type { Module } from '@/types/content';
import { hillClimbingAndLandscapesTopic } from './hillClimbingAndLandscapes';
import { simulatedAnnealingAndMetropolisTopic } from './simulatedAnnealingAndMetropolis';
import { populationTabuAndCmaesTopic } from './populationTabuAndCmaes';

export const aiModule03LocalSearch: Module = {
  id: '03-local-search-metaheuristics-cmaes',
  number: 3,
  title: 'Local Search, Simulated Annealing & CMA-ES',
  subtitle:
    'Objective landscapes and local-maxima/plateau/ridge traps, Simulated Annealing Metropolis Boltzmann proof and cooling schedules, Beam/Tabu/Genetic search, and continuous black-box CMA-ES.',
  prerequisites:
    'Chapters 1–2 (State Spaces, Objective Functions, and Basic Probability / Exponential Decay).',
  status: 'ready',
  topics: [
    hillClimbingAndLandscapesTopic,
    simulatedAnnealingAndMetropolisTopic,
    populationTabuAndCmaesTopic,
  ],
};
