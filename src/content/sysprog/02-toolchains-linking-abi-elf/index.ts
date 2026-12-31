import type { Module } from '@/types/content';
import { toolchainPipelineAndElfTopic } from './toolchainPipelineAndElf';
import { staticArchivesGotPltTopic } from './staticArchivesGotPlt';
import { abiVisibilityForensicsLabTopic } from './abiVisibilityForensicsLab';

export const sysprogModule02ToolchainsElf: Module = {
  id: '02-toolchains-linking-abi-elf',
  number: 2,
  title: 'Compilation Toolchains, Static/Dynamic Linking, ABI & ELF Inspection',
  subtitle:
    'C/Rust compilation pipeline (cpp/MIR -> LLVM IR -> .o relocations -> ld/lld/mold), ELF64 sections vs. segments, static archive resolution traps, -fPIC & GOT/PLT lazy vs. BIND_NOW, DT_RPATH vs. DT_RUNPATH, LD_PRELOAD, -fvisibility=hidden & @@GLIBC_2.xx versioning, SysV x86-64/ARM64 ABIs, and ELF forensics.',
  prerequisites:
    'Chapter 1 (Userspace Virtual Memory, Alignment & ABI Layout).',
  status: 'ready',
  topics: [
    toolchainPipelineAndElfTopic,
    staticArchivesGotPltTopic,
    abiVisibilityForensicsLabTopic,
  ],
};
