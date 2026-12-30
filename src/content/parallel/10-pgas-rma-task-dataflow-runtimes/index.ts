import type { Module } from '@/types/content';
import { oneSidedRmaAndPgasModelsTopic } from './oneSidedRmaAndPgasModels';
import { taskDataflowAndAdaptiveSfcTopic } from './taskDataflowAndAdaptiveSfc';

export const parallelModule10PgasRmaTaskDataflow: Module = {
  id: 'parallel-10-pgas-task-dataflow',
  number: 10,
  title: 'Task-Based Dataflow Runtimes, PGAS & One-Sided RMA',
  subtitle:
    'Break past bulk-synchronous two-sided MPI limits on irregular adaptive workloads: one-sided MPI-3 RMA progress & consistency invariants, PGAS (UPC++, OpenSHMEM, NVSHMEM GPU-initiated transfers & IBGDA), Task-Based Dataflow Runtimes (Legion/Realm, StarPU, HPX), Morton/Hilbert space-filling curve AMR load balancing, and 2024–2026 fused NVSHMEM + exascale task graphs.',
  prerequisites:
    'parallel-07-pram-bsp-logp, parallel-08-graph-irregular, parallel-03-gpu-collectives, parallel-06-distributed-mpi-collectives-topology: BSP supersteps, irregular graph skew, GPU SIMT/NVLink memory models, and MPI two-sided Rendezvous & α–β collectives.',
  status: 'ready',
  topics: [
    oneSidedRmaAndPgasModelsTopic,
    taskDataflowAndAdaptiveSfcTopic,
  ],
};
