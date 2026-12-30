import type { Module } from '@/types/content';
import { memoryCorruptionExploitsTopic } from './memoryCorruptionExploits';
import {
  microarchVulnsAndRootsOfTrustTopic,
  siliconMemorySafetyTopic,
} from './siliconDefensesAndRootsOfTrust';

export const archModule10MemoryHardwareSecurity: Module = {
  id: '10-memory-safety-hardware-security',
  number: 13,
  title: 'Memory Corruption Exploits & Hardware Security Mitigations',
  subtitle:
    'Byte-level mechanics of Heartbleed (CVE-2014-0160), stack buffer overflows, UAF & Return-Oriented Programming (ROP); silicon defenses (Intel CET, ARM PAC/BTI, ARM MTE, 129-bit CHERI); modern CPU vulnerabilities (L1TF, MDS, Downfall, Zenbleed, Hertzbleed, Plundervolt); and TPM 2.0 & Confidential Computing (SEV-SNP, TDX, ARM CCA, NVIDIA Blackwell TEE).',
  prerequisites:
    'Arch Chapters 1–11 (Registers, %rsp/%rip, Virtual Memory Pages & Permissions, Caches, IOMMU, Speculative Execution, Flush+Reload & Prime+Probe, DVFS & Power Side Channels).',
  status: 'ready',
  topics: [
    memoryCorruptionExploitsTopic,
    siliconMemorySafetyTopic,
    microarchVulnsAndRootsOfTrustTopic,
  ],
};
