import type { Module } from '@/types/content';
import { gpuSimAndSimToRealTopic } from './gpuSimAndSimToReal';
import { diffusionVlaAndAsyncStackTopic } from './diffusionVlaAndAsyncStack';

export const roboModule10SimToRealVla: Module = {
  id: '10-sim-to-real-rl-foundation-vla',
  number: 10,
  title: 'Sim-to-Real RL, Diffusion Policies & VLAs',
  subtitle:
    'Massively parallel GPU physics (Isaac Lab / MuJoCo MJX), domain randomization, teacher-student distillation (RMA), Diffusion Policies, Action Chunking, OpenVLA / π0, and async 10 Hz VLA + 1 kHz RT stacks.',
  prerequisites:
    'Basic neural networks / reinforcement learning intuition, real-time control rates (Chapter 9), and latency budgets.',
  status: 'ready',
  topics: [gpuSimAndSimToRealTopic, diffusionVlaAndAsyncStackTopic],
};
