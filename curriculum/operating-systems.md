# Operating Systems — Dependency-Ordered Course Blueprint

**Golden Rule (Strict Prerequisite Closure):** Every chapter builds strictly on concepts already introduced in earlier chapters. No slide may mention an undefined technical term or forward-referenced mechanism. Within each topic, sections progress smoothly from **Mental Model (`Concept`)** → **Core Mechanism (`Mechanism`)** → **Hardware & Kernel Implementation (`Internals`)** → **Production & Research (`State of the Art`)**.

---

## Chapter 1: Operating System Foundations *(Pure Mental Model — Zero Jargon Leaks)*
*Prerequisites: Basic programming (variables, functions, loops) and basic computer parts (CPU, RAM, Disk).*

- **Topic 1.1: Why an Operating System Exists**
  - **1.1.1 (`Concept`):** Bare-metal single program → what breaks when two programs share CPU, RAM, and disk → the three core OS illusions (Virtual CPU, Virtual Memory, Files) + Retrieval Check.
- **Topic 1.2: User Mode, Kernel Mode, and Controlled Entry**
  - **1.2.1 (`Concept`):** Why software alone cannot protect the OS → the 1-bit hardware mode switch (User Mode vs. Kernel Mode) → the only three ways control enters the kernel (System Calls, Faults, Hardware Interrupts) → jargon-free Interactive LDE Simulator + Retrieval Check.
- **Topic 1.3: The Big Map of an Operating System**
  - **1.3.1 (`Concept`):** Tracing one `read(file, buf, 4096)` across all OS subsystems (showing why Chapters 2–8 exist in order), five everyday latency numbers (Cache → RAM → Syscall → SSD → Network), and a high-level preview of Monolithic vs. Microkernel placement.

---

## Chapter 2: Processes and Execution
*Prerequisites: Chapter 1.*

- **Topic 2.1: Processes and Address Spaces** — Program vs. process, code/heap/stack layout, `fork()`, `exec()`, `waitpid()`, opaque file descriptors.
- **Topic 2.2: Process States and Context Switching** — Running / Ready / Blocked / Zombie states, saving/restoring registers and stacks, direct vs. cache-warmup costs.
- **Topic 2.3: Interprocess Communication (IPC)** — Pipes (`PIPE_BUF` atomicity, `SIGPIPE`), Unix Domain Sockets (`AF_UNIX` `SOCK_STREAM`/`DGRAM`/`SEQPACKET`, abstract namespace security, `SCM_RIGHTS` FD passing, `SO_PEERCRED`), `eventfd`/`signalfd`, and Shared Memory (`shm_open`/`memfd` sealing, SPSC & Vyukov MPMC lock-free ring buffers).
- **Topic 2.4: ELF Binaries, Dynamic Linking & Program Loading** — How `execve()` loads ELF segments, `ld-linux.so`, PLT/GOT lazy symbol resolution, and security hardening (PIE, ASLR, Partial vs. Full RELRO).

---

## Chapter 3: CPU Scheduling
*Prerequisites: Chapter 2.*

- **Topic 3.1: Classical Scheduling Policies** — Response vs. turnaround vs. throughput, FCFS convoy effect, SJF/SRTF, Round-Robin, MLFQ.
- **Topic 3.2: Priority Inversion & Real-Time Scheduling** — Mars Pathfinder, Priority Inheritance (PIP), Priority Ceiling (PCP), RMS, EDF, Linux `SCHED_DEADLINE`.
- **Topic 3.3: Modern Fair & Extensible Schedulers** — Weighted fair sharing, Linux 6.6+ EEVDF (lag, eligibility, virtual deadline), SMP load balancing, Linux 6.12 `sched_ext`.

---

## Chapter 4: Virtual Memory and Address Translation
*Prerequisites: Chapters 2 & 3.*

- **Topic 4.1: Virtual Memory & Address Translation**
  - **4.1.1 (`Concept`):** Address spaces, isolation, relocation, sparse layouts, and fixed-size paging.
  - **4.1.2 (`Mechanism`):** Multi-level radix page tables, TLB hierarchy, huge pages, TLB reach & Effective Access Time.
  - **4.1.3 (`Internals`):** Interactive 4-Level x86-64 Page-Table Walker & Fault Injector (`CR3 → PML4 → PDPT → PD → PT → PA`, PTE & `#PF` bitfields), PCID/ASID, and SMP TLB shootdowns.
  - **4.1.4 (`State of the Art`):** Linux Maple Tree & per-VMA locking, KPTI, Intel PKU/MPK, ARM MTE, CHERI, and Direct Segments.
- **Topic 4.2: Demand Paging, Page Faults, and Copy-on-Write** — Lazy allocation, minor vs. major faults, `fork()` COW (`do_wp_page()`), RSS/PSS/USS.
- **Topic 4.3: Physical & Slab Allocators** — Zoned buddy allocator, SLUB slab allocator, fragmentation, THP/mTHP.
- **Topic 4.4: Page Replacement, Swapping & Memory Pressure** — Bélády MIN, Clock, Working Set & thrashing, zone watermarks, Linux MGLRU, PSI & `systemd-oomd`.

---

## Chapter 5: Threads, Concurrency, and Kernel Synchronization
*Prerequisites: Chapters 2, 3, and 4.*

- **Topic 5.1: Threads & Race Conditions** — Shared address space vs. private stacks, 1:1 vs. M:N threading, TLS, atomic hardware instructions.
- **Topic 5.2: Spinlocks and Interrupt-Safe Locking** — Why disabling interrupts fails on SMP, TAS/TTAS cache storms, MCS queues, Linux `qspinlock`, `lockdep`.
- **Topic 5.3: Sleeping Locks, Wait Queues & Futexes** — Lost-wakeup hazards, spin-vs-block breakeven, userspace `futex`, adaptive mutexes.
- **Topic 5.4: Lock-Free Reads — Seqlocks and RCU** — Reader-writer lock scaling collapse, `seqcount_t`, Read-Copy-Update publish/subscribe/grace periods, Tree RCU.

---

## Chapter 6: Storage, File Systems, and Crash Consistency
*Prerequisites: Chapters 4 & 5.*

- **Topic 6.1: Virtual File System (VFS)** — `super_block`, `inode`, `dentry`, `file`, hard links vs. symlinks, `dcache` RCU-walk.
- **Topic 6.2: Page Cache, `mmap()`, and Writeback** — Unified page cache, buffered vs. `O_DIRECT`, dirty throttling, `errseq_t`.
- **Topic 6.3: On-Disk Layouts, Journaling & Copy-on-Write** — FFS → ext4 extents → XFS, JBD2 journaling, ZFS/Btrfs CoW trees, F2FS.
- **Topic 6.4: Durability & Access Control** — Write volatility layers, `fsync`/`fdatasync`, NVMe `FLUSH`/`FUA`, atomic rename, POSIX ACLs, capabilities, LSMs.
- **Topic 6.5: Linux Block Layer (`blk-mq`) & I/O Scheduling** — Multi-queue `blk-mq` software/hardware queues, `none`/`mq-deadline`/`bfq`/`kyber` schedulers, plugging/merging, and cgroup v2 `io.max`/`io.latency` multi-tenant isolation.

---

## Chapter 7: Hardware Traps, Syscall Security & Async I/O *(Deep Systems Internals)*
*Prerequisites: Chapters 2–6 (now that processes, virtual memory, locks, and I/O are all mastered).*

- **Topic 7.1: Crossing a Hostile Syscall Boundary** — API vs. ABI, dedicated kernel stacks, double-fetch TOCTOU defense (`copy_from_user`), `EINTR`/`EAGAIN`, batching & `vDSO`.
- **Topic 7.2: Hardware Trap, Syscall ABI & Boot Internals** — x86-64 IDT/TSS, `swapgs`, KPTI trampolines, ARM64 `VBAR_EL1` / RISC-V `stvec`, `.ex_table`, UEFI/ACPI to PID 1.
- **Topic 7.3: Interrupts, DMA, IOMMUs, Clocks & Power States** — NAPI hybrid polling, Receive Livelock, bus-master DMA coherence, IOMMU (VT-d/SMMU) IOVA isolation, Invariant TSC & `vDSO`, and CPU C-states/P-states (`cpu_dma_latency` for HFT).
- **Topic 7.4: The OS Networking Stack, Sockets & `epoll`** — BSD socket lifecycle, SYN queue vs. Accept queue (`somaxconn`) drops, `SO_REUSEPORT`, `struct sk_buff` RX path (`NIC → XDP → NAPI/GRO → Netfilter/tc → TCP rmem`), `epoll` RB-tree + LT vs. ET starvation + `EPOLLEXCLUSIVE` thundering herd.
- **Topic 7.5: High-Throughput Async I/O & Zero-Copy** — `io_uring` SQ/CQ rings, `MSG_ZEROCOPY`, `AF_XDP`, and 400 Gbps bandwidth math.

---

## Chapter 8: OS Device Model, TTY/PTY & Userspace Subsystems (`sysfs`, `udev`, `FUSE`)
*Prerequisites: Chapters 2–7 (Processes, Virtual Memory, Concurrency, VFS/Block Layer, and Traps/Syscalls/io_uring).*

- **Topic 8.1: Device Abstractions, Bus Enumeration & Userspace Hotplug (`sysfs`, `devtmpfs`, `udev`)**
  - **8.1.1 (`Concept`):** Character vs. block vs. network device files, major/minor numbers (`dev_t`), `mknod`, and terminal raw vs. canonical mode intuition.
  - **8.1.2 (`Internals`):** ACPI / Device Tree (FDT) / PCIe ECAM & BAR enumeration, `kobject`/`kset`/`sysfs`, `devtmpfs`, `systemd-udevd` (`NETLINK_KOBJECT_UEVENT`), `ioctl` vs. `netlink`, and kernel–userspace device ownership & hotplug naming races (`/dev/sdX` vs. `/dev/disk/by-id/` & `/dev/disk/by-uuid/`).
- **Topic 8.2: TTY Subsystems, Line Disciplines (`n_tty`) & Pseudoterminals (`PTY`)**
  - **8.2.1 (`Internals`):** 3-layer TTY stack, `termios` canonical (`ICANON`/`ECHO`/`ISIG`) vs. raw modes, `n_tty` line discipline, PTY master/slave (`/dev/ptmx` ↔ `/dev/pts/N`, `docker exec -it`), foreground `PGID` job control (`tcsetpgrp`, `SIGINT`, `SIGTTIN`/`SIGTTOU`), `SIGWINCH`, and `stty`/`ps` hang triage.
- **Topic 8.3: FUSE Internals, Reclaim Deadlock Theory, 2024–2026 SOTA & Production Triage**
  - **8.3.1 (`Mechanism`):** `/dev/fuse` (`fuse_dev`) upcall queues, formal **FUSE memory-reclaim deadlock impossibility** (`PF_MEMALLOC`, `GFP_NOFS`, `BDI_CAP_STRICTLIMIT`, `mlockall`), page-cache coherence vs. `FOPEN_DIRECT_IO`/`writeback_cache`, and `D`-state uninterruptible sleeps.
  - **8.3.2 (`State of the Art`):** 2024–2026 SOTA (**`FUSE_PASSTHROUGH`** Linux 6.9+, **FUSE-over-`io_uring`** Linux 6.14+, BPF-FUSE), FUSE `max_background`/CPU sizing math, live CLI forensics (`lsblk`, `udevadm info`, `stty -a`, `/sys/fs/fuse/connections/*/waiting`), and **Interactive Lab: `DeviceModelFuseLab`**.

---

## Chapter 9: Kernel Architectures, Virtualization & Containers *(System-Wide Synthesis)*
*Prerequisites: Chapters 1–8 (now that every OS subsystem and kernel–userspace device boundary is understood).*

- **Topic 9.1: Kernel Architectures & Protection Domains** — Software modularity vs. hardware protection, Monolithic vs. Microkernel vs. Exokernel vs. Kernel-Bypass, TCB & IOMMU analysis, Copy vs. Page-Remap TLB shootdown crossover math, Rust-for-Linux, eBPF, seL4, IX & Demikernel.
- **Topic 9.2: Hardware Virtualization & MicroVMs** — Consolidated 2-slide architectural overview & bridge to Chapter 10: Type 1 vs. Type 2 vs. KVM + Firecracker MicroVMs vs. OS Containers (trust boundaries, TCB, start latency, per-tenant overhead) + handoff diagnostic into Chapter 10's deep hypervisor internals.
- **Topic 9.3: Namespaces, cgroup v2 & Container Security** — Linux namespaces, cgroup v2 unified hierarchy, CPU throttling & memory pressure, seccomp & defense-in-depth.
- **Topic 9.4: Container Storage (OverlayFS) & eBPF Networking (Cilium)** — OCI image layers, OverlayFS copy-up & whiteouts, `veth`/bridge/`iptables` scaling limits, and Cilium eBPF datapaths (`XDP`/`tc`/`sockmap`).

---

## Chapter 10: Hardware Virtualization & Hypervisor Internals (`src/content/os/11-virtualization-hypervisors-internals`)
*Prerequisites: Chapters 4, 7 & 9 (virtual memory/paging, traps/IOMMUs, kernel architectures).*

- **Topic 10.1: Virtualization Theory, Popek–Goldberg & Hardware-Assisted VT-x/AMD-V (`Concept` → `Mechanism`):** Type 1 vs. Type 2 vs. KVM, Popek–Goldberg theorem (`sensitive ⊆ privileged`), x86 17 unprivileged sensitive instructions, Binary Translation vs. Paravirtualization (`Xen`), `VMX` Root/Non-Root & `VMCS`, `/dev/kvm` `KVM_RUN` loop, VM-exit budgets & Lock-Holder Preemption (`PLE`, `%st` steal time).
- **Topic 10.2: Memory Virtualization — Shadow Tables vs. 2D EPT/NPT, I/O (`virtio`/`VFIO`) & Live Migration (`Internals` → `SOTA`):** `GVA→GPA→HPA`, Shadow Page Tables vs. 24-access 2D `EPT`/`NPT` + `VPID` + 2 MiB huge pages, Ballooning/KSM, `virtio` split & packed virtqueues + `ioeventfd`/`irqfd` + `vhost-user`, `IOMMU`/`VT-d` DMA remapping + `VFIO` + `SR-IOV` PF/VF, Pre-copy vs. Post-copy Live Migration, `Firecracker` CoW snapshots & PRNG pitfall, Nested Virtualization (`VMCS` shadowing), and Confidential VMs (`AMD SEV-SNP`, `Intel TDX`); **Interactive Lab: `VirtualizationHypervisorLab`**.

---

## Chapter 11: Production Observability, eBPF & Performance Methodology *(Staff / Principal Engineering)*
*Prerequisites: Chapters 1–10 (now that every OS subsystem and hypervisor boundary can be instrumented, profiled, and debugged in production).*

- **Topic 11.1: Performance Methodology, PMU Counters & Latency Decomposition** — Brendan Gregg's USE method, On-CPU vs. Runnable vs. Blocked wall-clock decomposition, Linux PSI (`/proc/pressure/{cpu,memory,io}`), hardware PMU counters (IPC, LLC misses, dTLB walk cycles), and queueing knees (Little's Law).
- **Topic 11.2: Dynamic Tracing & eBPF Internals** — `kprobes`/`fentry`, static kernel tracepoints (`sched_switch`, `mm_page_alloc`), `uprobes`, eBPF bytecode verifier + JIT + lock-free ring buffer (`BPF_MAP_TYPE_RINGBUF`), and CO-RE / BTF portable observability.
- **Topic 11.3: Kernel Forensics, Sanitizers & Production Failure Modes** — Decoding kernel Oops / panic traces, `kdump`/`crash`, `ftrace`, Lockdep/KASAN/KCSAN, and diagnosing OOM kills, soft/hard lockups, RCU CPU stalls, and cross-NUMA latency cliffs.

---

## Chapter 12: Heterogeneous OS, Sandboxing & Fleet Integrity *(Modern OS Frontier)*
*Prerequisites: Chapters 1–11 (User/Kernel mode, ELF/dynamic linking, Scheduling, Virtual Memory/NUMA, Concurrency, VFS/LSMs, Traps/Syscalls/io_uring, Device Model/sysfs/TTY/FUSE, Architectures/Containers, Hardware Virtualization/VT-x/EPT, Observability/eBPF).*

- **Topic 12.1: Kernel Extension Safety, BPF LSM & 4-Tier Cloud Sandboxing** — Ring-0 blast radius (CrowdStrike postmortem), BPF LSM, Rust-for-Linux, Landlock & `seccomp-unotify`, and the 4-tier cloud isolation spectrum (Containers, gVisor, Firecracker MicroVMs, WASI 0.2 SFI).
- **Topic 12.2: OS Management of GPUs, Accelerators & CXL Tiered Memory** — PCIe BARs/DRM command queues, Linux HMM unified virtual memory, GPUDirect P2P DMA, MIG/MPS/Kubernetes DRA multi-tenancy, and `CXL.mem` tiered memory with DAMON.
- **Topic 12.3: Verified Boot, Immutable OSs & Cross-OS Rosetta Stone (Linux / NT / XNU)** — UEFI Secure Boot, TPM 2.0 & `dm-verity`, XZ Utils (`CVE-2024-3094`) `STT_GNU_IFUNC` forensics, and architectural mapping across Linux, Windows NT (`IRP`/`IOCP`, VBS/HVCI), and macOS XNU (`Mach`/`BSD`/`kqueue`, PAC/PPL/SPTM).
