import type { Module } from '@/types/content';
import { priorityQueuesAndTimingWheelsTopic } from './priorityQueuesAndTimingWheels';
import { fenwickSegmentAndRangeTopic } from './fenwickSegmentAndRangeTopic';

export const dsModule04HeapsRanges: Module = {
  id: 'ds-04-heaps-ranges',
  number: 4,
  title: 'Priority Queues, Fenwick Trees & Segment Trees',
  subtitle:
    'Cache-friendly d-ary heaps (d = 4 or 8), Pairing & Fibonacci heap pointer trade-offs, Hierarchical Timing Wheels (O(1) timer expiration in Linux, Netty & Kafka), Fenwick (Binary Indexed) Trees (i & -i LSB bitwalk), Iterative & Lazy-Propagation Segment Trees, Sparse Tables (O(1) idempotent RMQ), and Interval / KD-Trees.',
  prerequisites:
    'Ch 1 (ds-01-memory-layout: 64-byte cache lines, contiguous arrays) & Ch 3 (ds-03-trees-art: cache-aware tree fanout).',
  status: 'ready',
  topics: [priorityQueuesAndTimingWheelsTopic, fenwickSegmentAndRangeTopic],
};
