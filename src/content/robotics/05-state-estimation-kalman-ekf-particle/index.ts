import type { Module } from '@/types/content';
import { bayesAndKalmanFiltersTopic } from './bayesAndKalmanFilters';
import { ekfIekfUkfParticlePreintTopic } from './ekfIekfUkfParticlePreint';

export const roboModule05KalmanParticle: Module = {
  id: '05-state-estimation-kalman-ekf-particle',
  number: 5,
  title: 'State Estimation: Kalman, EKF, IEKF, UKF & Particle Filters',
  subtitle:
    'Bayes filter recursion, closed-form linear Kalman Filter with Joseph-form covariance stability, Mahalanobis χ² gating, ESKF & Invariant EKF (IEKF) on SE₂(3), UKF sigma points, Particle Filters (MCL/AMCL), and manifold IMU preintegration.',
  prerequisites:
    'Chapters 1 & 4 (SO(3)/SE(3) Lie updates and IMU noise/Allan variance models).',
  status: 'ready',
  topics: [bayesAndKalmanFiltersTopic, ekfIekfUkfParticlePreintTopic],
};
