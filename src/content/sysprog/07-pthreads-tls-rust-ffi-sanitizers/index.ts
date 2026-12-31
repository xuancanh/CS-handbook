import type { Module } from '@/types/content';
import { pthreadsAndTlsTopic } from './pthreadsAndTls';
import { rustFfiAndSanitizersTopic } from './rustFfiAndSanitizers';

export const sysprogModule07PthreadsFfi: Module = {
  id: '07-pthreads-tls-rust-ffi-sanitizers',
  number: 7,
  title: 'Systems Concurrency in Practice — pthreads, TLS, Rust FFI & Sanitizers',
  subtitle:
    'POSIX threads lifecycle & stack limits, mutex robustness & call_once, condition variable while-invariants, RWLock writer starvation, ELF TLS models & dlopen traps, multithreaded fork() poisoning, C <-> Rust FFI ABI safety, and TSan/Helgrind data-race triage.',
  prerequisites:
    'Chapters 5–6 (fork/execve/posix_spawn, async-signal-safety, and ELF linking/GOT/PLT).',
  status: 'ready',
  topics: [pthreadsAndTlsTopic, rustFfiAndSanitizersTopic],
};
