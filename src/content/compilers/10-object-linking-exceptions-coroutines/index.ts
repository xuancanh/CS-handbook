import type { Module } from '@/types/content';
import { objectEmissionLinkingAndRelocsTopic } from './objectEmissionLinkingAndRelocs';
import { exceptionsCoroutinesAndLabTopic } from './exceptionsCoroutinesAndLab';

export const compModule10LinkingCoro: Module = {
  id: 'comp-10-linking-coro',
  number: 8,
  title: 'Object Emission, Linking Mechanics, Zero-Cost Exceptions & Coroutine Lowering',
  subtitle:
    'From assembly to relocatable ELF .o sections (.text, .rodata, .data, .bss, .rela.text); strong/weak symbols & COMDAT/ODR deduplication; PIC/GOT/PLT lazy binding vs. -fno-plt + Full RELRO; --gc-sections, lld & mold parallel linkers; Itanium C++ ABI two-phase unwinding (.eh_frame / LSDA) & unwind bloat vs. -fno-exceptions; LLVM CoroSplit & HALO heap-elision cliffs; 2024–2026 SFrame unwinding & symmetric transfer; and readelf forensics.',
  prerequisites:
    'comp-03-backend (Chapter 7: Instruction Selection, Register Allocation & Codegen) and comp-07-semantic-types-abi (Chapter 3: ABI Data Layout & Calling Conventions).',
  status: 'ready',
  topics: [objectEmissionLinkingAndRelocsTopic, exceptionsCoroutinesAndLabTopic],
};
