import type { Module } from '@/types/content';
import { faasIsolatesAndEventTriggersTopic } from './faasIsolatesAndEventTriggers';
import { batchGpuSchedulingAndLabTopic } from './batchGpuSchedulingAndLab';

export const cloudModule07ServerlessGpu: Module = {
  id: 'cloud-07-serverless-gpu',
  number: 5,
  title: 'Serverless, FaaS, Edge Isolates & GPU Batch Fleets',
  subtitle:
    'Function-as-a-Service (FaaS) request-per-sandbox vs. multi-concurrency scaling, Little’s Law cold-start bursts, Firecracker MicroVM memory snapshots (SnapStart & userfaultfd), sub-5 ms V8 Isolates & WebAssembly (Cloudflare Workers), SQS/EventBridge retry storms & regional concurrency exhaustion, Managed Batch & GPU Gang Scheduling (AWS Batch, Kueue, Slurm, Ray), NVLink/RDMA rack locality, and interactive ServerlessColdStartGpuLab.',
  prerequisites:
    'cloud-04-foundations (Regions, Availability Zones, Service Ownership & Compute Spectrum) and cloud-05-storage (Object Storage, Block Storage & Distributed POSIX File Systems).',
  status: 'ready',
  topics: [faasIsolatesAndEventTriggersTopic, batchGpuSchedulingAndLabTopic],
};
