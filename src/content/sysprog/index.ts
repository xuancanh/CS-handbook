import type { Subject } from '@/types/content';
import { sysprogModule01MemoryArenas } from './01-memory-alignment-ub-arenas';
import { sysprogModule02ToolchainsElf } from './02-toolchains-linking-abi-elf';
import { sysprogModule03FdsPosixIo } from './03-fds-stdio-posix-io-locking';
import { sysprogModule04MmapZeroCopy } from './04-mmap-shared-memory-zero-copy';
import { sysprogModule05ProcessesTtySpawn } from './05-processes-pipelines-tty-pty-spawn';
import { sysprogModule06SignalsEventfd } from './06-signals-masks-signalfd-eventfd';
import { sysprogModule07PthreadsFfi } from './07-pthreads-tls-rust-ffi-sanitizers';
import { sysprogModule08SocketsEpollUring } from './08-sockets-af-unix-epoll-io-uring';
import { sysprogModule09DaemonsForensics } from './09-daemons-sandboxing-forensics';

export const systemsProgrammingSubject: Subject = {
  id: 'systems-programming',
  title: 'Systems Programming',
  shortTitle: 'Systems Prog',
  description:
    'Complete 9-chapter Systems Programming course: Userspace Memory Discipline (VA regions, natural alignment, false sharing, pointer provenance, UB/ASan/MSan/Valgrind, custom bump/slab arenas), Toolchains & ELF64 Internals (static archives, -fPIC GOT/PLT, DT_RPATH/RUNPATH, LD_PRELOAD, symbol visibility & GLIBC versioning, SysV x86-64/ARM64 ABIs), File Descriptors & POSIX I/O (kernel FD tables vs. FILE* stdio buffering, short counts, pread/pwrite, vectored I/O, openat2 TOCTOU defense, flock & fcntl F_OFD_SETLK), Memory-Mapped Files & Zero-Copy (mmap CoW/SIGBUS/msync, memfd_create sealing, sendfile/splice/copy_file_range, lock-free SPSC rings), Process Lifecycle & TTY/PTY (fork/execve/waitpid, O_CLOEXEC/pipe2, posix_spawn, sessions/PGIDs, termios & PTY job control), Signals & Unified Event FDs (sigaction, pthread_sigmask/ppoll, async-signal-safety, self-pipe, signalfd/eventfd/timerfd), Systems Concurrency & FFI (pthreads, mutexes/condvars, ELF TLS, multithreaded fork() poisoning, C/Rust FFI ABI & TSan), Network Sockets & Multiplexing (getaddrinfo, SO_REUSEPORT, AF_UNIX/SCM_RIGHTS, O_NONBLOCK, epoll/kqueue, io_uring SQ/CQ rings), and Production Daemons, Self-Sandboxing (systemd sd_notify, seccomp-bpf, Landlock, pledge/unveil) & Live System Forensics (strace/ltrace/eBPF/gdb/procfs).',
  status: 'active',
  modules: [
    { ...sysprogModule01MemoryArenas, number: 1 },
    { ...sysprogModule02ToolchainsElf, number: 2 },
    { ...sysprogModule03FdsPosixIo, number: 3 },
    { ...sysprogModule04MmapZeroCopy, number: 4 },
    { ...sysprogModule05ProcessesTtySpawn, number: 5 },
    { ...sysprogModule06SignalsEventfd, number: 6 },
    { ...sysprogModule07PthreadsFfi, number: 7 },
    { ...sysprogModule08SocketsEpollUring, number: 8 },
    { ...sysprogModule09DaemonsForensics, number: 9 },
  ],
};
