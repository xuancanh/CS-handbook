import type { Module } from '@/types/content';
import { rnnsBpttGatingAndAttentionTopic } from './rnnsBpttGatingAndAttention';
import { ssmsHippoMambaAndLinearSequenceTopic } from './ssmsHippoMambaAndLinearSequence';

export const dlModule05RnnsSsmsMamba: Module = {
  id: 'dl-05-rnns-ssms-mamba',
  number: 5,
  title: 'Recurrent Networks, State Space Models (S4/Mamba-2) & Linear-Time Sequence Models',
  subtitle:
    'Vanilla RNNs & BPTT eigenvalue instability, LSTM/GRU additive Constant-Error Carousels & xLSTM, Seq2Seq information bottleneck & Bahdanau/Luong additive/multiplicative attention, HiPPO optimal polynomial projection, S4/S4D diagonalized LTI state spaces, Mamba/Mamba-2 Structured State Space Duality (SSD) selective discretization (Δ, B, C), RWKV, Gated DeltaNet / Test-Time Training (TTT) hybrid recurrent models, and SsmMambaRecurrenceLab.',
  prerequisites:
    'DL Chapters 2–3 (Backprop through DAGs & Eigenvalues) and Linear Algebra Chapter 5 (Complex Diagonalization & Matrix Exponentials, with a self-contained warmup in Section 5.2.1).',
  status: 'ready',
  topics: [rnnsBpttGatingAndAttentionTopic, ssmsHippoMambaAndLinearSequenceTopic],
};
