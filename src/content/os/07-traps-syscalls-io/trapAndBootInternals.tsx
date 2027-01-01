import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

const ENTRY_SYSCALL_64_ASM = `; MSRs configured at boot:
;   IA32_LSTAR = &entry_SYSCALL_64   (target Ring 0 RIP)
;   IA32_STAR  = kernel/user CS/SS   (Ring 0 & Ring 3 selectors)
;   IA32_FMASK = IF | TF | DF | AC   (RFLAGS bits cleared atomically)
; Hardware syscall instruction: rcx <- user RIP, r11 <- user RFLAGS, CPL <- 0
;   (NOTE: Hardware does NOT switch RSP! Still pointing at untrusted user stack!)

entry_SYSCALL_64:
    swapgs                           ; Swap IA32_GS_BASE <-> IA32_KERNEL_GS_BASE
    mov  [gs:cpu_tss_sp2], rsp       ; Save untrusted user RSP into per-CPU scratch
    SWITCH_TO_KERNEL_CR3             ; KPTI: flip CR3 bit 12 + PCID to full kernel PT
    mov  rsp, [gs:cpu_tss_sp0]       ; Pivot RSP to private kernel stack (top of pt_regs)

    push USER_DS                     ; Construct struct pt_regs on kernel stack
    push qword [gs:cpu_tss_sp2]      ;   pt_regs->sp  (saved user RSP)
    push r11                         ;   pt_regs->flags (saved user RFLAGS)
    push USER_CS                     ;   pt_regs->cs
    push rcx                         ;   pt_regs->ip  (saved user RIP)
    push rax                         ;   pt_regs->orig_ax (syscall number)
    ; ... push rdi, rsi, rdx, r10 (4th syscall arg; rcx was clobbered), r8, r9 ...

    ; C dispatch: do_syscall_64(regs, nr)
    ;   nr = array_index_nospec(nr, NR_syscalls);  // Spectre v1 bounds fence
    ;   regs->ax = sys_call_table[nr](regs);

    ; Fast return validation (defeats CVE-2012-0217 on Intel CPUs):
    mov  rcx, [rsp + PT_RIP]         ; Reload user return RIP
    mov  r11, [rsp + PT_EFLAGS]      ; Reload user RFLAGS
    shl  rcx, (64 - 48)              ; Sign-extend bit 47 into 63:48 to check canonicality
    sar  rcx, (64 - 48)              ;   (passes bits 63:47 all-0 OR all-1 kernel 0xffff8...;
    cmp  rcx, [rsp + PT_RIP]         ;    kernel must also check bit 47 sign / user range!)
    jne  swapgs_restore_regs_and_return_to_usermode  ; Non-canonical -> slow safe iretq!

    SWITCH_TO_USER_CR3               ; KPTI: drop kernel mappings before Ring 3
    mov  rsp, [rsp + PT_RSP]         ; Restore user RSP (safe now; RIP validated)
    swapgs                           ; Restore user GS base
    sysretq                          ; CPL <- 3, RIP <- rcx, RFLAGS <- r11`;

function TrapContractAndStackPivotVisual() {
  const duties = [
    { num: '1', title: 'Save PC / Flags / Cause', detail: 'Capture RIP, RFLAGS & fault reason' },
    { num: '2', title: 'Pivot to Trusted Stack', detail: 'Leave hostile Ring 3 RSP immediately' },
    { num: '3', title: 'Find Per-CPU Scratch', detail: 'Locate core-local kernel metadata' },
    { num: '4', title: 'Restore Kernel Mappings', detail: 'Switch user CR3 (PT root) → full kernel CR3 (KPTI)' },
    { num: '5', title: 'Save GPRs (pt_regs)', detail: 'Freeze General-Purpose Regs for C handlers' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* 5 Universal Trap Responsibilities */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.35rem',
        }}
      >
        {duties.map((d) => (
          <div
            key={d.num}
            className="panel-box"
            style={{ padding: '0.42rem 0.5rem', borderTop: '2.5px solid var(--accent)' }}
          >
            <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent)' }}>
              {d.num}. {d.title}
            </div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '0.12rem' }}>
              {d.detail}
            </div>
          </div>
        ))}
      </div>

      {/* SVG Memory Diagram: User Stack -> cpu_entry_area -> Task Kernel Stack (pt_regs) */}
      <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
          x86-64 Memory Layout During a Ring 3 → Ring 0 Trap Pivot (TSS.RSP0, swapgs &amp; struct pt_regs)
        </div>
        <svg viewBox="0 0 860 215" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="trap-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
            <marker id="trap-arrow-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
            <marker id="trap-arrow-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
          </defs>

          {/* Column 1: User Stack */}
          <rect x="10" y="14" width="175" height="186" rx="6" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
          <text x="97" y="34" textAnchor="middle" fill="var(--danger)" fontSize="11" fontWeight="700" fontFamily="monospace">
            User Stack (Ring 3)
          </text>
          <text x="97" y="49" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">
            UNTRUSTED / Writable
          </text>
          <rect x="24" y="61" width="147" height="36" rx="4" fill="color-mix(in srgb, var(--danger) 14%, var(--bg-subtle))" stroke="var(--danger)" strokeDasharray="3 3" />
          <text x="97" y="76" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontFamily="monospace">
            User frames
          </text>
          <text x="97" y="90" textAnchor="middle" fill="var(--danger)" fontSize="8.5" fontFamily="monospace">
            (RSP may be bad)
          </text>
          <text x="97" y="116" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">
            Sibling threads share this
          </text>
          <text x="97" y="129" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">
            memory — Ring 0 must
          </text>
          <text x="97" y="142" textAnchor="middle" fill="var(--text-secondary)" fontSize="9">
            NEVER push frames here!
          </text>
          <rect x="24" y="158" width="147" height="28" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="97" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">
            IA32_GS_BASE = User TLS
          </text>

          {/* Column 2: Per-CPU Hardware Anchors (TSS + swapgs) */}
          <rect x="210" y="14" width="215" height="186" rx="6" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.5" />
          <text x="317" y="34" textAnchor="middle" fill="var(--warn)" fontSize="9.8" fontWeight="700" fontFamily="monospace">
            cpu_entry_area (Double-Mapped)
          </text>
          <text x="317" y="49" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="monospace">
            KPTI: Mapped in User &amp; Kernel CR3
          </text>

          <rect x="224" y="60" width="187" height="44" rx="4" fill="color-mix(in srgb, var(--warn) 16%, var(--bg-subtle))" stroke="var(--warn)" />
          <text x="317" y="77" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700" fontFamily="monospace">
            Per-CPU TSS (Task State Seg)
          </text>
          <text x="317" y="93" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="monospace">
            TSS.RSP0 → Entry Stack
          </text>

          <rect x="224" y="112" width="187" height="36" rx="4" fill="color-mix(in srgb, var(--accent) 14%, var(--bg-subtle))" stroke="var(--accent)" />
          <text x="317" y="128" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="700" fontFamily="monospace">
            Tiny Entry Stack (HW push)
          </text>
          <text x="317" y="142" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">
            SS · RSP · RFLAGS · CS · RIP
          </text>

          <rect x="224" y="156" width="187" height="34" rx="4" fill="color-mix(in srgb, var(--purple) 15%, var(--bg-subtle))" stroke="var(--purple)" />
          <text x="317" y="171" textAnchor="middle" fill="var(--text)" fontSize="9" fontWeight="700" fontFamily="monospace">
            swapgs → %gs: Per-CPU
          </text>
          <text x="317" y="184" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2" fontFamily="monospace">
            GS_BASE ↔ KERNEL_GS_BASE
          </text>

          {/* Column 3: 16 KiB Task Kernel Stack + pt_regs */}
          <rect x="455" y="14" width="395" height="186" rx="6" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x="652" y="34" textAnchor="middle" fill="var(--ok)" fontSize="11" fontWeight="700" fontFamily="monospace">
            16 KiB Task Kernel Stack (Full Kernel CR3 Active)
          </text>
          <text x="652" y="49" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">
            Private to Ring 0 · Guarded by VMAP_STACK unmapped page
          </text>

          {/* struct pt_regs boxes */}
          <rect x="472" y="60" width="180" height="58" rx="4" fill="color-mix(in srgb, var(--warn) 16%, var(--bg-subtle))" stroke="var(--warn)" />
          <text x="562" y="76" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Hardware iret Frame (40 B)
          </text>
          <text x="562" y="92" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="monospace">
            SS | User RSP | RFLAGS
          </text>
          <text x="562" y="107" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="monospace">
            CS | User RIP (+ ErrCode)
          </text>

          <rect x="472" y="122" width="180" height="66" rx="4" fill="color-mix(in srgb, var(--ok) 15%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="562" y="139" textAnchor="middle" fill="var(--ok)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Software-Pushed GPRs
          </text>
          <text x="562" y="155" textAnchor="middle" fill="var(--text)" fontSize="8.8" fontFamily="monospace">
            orig_ax, rdi, rsi, rdx, rcx
          </text>
          <text x="562" y="170" textAnchor="middle" fill="var(--text)" fontSize="8.8" fontFamily="monospace">
            rax, r8..r15, rbx, rbp
          </text>
          <text x="562" y="183" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">
            ← RSP passed as struct pt_regs *
          </text>

          {/* Right side callout inside Task Stack box */}
          <rect x="666" y="60" width="170" height="128" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="751" y="79" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Why struct pt_regs?
          </text>
          <text x="676" y="98" fill="var(--text-secondary)" fontSize="8.8">
            • Uniform C struct for syscalls,
          </text>
          <text x="676" y="111" fill="var(--text-secondary)" fontSize="8.8">
            &nbsp;&nbsp;IRQs, and page faults
          </text>
          <text x="676" y="129" fill="var(--text-secondary)" fontSize="8.8">
            • C handlers read/modify saved
          </text>
          <text x="676" y="142" fill="var(--text-secondary)" fontSize="8.8">
            &nbsp;&nbsp;user regs (regs-&gt;ax, regs-&gt;ip)
          </text>
          <text x="676" y="160" fill="var(--text-secondary)" fontSize="8.8">
            • Stack grows down toward
          </text>
          <text x="676" y="173" fill="var(--danger)" fontSize="8.8" fontFamily="monospace">
            &nbsp;&nbsp;VMAP_STACK guard page
          </text>

          {/* Connecting Arrows */}
          <path d="M 185 80 L 206 80" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#trap-arrow-warn)" />
          <text x="195" y="72" textAnchor="middle" fill="var(--warn)" fontSize="8" fontFamily="monospace">
            Trap
          </text>

          <path d="M 425 130 L 451 100" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#trap-arrow-ok)" />
          <text x="438" y="95" textAnchor="middle" fill="var(--ok)" fontSize="8" fontFamily="monospace">
            CR3
          </text>
          <text x="438" y="105" textAnchor="middle" fill="var(--ok)" fontSize="8" fontFamily="monospace">
            flip
          </text>
        </svg>
      </div>
    </div>
  );
}

function X86TrapEntryVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div className="lab-grid-3">
        <Fragment index={0}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
            <div className="panel-box-title">1. Hardware IDT + TSS Pivot</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div>
                <strong>IDT Gate:</strong> CPU indexes the 256-entry <code>IDT</code> (Interrupt Descriptor Table) via{' '}
                <code>IDTR</code> (IDT Base Register) for IRQ / <code>#PF</code> (Page Fault) / <code>#GP</code> (General Protection).
              </div>
              <div>
                <strong>TSS RSP0:</strong> On Ring 3 → 0 change, hardware loads trusted kernel <code>RSP</code> from
                per-CPU <code>TSS.RSP0</code> (Task State Segment Ring 0 stack slot).
              </div>
              <div>
                <strong>Hardware Frame:</strong> Atomically pushes <code>SS</code>, <code>RSP</code>,{' '}
                <code>RFLAGS</code>, <code>CS</code>, <code>RIP</code> (+ <code>ErrorCode</code>).
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">2. KPTI cpu_entry_area &amp; swapgs</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div>
                <strong>Problem:</strong> Under <strong>KPTI</strong> (Kernel Page-Table Isolation, Meltdown defense),
                user <code>CR3</code> (page-table root) unmaps almost all kernel RAM.
              </div>
              <div>
                <strong>Double-Mapped Trampoline:</strong> Only the read-only IDT, TSS, minimal entry stub, and a small
                entry stack live in <code>cpu_entry_area</code> (mapped in both user &amp; kernel PTs).
              </div>
              <div>
                <strong>swapgs + CR3 + PCID:</strong> Entry stub runs <code>swapgs</code> for per-CPU metadata, flips{' '}
                <code>CR3</code> + <code>PCID</code> (Process-Context Identifier TLB tag) to the full kernel page table,
                and copies the frame to the task’s kernel stack.
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={2}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
            <div className="panel-box-title">3. struct pt_regs &amp; TSS IST Stacks</div>
            <div className="kv-list" style={{ fontSize: '0.79rem' }}>
              <div>
                <strong>struct pt_regs:</strong> Entry assembly pushes remaining <strong>GPRs</strong> (General-Purpose
                Registers) below the hardware frame so C handlers receive a uniform register snapshot pointer.
              </div>
              <div>
                <strong>IST (Interrupt Stack Table, 1–7):</strong> Catastrophic vectors — <code>#DF</code> (Double
                Fault), <code>NMI</code> (Non-Maskable Interrupt), <code>#MC</code> (Machine Check), and <code>#DB</code>{' '}
                (Debug) — specify a non-zero IST slot, forcing a fresh known-good stack even if kernel <code>RSP</code>{' '}
                overflowed or is corrupt.
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function MultiIsaTrapTable() {
  const rows = [
    {
      mechanism: '1. Target Vector Base',
      x86: 'IDTR (256-entry IDT) + IA32_LSTAR (syscall)',
      arm64: 'VBAR_EL1 (4×4 vector table by origin EL & type)',
      riscv: 'stvec (Direct single handler or Vectored mode)',
    },
    {
      mechanism: '2. Trusted Stack Pivot',
      x86: 'TSS.RSP0 (IDT) / manual mov rsp (syscall!)',
      arm64: 'Hardware auto-switches SP_EL0 → SP_EL1',
      riscv: 'Software swaps sp ↔ sscratch atomically (csrrw)',
    },
    {
      mechanism: '3. Saved PC / Flags / Cause',
      x86: 'Stack push (RIP/RFLAGS) or rcx/r11; CR2 (#PF)',
      arm64: 'ELR_EL1, SPSR_EL1, ESR_EL1 (syndrome), FAR_EL1',
      riscv: 'sepc, sstatus, scause, stval (fault addr/insn)',
    },
    {
      mechanism: '4. Per-CPU Scratch Pointer',
      x86: 'swapgs (IA32_GS_BASE ↔ IA32_KERNEL_GS_BASE)',
      arm64: 'TPIDR_EL1 (kernel) vs. TPIDR_EL0 (user TLS)',
      riscv: 'sscratch holds per-CPU/task kernel pointer',
    },
    {
      mechanism: '5. User/Kernel PT Split',
      x86: 'Single CR3 + PCID → KPTI needs CR3 flip',
      arm64: 'Split TTBR0_EL1 (user) & TTBR1_EL1 (kernel) + ASID',
      riscv: 'Single satp + ASID (KPTI-like split if needed)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
      <table className="state-trace-table">
        <thead>
          <tr>
            <th>Abstract Trap Duty</th>
            <th>x86-64 (Ring 3 → 0)</th>
            <th>ARM64 (EL0 → EL1)</th>
            <th>RISC-V (U → S-mode)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.mechanism}>
              <td>
                <strong>{r.mechanism}</strong>
              </td>
              <td className="mono" style={{ fontSize: '0.75rem' }}>
                {r.x86}
              </td>
              <td className="mono" style={{ fontSize: '0.75rem', color: 'var(--ok)' }}>
                {r.arm64}
              </td>
              <td className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                {r.riscv}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        className="panel-box"
        style={{
          padding: '0.42rem 0.68rem',
          background: 'var(--bg-subtle)',
          fontSize: '0.72rem',
          color: 'var(--text-secondary)',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '0.25rem 0.9rem',
        }}
      >
        <div>
          <strong>ARM64 Vector &amp; Saved State:</strong> <code>VBAR_EL1</code> = Vector Base Address Reg;{' '}
          <code>ELR_EL1</code> = Exception Link Reg (saved PC); <code>SPSR_EL1</code> = Saved Program Status;{' '}
          <code>ESR_EL1</code> = Exception Syndrome (cause); <code>FAR_EL1</code> = Fault Address.
        </div>
        <div>
          <strong>ARM64 &amp; RISC-V PT/Scratch:</strong> <code>TTBR0/1</code> = split user/kernel Translation Table Base
          Regs; <code>ASID</code> = Address Space ID (TLB tag); <code>sscratch</code> = Supervisor Scratch CSR holding
          kernel stack/per-CPU pointer; <code>sepc/sstatus/scause/stval</code> = RISC-V saved PC/flags/cause/addr.
        </div>
      </div>
    </div>
  );
}

function SyscallAbiAndThreatsVisual() {
  const abiRows = [
    { slot: 'Syscall # / Return', cAbi: 'rax (return value)', sysAbi: 'rax = __NR_syscall → rax = retval / -errno', changed: false },
    { slot: 'Arg 1 – Arg 3', cAbi: 'rdi, rsi, rdx', sysAbi: 'rdi, rsi, rdx (identical)', changed: false },
    { slot: 'Arg 4 (Clobbered!)', cAbi: 'rcx', sysAbi: 'r10  (rcx overwritten with user RIP by syscall!)', changed: true },
    { slot: 'Arg 5 – Arg 6', cAbi: 'r8, r9', sysAbi: 'r8, r9 (identical; r11 overwritten with RFLAGS)', changed: false },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div className="lab-grid-2">
        <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
          <div className="panel-box-title">System V C ABI vs. Linux x86-64 Syscall ABI</div>
          <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
            <thead>
              <tr>
                <th>Slot</th>
                <th>C Function ABI</th>
                <th>Linux Syscall ABI</th>
              </tr>
            </thead>
            <tbody>
              {abiRows.map((r) => (
                <tr key={r.slot}>
                  <td><strong>{r.slot}</strong></td>
                  <td className="mono">{r.cAbi}</td>
                  <td className="mono" style={{ color: r.changed ? 'var(--warn)' : 'var(--ok)' }}>
                    {r.sysAbi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel-box" style={{ borderTop: '3px solid var(--purple)' }}>
          <div className="panel-box-title">Why syscall Beat int 0x80: Model-Specific Registers (MSRs)</div>
          <div className="kv-list" style={{ fontSize: '0.76rem' }}>
            <div>
              <strong>Legacy <code>int 0x80</code>:</strong> Walks IDT + GDT + TSS in RAM and pushes a full hardware stack
              frame (~3–5× slower).
            </div>
            <div>
              <strong>Modern <code>syscall</code> (Boot MSRs):</strong> Reads CPU-internal control registers with{' '}
              <strong>zero memory reads</strong>: <code>IA32_LSTAR</code> (Ring 0 target RIP), <code>IA32_STAR</code>{' '}
              (Ring 0/3 segment selectors), and <code>IA32_FMASK</code> (RFLAGS bits cleared atomically:{' '}
              <code>IF</code> Interrupt, <code>TF</code> Trap/single-step, <code>DF</code> Direction, <code>AC</code>{' '}
              Alignment Check / SMAP window).
            </div>
          </div>
        </div>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ borderTop: '3px solid var(--warn)' }}>
          <div className="panel-box-title">Threat 1 — Spectre v1 (Bounds-Check Bypass on Syscall Table)</div>
          <pre
            className="mono"
            style={{
              margin: 0,
              padding: '0.4rem 0.5rem',
              fontSize: '0.71rem',
              background: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border)',
              overflowX: 'auto',
            }}
          >
{`if (nr < NR_syscalls)            // 1. Mispredicted taken for OOB nr!
    fn = sys_call_table[nr];     // 2. Speculative OOB read leaks secrets via L1 cache
// Fix: array_index_nospec(nr, NR_syscalls)
//   cmp nr, NR_syscalls; sbb mask, mask; and nr, mask  // branchless clamp!`}
          </pre>
        </div>

        <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
          <div className="panel-box-title">Threat 2 — ret2usr (Ring 0 Dereferencing User-Staged Memory)</div>
          <pre
            className="mono"
            style={{
              margin: 0,
              padding: '0.4rem 0.5rem',
              fontSize: '0.71rem',
              background: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-xs)',
              border: '1px solid var(--border)',
              overflowX: 'auto',
            }}
          >
{`// Attacker crafts fake struct/shellcode at user_ptr (PTE.U=1)
// Triggers kernel UAF (Use-After-Free) / null-deref -> Ring 0 loads/jumps to user_ptr!
// Hardware Defenses:
//   SMEP (Supervisor Mode Execution Prevention): #PF if Ring 0 EXECUTES PTE.U=1
//   SMAP (Supervisor Mode Access Prevention):    #PF if Ring 0 READS/WRITES PTE.U=1`}
          </pre>
        </div>
      </div>
    </div>
  );
}

function SmapExTableVisual() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {/* SVG Fast Path vs Fault Path */}
      <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
          <code>copy_from_user()</code> Execution Flow: 1-Cycle TLB Fast Path vs. <code>__ex_table</code> Recovery Path
        </div>
        <svg viewBox="0 0 860 128" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="smap-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="smap-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
            </marker>
          </defs>
          {/* Fast Path row */}
          <rect x="8" y="10" width="130" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="73" y="27" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">access_ok(ptr)</text>
          <text x="73" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">ptr &lt; TASK_SIZE</text>

          <path d="M 138 29 L 166 29" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#smap-arr-ok)" />

          <rect x="170" y="10" width="128" height="38" rx="5" fill="color-mix(in srgb, var(--warn) 14%, var(--bg-subtle))" stroke="var(--warn)" strokeWidth="1.4" />
          <text x="234" y="27" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="monospace">stac (AC=1)</text>
          <text x="234" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Open SMAP window</text>

          <path d="M 298 29 L 326 29" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#smap-arr-ok)" />

          <rect x="330" y="10" width="175" height="38" rx="5" fill="color-mix(in srgb, var(--ok) 15%, var(--bg-subtle))" stroke="var(--ok)" strokeWidth="1.5" />
          <text x="417" y="27" textAnchor="middle" fill="var(--ok)" fontSize="9.5" fontWeight="700" fontFamily="monospace">mov reg, [user_ptr]</text>
          <text x="417" y="40" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="monospace">99.99%: 1-cycle TLB hit</text>

          <path d="M 505 29 L 538 29" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#smap-arr-ok)" />

          <rect x="542" y="10" width="142" height="38" rx="5" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
          <text x="613" y="27" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">clac (AC=0)</text>
          <text x="613" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="monospace">Re-arm SMAP · ret 0</text>

          <rect x="702" y="10" width="148" height="38" rx="5" fill="color-mix(in srgb, var(--ok) 12%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="776" y="27" textAnchor="middle" fill="var(--ok)" fontSize="9.3" fontWeight="700" fontFamily="monospace">Zero SW PT Walk!</text>
          <text x="776" y="40" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="monospace">Hardware MMU validates</text>

          {/* Fault Path branch */}
          <path d="M 417 48 L 417 75 L 444 75" fill="none" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#smap-arr-danger)" />
          <text x="355" y="79" textAnchor="middle" fill="var(--danger)" fontSize="8.8" fontWeight="700" fontFamily="monospace">Unmapped ptr → #PF</text>

          <rect x="448" y="60" width="215" height="54" rx="5" fill="color-mix(in srgb, var(--danger) 12%, var(--bg-subtle))" stroke="var(--danger)" strokeWidth="1.4" />
          <text x="555" y="77" textAnchor="middle" fill="var(--danger)" fontSize="9.3" fontWeight="700" fontFamily="monospace">fixup_exception(regs)</text>
          <text x="555" y="92" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Binary search ELF __ex_table</text>
          <text x="555" y="105" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2" fontFamily="monospace">Match (fault_rip → fixup_rip)</text>

          <path d="M 663 87 L 698 87" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#smap-arr-danger)" />

          <rect x="702" y="60" width="148" height="54" rx="5" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
          <text x="776" y="77" textAnchor="middle" fill="var(--purple)" fontSize="9.3" fontWeight="700" fontFamily="monospace">regs-&gt;ip = fixup_rip</text>
          <text x="776" y="92" textAnchor="middle" fill="var(--text)" fontSize="8.5" fontFamily="monospace">Zero tail + clac</text>
          <text x="776" y="105" textAnchor="middle" fill="var(--ok)" fontSize="8.5" fontWeight="700" fontFamily="monospace">Return -EFAULT (no panic)</text>
        </svg>
      </div>

      <div className="lab-grid-2">
        <Fragment index={0}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--danger)' }}>
            <div className="panel-box-title">SMAP Hardware Enforcement (stac / clac)</div>
            <div className="kv-list" style={{ fontSize: '0.78rem' }}>
              <div>
                <strong>Default Ring 0 Rule (<code>CR4.SMAP = 1</code>):</strong> Any kernel load/store to a user page (
                <code>PTE.U=1</code>) faults immediately, blocking <code>ret2usr</code> exploits.
              </div>
              <div>
                <strong>Explicit Window:</strong> Only audited helpers bracket the load with <code>stac</code> (set{' '}
                <code>RFLAGS.AC=1</code> Alignment Check flag) and <code>clac</code> (clear <code>AC=0</code>). ARM64
                uses <strong>PAN</strong> (Privileged Access Never, <code>PSTATE.PAN</code>).
              </div>
            </div>
          </div>
        </Fragment>

        <Fragment index={1}>
          <div className="panel-box" style={{ borderTop: '3px solid var(--accent)' }}>
            <div className="panel-box-title">Zero-Overhead Fault Recovery via ELF __ex_table</div>
            <div className="kv-list" style={{ fontSize: '0.78rem' }}>
              <div>
                <strong>Compile-Time Table:</strong> Every faultable instruction in <code>copy_from_user</code> emits a{' '}
                <code>(insn_ip, fixup_ip)</code> entry into a linker-sorted <strong>ELF</strong> (Executable and Linkable
                Format) section (<code>__ex_table</code>).
              </div>
              <div>
                <strong>Clean Recovery:</strong> Instead of panicking on a Ring 0 <code>#PF</code>,{' '}
                <code>do_user_addr_fault()</code> finds the entry, rewrites <code>regs-&gt;ip</code>, runs{' '}
                <code>clac</code>, and returns <code>-EFAULT</code>.
              </div>
            </div>
          </div>
        </Fragment>
      </div>
    </div>
  );
}

function BootModesAndDualMapVisual() {
  const modes = [
    {
      step: '1. 16-bit Real Mode',
      detail: 'CPU reset at 0xFFFFFFF0 (and x86 AP — Application Processor secondary core — startup below 1 MiB). 20-bit segmented physical addressing, no MMU, no protection.',
      tone: 'var(--warn)',
    },
    {
      step: '2. 32-bit Protected Mode',
      detail: 'Load GDT (Global Descriptor Table) defining flat code/data segments and set CR0.PE=1 to unlock 32-bit 4 GiB addressing.',
      tone: 'var(--accent)',
    },
    {
      step: '3. 64-bit Long Mode',
      detail: 'Enable PAE (Physical Address Extension), load 4-level CR3 page table, set EFER.LME=1, then flip CR0.PG=1 to turn on paging!',
      tone: 'var(--ok)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <div className="lab-grid-3">
        {modes.map((m) => (
          <div key={m.step} className="panel-box" style={{ borderTop: `3px solid ${m.tone}`, padding: '0.5rem 0.6rem' }}>
            <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: m.tone }}>
              {m.step}
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginTop: '0.18rem' }}>
              {m.detail}
            </div>
          </div>
        ))}
      </div>

      {/* VA -> PA Dual Mapping SVG */}
      <div className="panel-box" style={{ padding: '0.55rem 0.7rem' }}>
        <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
          Why Enabling Paging Needs a Temporary Dual Mapping (Identity Map + High-Half Kernel Map)
        </div>
        <svg viewBox="0 0 860 175" style={{ width: '100%', height: 'auto', display: 'block' }}>
          <defs>
            <marker id="boot-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
            <marker id="boot-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="boot-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Left: Virtual Address Space */}
          <rect x="12" y="10" width="275" height="155" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="149" y="28" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700" fontFamily="monospace">
            64-bit Virtual Address Space (Early CR3)
          </text>

          <rect x="26" y="38" width="247" height="44" rx="4" fill="color-mix(in srgb, var(--ok) 15%, var(--bg-subtle))" stroke="var(--ok)" />
          <text x="149" y="55" textAnchor="middle" fill="var(--ok)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            High-Half: 0xffffffff80100000
          </text>
          <text x="149" y="71" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="monospace">
            ③ jmp rax lands here (permanent VA)
          </text>

          <rect x="26" y="104" width="247" height="48" rx="4" fill="color-mix(in srgb, var(--warn) 16%, var(--bg-subtle))" stroke="var(--warn)" strokeDasharray="4 3" />
          <text x="149" y="121" textAnchor="middle" fill="var(--warn)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Temporary Identity Map: 0x00100000
          </text>
          <text x="149" y="136" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="monospace">
            ② Next insn after mov cr0 fetches here!
          </text>
          <text x="149" y="147" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">
            ④ Unmapped once running in High-Half
          </text>

          {/* Middle: MMU Arrow Bridge */}
          <path d="M 275 60 C 335 60, 345 86, 398 86" fill="none" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#boot-arr-ok)" />
          <path d="M 275 128 C 335 128, 345 104, 398 104" fill="none" stroke="var(--warn)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#boot-arr-warn)" />
          <text x="336" y="52" textAnchor="middle" fill="var(--ok)" fontSize="8.5" fontFamily="monospace">Permanent PT</text>
          <text x="336" y="142" textAnchor="middle" fill="var(--warn)" fontSize="8.5" fontFamily="monospace">VA == PA</text>

          {/* Center-Right: Physical RAM */}
          <rect x="404" y="44" width="195" height="102" rx="6" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.5" />
          <text x="501" y="64" textAnchor="middle" fill="var(--purple)" fontSize="10.5" fontWeight="700" fontFamily="monospace">
            Physical DRAM
          </text>
          <rect x="418" y="74" width="167" height="56" rx="4" fill="color-mix(in srgb, var(--purple) 16%, var(--bg-subtle))" stroke="var(--purple)" />
          <text x="501" y="94" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontWeight="700" fontFamily="monospace">
            Kernel Image (.text/.data)
          </text>
          <text x="501" y="111" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="monospace">
            PA: 0x00100000
          </text>
          <text x="501" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="monospace">
            (Same physical pages!)
          </text>

          {/* Far Right: Sequence Summary */}
          <rect x="618" y="10" width="232" height="155" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="734" y="29" textAnchor="middle" fill="var(--accent)" fontSize="9.8" fontWeight="700" fontFamily="monospace">
            4-Step MMU Pivot Sequence
          </text>
          <text x="628" y="50" fill="var(--text)" fontSize="8.8" fontFamily="monospace">① mov cr0, rax (PG=1)</text>
          <text x="634" y="63" fill="var(--text-muted)" fontSize="8.2">RIP is still low PA 0x0010_xxxx</text>
          <text x="628" y="82" fill="var(--warn)" fontSize="8.8" fontFamily="monospace">② Fetch via Identity Map</text>
          <text x="634" y="95" fill="var(--text-muted)" fontSize="8.2">Without it → instant #PF → Reboot</text>
          <text x="628" y="114" fill="var(--ok)" fontSize="8.8" fontFamily="monospace">③ jmp rax (High-Half VA)</text>
          <text x="634" y="127" fill="var(--text-muted)" fontSize="8.2">RIP now in 0xffffffff8010xxxx</text>
          <text x="628" y="146" fill="var(--accent)" fontSize="8.8" fontFamily="monospace">④ Clear low identity PML4</text>
          <text x="634" y="159" fill="var(--text-muted)" fontSize="8.2">Unmap root L4 entry (PML4)</text>
        </svg>
      </div>
    </div>
  );
}

export const trapAndBootInternalsTopic: Topic = {
  id: 'trap-and-boot-internals',
  number: '7.2',
  title: 'Hardware Trap Entry, Syscall ABI & Boot Internals',
  summary:
    'x86-64 IDT/TSS atomic stack switches, swapgs, KPTI cpu_entry_area trampolines, TSS IST stacks, ARM64/RISC-V trap models, entry_SYSCALL_64 assembly, SMAP/.ex_table fixups, and the boot path from Reset Vector to PID 1.',
  status: 'ready',
  sections: [
    {
      id: 'hardware-trap-entry-kpti',
      number: '7.2.1',
      title: 'x86-64 IDT/TSS, swapgs, KPTI & Multi-ISA Trap Entry',
      depth: 'internals',
      summary:
        'How hardware atomically pivots privilege and stacks on traps, why KPTI double-maps cpu_entry_area, how TSS IST prevents triple faults, and how ARM64/RISC-V simplify trap entry.',
      prerequisites: ['Section 7.1 (Privilege Rings & Trust Boundary)', 'Chapter 4 (Virtual Memory & Page Tables)'],
      terms: ['IDT', 'TSS', 'RSP0', 'swapgs', 'KPTI', 'cpu_entry_area', 'pt_regs', 'IST', 'VBAR_EL1', 'TTBR0', 'TTBR1', 'sscratch'],
      slides: [
        {
          id: 'trap-entry-contract-and-x86-stack-pivot',
          title: 'What Hardware Must Do on a Trap: Stack Pivot, Per-CPU Scratch & struct pt_regs',
          subtitle: 'The 5 universal responsibilities of every CPU trap — and why x86-64 relies on TSS.RSP0 and swapgs before calling C.',
          tag: 'Trap Foundations',
          takeaway:
            'Every Ring 3 → Ring 0 trap must atomically save user PC/flags, pivot off the hostile user stack via TSS.RSP0, locate per-CPU data via swapgs, restore kernel mappings, and build struct pt_regs.',
          visual: <TrapContractAndStackPivotVisual />,
          terms: ['TSS', 'TSS.RSP0', 'swapgs', 'IA32_GS_BASE', 'IA32_KERNEL_GS_BASE', 'cpu_entry_area', 'pt_regs', 'VMAP_STACK'],
          notes: (
            <>
              <p>
                Before inspecting ISA-specific registers, notice that <strong>every</strong> CPU architecture (x86-64,
                ARM64, RISC-V) must solve the exact same <strong>five problems</strong> the instant a Ring 3 thread traps
                into Ring 0: (1) save the user PC, flags, and fault cause; (2) switch off the untrusted user stack;
                (3) find a per-CPU pointer to kernel data without clobbering any user general-purpose registers (GPRs);
                (4) ensure full kernel page tables are active; and (5) save the remaining GPRs into a uniform{' '}
                <code>struct pt_regs</code> so C handlers can inspect them.
              </p>
              <ul>
                <li>
                  <strong>Why x86-64 still uses a TSS (Task State Segment):</strong> In 32-bit x86, the TSS supported
                  hardware context switching. In 64-bit Long Mode, hardware task switching is gone, yet the CPU still
                  keeps one per-CPU TSS strictly as a lookup table of trusted kernel stack pointers: <code>TSS.RSP0</code>{' '}
                  (loaded automatically on Ring 3 → 0 IDT traps) and <code>TSS.IST[1..7]</code> (emergency stacks for
                  catastrophic exceptions).
                </li>
                <li>
                  <strong>Why <code>swapgs</code> exists:</strong> When entering Ring 0, every GPR (<code>rax..r15</code>)
                  holds live user data that cannot be overwritten until saved on a kernel stack — yet you need a pointer
                  to find that kernel stack! x86-64 solves this chicken-and-egg problem with a dedicated single-cycle
                  instruction <code>swapgs</code> that swaps the hidden base address of the <code>%gs</code> segment
                  register (<code>IA32_GS_BASE</code>, used for user TLS) with a kernel-only MSR (
                  <code>IA32_KERNEL_GS_BASE</code>, pointing to that CPU’s per-CPU struct). Kernel assembly can then read
                  per-CPU slots via <code>[gs:offset]</code> without touching a single GPR.
                </li>
                <li>
                  <strong><code>VMAP_STACK</code> guard pages:</strong> Each thread’s 16 KiB kernel stack is allocated via
                  virtual mapping with an unmapped guard page immediately below it, converting silent kernel stack
                  overflows into an immediate, diagnosable double fault (<code>#DF</code>) instead of silent memory
                  corruption.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'x86-idt-tss-kpti',
          title: 'x86-64 Trap Entry: IDT, TSS RSP0, swapgs & KPTI Trampoline',
          subtitle: 'Crossing from Ring 3 to Ring 0 safely when the user stack is hostile and user CR3 unmaps the kernel.',
          tag: 'x86-64 Internals',
          fragments: 2,
          takeaway:
            'Hardware IDT gates pivot RSP via TSS.RSP0 into the double-mapped cpu_entry_area trampoline, where swapgs + CR3 switch unlock the full kernel address space.',
          visual: <X86TrapEntryVisual />,
          terms: ['IDT', 'TSS', 'RSP0', 'swapgs', 'KPTI', 'cpu_entry_area', 'pt_regs', 'IST'],
          notes: (
            <>
              <p>
                Walk the three cards above in exact hardware-to-C execution order whenever an external interrupt or
                synchronous fault (like <code>#PF</code> or <code>#GP</code>) fires in Ring 3:
              </p>
              <ol>
                <li>
                  <strong>Card 1 — Hardware IDT + TSS Pivot:</strong> The CPU looks up the vector in the 256-entry{' '}
                  <strong>Interrupt Descriptor Table (IDT)</strong> via <code>IDTR</code>. Because privilege changes
                  from <code>CPL=3</code> to <code>CPL=0</code>, hardware atomically loads the trusted Ring 0 stack
                  pointer from the per-CPU <strong>Task State Segment (<code>TSS.RSP0</code>)</strong> and pushes the
                  5-quadword <code>iret</code> frame (<code>SS</code>, <code>RSP</code>, <code>RFLAGS</code>,{' '}
                  <code>CS</code>, <code>RIP</code>), plus an error code for exceptions like <code>#PF</code> or{' '}
                  <code>#GP</code>.
                </li>
                <li>
                  <strong>Card 2 — KPTI <code>cpu_entry_area</code> &amp; <code>swapgs</code>:</strong> With{' '}
                  <strong>KPTI (Kernel Page-Table Isolation)</strong> active to stop Meltdown (CVE-2017-5754), user{' '}
                  <code>CR3</code> unmaps nearly all kernel text and stacks — so jumping straight to normal kernel
                  memory would triple-fault on the hardware push itself! Linux avoids this by double-mapping a tiny
                  per-CPU <strong><code>cpu_entry_area</code></strong> (containing the read-only IDT, TSS, tiny{' '}
                  <code>entry_stack</code>, and <code>.entry.text</code> stubs) at identical virtual addresses in both
                  user and kernel page tables. Inside the trampoline, the stub runs <code>swapgs</code> (swapping{' '}
                  <code>IA32_GS_BASE</code> with <code>IA32_KERNEL_GS_BASE</code> to unlock per-CPU kernel data),
                  flips <code>CR3</code> bit 12 + <strong>PCID</strong> to restore the full kernel page table, and
                  copies the frame onto the task’s 16 KiB kernel stack.
                </li>
                <li>
                  <strong>Card 3 — <code>struct pt_regs</code> &amp; TSS IST Stacks:</strong> Once on the full kernel
                  stack, entry assembly pushes all remaining general-purpose registers (GPRs) to complete{' '}
                  <code>struct pt_regs</code> for C handlers. Meanwhile, four catastrophic vectors — <code>#DF</code>{' '}
                  (Double Fault), <code>NMI</code> (Non-Maskable Interrupt), <code>#MC</code> (Machine Check), and{' '}
                  <code>#DB</code> (Debug) — specify a non-zero <strong>IST (Interrupt Stack Table, 1–7)</strong> slot
                  in the IDT so hardware unconditionally switches to a known-good emergency stack even if the kernel
                  stack overflowed or <code>RSP</code> is still unpivoted.
                </li>
              </ol>
            </>
          ),
          references: [
            {
              label: 'Intel 64 and IA-32 Architectures Software Developer’s Manual, Vol. 3A (Ch. 6: Interrupt & Exception Handling)',
              venue: 'Intel Corporation',
            },
            {
              label: 'Meltdown: Reading Kernel Memory from User Space',
              authors: 'Moritz Lipp, Michael Schwarz, Daniel Gruss, Thomas Prescher, Werner Haas, Anders Fogh, Jann Horn, Stefan Mangard, Paul Kocher, Daniel Genkin, Yuval Yarom, Mike Hamburg',
              venue: 'USENIX Security',
              year: 2018,
            },
            {
              label: 'KASLR is Dead: Long Live KASLR (KAISER / KPTI Design)',
              authors: 'Daniel Gruss, Moritz Lipp, Michael Schwarz, Richard Fellner, Clémentine Maurice, Stefan Mangard',
              venue: 'ESSoS',
              year: 2017,
            },
          ],
        },
        {
          id: 'multi-isa-trap-comparison',
          title: 'Multi-ISA Trap Architecture: x86-64 vs. ARM64 vs. RISC-V',
          subtitle: 'Clean-sheet RISC privilege models eliminate x86’s legacy TSS/swapgs hazards and split-MMU friction.',
          tag: 'Cross-ISA Comparison',
          takeaway:
            'ARM64’s dedicated SP_EL1 + split TTBR0/TTBR1 and RISC-V’s atomic sscratch swap avoid x86-64’s unswitched syscall RSP and complex TSS machinery.',
          visual: <MultiIsaTrapTable />,
          terms: ['VBAR_EL1', 'SP_EL1', 'TTBR0_EL1', 'TTBR1_EL1', 'ESR_EL1', 'ELR_EL1', 'stvec', 'sscratch'],
          notes: (
            <>
              <p>
                Comparing trap entry across the three dominant 64-bit ISAs reveals which complexities are fundamental to
                OS isolation versus historical x86 baggage:
              </p>
              <ul>
                <li>
                  <strong>ARM64 (AArch64):</strong> Exception vectors live at <code>VBAR_EL1</code> in a 2 KiB table
                  split into 4 groups (current EL with <code>SP_EL0</code>, current EL with <code>SP_EL1</code>, lower
                  EL AArch64, lower EL AArch32) × 4 types (Synchronous, IRQ, <strong>FIQ</strong> fast interrupt, and{' '}
                  <strong>SError</strong> asynchronous system error). Hardware automatically switches from{' '}
                  <code>SP_EL0</code> to <code>SP_EL1</code> on every EL0 → EL1 entry and deposits trap metadata into
                  dedicated system registers (<code>ELR_EL1</code>, <code>SPSR_EL1</code>, <code>ESR_EL1</code>,{' '}
                  <code>FAR_EL1</code>) without touching memory, while dedicated thread-ID registers (
                  <code>TPIDR_EL1</code> for kernel per-CPU pointer vs. <code>TPIDR_EL0</code> for user TLS) replace{' '}
                  <code>swapgs</code>. Crucially, ARM64 uses <strong>two separate page-table roots</strong>:{' '}
                  <code>TTBR0_EL1</code> for the lower (user) half and <code>TTBR1_EL1</code> for the upper (kernel) half
                  — meaning the kernel never has to duplicate kernel PML4 entries into every user process table, and
                  ARMv8.5’s <strong>E0PD</strong> (Preventing EL0 access to kernel halves in hardware) eliminates KPTI
                  page-table switching altogether.
                </li>
                <li>
                  <strong>RISC-V (RV64):</strong> Takes minimalism even further. Hardware never touches RAM during a
                  trap: it writes <code>sepc</code>, <code>scause</code>, <code>stval</code>, updates{' '}
                  <code>sstatus</code>, and jumps to <code>stvec</code>. Because <code>sp</code> still holds the
                  untrusted user stack pointer, the very first instruction of Linux’s RISC-V trap entry is{' '}
                  <code>csrrw sp, sscratch, sp</code> (Control/Status Register atomic Read-and-Write) — exchanging{' '}
                  <code>sp</code> with the per-CPU kernel stack pointer stashed in <code>sscratch</code> in one atomic
                  instruction (and zeroing <code>sscratch</code> while in S-mode so nested kernel traps detect they are
                  already on a kernel stack).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Arm Architecture Reference Manual for A-profile architecture (Section D1: AArch64 System Level Programmers’ Model)',
              venue: 'Arm Limited',
            },
            {
              label: 'The RISC-V Instruction Set Manual, Volume II: Privileged Architecture',
              venue: 'RISC-V International',
            },
          ],
        },
        {
          id: 'tss-ist-vs-rsp0-check',
          title: 'Prediction Check: Why TSS.IST Is Mandatory for #DF & NMI Despite TSS.RSP0',
          subtitle: 'Verify the exact x86-64 hardware rule governing when TSS.RSP0 is consulted vs. ignored.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A kernel driver suffers deep recursion in Ring 0 and overflows its 16 KiB VMAP_STACK, touching the unmapped guard page. The resulting #PF tries to push a hardware exception frame onto the already-overflowed kernel RSP, immediately escalating to a Double Fault (#DF)."
              prompt="Even though TSS.RSP0 is properly configured with a valid stack pointer, why MUST the #DF IDT entry specify a non-zero TSS.IST slot to avoid a Triple Fault (instant reboot)?"
              options={[
                {
                  id: 'a',
                  label: 'Hardware only loads TSS.RSP0 on a privilege-level change (Ring 3 → Ring 0). Because the CPU is ALREADY in Ring 0, TSS.RSP0 is ignored — only a non-zero IST index forces an unconditional switch to a fresh known-good stack.',
                  detail: 'Same rule applies if an NMI fires in the tiny entry_SYSCALL_64 window before RSP pivots from user stack to kernel stack',
                },
                {
                  id: 'b',
                  label: 'TSS.RSP0 is disabled automatically whenever KPTI is enabled on x86-64 CPUs',
                  detail: 'KPTI still uses TSS.RSP0 (pointing to the cpu_entry_area entry stack) for normal Ring 3 → 0 IDT traps',
                },
                {
                  id: 'c',
                  label: 'The #DF handler always runs in 16-bit Real Mode where TSS.RSP0 cannot be addressed',
                  detail: '#DF executes in 64-bit Ring 0 Long Mode',
                },
                {
                  id: 'd',
                  label: 'TSS.RSP0 can only handle hardware interrupts (IRQs), never synchronous CPU exceptions',
                  detail: 'TSS.RSP0 handles both IRQs and synchronous faults (like user #PF) whenever CPL changes 3 → 0',
                },
              ]}
              correctId="a"
              explanation="On x86-64, hardware consults TSS.RSP0 ONLY when an interrupt/exception causes an inter-privilege transition (CPL=3 → CPL=0). If a fault occurs while already at CPL=0 (such as hitting the VMAP_STACK guard page, or an NMI arriving in the 2-instruction window right after syscall before RSP switches off the user stack), the CPU keeps using the current broken RSP and faults again (Triple Fault → CPU reset!). Setting a non-zero IST (Interrupt Stack Table, 1–7) index in the IDT gate forces hardware to unconditionally switch RSP to a dedicated emergency stack even on Ring 0 → Ring 0 traps."
            />
          ),
          terms: ['TSS.IST', 'TSS.RSP0', '#DF', 'NMI', 'VMAP_STACK', 'triple fault'],
          notes: (
            <>
              <p>
                Notice the critical hardware distinction: <code>TSS.RSP0</code> is a{' '}
                <strong>privilege-change-only</strong> stack switch (<code>CPL=3 → CPL=0</code>). Whenever an exception
                or interrupt arrives while the CPU is <em>already</em> at <code>CPL=0</code>, the CPU assumes{' '}
                <code>RSP</code> is already a valid kernel stack and pushes directly onto it.
              </p>
              <p>
                Linux therefore assigns dedicated <strong>IST (Interrupt Stack Table)</strong> slots in{' '}
                <code>cpu_entry_area</code> to <code>#DF</code> (Double Fault), <code>NMI</code> (Non-Maskable
                Interrupt), <code>#MC</code> (Machine Check hardware errors), and <code>#DB</code> (Debug exceptions) —
                the exact four vectors that can legally fire at Ring 0 while <code>RSP</code> is overflowed or still
                pointing at untrusted user memory.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'syscall-entry-smap-extable',
      number: '7.2.2',
      title: 'Syscall Entry Assembly (entry_SYSCALL_64), SMAP & .ex_table',
      depth: 'internals',
      summary:
        'x86-64 Syscall ABI & boot MSRs, Spectre v1 / ret2usr threat models, stepping line-by-line through entry_SYSCALL_64, CVE-2012-0217 canonical validation, SMAP (stac/clac), and .ex_table fault fixups.',
      prerequisites: ['Section 7.2.1 (IDT, TSS, swapgs & KPTI)'],
      terms: ['entry_SYSCALL_64', 'IA32_STAR', 'IA32_LSTAR', 'IA32_FMASK', 'r10', 'array_index_nospec', 'CVE-2012-0217', 'SMAP', 'stac', 'clac', '.ex_table'],
      slides: [
        {
          id: 'syscall-abi-and-msrs',
          title: 'Linux x86-64 Syscall ABI Registers, Boot MSRs & Kernel Entry Threats',
          subtitle: 'Why the 4th syscall argument moves from rcx to r10, why syscall beat int 0x80, and how Spectre v1 & ret2usr attack Ring 0.',
          tag: 'ABI & Threat Model',
          takeaway:
            'Hardware syscall trades IDT/TSS memory walks for pre-programmed boot MSRs (clobbering rcx/r11 → arg 4 moves to r10), while array_index_nospec and SMEP/SMAP close Spectre v1 and ret2usr.',
          visual: <SyscallAbiAndThreatsVisual />,
          terms: ['MSR', 'IA32_LSTAR', 'IA32_STAR', 'IA32_FMASK', 'System V ABI', 'r10', 'Spectre v1', 'ret2usr'],
          notes: (
            <>
              <p>
                Before stepping through the 37 lines of <code>entry_SYSCALL_64</code> assembly on the next slide, lock in
                three mental models:
              </p>
              <ul>
                <li>
                  <strong>Model-Specific Registers (MSRs):</strong> CPU-internal configuration registers programmed once
                  at boot via privileged <code>wrmsr</code>. Because <code>syscall</code> reads <code>IA32_LSTAR</code>,{' '}
                  <code>IA32_STAR</code>, and <code>IA32_FMASK</code> straight from internal silicon without walking RAM
                  tables (IDT/GDT/TSS), it is 3–5× faster than legacy <code>int 0x80</code>.
                </li>
                <li>
                  <strong>Why <code>rcx</code> moves to <code>r10</code>:</strong> The hardware <code>syscall</code>{' '}
                  instruction saves user <code>RIP</code> into <code>rcx</code> and user <code>RFLAGS</code> into{' '}
                  <code>r11</code>. Since C’s System V ABI puts the 4th function argument in <code>rcx</code>,{' '}
                  <code>glibc</code> wrappers execute <code>mov r10, rcx</code> immediately before <code>syscall</code>.
                </li>
                <li>
                  <strong>Spectre v1 vs. <code>ret2usr</code>:</strong> <em>Spectre v1</em> exploits speculative
                  execution past a bounds check (e.g., an out-of-bounds syscall number indexing{' '}
                  <code>sys_call_table[]</code>) to leak kernel data via L1 cache timing; Linux’s{' '}
                  <code>array_index_nospec()</code> uses a branchless <code>cmp + sbb</code> data dependency to clamp the
                  index to 0 even under speculation. <em>ret2usr</em> tricks a Ring 0 bug into executing or reading
                  attacker-prepared user memory (<code>PTE.U=1</code>), blocked in silicon by <strong>SMEP</strong> and{' '}
                  <strong>SMAP</strong>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'entry-syscall-64-walkthrough',
          title: 'Walking Through Linux x86-64 entry_SYSCALL_64',
          subtitle: 'Every instruction between Ring 3 syscall and sysretq exists to close a subtle hardware or security hazard.',
          tag: 'Assembly Internals',
          takeaway:
            'Unlike IDT traps, x86-64 syscall does NOT switch RSP or push registers—the kernel must manually swapgs, pivot stacks, sanitize Spectre indices, and validate canonical RIP before sysretq.',
          visual: (
            <CodeWalkthrough
              title="Linux x86-64 Fast Syscall Path (Simplified arch/x86/entry/entry_64.S)"
              filename="entry_64.S"
              language="nasm"
              code={ENTRY_SYSCALL_64_ASM}
              steps={[
                {
                  title: 'Boot MSR contract & why syscall clobbers rcx/r11',
                  lines: [1, 2, 3, 4, 5, 6],
                  tag: 'Hardware ABI',
                  explanation:
                    'syscall avoids IDT/TSS memory reads for speed: hardware saves user RIP in rcx, RFLAGS in r11, masks RFLAGS with IA32_FMASK (clearing IF, TF, DF, AC), and jumps to IA32_LSTAR. Because rcx is clobbered, the Linux syscall ABI moves the 4th C argument from rcx into r10!',
                },
                {
                  title: 'swapgs, KPTI CR3 flip & manual stack pivot',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Critical Window',
                  explanation:
                    'RSP still holds the untrusted user pointer! entry_SYSCALL_64 executes swapgs to access per-CPU memory, saves user RSP in a scratch slot, flips CR3 to the full kernel page table (KPTI), and loads the trusted kernel stack into RSP.',
                },
                {
                  title: 'Synthetic pt_regs frame construction',
                  lines: [14, 15, 16, 17, 18, 19, 20],
                  tag: 'pt_regs',
                  explanation:
                    'Because hardware pushed nothing, software manually constructs a layout identical to an IDT iret frame (SS, RSP, RFLAGS, CS, RIP) followed by orig_ax and GPRs so C code sees one uniform struct pt_regs.',
                },
                {
                  title: 'Spectre v1 bounds hardening (array_index_nospec)',
                  lines: [22, 23, 24],
                  tag: 'Spectre v1',
                  explanation:
                    'An attacker can train the branch predictor on valid syscall numbers then pass an out-of-bounds rax so speculative execution indexes past sys_call_table[]. array_index_nospec() uses a branchless cmp + sbb mask to clamp speculative indices to 0.',
                },
                {
                  title: 'CVE-2012-0217 canonical RIP check before sysretq',
                  lines: [26, 27, 28, 29, 30, 31, 32],
                  tag: 'Security Invariant',
                  explanation:
                    'On Intel CPUs, if sysretq loads a non-canonical address into RIP, hardware raises #GP BEFORE lowering CPL to 3 — while RSP already points to the user stack! A malicious process (e.g., via ptrace/sigreturn) could hijack Ring 0. Note what shl rcx, 16; sar rcx, 16 actually checks: arithmetic right-shift sign-extends bit 47 into bits 63:48, verifying canonicality (bits 63:47 all equal — which passes both user 0x0000... AND kernel canonical 0xffff8... addresses unless bit 47 sign / user-range is checked explicitly too!). Any failure routes to the slower, safe iretq path.',
                },
                {
                  title: 'KPTI user CR3 restore & sysretq',
                  lines: [34, 35, 36, 37],
                  tag: 'Fast Exit',
                  explanation:
                    'Once RIP and RFLAGS are verified clean (e.g., no single-step TF or changed CS/SS), Linux switches back to the KPTI user CR3, restores user RSP and GS base, and executes sysretq to atomically return to Ring 3.',
                },
              ]}
            />
          ),
          terms: ['entry_SYSCALL_64', 'IA32_STAR', 'IA32_LSTAR', 'IA32_FMASK', 'r10', 'array_index_nospec', 'CVE-2012-0217', 'sysretq', 'iretq'],
          notes: (
            <>
              <p>
                Legacy <code>int 0x80</code> took ~3–5× longer than modern <code>syscall</code> because it walked the
                IDT, GDT, and TSS in memory and pushed a full hardware frame. AMD64’s <code>syscall</code>/<code>sysretq</code>{' '}
                design strips away every memory fetch on entry by reading pre-programmed Model-Specific Registers
                (<code>IA32_STAR</code>, <code>IA32_LSTAR</code>, <code>IA32_FMASK</code>) directly from CPU-internal
                state.
              </p>
              <p>
                Notice why <code>IA32_FMASK</code> must clear four flags atomically on entry:
              </p>
              <ul>
                <li><code>IF</code> (Interrupt Flag): prevents an IRQ from firing while <code>RSP</code> is still the user stack and <code>GS</code> is unswapped.</li>
                <li><code>TF</code> (Trap Flag): prevents user-enabled single-step debugging from triggering <code>#DB</code> on the very first Ring 0 instruction (which would otherwise run an IDT trap before <code>swapgs</code>!).</li>
                <li><code>DF</code> (Direction Flag): ensures x86 string instructions increment upward as required by the System V C ABI.</li>
                <li><code>AC</code> (Alignment Check / SMAP bypass): ensures <strong>SMAP</strong> is armed the instant Ring 0 starts.</li>
              </ul>
              <Callout kind="production" title="Why the 4th Syscall Register Is r10 Instead of rcx">
                The x86-64 System V C function calling convention passes arguments in <code>rdi, rsi, rdx, rcx, r8, r9</code>.
                Because the hardware <code>syscall</code> instruction unconditionally overwrites <code>rcx</code> with
                the user return <code>RIP</code>, the Linux x86-64 syscall ABI moves the 4th argument to{' '}
                <code>r10</code>. <code>glibc</code> syscall wrappers execute <code>mov r10, rcx</code> right before{' '}
                <code>syscall</code>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Source: arch/x86/entry/entry_64.S (entry_SYSCALL_64)',
              venue: 'Linux Kernel Tree',
            },
            {
              label: 'CVE-2012-0217: Intel x86-64 sysret Non-Canonical Address Privilege Escalation (Xen/FreeBSD/Windows/NetBSD)',
              venue: 'NVD / Xen Security Advisory XSA-7',
              year: 2012,
            },
          ],
        },
        {
          id: 'smap-and-extable',
          title: 'SMAP (stac/clac) & Fault-Driven copy_from_user via .ex_table',
          subtitle: 'How Linux enforces strict Ring 0 isolation from user pages while copying arguments at hardware TLB speed.',
          tag: 'Memory Safety Internals',
          fragments: 1,
          takeaway:
            'Instead of walking page tables in software before every user copy, Linux lets the MMU trap bad pointers and redirects RIP via a linker-sorted .ex_table to return -EFAULT.',
          visual: <SmapExTableVisual />,
          terms: ['SMAP', 'SMEP', 'stac', 'clac', 'RFLAGS.AC', 'copy_from_user', '.ex_table', 'EFAULT'],
          notes: (
            <>
              <p>
                Historically, kernel bugs could be exploited by crafting a fake object in user memory and tricking a
                dangling kernel pointer into dereferencing or executing it (<em>ret2usr</em>). Modern CPUs close both
                vectors in hardware:
              </p>
              <ul>
                <li>
                  <strong>SMEP (Supervisor Mode Execution Prevention):</strong> Ring 0 instruction fetches from any page
                  with <code>PTE.U=1</code> immediately fault.
                </li>
                <li>
                  <strong>SMAP (Supervisor Mode Access Prevention):</strong> Ring 0 data reads/writes to any page with{' '}
                  <code>PTE.U=1</code> immediately fault <em>unless</em> <code>RFLAGS.AC == 1</code>. Linux wraps only
                  the exact user-access assembly inside <code>copy_from_user()</code> / <code>copy_to_user()</code> with{' '}
                  <code>stac</code> (Set AC) and <code>clac</code> (Clear AC). Note that <code>stac</code> and{' '}
                  <code>clac</code> are serializing-like flag mutations costing several cycles, which is why modern
                  Linux batches multiple struct field reads inside a single <code>user_access_begin()</code> /{' '}
                  <code>user_access_end()</code> block (masked user access).
                </li>
              </ul>
              <p>
                Inside <code>copy_from_user()</code>, why doesn’t Linux first lock <code>mmap_lock</code> and walk the
                process page table to check if the pointer is mapped? Because (1) a software walk would be 10–50× slower
                than a 1-cycle TLB hit, and (2) another thread could call <code>munmap()</code> right after the check
                anyway! Instead, Linux checks only the address-range limit (<code>access_ok(ptr, len)</code>, ensuring
                the range lies below <code>TASK_SIZE_MAX</code>) and performs the raw memory load directly. Each
                faultable instruction address is recorded at compile time in the ELF <code>__ex_table</code> section as
                a pair <code>(faulting_rip, fixup_rip)</code> sorted at link/boot time. If the user page is unmapped or
                read-only, the hardware MMU raises <code>#PF</code>; if <code>do_user_addr_fault()</code> cannot
                demand-page it, <code>fixup_exception()</code> binary-searches <code>__ex_table</code>, rewrites{' '}
                <code>regs-&gt;ip</code> to the fixup stub, zeroes the tail of the destination buffer, runs{' '}
                <code>clac</code>, and returns <code>-EFAULT</code> cleanly.
              </p>
              <Callout kind="production" title="Defense-in-Depth on Multi-Tenant Cloud & Container Hosts">
                Modern production fleets layer hardware mitigations at every kernel entry: <strong>KPTI</strong> blocks
                Meltdown speculative kernel-RAM reads from Ring 3; <strong>SMEP &amp; SMAP</strong> (and ARM64{' '}
                <strong>PAN</strong>, Privileged Access Never) block Ring 0 from executing or accidentally dereferencing
                attacker-staged user memory; and <strong>Spectre v1/v2</strong> defenses — <code>array_index_nospec</code>{' '}
                (v1 bounds clamp), <strong>retpolines</strong> (software indirect-branch trampolines) or{' '}
                <strong>eIBRS</strong> (hardware Enhanced Indirect Branch Restricted Speculation), and{' '}
                <strong>IBPB</strong> (Indirect Branch Predictor Barrier flushed on context switch) — prevent one tenant
                container/VM from poisoning the branch target buffer of another sharing the same physical CPU core.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Exception Tables (arch/x86/mm/extable.c)',
              venue: 'kernel.org',
            },
          ],
        },
        {
          id: 'sysret-extable-check',
          title: 'Prediction Check: Why sysretq Needs a Canonical RIP Check',
          subtitle: 'Diagnose the exact hardware failure mode behind CVE-2012-0217.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="On an Intel x86-64 CPU, a kernel executes mov rsp, [user_rsp]; swapgs; sysretq to return from a syscall. Through ptrace or a signal frame, the saved return RIP in rcx was set to a non-canonical address 0x0000800000000000 (bit 47 = 1, bits 63:48 = 0)."
              prompt="Why is executing sysretq with this non-canonical RIP a critical Ring 0 privilege-escalation vulnerability?"
              options={[
                {
                  id: 'a',
                  label: 'Intel sysretq raises #GP in Ring 0 BEFORE dropping CPL to 3, while RSP already points to the attacker’s user stack and GS is swapped back to user GS',
                  detail: 'The #GP handler runs at CPL=0 with no TSS privilege-level stack switch, pushing its frame onto attacker-controlled memory',
                },
                {
                  id: 'b',
                  label: 'sysretq silently truncates bits 63:48 and jumps to physical address 0x0 in Ring 3',
                  detail: 'Hardware masks off the top bits without faulting',
                },
                {
                  id: 'c',
                  label: 'Non-canonical addresses automatically disable CR4.SMAP and CR4.SMEP permanently',
                  detail: 'Control register corruption',
                },
                {
                  id: 'd',
                  label: 'sysretq clears CR3 to zero, exposing physical DRAM directly to userspace',
                  detail: 'MMU gets disabled on bad RIP',
                },
              ]}
              correctId="a"
              explanation="On Intel x86-64 CPUs, the canonical-address check inside sysretq faults with #GP while still at CPL=0. Because the CPU is ALREADY in Ring 0, hardware does NOT perform a privilege-level stack switch via TSS.RSP0 — it pushes the #GP frame directly onto the current RSP (which the kernel had just restored to the attacker’s user stack!) and enters the #GP handler with user GS still active. Validating canonical RIP before sysretq and falling back to iretq eliminates the hazard."
            />
          ),
          terms: ['CVE-2012-0217', 'sysretq', 'iretq', 'canonical address', 'TSS.RSP0'],
          notes: (
            <>
              <p>
                Two subtle architectural rules combine to make CVE-2012-0217 lethal on Intel CPUs: (1){' '}
                <code>sysretq</code> checks canonicality <em>before</em> lowering <code>CPL</code> from 0 to 3, so the{' '}
                <code>#GP</code> fires in Ring 0; and (2) because the kernel already restored user <code>RSP</code> and{' '}
                <code>GS</code> right before <code>sysretq</code>, the Ring 0 <code>#GP</code> handler runs with no{' '}
                <code>TSS.RSP0</code> stack switch on attacker-controlled stack memory!
              </p>
              <p>
                Notably, AMD CPUs check canonicality after retiring or handle the fault at Ring 3, which is why
                CVE-2012-0217 specifically hit Xen, FreeBSD, NetBSD, and Windows 7 on Intel hardware in 2012. Linux
                avoids the trap by checking canonicality and user-address bounds (plus flags/segment state) and taking
                the slower <code>iretq</code> return path whenever anything looks altered.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'boot-reset-to-pid1',
      number: '7.2.3',
      title: 'Boot Sequence: From Reset Vector to PID 1',
      depth: 'mechanism',
      summary:
        'Tracing the hardware-to-userspace bootstrap: UEFI/ACPI vs. Device Tree, early C & memblock, two-stage MMU activation, SMP INIT-SIPI-SIPI / PSCI bring-up, and initramfs → switch_root → PID 1.',
      prerequisites: ['Chapter 4 (Virtual Memory & Page Tables)', 'Chapter 6 (VFS & Mounts)'],
      terms: ['Reset Vector', 'UEFI', 'ACPI', 'DTB', 'memblock', 'identity mapping', 'INIT-SIPI-SIPI', 'PSCI', 'initramfs', 'switch_root', 'PID 1'],
      slides: [
        {
          id: 'x86-boot-modes-and-dual-mapping',
          title: 'x86 Boot Execution Modes & The Two-Stage VA → PA Dual-Mapping Pivot',
          subtitle: 'Climbing from 16-bit Real Mode to 64-bit Long Mode — and why enabling the MMU requires mapping the kernel at two VAs at once.',
          tag: 'Bootstrap Foundations',
          takeaway:
            'x86 CPUs climb Real → Protected → Long Mode using GDT/PAE/CR0, and must temporarily map the kernel at BOTH VA==PA (identity) and High-Half before flipping CR0.PG=1 so the next instruction fetch does not fault.',
          visual: <BootModesAndDualMapVisual />,
          terms: ['Real Mode', 'Protected Mode', 'Long Mode', 'GDT', 'PAE', 'CR0', 'identity mapping', 'high-half kernel'],
          notes: (
            <>
              <p>
                Because x86 preserves backward compatibility with the 1978 8086, every x86-64 core (and every secondary
                AP core woken via SMP startup) begins execution in <strong>16-bit Real Mode</strong> with paging off and
                a 1 MiB address space. Firmware (UEFI on the Bootstrap Processor) or Linux’s early trampoline (on
                secondary Application Processors) climbs three execution modes:
              </p>
              <ol>
                <li>
                  <strong>16-bit Real Mode → 32-bit Protected Mode:</strong> Load a minimal{' '}
                  <strong>Global Descriptor Table (GDT)</strong> defining flat code/data segments and set{' '}
                  <code>CR0.PE = 1</code> (Protection Enable).
                </li>
                <li>
                  <strong>32-bit Protected Mode → 64-bit Long Mode:</strong> Enable{' '}
                  <strong>PAE (Physical Address Extension, <code>CR4.PAE = 1</code>)</strong> for 64-bit PTEs, load the
                  early 4-level page-table root into <code>CR3</code>, set <code>EFER.LME = 1</code> (Long Mode Enable),
                  and finally flip <code>CR0.PG = 1</code> (Paging Enable).
                </li>
                <li>
                  <strong>Why Dual Mapping Is Mandatory:</strong> The instant <code>mov cr0, rax</code> activates
                  paging, the CPU’s program counter (<code>RIP</code>) still holds the low physical address of the
                  trampoline (e.g., <code>0x0010_0040</code>). The MMU immediately treats that <code>RIP</code> as a
                  virtual address. Keeping a temporary <strong>Identity Map (<code>VA == PA</code>)</strong> alongside the
                  permanent <strong>High-Half Kernel Map (<code>0xffffffff80000000+</code>)</strong> lets the CPU fetch
                  the very next instruction, execute an indirect jump into high-half virtual space, and then tear down
                  the low identity map cleanly.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'boot-state-trace',
          title: 'State Trace: Hardware Reset Vector → Kernel → PID 1',
          subtitle: 'Step through how a bare CPU with no MMU, no heap, and 1 active core bootstraps a full SMP operating system.',
          tag: 'Bootstrap State Machine',
          takeaway:
            'Booting is a chain of temporary scaffolding: firmware discovers hardware (ACPI/DTB), memblock allocates page tables before the buddy allocator exists, and initramfs mounts the real root filesystem before PID 1 starts.',
          visual: (
            <StateTrace
              title="x86-64 / ARM64 Kernel Bootstrap Progression"
              columns={['Subsystem / Register', 'Active State', 'Transition']}
              steps={[
                {
                  label: 'Reset & Firmware',
                  summary:
                    'CPU wakes at architectural reset vector (x86 0xFFFFFFF0 in Real Mode; ARM64 EL3/EL2). UEFI initializes DRAM controllers, PCIe, and loads the kernel + initramfs into physical RAM.',
                  state: {
                    'Execution Mode': 'UEFI Firmware (64-bit flat, physical / 1:1 map)',
                    'Hardware Discovery': 'ACPI Tables (MADT, SRAT, MCFG) or ARM DTB (.dtb)',
                    'MMU / Virtual Addr': 'Identity-mapped (VA == PA)',
                    'Memory Allocator': 'UEFI Boot Services (E820 / EFI Memory Map)',
                    'Active CPUs': '1 (Bootstrap Processor / BSP only)',
                    'Root Filesystem': 'None (initramfs blob loaded in RAM)',
                  },
                },
                {
                  label: 'Early C & memblock',
                  summary:
                    'Firmware exits Boot Services (ExitBootServices). Kernel decompresses, sets up a temporary bootstrap stack, zeroes .bss, enters start_kernel(), and registers physical RAM ranges into memblock.',
                  state: {
                    'Execution Mode': 'Kernel Ring 0 / EL1 (early assembly → start_kernel)',
                    'Hardware Discovery': 'Parsed ACPI MADT / DTB memory & CPU topology',
                    'MMU / Virtual Addr': 'Early trampoline PT (Identity + High-Half)',
                    'Memory Allocator': 'memblock (array of free/reserved physical ranges)',
                    'Active CPUs': '1 (BSP; APs parked in wait-for-SIPI / PSCI off)',
                    'Root Filesystem': 'None (initramfs physical addr saved in boot_params)',
                  },
                },
                {
                  label: 'Two-Stage MMU Pivot',
                  summary:
                    'Kernel enables paging with BOTH an identity map (for current physical RIP) and the canonical high-half mapping (0xffffffff80000000+), performs an absolute jump into high-half virtual addresses, then tears down the identity map.',
                  state: {
                    'Execution Mode': 'Kernel Ring 0 / EL1 at canonical high-half VA',
                    'Hardware Discovery': 'Full ACPI / DTB parsed; IDT / VBAR_EL1 loaded',
                    'MMU / Virtual Addr': 'High-half VA active; identity map unmapped',
                    'Memory Allocator': 'memblock → hands pages to Buddy + SLUB allocators',
                    'Active CPUs': '1 (BSP setting up per-CPU areas & LAPIC/GIC)',
                    'Root Filesystem': 'Temporary empty rootfs (tmpfs/ramfs in VFS)',
                  },
                },
                {
                  label: 'SMP Core Bring-Up',
                  summary:
                    'BSP wakes Application Processors (APs): on x86-64 via LAPIC INIT-SIPI-SIPI pointing to a 16-bit Real Mode trampoline below 1 MiB; on ARM64 via PSCI CPU_ON SMC/HVC firmware call.',
                  state: {
                    'Execution Mode': 'SMP Kernel Ring 0 / EL1 across all cores',
                    'Hardware Discovery': 'PCIe enumeration, NVMe/NIC/IOMMU drivers probing',
                    'MMU / Virtual Addr': 'Shared kernel swapper_pg_dir across all CPUs',
                    'Memory Allocator': 'Buddy + per-CPU SLUB + vmalloc active',
                    'Active CPUs': 'All N cores online (per-CPU idle threads spawned)',
                    'Root Filesystem': 'initramfs CPIO unpacked into in-memory rootfs',
                  },
                },
                {
                  label: 'initramfs → PID 1',
                  summary:
                    'Kernel executes /init inside initramfs, which loads storage/LUKS/RAID/NVMe drivers, mounts the real root block device, runs switch_root (freeing initramfs RAM), and execve()s PID 1 (/sbin/init / systemd).',
                  status: 'ok',
                  state: {
                    'Execution Mode': 'PID 1 running in Ring 3 / EL0 (userspace!)',
                    'Hardware Discovery': 'udev / sysfs managing hotplug devices',
                    'MMU / Virtual Addr': 'Per-process user PT + shared kernel half',
                    'Memory Allocator': 'Full VM + page cache + swap operational',
                    'Active CPUs': 'All N cores scheduled by EEVDF / CFS',
                    'Root Filesystem': 'Real disk root (ext4 / XFS / btrfs) mounted at /',
                  },
                },
              ]}
            />
          ),
          terms: ['UEFI', 'ACPI', 'DTB', 'memblock', 'identity mapping', 'INIT-SIPI-SIPI', 'PSCI', 'initramfs', 'switch_root', 'PID 1'],
          notes: (
            <>
              <p>
                Walk all five <code>StateTrace</code> steps above to see how booting solves a strict{' '}
                <strong>dependency chicken-and-egg problem</strong> at every layer:
              </p>
              <ol>
                <li>
                  <strong>Reset &amp; Firmware:</strong> Only 1 CPU core (the Bootstrap Processor, BSP) starts at the
                  reset vector (x86 <code>0xFFFFFFF0</code> in 16-bit Real Mode; ARM64 EL3/EL2). UEFI initializes DRAM
                  and PCIe, discovers topology via <strong>ACPI</strong> tables (<code>MADT</code> CPU/LAPIC list,{' '}
                  <code>SRAT</code> NUMA map, <code>MCFG</code> PCIe ECAM, <code>DMAR</code> VT-d IOMMU) or embedded{' '}
                  <strong>Device Tree Blob (DTB)</strong>, and loads the kernel + <code>initramfs</code> into RAM.
                </li>
                <li>
                  <strong>Early C &amp; <code>memblock</code>:</strong> After <code>ExitBootServices</code>, the kernel
                  decompresses, zeroes <code>.bss</code>, enters <code>start_kernel()</code>, and tracks physical RAM in{' '}
                  <strong><code>memblock</code></strong> (a tiny bump-style range allocator needed because Buddy + SLUB
                  allocators require <code>struct page</code> arrays and page tables to exist first!).
                </li>
                <li>
                  <strong>Two-Stage MMU Pivot:</strong> With both an identity map (<code>VA == PA</code>) and the high-half
                  map (<code>0xffffffff80000000+</code>) active, the kernel enables paging, jumps to high-half virtual
                  space, tears down the identity map, and hands free RAM from <code>memblock</code> to Buddy + SLUB via{' '}
                  <code>memblock_free_all()</code>.
                </li>
                <li>
                  <strong>SMP Core Bring-Up:</strong> The BSP wakes parked Application Processors (APs) via{' '}
                  <code>INIT-SIPI-SIPI</code> on x86-64 (climbing Real → Protected → Long Mode) or <code>PSCI CPU_ON</code>{' '}
                  on ARM64, bringing all <code>N</code> cores online and unpacking the <code>initramfs</code> CPIO archive
                  into an in-memory <code>rootfs</code>.
                </li>
                <li>
                  <strong><code>initramfs</code> → PID 1:</strong> Because mounting an encrypted LUKS/LVM/NVMe root
                  filesystem needs userspace tools and modular drivers that live on that very disk, the kernel runs{' '}
                  <code>/init</code> inside <code>initramfs</code> first, mounts the real root at <code>/</code>, frees
                  RAM via <code>switch_root</code>, and <code>execve()</code>s PID 1 (<code>/sbin/init</code> /{' '}
                  <code>systemd</code>) in Ring 3 / EL0.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'two-stage-mmu-smp-sequence',
          title: 'Two-Stage MMU Trampoline & SMP Secondary Core Bring-Up',
          subtitle: 'Why turning on paging requires a temporary identity map and how BSP wakes parked secondary cores.',
          tag: 'Hardware Protocol',
          takeaway:
            'Enabling the MMU without a temporary VA==PA identity map faults on the very next instruction fetch; SMP bring-up replays this trampoline on every secondary core.',
          visual: (
            <SequenceDiagram
              title="Two-Stage MMU Activation & SMP AP Bring-Up (x86-64 / ARM64)"
              actors={[
                { id: 'bsp', label: 'BSP (Core 0)', sublabel: 'Bootstrap Processor' },
                { id: 'mmu', label: 'MMU / Page Tables', sublabel: 'CR3 / TTBR1_EL1' },
                { id: 'apic', label: 'LAPIC / PSCI', sublabel: 'Inter-Core Wakeup' },
                { id: 'ap', label: 'AP (Cores 1..N-1)', sublabel: 'Secondary Cores' },
              ]}
              steps={[
                {
                  from: 'bsp',
                  to: 'mmu',
                  label: 'Build dual-mapped early PT (Identity + High-Half)',
                  detail:
                    'BSP writes initial page tables mapping the kernel’s physical address BOTH at VA == PA (identity map) AND at the canonical high-half address (e.g., 0xffffffff80000000).',
                  cost: 'PA == VA & High-Half',
                },
                {
                  from: 'bsp',
                  to: 'mmu',
                  label: 'Load CR3 / SCTLR_EL1.M=1 (Enable Paging)',
                  detail:
                    'The instant paging turns on, the CPU fetches the next instruction using its current physical RIP — which ONLY succeeds because the identity mapping translates VA == PA!',
                  cost: 'Avoids immediate #PF',
                },
                {
                  from: 'bsp',
                  to: 'bsp',
                  label: 'Absolute jump to high-half VA & unmap identity PT',
                  detail:
                    'BSP executes an indirect jump (jmp rax) into 0xffffffff80000000+ high-half virtual space, switches RSP to a high-half stack, and tears down the low identity map so user space can later own low VAs.',
                  cost: 'High-half kernel live',
                },
                {
                  from: 'bsp',
                  to: 'apic',
                  label: 'Send INIT + SIPI + SIPI (x86) or PSCI CPU_ON (ARM64)',
                  detail:
                    'BSP copies a tiny real-mode trampoline below 1 MiB (e.g., 0x8000) and sends an INIT IPI followed by two Startup IPIs (SIPI) with the trampoline page vector. On ARM64, BSP invokes firmware PSCI CPU_ON with a 64-bit entry PA directly.',
                  cost: 'Per AP core',
                },
                {
                  from: 'apic',
                  to: 'ap',
                  label: 'AP wakes, climbs Real → Protected → Long Mode',
                  detail:
                    'On x86-64, each AP boots in 16-bit Real Mode at the trampoline, loads temporary GDT/CR3, enables PAE + Long Mode + Paging, and jumps into secondary_startup_64() in high-half kernel space.',
                  cost: '~1–2 ms total SMP',
                },
                {
                  from: 'ap',
                  to: 'bsp',
                  label: 'AP signals online & enters idle scheduler loop',
                  detail:
                    'AP initializes its own LAPIC timer, IDT, TSS, per-CPU GS base, and sets its bit in cpu_online_mask. Once all APs report ready, BSP proceeds to initramfs and PID 1.',
                  kind: 'return',
                  cost: 'SMP ready',
                },
              ]}
            />
          ),
          terms: ['identity mapping', 'high-half kernel', 'INIT-SIPI-SIPI', 'PSCI', 'BSP', 'AP', 'secondary_startup_64'],
          notes: (
            <>
              <p>
                A classic systems interview question asks: <em>“What happens on the instruction immediately after{' '}
                <code>mov cr0, rax</code> enables paging if you only mapped the kernel at its high-half virtual
                address?”</em> The answer is an <strong>immediate instruction-fetch page fault</strong> (which becomes a
                triple fault / CPU reboot because no IDT is installed yet!). Because the program counter (<code>RIP</code>)
                still holds the low physical address of the enable-paging sequence, the hardware MMU tries to translate
                that physical address as a virtual address. The two-stage trampoline — mapping both low{' '}
                <code>VA == PA</code> and high-half <code>VA = PA + KERNEL_OFFSET</code> simultaneously, then jumping
                high and tearing down the low map — is universal across x86-64, ARM64, and RISC-V kernels.
              </p>
              <Callout kind="production" title="Fast Boot in Modern Cloud VMs (Firecracker / Cloud Hypervisor)">
                Traditional bare-metal x86 firmware (UEFI + PCI enumeration + 10 ms LAPIC INIT-SIPI delays; ARM64 avoids
                Real Mode by waking secondary cores via <code>SMC</code>/<code>HVC</code> firmware/hypervisor calls under
                PSCI) takes seconds. MicroVM VMMs like AWS Firecracker skip UEFI and legacy BIOS entirely, using Linux’s
                direct <strong>PVH (Para-Virtualized Hardware) 64-bit boot protocol</strong> to drop the guest vCPU
                straight into 64-bit mode with pre-built page tables — reaching PID 1 in under <strong>125 ms</strong>.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Intel MultiProcessor Specification & SDM Vol. 3A (Ch. 8: Multiple-Processor Management — INIT-SIPI-SIPI Protocol)',
              venue: 'Intel Corporation',
            },
            {
              label: 'Arm Power State Coordination Interface (PSCI) Platform Design Document',
              venue: 'Arm Limited',
            },
          ],
        },
        {
          id: 'identity-map-triple-fault-check',
          title: 'Prediction Check: Enabling Paging Without a Temporary Identity Map',
          subtitle: 'Predict what happens on the exact CPU cycle after mov cr0, rax turns on the MMU.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="While writing an x86-64 OS bootloader, an engineer maps the kernel cleanly at its canonical high-half virtual address (0xffffffff80100000 → PA 0x00100000) in the initial page tables, omits the temporary low identity map (VA 0x00100000 → PA 0x00100000), loads CR3, and executes mov cr0, rax (setting CR0.PG = 1) followed by jmp high_half_entry."
              prompt="What happens immediately after mov cr0, rax retires, and why?"
              options={[
                {
                  id: 'a',
                  label: 'The CPU tries to fetch the very next instruction (jmp high_half_entry) using its current low physical RIP (0x0010xxxx), suffers an unmapped instruction-fetch #PF with no IDT loaded, and immediately Triple Faults (reboots).',
                  detail: 'Hardware does not magically rebase RIP to the high-half VA when CR0.PG turns on',
                },
                {
                  id: 'b',
                  label: 'The MMU automatically detects that RIP is below 4 GiB and adds 0xffffffff80000000 to RIP on the next cycle',
                  detail: 'x86-64 hardware never rewrites RIP on CR0 writes',
                },
                {
                  id: 'c',
                  label: 'The jump succeeds because the CPU instruction prefetch queue always buffers the next 4 KiB page before CR0.PG takes effect',
                  detail: 'Writing CR0 is a serializing operation that flushes the pipeline and forces translation of the next RIP',
                },
                {
                  id: 'd',
                  label: 'Paging silently stays disabled until the first jmp instruction executes',
                  detail: 'CR0.PG activates virtual translation immediately upon instruction retirement',
                },
              ]}
              correctId="a"
              explanation="Writing CR0.PG=1 is a serializing operation that activates virtual-to-physical translation immediately. Because RIP still holds the low physical address of the instruction right after mov cr0, rax (e.g., 0x00100042), the CPU asks the MMU to translate VA 0x00100042. Without a temporary VA==PA identity map in CR3, that instruction fetch raises #PF; with no IDT installed yet, #PF escalates to #DF and immediately to a Triple Fault (hard CPU reset). That is why every OS temporarily dual-maps both Identity and High-Half addresses during the MMU pivot!"
            />
          ),
          terms: ['identity mapping', 'CR0.PG', 'triple fault', 'high-half kernel', 'MMU pivot'],
          notes: (
            <>
              <p>
                Notice why distractor C fails as well: modifying <code>CR0</code> is a{' '}
                <strong>serializing operation</strong> that drains any prefetched instructions and forces the very next
                instruction fetch at <code>RIP</code> through the newly activated MMU. Without a temporary{' '}
                <code>VA == PA</code> identity entry covering that physical page, the fetch immediately triggers{' '}
                <code>#PF</code> → <code>#DF</code> → Triple Fault (hardware reset).
              </p>
              <p>
                The exact same rule applies on ARM64 when setting <code>SCTLR_EL1.M = 1</code> and on RISC-V when
                writing a non-zero mode into <code>satp</code>: the active PC must remain mapped across the instruction
                that enables the MMU until an explicit jump transfers PC into the high-half virtual window.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
