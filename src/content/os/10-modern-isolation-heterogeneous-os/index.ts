import type { Module } from '@/types/content';
import { kernelSafetyAndSandboxingTopic } from './kernelSafetyAndSandboxing';
import {
  heterogeneousGpuCxlTopic,
  verifiedBootAndCrossOsTopic,
} from './heterogeneousGpuCxlAndCrossOs';

export const module10ModernIsolationHeterogeneous: Module = {
  id: '10-modern-isolation-heterogeneous-os',
  number: 12,
  title: 'Heterogeneous OS, Sandboxing & Fleet Integrity',
  subtitle:
    'Modern OS frontier: Ring-0 blast radius (CrowdStrike postmortem), BPF LSM, Rust-for-Linux & Landlock, 4-tier cloud sandboxing (Containers, gVisor, Firecracker, WASI 0.2 SFI), GPU HMM/GPUDirect/MIG/DRA & CXL.mem DAMON tiering, Verified Boot/dm-verity, XZ Utils IFUNC forensics, and Linux / Windows NT / macOS XNU Rosetta Stone.',
  prerequisites:
    'Chapters 1–11 (User/Kernel mode, ELF/dynamic linking, Scheduling, Virtual Memory/NUMA, Concurrency, VFS/LSMs, Traps/Syscalls/io_uring, Device Model/sysfs/TTY/FUSE, Architectures/Containers, Hardware Virtualization/VT-x/EPT, Observability/eBPF).',
  status: 'ready',
  topics: [
    kernelSafetyAndSandboxingTopic,
    heterogeneousGpuCxlTopic,
    verifiedBootAndCrossOsTopic,
  ],
};
