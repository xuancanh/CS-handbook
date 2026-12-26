import type { Module } from '@/types/content';
import { externalMemoryIoAndSortingTopic } from './externalMemoryIoAndSorting';
import { cacheObliviousAndSotaTopic } from './cacheObliviousAndSota';

export const algoModule09ExternalMemory: Module = {
  id: 'algo-09-external-memory',
  number: 10,
  title: 'External-Memory & Cache-Oblivious Algorithms',
  subtitle:
    'Aggarwal–Vitter (M, B) External-Memory Input/Output (I/O) model and sorting lower bound (Theta((N/B) log_{M/B}(N/B))), Replacement Selection (2M expected runs) and k-way External Merge Sort, Operating System (OS) page cache vs. Direct I/O (O_DIRECT), Frigo–Leiserson–Prokop–Ramachandran Cache-Oblivious Ideal-Cache model, recursive Z-order matrix transpose (O(N^2/B)), k-Funnel Sort, and static van Emde Boas (vEB) tree layouts.',
  prerequisites:
    'Chapter 2 (algo-01-amortized) & Chapter 3 (algo-02-divide-conquer) — Asymptotic bounds, recurrence relations, and divide-and-conquer recursion trees.',
  status: 'ready',
  topics: [externalMemoryIoAndSortingTopic, cacheObliviousAndSotaTopic],
};
