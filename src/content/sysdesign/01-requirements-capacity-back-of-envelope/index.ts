import type { Module } from '@/types/content';
import { requirementsAndCapacityBoeTopic } from './requirementsAndCapacityBoe';
import { queueingAndTailLatencyTopic } from './queueingAndTailLatency';

export const sysdModule01Capacity: Module = {
  id: 'sysd-01-capacity',
  number: 1,
  title: 'Requirements, Capacity Planning & Tail-Latency Math',
  subtitle:
    'Translate product goals into SLIs, SLOs, SLAs, and multi-window error-budget burn-rate alerts; size peak RPS, egress bandwidth, 3× replicated storage, and RAM hot working sets; diagnose USE/RED bottlenecks; and tame M/M/1 saturation cliffs and fan-out tail amplification with hedged/tied requests.',
  prerequisites:
    'None within System Design (root chapter); basic Computer Networks intuition (TCP/TLS round-trip time and bandwidth) helps.',
  status: 'ready',
  topics: [requirementsAndCapacityBoeTopic, queueingAndTailLatencyTopic],
};
