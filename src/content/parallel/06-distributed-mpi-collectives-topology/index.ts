import type { Module } from '@/types/content';
import { mpiMessagePassingAndGhostHalosTopic } from './mpiMessagePassingAndGhostHalos';
import { collectivesAlphaBetaAndExascaleTopoTopic } from './collectivesAlphaBetaAndExascaleTopo';

export const parallelModule06MpiCollectivesTopo: Module = {
  id: 'parallel-06-mpi-collectives',
  number: 9,
  title: 'Distributed-Memory MPI, Collectives & Exascale Topology',
  subtitle:
    'Scale across multi-node clusters: private-rank Message Passing Interface (MPI) over InfiniBand/RoCEv2 RDMA, Eager vs. Rendezvous RTS/CTS deadlocks, 2D/3D domain decomposition & non-blocking MPI_Isend/MPI_Irecv overlap, alpha-beta collective derivations (Binomial Tree, Bruck, Ring, Rabenseifner), Fat-Tree/Dragonfly placement, GPU-Direct NIC affinity, SHARP offload, and weak/strong scaling cliffs.',
  prerequisites:
    'parallel-07-pram-bsp-logp, parallel-05-openmp-stencils, parallel-09-dense-linalg, parallel-03-gpu-collectives: BSP/LogGP communication models, 2D/2.5D SUMMA collectives, Multi-GPU Ring/Tree collectives, Roofline bounds, 2D/3D stencil tiling, and Non-Uniform Memory Access (NUMA) locality.',
  status: 'ready',
  topics: [mpiMessagePassingAndGhostHalosTopic, collectivesAlphaBetaAndExascaleTopoTopic],
};
