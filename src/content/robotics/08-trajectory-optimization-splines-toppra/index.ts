import type { Module } from '@/types/content';
import { splinesAndFlatnessTopic } from './splinesAndFlatness';
import { trajoptAndToppraTopic } from './trajoptAndToppra';

export const roboModule08TrajOptToppra: Module = {
  id: '08-trajectory-optimization-splines-toppra',
  number: 8,
  title: 'Trajectory Optimization, Splines & TOPP-RA',
  subtitle:
    'Minimum-snap quadrotor differential flatness, B-spline safe flight corridors, direct collocation vs. shooting (iLQR/DDP), TrajOpt/CHOMP, and TOPP-RA actuator-bounded time scaling.',
  prerequisites:
    'Single-variable calculus (derivatives & integrals), basic matrix multiplication, and Chapter 7 geometric paths.',
  status: 'ready',
  topics: [splinesAndFlatnessTopic, trajoptAndToppraTopic],
};
