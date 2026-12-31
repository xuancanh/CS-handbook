import type { Module } from '@/types/content';
import { requirementsAndCapacityBoeTopic } from './requirementsAndCapacityBoe';
import { queueingAndTailLatencyTopic } from './queueingAndTailLatency';

export const sysdModule01Capacity: Module = {
  id: 'sysd-01-capacity',
  number: 2,
  title: 'Requirements, Capacity Planning & Tail-Latency Math',
  subtitle:
    'Translate product goals into SLIs, SLOs, SLAs, and multi-window error-budget burn-rate alerts; size peak RPS, egress bandwidth, 3× replicated storage, RAM hot working sets, and NALSD hardware Bills of Materials (BOMs) across rack/AZ failure domains; diagnose USE/RED bottlenecks; and tame M/M/1 saturation cliffs and fan-out tail amplification with hedged/tied requests.',
  prerequisites:
    'sysd-05-foundations-storage (7-Step Design Framework, Infrastructure Building Blocks & Storage Engine Selection), plus basic Computer Networks intuition (TCP/TLS round-trip time and bandwidth).',
  status: 'ready',
  topics: [requirementsAndCapacityBoeTopic, queueingAndTailLatencyTopic],
};
