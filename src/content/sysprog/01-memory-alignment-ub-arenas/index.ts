import type { Module } from '@/types/content';
import { processVaAlignmentTopic } from './processVaAlignment';
import { ubProvenanceSanitizersTopic } from './ubProvenanceSanitizers';
import { arenaAllocatorsLabTopic } from './arenaAllocatorsLab';

export const sysprogModule01MemoryArenas: Module = {
  id: '01-memory-alignment-ub-arenas',
  number: 1,
  title: 'Systems Memory Discipline — Pointers, Alignment, UB & Custom Arenas',
  subtitle:
    'Userspace VA regions (text/rodata/data/bss/brk/mmap/stack guard & ASLR), natural alignment, tail padding, cache-line false sharing, zero-UB endianness serialization, LLVM UB deletions & pointer provenance, ASan/UBSan/MSan/Valgrind triage, and custom bump/slab arenas.',
  prerequisites:
    'Foundational C or Rust syntax, hexadecimal addressing, and basic understanding of virtual memory pages.',
  status: 'ready',
  topics: [
    processVaAlignmentTopic,
    ubProvenanceSanitizersTopic,
    arenaAllocatorsLabTopic,
  ],
};
