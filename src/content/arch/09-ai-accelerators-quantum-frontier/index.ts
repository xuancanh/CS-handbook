import type { Module } from '@/types/content';
import { aiAcceleratorsAndBeyondVonNeumannTopic } from './aiAcceleratorsAndBeyondVonNeumann';
import { quantumComputingArchitectureTopic } from './quantumComputingArchitecture';

export const archModule09AiQuantumFrontier: Module = {
  id: '09-ai-accelerators-quantum-frontier',
  number: 12,
  title: 'AI Accelerators, Heterogeneous Silicon & Quantum Computing',
  subtitle:
    'Google TPU systolic arrays & Optical Circuit Switches, NVIDIA Blackwell NVLink-NVSwitch & FP4/FP8, Cerebras Wafer-Scale SRAM, Groq deterministic LPUs, Processing-in-Memory, Co-Packaged Optics, and Quantum Computing Architecture from first principles to below-threshold QEC.',
  prerequisites:
    'Arch Chapters 1–11 (Arithmetic Hardware, Pipelines, OOO/ROB, Caches/DRAM/HBM, I/O & NVLink-C2C/UALink, SIMD/GPU SIMT, Tensor Cores/Systolic Arrays, Roofline Model, Chiplets & CXL, Power/Thermal & SoCs). Zero quantum mechanics assumed.',
  status: 'ready',
  topics: [
    aiAcceleratorsAndBeyondVonNeumannTopic,
    quantumComputingArchitectureTopic,
  ],
};
