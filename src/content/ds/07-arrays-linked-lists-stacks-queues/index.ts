import type { Module } from '@/types/content';
import { arraysAndLinkedListsTopic } from './arraysAndLinkedLists';
import { stacksQueuesAndLruCacheTopic } from './stacksQueuesAndLruCache';

export const dsModule07LinearBasics: Module = {
  id: 'ds-07-linear-basics',
  number: 1,
  title: 'Arrays, Linked Lists, Stacks, Queues & LRU Cache',
  subtitle:
    'Linear foundations from first principles to production internals: static vs. dynamic contiguous arrays (O(1) base+offset addressing, potential-method amortized doubling, SBO), singly/doubly/circular linked lists with dummy sentinels (and Linux list_head), LIFO call-frame & monotonic NGE stacks, FIFO queues & circular array deques (sliding-window maximum), and composite O(1) HashMap + DLL LRU Cache alongside W-TinyLFU & S3-FIFO.',
  prerequisites:
    'None — Chapter 1 foundational starting point (basic programming intuition with variables, loops, and references/pointers only).',
  status: 'ready',
  topics: [arraysAndLinkedListsTopic, stacksQueuesAndLruCacheTopic],
};
