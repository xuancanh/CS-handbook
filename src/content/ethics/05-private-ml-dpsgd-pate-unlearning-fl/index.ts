import type { Module } from '@/types/content';
import { memorizationDpsgdPateTopic } from './memorizationDpsgdPate';
import { federatedUnlearningAuditsTopic } from './federatedUnlearningAudits';

export const ethicsModule05PrivateMlDpsgd: Module = {
  id: '05-private-ml-dpsgd-pate-unlearning-fl',
  number: 5,
  title: 'Private ML, DP-SGD, PATE, Federated Learning & Unlearning',
  subtitle:
    'Carlini canary exposure and LiRA membership inference, DP-SGD per-sample clipping with Rényi/PRV accounting, Ghost Clipping memory cliffs and DP-LoRA Pareto curves, PATE teacher ensembles, FedAvg + SecAgg vs. DLG gradient inversion, SISA and LLM unlearning, and empirical fleet auditing.',
  prerequisites:
    'Chapters 3 & 4 (Differential Privacy Foundations, Composition, Moments/RDP Accounting, and Production DP Systems).',
  status: 'ready',
  topics: [memorizationDpsgdPateTopic, federatedUnlearningAuditsTopic],
};
