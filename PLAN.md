# CS Handbook — Clean-Slate Implementation Plan

> **Historical Implementation Blueprint (Phases 0–2 + 6 Core Subjects Complete):** This document records the original build plan for `cs-handbook/` (59 chapters across OS, Computer Architecture, Distributed Systems, Databases, Computer Networks, and ML & Systems for AI are now live). For current live governance, requirements, 4-persona review rubrics, and the 54-handbook roadmap, see [GUIDANCE.md](GUIDANCE.md), [REQUIREMENTS.md](REQUIREMENTS.md), [REVIEW_GUIDANCE.md](REVIEW_GUIDANCE.md), and [SUBJECT_ROADMAP.md](SUBJECT_ROADMAP.md).

This plan builds the new graduate / Staff+ CS handbook site completely from scratch inside `cs-handbook/`.

---

## Phase 0: Clean App Shell & Flexible Slide Engine

**Goal:** Build a fast, distraction-free React + TypeScript + Vite web application designed specifically for technical slides, interactive visualizers, and quick engineering reference.

### Architecture
- **Stack:** Vite + React + TypeScript (clean, minimal dependencies: Lucide icons, Shiki or Prism for real syntax highlighting, KaTeX for clean math formulas if needed).
- **Content Format:** Typed TypeScript/MDX-style slide modules per section (`content/<subject>/<module>/<topic>/<section>.tsx` or structured `.ts` decks + Markdown notes). No fragile pipe-delimited custom parser that restricts layouts or breaks on edge cases!
- **Two First-Class Reading Modes (toggled seamlessly):**
  1. **Slide Mode:** Full visual focus on one slide at a time (keyboard `←`/`→`, slide outline rail, step-by-step animation controls, deep-linked `?slide=N`, focus/fullscreen mode, rich study notes panel below).
  2. **Reference Mode:** Continuous, scannable vertical layout showing all slides, diagrams, code blocks, and full notes together for rapid lookup, Ctrl+F, and printing.
- **Navigation & Discovery:**
  - Subject homepage with clear **Module → Topic → Progressive Sections** tree (showing depth badges: `Concept` / `Mechanism` / `Internals` / `State of the Art`).
  - Instant `Cmd+K` / `/` search across subjects, topics, sections, and technical terms.
  - Dark & light themes with strict WCAG AA contrast and clean mobile/desktop responsiveness.
- **Reusable Visual Primitives (composable, NOT one-size-fits-all):**
  - `CodeWalkthrough` — Real multi-line syntax-highlighted C / assembly / pseudocode with clickable step-by-step line highlights and synchronized explanations.
  - `StateTrace` — Live register / struct / queue state table with automatic diff highlighting across execution steps.
  - `BitField` — Crisp hardware bit-range diagrams (PTEs, `#PF` error codes, `qspinlock` words, TCP/IP headers) with bit indices and interactive field inspection.
  - `SequenceDiagram` — Clean SVG/CSS actor timeline with animated step progression.
  - `Derivation` & `MetricChart` — Step-by-step mathematical derivations and interactive cost/crossover charts.
  - `CustomLab` — First-class slot for bespoke interactive SVG/React simulations (e.g., 4-level x86-64 page-table walker, EEVDF scheduler, lock-free ring buffer, wait-queue memory-ordering race).

---

## Phase 1: Operating Systems Pilot (Review Gate)

**Goal:** Validate BOTH the high-level conceptual altitude AND the deep-dive graduate/staff altitude before writing the rest of Operating Systems.

1. **Build Module 1 — OS Foundations (Conceptual / High-Level Altitude):**
   - `01-foundations/os-abstractions`: Why an OS exists, virtualization/concurrency/persistence/isolation, Limited Direct Execution (interactive), mechanism vs. policy, OS latency hierarchy.
   - `01-foundations/protection-and-syscalls`: Dual-mode execution, system calls vs. faults vs. interrupts, trust boundary & handle indirection (conceptual—hardware ABI/assembly comes later).
   - `01-foundations/kernel-architectures`: Monolithic, Microkernel (L4/seL4), Exokernel/LibOS, Kernel-Bypass dataplanes, TCB & IOMMU/DMA isolation.
2. **Build One Full Progressive-Depth Topic Pilot — Virtual Memory & Address Translation:**
   - Section 1 (`Concept`): Why virtual memory exists, address spaces, paging basics, isolation & sharing.
   - Section 2 (`Mechanism`): Multi-level radix page tables, TLBs, huge pages, effective access time & TLB reach calculations.
   - Section 3 (`Internals`): **Interactive 4-level x86-64 Page-Table Walker & Fault Injector** (bit slicing `CR3 → PML4 → PDPT → PD → PT → PA`, permission bit checks, live fault toggles for `P=0`, `R/W=0`, `U/S=0`, `NX=1`, `PS=1` 2 MiB huge page), plus SMP TLB shootdowns & PCID/ASID.
   - Section 4 (`State of the Art`): Linux Maple Tree & per-VMA locking, Intel PKU/MPK, ARM MTE, KPTI, Direct Segments / CHERI research.
3. **STOP & REVIEW with the user** in the browser (`npm run dev`). Adjust visual layout, pacing, depth, and interaction model until the pilot sets the exact bar we want.

---

## Phase 2: Complete Operating Systems Curriculum

Following the approved pilot pattern, strict prerequisite closure, and the full blueprint in [curriculum/operating-systems.md](curriculum/operating-systems.md), build Chapters 2 through 9 cleanly in dependency order:
- **Chapter 1:** OS Foundations *(Zero-jargon mental model — Complete)*
- **Chapter 2:** Processes, Execution & IPC (`fork`/`exec`/`clone3`, FD tables, `__switch_to_asm`, lock-free ring buffers)
- **Chapter 3:** CPU Scheduling (Classical → Priority Inversion / Real-Time → Linux 6.6+ EEVDF → `sched_ext`)
- **Chapter 4:** Virtual Memory & Physical Reclaim (Address Translation + Demand Paging/COW, Buddy/SLUB/NUMA, MGLRU/PSI)
- **Chapter 5:** Threads, Concurrency & Kernel Synchronization (Memory Ordering, Spinlocks/`qspinlock`, Futexes/Mutexes, Seqlocks & RCU)
- **Chapter 6:** Storage, File Systems & Crash Consistency (VFS/RCU-walk, Page Cache/`errseq_t`, ext4/XFS/JBD2/ZFS/Btrfs, `fsync`/NVMe Durability & LSMs)
- **Chapter 7:** Hardware Traps, Syscall Security & Async I/O (TOCTOU/ABI, IDT/TSS/`swapgs`/KPTI & Boot, NAPI/DMA/IOMMU/vDSO, `io_uring` & Zero-Copy Rx)
- **Chapter 8:** Kernel Architectures, Virtualization & Containers (Monolithic/Microkernel/Copy-vs-Remap/SOTA, VT-x/EPT/Firecracker/SEV-SNP, Namespaces/cgroup v2)
- **Chapter 9:** Production Observability, eBPF & Performance Methodology *(Staff/Principal capstone: USE/PSI/PMU/Off-CPU, eBPF Verifier/JIT/CO-RE, Oops/Lockdep/KASAN/KCSAN forensics)*

---

## Phase 3: Expand to Other Core CS Subjects

Once Operating Systems is reviewed and finalized as the gold standard, apply the exact same progressive-depth architecture (`Concept → Mechanism → Internals → State of the Art`) subject by subject:
1. Computer Architecture
2. Distributed Systems
3. Databases & Storage Engines
4. Computer Networks
5. Algorithms & Data Structures
6. Concurrency & Parallel Computing
7. Cryptography & Computer Security
8. Compilers & Programming Languages
9. Machine Learning & Systems for AI
