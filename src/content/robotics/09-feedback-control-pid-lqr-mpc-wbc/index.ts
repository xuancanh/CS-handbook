import type { Module } from '@/types/content';
import { stabilityPidAndLqrTopic } from './stabilityPidAndLqr';
import { lqrMpcAndWbcTopic } from './lqrMpcAndWbc';

export const roboModule09PidLqrMpc: Module = {
  id: '09-feedback-control-pid-lqr-mpc-wbc',
  number: 9,
  title: 'Feedback Control: PID, LQR, MPC & WBC',
  subtitle:
    'Lyapunov stability & delay phase margins, industrial PID with anti-windup & derivative filtering, state-space controllability, LQR Riccati, real-time MPC (OSQP/acados), and Whole-Body Control.',
  prerequisites:
    'Basic differential equations, linear algebra (rank, transpose, inverse), and Chapter 8 reference trajectories.',
  status: 'ready',
  topics: [stabilityPidAndLqrTopic, lqrMpcAndWbcTopic],
};
