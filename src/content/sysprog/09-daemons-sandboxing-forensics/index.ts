import type { Module } from '@/types/content';
import { daemonsAndSandboxingTopic } from './daemonsAndSandboxing';
import { liveForensicsAndPostmortemTopic } from './liveForensicsAndPostmortem';

export const sysprogModule09DaemonsForensics: Module = {
  id: '09-daemons-sandboxing-forensics',
  number: 9,
  title: 'Production Daemons, Self-Sandboxing & Live System Forensics',
  subtitle:
    'SysV double-fork vs systemd Type=notify, sd_notify & socket activation, graceful SIGTERM/SIGHUP draining, safe privilege dropping, seccomp-bpf allowlists, Landlock LSM & OpenBSD pledge/unveil, and live strace/ltrace/eBPF/gdb/procfs forensics.',
  prerequisites:
    'Chapters 5–8 (process lifecycle, signals, pthreads, sockets, and epoll/io_uring).',
  status: 'ready',
  topics: [daemonsAndSandboxingTopic, liveForensicsAndPostmortemTopic],
};
