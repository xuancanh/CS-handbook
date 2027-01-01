import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';

const EBPF_CORE_CODE = `#include "vmlinux.h"
#include <bpf/bpf_helpers.h>
#include <bpf/bpf_tracing.h>
#include <bpf/bpf_core_read.h>

struct slow_event { u32 pid; u64 ino; u64 delta_ns; };

struct {
    __uint(type, BPF_MAP_TYPE_HASH);
    __uint(max_entries, 16384);
    __type(key, u32);
    __type(value, u64);
} start_ts SEC(".maps");

struct {
    __uint(type, BPF_MAP_TYPE_RINGBUF);
    __uint(max_entries, 1 << 20); /* 1 MiB shared ring */
} events SEC(".maps");

SEC("fentry/vfs_read")
int BPF_PROG(trace_read_enter, struct file *file, char *buf, size_t count)
{
    u32 tid = (u32)bpf_get_current_pid_tgid();
    u64 ts  = bpf_ktime_get_ns();
    bpf_map_update_elem(&start_ts, &tid, &ts, BPF_ANY);
    return 0;
}

SEC("fexit/vfs_read")
int BPF_PROG(trace_read_exit, struct file *file, char *buf,
             size_t count, ssize_t ret)
{
    u32 tid = (u32)bpf_get_current_pid_tgid();
    u64 *tsp = bpf_map_lookup_elem(&start_ts, &tid);
    if (!tsp) return 0; /* Verifier requires NULL check! */
    u64 delta = bpf_ktime_get_ns() - *tsp;
    bpf_map_delete_elem(&start_ts, &tid);
    if (delta < 5000000ULL) return 0; /* >5 ms slow outlier */
    struct slow_event *e = bpf_ringbuf_reserve(&events, sizeof(*e), 0);
    if (!e) return 0;
    e->pid = bpf_get_current_pid_tgid() >> 32;
    e->ino = BPF_CORE_READ(file, f_inode, i_ino);
    e->delta_ns = delta;
    bpf_ringbuf_submit(e, 0);
    return 0;
}`;

function EbpfVmOverviewSvg() {
  return (
    <svg
      viewBox="0 0 820 170"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Architecture of the in-kernel eBPF Virtual Machine showing 11 64-bit RISC registers, 512-byte stack, whitelisted helpers, shared BPF maps, and kernel attach points"
    >
      <defs>
        <marker id="vmArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Ring 3 Userspace */}
      <rect x="10" y="12" width="180" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="100" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Ring 3: User Agent
      </text>
      <text x="100" y="54" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Loads bytecode via
      </text>
      <text x="100" y="69" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        bpf(BPF_PROG_LOAD)
      </text>
      <rect x="24" y="90" width="152" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="100" y="110" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--accent)">
        Reads Maps / Ringbuf
      </text>
      <text x="100" y="126" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Zero SIGTRAP stops!
      </text>

      {/* Kernel boundary */}
      <line x1="205" y1="8" x2="205" y2="162" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x="205" y="167" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        Ring 3 | Ring 0
      </text>

      {/* Ring 0: eBPF VM Sandbox */}
      <rect x="220" y="12" width="590" height="146" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="515" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Ring 0: Sandboxed eBPF RISC Virtual Machine (Verified &amp; JIT-Compiled to Native x86-64/ARM64)
      </text>

      {/* Registers + Stack box */}
      <rect x="234" y="44" width="194" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="331" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        11 × 64-bit Regs + 512 B Stack
      </text>
      <text x="244" y="80" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">r0</text>
      <text x="276" y="80" fontSize="9.2" fill="var(--text-secondary)">return value</text>
      <text x="244" y="96" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">r1–r5</text>
      <text x="276" y="96" fontSize="9.2" fill="var(--text-secondary)">ctx / helper args</text>
      <text x="244" y="112" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">r6–r9</text>
      <text x="276" y="112" fontSize="9.2" fill="var(--text-secondary)">callee-saved</text>
      <text x="244" y="128" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">r10</text>
      <text x="276" y="128" fontSize="9.2" fill="var(--text-secondary)">read-only frame ptr (512 B)</text>

      {/* Helpers & Maps */}
      <rect x="442" y="44" width="176" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="530" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        BPF Helpers &amp; Maps
      </text>
      <text x="530" y="81" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Whitelisted kernel APIs only:
      </text>
      <text x="530" y="97" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        bpf_ktime_get_ns()
      </text>
      <text x="530" y="112" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--teal)">
        bpf_map_lookup_elem()
      </text>
      <text x="530" y="130" textAnchor="middle" fontSize="9.1" fontWeight="650" fill="var(--text)">
        State lives in BPF Maps!
      </text>

      {/* Attach Hooks */}
      <rect x="632" y="44" width="164" height="102" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="714" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Event-Driven Hooks
      </text>
      <text x="714" y="82" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        tracepoint / tp_btf
      </text>
      <text x="714" y="98" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        fentry / fexit
      </text>
      <text x="714" y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        kprobe / uprobe
      </text>
      <text x="714" y="130" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        XDP / LSM / perf_event
      </text>

      {/* Bidirectional map arrow across boundary */}
      <line x1="176" y1="118" x2="232" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vmArrow)" markerStart="url(#vmArrow)" />
    </svg>
  );
}

function LivePatchingComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 268"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side instruction patching comparison of static_key NOP tracepoint, fentry trampoline CALL, kprobe int3 exception, and uprobe Ring 3 to Ring 0 XOL trap"
    >
      <defs>
        <marker id="patchArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="patchArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="patchArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="patchArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Row 1: static_key Tracepoint */}
      <rect x="8" y="8" width="804" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="20" y="28" fontSize="11" fontWeight="700" fill="var(--ok)">1. Tracepoint (static_key)</text>
      <text x="20" y="47" fontSize="9.2" fill="var(--text-muted)">Ring 0 · Stable ABI · ~15–25 ns</text>

      <rect x="202" y="18" width="144" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="274" y="33" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Disabled: 5B NOP</text>
      <text x="274" y="47" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Enabled: JMP trace</text>

      <line x1="346" y1="36" x2="386" y2="36" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#patchArrowOk)" />

      <rect x="388" y="18" width="196" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="486" y="33" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--ok)">Direct inline branch (0 traps)</text>
      <text x="486" y="47" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">tp_btf passes raw typed args</text>

      <line x1="584" y1="36" x2="622" y2="36" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#patchArrowOk)" />

      <rect x="624" y="18" width="176" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="712" y="33" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text)">JIT eBPF → Resume</text>
      <text x="712" y="47" textAnchor="middle" fontSize="9" fill="var(--ok)">0 context / ring switches</text>

      {/* Row 2: fentry / fexit Trampoline */}
      <rect x="8" y="74" width="804" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="20" y="94" fontSize="11" fontWeight="700" fill="var(--accent)">2. fentry / fexit Trampoline</text>
      <text x="20" y="113" fontSize="9.2" fill="var(--text-muted)">Ring 0 · Any func · ~15–30 ns</text>

      <rect x="202" y="84" width="144" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="274" y="99" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">-mfentry: 5B NOP</text>
      <text x="274" y="113" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">CALL bpf_trampoline</text>

      <line x1="346" y1="102" x2="386" y2="102" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#patchArrowAccent)" />

      <rect x="388" y="84" width="196" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="486" y="99" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--accent)">Saves ONLY active BTF regs</text>
      <text x="486" y="113" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">No #BP trap · No pt_regs copy</text>

      <line x1="584" y1="102" x2="622" y2="102" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#patchArrowAccent)" />

      <rect x="624" y="84" width="176" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="712" y="99" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text)">fentry → orig() → fexit</text>
      <text x="712" y="113" textAnchor="middle" fontSize="9" fill="var(--accent)">Direct native CALL/RET</text>

      {/* Row 3: kprobe (int3) */}
      <rect x="8" y="140" width="804" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="20" y="160" fontSize="11" fontWeight="700" fill="var(--warn)">3. kprobe (int3 Breakpoint)</text>
      <text x="20" y="179" fontSize="9.2" fill="var(--text-muted)">Ring 0 · Mid-func · ~300–600 ns</text>

      <rect x="202" y="150" width="144" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="274" y="165" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">Any insn byte →</text>
      <text x="274" y="179" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">0xCC (int3 trap)</text>

      <line x1="346" y1="168" x2="386" y2="168" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#patchArrowWarn)" />

      <rect x="388" y="150" width="196" height="36" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="486" y="165" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--warn)">#BP Exception + Full pt_regs</text>
      <text x="486" y="179" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Hash lookup → eBPF handler</text>

      <line x1="584" y1="168" x2="622" y2="168" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#patchArrowWarn)" />

      <rect x="624" y="150" width="176" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="712" y="165" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text)">Single-step orig insn</text>
      <text x="712" y="179" textAnchor="middle" fontSize="9" fill="var(--warn)">(ftrace optprobe if at entry)</text>

      {/* Row 4: uprobe (int3 + XOL) */}
      <rect x="8" y="206" width="804" height="56" rx="7" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="20" y="225" fontSize="11" fontWeight="700" fill="var(--danger)">4. uprobe (User int3 + XOL)</text>
      <text x="20" y="244" fontSize="9.2" fill="var(--text-muted)">Ring 3↔0 · ELF · ~1,200–2,500 ns</text>

      <rect x="202" y="216" width="144" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="274" y="231" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">COW text page →</text>
      <text x="274" y="245" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">0xCC in Ring 3</text>

      <line x1="346" y1="234" x2="386" y2="234" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#patchArrowDanger)" />

      <rect x="388" y="216" width="196" height="36" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="486" y="231" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--danger)">Ring 3 → Ring 0 #BP Trap</text>
      <text x="486" y="245" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Runs eBPF in kernel context</text>

      <line x1="584" y1="234" x2="622" y2="234" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#patchArrowDanger)" />

      <rect x="624" y="216" width="176" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="712" y="231" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--danger)">XOL VMA single-step</text>
      <text x="712" y="245" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">2nd Ring 0↔3 round-trip!</text>
    </svg>
  );
}

function EbpfPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 172"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="eBPF CO-RE compilation, BTF relocation, kernel Verifier static proof, JIT compilation, and trampoline execution pipeline"
    >
      <defs>
        <marker id="ebpfArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Stage 1: Build Host */}
      <rect x="10" y="12" width="166" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="93" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        1. Build Once (CI)
      </text>
      <text x="93" y="52" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        clang -target bpf -g
      </text>
      <text x="93" y="74" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Emits eBPF bytecode
      </text>
      <text x="93" y="90" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        + .BTF.ext field relocs
      </text>
      <rect x="24" y="110" width="138" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="93" y="132" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--accent)">
        No LLVM / headers in prod!
      </text>

      <line x1="176" y1="86" x2="206" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArrow)" />

      {/* Stage 2: libbpf CO-RE */}
      <rect x="208" y="12" width="176" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--teal)" />
      <text x="296" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        2. libbpf CO-RE Load
      </text>
      <text x="296" y="52" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        /sys/kernel/btf/vmlinux
      </text>
      <text x="296" y="74" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        Matches local kernel struct
      </text>
      <text x="296" y="90" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        layouts &amp; rewrites offsets
      </text>
      <rect x="222" y="110" width="148" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="296" y="132" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--teal)">
        bpf(BPF_PROG_LOAD)
      </text>

      <line x1="384" y1="86" x2="414" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArrow)" />

      {/* Stage 3: Kernel Verifier */}
      <rect x="416" y="12" width="192" height="148" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="512" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        3. In-Kernel Verifier
      </text>
      <text x="512" y="55" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        • DAG / bounded loop proof
      </text>
      <text x="512" y="73" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        • tnum &amp; [umin, umax] bounds
      </text>
      <text x="512" y="91" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        • NULL &amp; map-bounds checks
      </text>
      <text x="512" y="109" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        • Ref-leak &amp; Spectre v1 check
      </text>
      <rect x="430" y="122" width="164" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="512" y="139" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        Rejects unsafe code statically
      </text>

      <line x1="608" y1="86" x2="638" y2="86" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#ebpfArrow)" />

      {/* Stage 4: Native JIT & Trampoline */}
      <rect x="640" y="12" width="170" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="725" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        4. Native JIT + Hook
      </text>
      <text x="725" y="55" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        r0–r10 → native x86/ARM regs
      </text>
      <text x="725" y="73" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        BPF_TRAMPOLINE direct call
      </text>
      <text x="725" y="91" textAnchor="middle" fontSize="9.6" fill="var(--text)">
        Reads/writes Maps &amp; Ringbuf
      </text>
      <rect x="654" y="110" width="142" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="725" y="132" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        ~15–30 ns · &lt;1% overhead
      </text>
    </svg>
  );
}

function RingbufVsPerfArraySvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of legacy per-CPU PERF_EVENT_ARRAY versus modern shared zero-copy BPF_MAP_TYPE_RINGBUF"
    >
      {/* Left: Legacy PERF_EVENT_ARRAY */}
      <rect x="10" y="10" width="388" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="204" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Legacy: PERF_EVENT_ARRAY (Per-CPU Rings)
      </text>

      <rect x="26" y="44" width="106" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="79" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">CPU 0 Buffer</text>
      <rect x="151" y="44" width="106" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="204" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">CPU 1 Buffer</text>
      <rect x="276" y="44" width="106" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="329" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">CPU N Buffer</text>

      <rect x="26" y="88" width="356" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="204" y="106" textAnchor="middle" fontSize="9.6" fontWeight="650" fill="var(--warn)">
        1. Build struct in temp stack/map → 2. Copy into perf ring
      </text>
      <text x="204" y="122" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Extra memory copy + 512 B stack pressure!
      </text>

      <text x="204" y="153" textAnchor="middle" fontSize="9.4" fill="var(--danger)">
        ✗ Cross-CPU events arrive OUT OF ORDER (must sort in userspace)
      </text>
      <text x="204" y="171" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        ✗ Idle CPUs waste allocated ring memory while busy CPUs drop
      </text>

      {/* Right: Modern BPF_MAP_TYPE_RINGBUF */}
      <rect x="422" y="10" width="388" height="182" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="616" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Modern (Linux 5.8+): BPF_MAP_TYPE_RINGBUF
      </text>

      <rect x="438" y="44" width="356" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="616" y="64" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Single Shared MPSC mmap’d Ring (CPU 0..N → 1 Reader)
      </text>

      <rect x="438" y="88" width="356" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="616" y="106" textAnchor="middle" fontSize="9.5" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
        bpf_ringbuf_reserve() → direct write → submit/discard()
      </text>
      <text x="616" y="122" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Zero extra copy + Verifier proves zero leaked reservations!
      </text>

      <text x="616" y="153" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--ok)">
        ✓ Strict global timestamp ordering across all CPUs
      </text>
      <text x="616" y="171" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        ✓ Shared pool absorbs per-core bursts &amp; supports variable record sizes
      </text>
    </svg>
  );
}

export const ebpfAndDynamicTracingTopic: Topic = {
  id: 'ebpf-and-dynamic-tracing',
  number: '11.2',
  title: 'Dynamic Tracing & eBPF Internals',
  summary:
    'Understand the eBPF virtual machine, compare static tracepoints, fentry/fexit trampolines, kprobes, and uprobes at the instruction level, dissect the Verifier (tnum & null safety), JIT, BTF/CO-RE, and BPF_MAP_TYPE_RINGBUF, then walk line-by-line through a real CO-RE tracer.',
  status: 'ready',
  sections: [
    {
      id: 'kernel-instrumentation-mechanisms',
      number: '11.2.1',
      title: 'The eBPF VM & Kernel Hooks: Tracepoints, fentry, kprobes & uprobes',
      depth: 'mechanism',
      summary:
        'Why eBPF resolves the strace-vs-kernel-module trilemma, how Linux dynamically patches live instructions without rebooting, and how to budget tracing CPU overhead.',
      prerequisites: ['Chapter 1 (Privilege Rings & Traps)', 'Chapter 7 (Interrupts & Exceptions)'],
      terms: ['eBPF VM', 'BTF', 'ftrace', 'tracepoint', 'tp_btf', 'jump label', 'fentry', 'fexit', 'BPF_TRAMPOLINE', 'kprobe', 'int3', 'uprobe', 'XOL', 'USDT'],
      slides: [
        {
          id: 'why-ebpf-tracing-trilemma',
          title: 'Why eBPF? The Tracing Trilemma & the eBPF Virtual Machine',
          subtitle: 'Before eBPF, engineers chose between 100× slower userspace traps (strace) or panic-prone kernel modules.',
          tag: 'Foundation',
          fragments: 2,
          takeaway: 'eBPF runs statically verified, JIT-compiled programs inside Ring 0 with strict register/stack/helper sandboxing — achieving native speed with zero crash risk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      1. strace / ptrace (Too Slow)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Halts target thread via <code>SIGTRAP</code> twice per syscall → 10×–100× slowdown. Safe, but
                      unusable on hot production workloads.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      2. Kernel Module (.ko) (Too Risky)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Native Ring 0 speed, but one NULL dereference or infinite loop panics the entire machine — and
                      breaks across kernel versions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.5rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      3. eBPF VM (Fast AND Safe!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Event-driven Ring 0 bytecode proven safe at load time by the Verifier, then JIT-compiled to
                      native machine code (~15–30 ns).
                    </p>
                  </div>
                </Fragment>
              </div>

              <EbpfVmOverviewSvg />

              <div className="panel-box" style={{ padding: '0.45rem 0.8rem', borderLeft: '4px solid var(--teal)' }}>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--teal)' }}>Essential Kernel &amp; Hook Building Blocks Used Next:</strong>{' '}
                  <strong>BTF (BPF Type Format)</strong> embeds compact kernel struct &amp; function type metadata at{' '}
                  <code>/sys/kernel/btf/vmlinux</code>. <strong>ftrace</strong> is Linux’s built-in function tracer
                  that places a 5-byte compiler-emitted <code>NOP</code> at every kernel function prologue (
                  <code>-mfentry</code> / <code>-pg</code>) so hooks can be patched live!{' '}
                  <strong>XDP (eXpress Data Path)</strong> runs eBPF directly in the NIC driver before packet socket
                  buffer allocation; <strong>LSM (Linux Security Module)</strong> hooks enforce access control inside
                  security-sensitive syscalls.
                </div>
              </div>
            </div>
          ),
          terms: ['eBPF VM', 'tracing trilemma', 'ptrace', 'BTF', 'ftrace', 'BPF Helpers', 'BPF Maps'],
          notes: (
            <>
              <p>
                Originally created in 1992 as <em>classic BPF (cBPF)</em> for filtering network packets in{' '}
                <code>tcpdump</code>, <strong>extended BPF (eBPF)</strong> (introduced in Linux 3.18+ by Alexei
                Starovoitov and Daniel Borkmann) generalized the instruction set to a 64-bit 11-register RISC
                virtual machine that maps 1:1 onto modern x86-64 and ARM64 CPU registers.
              </p>
              <p>
                Because every eBPF program has only a <strong>512-byte stack</strong> and cannot allocate heap
                memory directly, persistent state (like per-thread timestamps or latency histograms) lives in{' '}
                <strong>BPF Maps</strong>, and kernel interactions happen strictly through whitelisted{' '}
                <strong>BPF Helpers</strong> (and modern BTF-typed <code>kfuncs</code>).
              </p>
            </>
          ),
        },
        {
          id: 'four-tracing-hooks',
          title: 'Four Linux Tracing Hooks: Patching Mechanism, ABI & Overhead',
          subtitle: 'Step through how each hook intercepts live execution — from zero-cost NOP tracepoints to userspace trap breakpoints.',
          tag: 'Mechanism Comparison',
          fragments: 3,
          takeaway: 'Prefer static tracepoints (tp_btf) first for ABI stability, fentry/fexit second for ~10× faster dynamic kernel tracing, kprobes only for mid-function offsets, and uprobes sparingly on cold paths.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    1. Static Tracepoints (tracepoint / tp_btf)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Mechanism:</strong> Maintainer-placed hook (e.g., <code>sched:sched_switch</code>, <code>block:block_rq_issue</code>). Disabled = 5-byte <code>NOP</code>; enabled via <code>static_key</code> (kernel jump-label binary patching).</li>
                    <li><strong>ABI:</strong> <strong>Stable</strong> across kernel versions — safe for long-lived fleet agents.</li>
                    <li><strong>Cost:</strong> ~0 ns disabled; ~15–25 ns via <code>tp_btf</code> (BTF-typed raw kernel args).</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. fentry / fexit (BPF Trampoline, Linux 5.5+)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Mechanism:</strong> Replaces the 5-byte <code>ftrace</code> prologue <code>NOP</code> at any kernel function entry with a direct <code>CALL</code> to a JIT-compiled <code>BPF_TRAMPOLINE</code>.</li>
                    <li><strong>ABI:</strong> Unstable (internal kernel functions), but reads BTF-typed args &amp; return value directly from registers (no full <code>pt_regs</code> register-snapshot marshal!).</li>
                    <li><strong>Cost:</strong> <strong>~15–30 ns</strong> — ~10× faster than classic <code>int3</code> kprobes!</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. kprobes / kretprobes (Dynamic Kernel Probes)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Mechanism:</strong> Can attach to <em>any</em> instruction offset (not just function entry) by patching in x86-64 <code>int3</code> (<code>0xCC</code>) software breakpoint → <code>#BP</code> exception handler → single-step original insn (or jump-optimized <code>optprobe</code> at entry).</li>
                    <li><strong>ABI:</strong> Unstable; compiler-inlined functions vanish from symbols.</li>
                    <li><strong>Cost:</strong> ~60–90 ns (ftrace-backed) or <strong>~300–600 ns</strong> (<code>int3</code> trap).</li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    4. uprobes / uretprobes (Userspace Dynamic Probes)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <li><strong>Mechanism:</strong> Kernel <strong>COW (Copy-on-Write)</strong>-patches target binary’s shared page-cache text privately with <code>int3</code>; hitting it traps Ring 3 → Ring 0, runs eBPF, single-steps original instruction in an <strong>XOL</strong> (Execute-Out-of-Line) <strong>VMA (Virtual Memory Area)</strong>, and returns Ring 0 → Ring 3!</li>
                    <li><strong>ABI:</strong> Tracks ELF symbols (e.g., <code>libssl.so:SSL_write</code>, Go/C++ funcs).</li>
                    <li><strong>Cost:</strong> <strong>~1,200–2,500 ns</strong> per hit — catastrophic on hot loops like <code>malloc()</code>!</li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['static_key', 'tp_btf', 'BPF_TRAMPOLINE', 'int3', 'pt_regs', 'ftrace optprobe', 'XOL', 'uretprobe', 'USDT'],
          notes: (
            <>
              <p>
                Notice why <code>fentry</code>/<code>fexit</code> (introduced in Linux 5.5) completely transformed
                high-frequency kernel tracing compared to legacy <code>kprobe</code>/<code>kretprobe</code>:
              </p>
              <ul>
                <li>
                  A classic <code>int3</code> kprobe triggers a full CPU software-breakpoint exception (
                  <code>#BP</code>), pushes an entire <code>struct pt_regs</code> CPU register snapshot, dispatches
                  through a hash table of active kprobes, runs the handler, and single-steps the original instruction.
                </li>
                <li>
                  An <code>fentry</code>/<code>fexit</code> trampoline overwrites the compiler-emitted 5-byte{' '}
                  <code>ftrace</code> prologue NOP (<code>-mfentry</code> / <code>-pg</code>) with a single
                  direct <code>CALL bpf_trampoline</code> instruction. The trampoline saves only the active
                  argument registers (known via kernel <strong>BTF</strong>), calls the JIT’d eBPF program
                  directly, invokes the original function, and runs <code>fexit</code> with both input arguments{' '}
                  <em>and</em> return value still on the stack — zero traps, zero hash lookup!
                </li>
              </ul>
              <Callout kind="pitfall" title="The uprobe Production Footgun (and USDT Probes)">
                Because every <code>uprobe</code> hit crosses the Ring 3 ↔ Ring 0 boundary <em>twice</em> (once
                for the <code>int3</code> trap, and again after the single-step trap on the XOL VMA — though
                Linux 6.10+ added <code>uretprobe</code> syscall/trampoline optimizations for returns), attaching
                a uprobe to a 5M calls/sec function like <code>malloc()</code> or <code>pthread_mutex_lock()</code>{' '}
                can burn multiple CPU cores in pure trap overhead. Use <strong>USDT</strong> (<em>User-level
                Statically Defined Tracing</em>) probes compiled into databases/runtimes on infrequent events (TLS
                handshakes, DB queries, GC cycles) or statistical sampling instead.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'BPF Performance Tools: Linux System and Application Observability',
              authors: 'Brendan Gregg',
              venue: 'Addison-Wesley',
              year: 2019,
            },
            {
              label: 'BPF Trampoline (fentry/fexit) Implementation in Linux 5.5',
              authors: 'Alexei Starovoitov',
              venue: 'Linux Kernel Mailing List / kernel/bpf/trampoline.c',
              year: 2019,
            },
          ],
        },
        {
          id: 'live-instruction-patching-svg',
          title: 'How Linux Patches Live Code: NOP → CALL vs. int3 vs. XOL',
          subtitle: 'Visualize the exact CPU instructions, register saves, and Ring 3/0 boundary crossings executed on every hook hit.',
          tag: 'Instruction Mechanics',
          takeaway: 'Tracepoints and fentry stay entirely inside Ring 0 with direct JMP/CALL instructions (~20 ns), whereas kprobes raise #BP exceptions and uprobes pay double Ring 3↔0 crossings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LivePatchingComparisonSvg />
              <div className="panel-box" style={{ padding: '0.5rem 0.85rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Atomic Live-Patching Safety (<code>text_poke_bp</code>) &amp; Uprobe COW/VMA:</strong>{' '}
                  On SMP x86-64 machines, Linux cannot blindly overwrite 5 bytes while other CPUs fetch that cache line!
                  The kernel patches byte 0 with <code>0xCC</code> (<code>int3</code>), sends an IPI (Inter-Processor
                  Interrupt) serializing all cores, writes bytes 1–4, sends another IPI, and finally replaces byte 0
                  with the <code>JMP</code>/<code>CALL</code> opcode — zero torn instructions! For <code>uprobe</code>,
                  the kernel uses <strong>COW (Copy-on-Write)</strong> to clone the shared text page before writing{' '}
                  <code>0xCC</code> and allocates a per-process <strong>XOL VMA (Virtual Memory Area)</strong> to
                  single-step the displaced instruction safely.
                </div>
              </div>
            </div>
          ),
          terms: ['text_poke_bp', 'static_key', 'BPF_TRAMPOLINE', 'int3', 'XOL VMA', 'Ring 3 to Ring 0'],
          notes: (
            <p>
              Seeing the four instruction paths stacked vertically makes the 80× cost gap obvious: a direct{' '}
              <code>CALL bpf_trampoline</code> inside Ring 0 behaves like a normal C function call predicted by
              the CPU’s return-stack buffer, whereas a <code>uprobe</code> must take a hardware exception across
              privilege rings (with KPTI page-table switches when active!), look up the probe by inode+offset,
              run the eBPF program, return to userspace into a dedicated Execute-Out-of-Line (<code>XOL</code>){' '}
              virtual memory area to single-step the displaced instruction, trap back into Ring 0 to clear the
              single-step flag, and finally return to the next userspace instruction!
            </p>
          ),
        },
        {
          id: 'probe-overhead-chart',
          title: 'Per-Invocation Probe Cost Across Linux Tracing Mechanisms',
          subtitle: 'Approximate single-event overhead on modern x86-64 (excluding eBPF map work inside the callback).',
          tag: 'Cost Model',
          takeaway: 'A direct BPF_TRAMPOLINE fentry call (~20 ns) is ~20× faster than an int3 kprobe (~450 ns) and ~80× faster than a userspace uprobe (~1,800 ns).',
          visual: (
            <MetricChart
              title="Typical Per-Event Probe Invocation Overhead (x86-64, nanoseconds)"
              defaultScale="log"
              items={[
                { label: 'Disabled Tracepoint (NOP)', sublabel: '5-byte jump-label NOP', value: 0.5, displayValue: '~0 ns', tone: 'ok' },
                { label: 'Enabled tp_btf / fentry', sublabel: 'Direct BPF_TRAMPOLINE call', value: 22, displayValue: '~15–30 ns', tone: 'ok' },
                { label: 'ftrace-backed kprobe', sublabel: 'Optimized function-entry hook', value: 75, displayValue: '~60–90 ns', tone: 'accent' },
                { label: 'int3 trap kprobe', sublabel: 'Mid-function #BP exception + single-step', value: 450, displayValue: '~300–600 ns', tone: 'warn' },
                { label: 'uprobe (userspace)', sublabel: 'Ring 3→0 #BP + XOL single-step + Ring 0→3', value: 1800, displayValue: '~1.2–2.5 µs', tone: 'danger' },
              ]}
              footnote="Order-of-magnitude x86-64 numbers (with KPTI/Spectre mitigations active, uprobe trap overhead increases further). Always multiply per-event cost by event frequency (e.g., 1M events/s × 20 ns = 2% of 1 core; 1M events/s × 1,800 ns = 1.8 entire cores!)."
            />
          ),
          terms: ['probe overhead', 'event frequency budget', 'BPF_TRAMPOLINE', 'uprobe cost'],
          notes: (
            <>
              <p>
                Notice the 80× per-event cost gap on the log₁₀ chart above: a disabled jump-label tracepoint is a
                5-byte <code>NOP</code> (~0 ns), an enabled <code>tp_btf</code> / <code>fentry</code> direct{' '}
                <code>BPF_TRAMPOLINE</code> call costs just ~15–30 ns, an ftrace-backed <code>kprobe</code> at
                function entry adds ~60–90 ns, a mid-function <code>int3</code> trap jumps to ~300–600 ns (full{' '}
                <code>#BP</code> exception + single-step), and a userspace <code>uprobe</code> leaps to ~1,200–2,500 ns
                due to two Ring 3↔0 crossings (which widen further when KPTI page-table isolation is active).
              </p>
              <p>
                Staff engineers always compute the <strong>tracing CPU budget</strong> before attaching a probe in
                production: <code>CPU_cores = event_rate × per_event_cost</code>. Tracing <code>sched_switch</code>{' '}
                at 200k switches/sec with <code>tp_btf</code> (~25 ns) costs just <code>5 ms/sec</code> (0.5% of a
                single core). Tracing <code>malloc()</code> at 2M calls/sec with a <code>uprobe</code> (~1.8 µs)
                burns <code>3.6 full CPU cores</code> and destroys tail latency!
              </p>
            </>
          ),
        },
        {
          id: 'tracing-hooks-budget-check',
          title: 'Retrieval Check: Computing Tracing CPU Budget & Picking the Right Hook',
          subtitle: 'Apply CPU_cores = event_rate × per_event_cost before attaching a probe to a production host.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer wants to diagnose latency on a busy production C++ server handling two events: (1) malloc() at 2,000,000 calls/sec in userspace, and (2) vfs_read() at 500,000 calls/sec in the kernel."
              prompt="What is the approximate CPU overhead of attaching a uprobe (~1.8 µs/hit) to malloc() vs. an fentry (~20 ns/hit) to vfs_read() — and what should the engineer do?"
              options={[
                {
                  id: 'a',
                  label: 'uprobe on malloc() burns ~3.6 full CPU cores (catastrophic!) while fentry on vfs_read() costs only ~1% of 1 core (10 ms/s) → use fentry for vfs_read and statistical sampling (or jemalloc prof) for malloc',
                  detail: '2M/s × 1.8 µs = 3.6 s/s (3.6 cores); 500k/s × 20 ns = 0.01 s/s (1% of 1 core)',
                },
                {
                  id: 'b',
                  label: 'Both probes cost <1% CPU because eBPF is JIT-compiled to native machine code',
                  detail: 'JIT compilation eliminates Ring 3↔0 uprobe trap overhead',
                },
                {
                  id: 'c',
                  label: 'Attach a mid-function int3 kprobe to malloc() so it stays inside Ring 0 without Ring 3 transitions',
                  detail: 'kprobes can instrument userspace heap allocators directly',
                },
                {
                  id: 'd',
                  label: 'Run strace -f -T on the C++ server instead since it avoids loading eBPF programs',
                  detail: 'ptrace syscall tracing has lower overhead than eBPF fentry',
                },
              ]}
              correctId="a"
              explanation="Always multiply event_rate × per_event_cost! For malloc() at 2,000,000 calls/sec, a userspace uprobe (~1.8 µs per Ring 3→0 #BP + XOL single-step round trip) burns 2×10⁶ × 1.8×10⁻⁶ = 3.6 entire CPU cores in pure trap overhead — destroying production SLOs! By contrast, an fentry BPF trampoline on vfs_read() at 500,000 calls/sec costs 5×10⁵ × 20×10⁻⁹ = 0.01 cores (just 1% of a single core). For high-frequency allocations, use statistical allocator sampling (e.g., jemalloc/tcmalloc heap profiling) or perf sampling instead of uprobes."
            />
          ),
          terms: ['tracing CPU budget', 'uprobe overhead', 'fentry overhead', 'event rate'],
          notes: (
            <>
              <p>
                This quick back-of-the-envelope multiplication (<code>event_rate × per_event_cost</code>) prevents
                one of the most common production observability self-owns: crashing a live service by attaching a
                userspace <code>uprobe</code> to a multi-million-calls/sec allocator or mutex function:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> <code>2,000,000/s × 1.8 µs = 3.6 s/s</code> (3.6 full CPU cores
                  wasted on Ring 3↔0 traps + XOL stepping), whereas <code>500,000/s × 20 ns = 0.01 s/s</code> (1% of
                  one core) via direct <code>fentry</code> trampoline.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> JIT speeds up the eBPF body, not the hardware{' '}
                  <code>uprobe</code> trap round-trip; <code>kprobes</code> only attach to kernel-space text, never
                  userspace <code>malloc()</code>; and <code>strace</code> halts the thread twice per syscall via{' '}
                  <code>SIGTRAP</code>, making it orders of magnitude slower than <code>fentry</code>.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'ebpf-core-verifier-jit-ringbuf',
      number: '11.2.2',
      title: 'eBPF Verifier, BTF/CO-RE, Zero-Copy Ringbuf & Code Walkthrough',
      depth: 'internals',
      summary:
        'Understand the full CO-RE, Verifier (tnum & pointer-type refinement), JIT, and BPF_MAP_TYPE_RINGBUF architecture first — then step line-by-line through a real production libbpf CO-RE fentry/fexit tracer.',
      prerequisites: ['Section 11.2.1 (eBPF VM, Tracepoints, fentry & kprobes)', 'Chapter 6 (VFS & inodes)'],
      terms: ['eBPF Verifier', 'tnum', 'PTR_TO_MAP_VALUE_OR_NULL', 'BPF_MAP_TYPE_RINGBUF', 'PERF_EVENT_ARRAY', 'BTF', 'CO-RE', 'vmlinux.h', 'eBPF JIT', 'libbpf', 'CAP_BPF'],
      slides: [
        {
          id: 'verifier-jit-btf-architecture',
          title: 'The eBPF Pipeline: BTF/CO-RE, Verifier Safety Proofs & Native JIT',
          subtitle: 'How Linux lets operator-supplied bytecode run directly in Ring 0 without kernel panics, LLVM in prod, or kernel-header hell.',
          tag: 'Kernel Internals',
          fragments: 1,
          takeaway: 'CO-RE relocates struct offsets via kernel BTF, the Verifier statically proves termination & memory safety with pointer types + tnum bitmasks, and the JIT compiles to native speed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <EbpfPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      4-Line Packet-Bounds Verifier Trace: tnum &amp; [umin, umax]
                    </div>
                    <table className="cmp-table" style={{ fontSize: '0.69rem', marginBottom: '0.35rem' }}>
                      <thead>
                        <tr>
                          <th>C / eBPF Step</th>
                          <th>Verifier Abstract State</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="mono">1. void *p = (void *)(long)ctx-&gt;data;</td>
                          <td className="mono">p: PTR_TO_PACKET, off=0, range=0</td>
                        </tr>
                        <tr>
                          <td className="mono">2. u64 off = (raw &amp; 0x3) | 0x4;</td>
                          <td className="mono">tnum(val=4, mask=3)=0b01xx, [4, 7]</td>
                        </tr>
                        <tr>
                          <td className="mono">3. if (p + off + 14 &gt; data_end) return;</td>
                          <td className="mono">Fall-through proves pkt_range ≥ off + 14</td>
                        </tr>
                        <tr>
                          <td className="mono">4. u8 proto = *(u8 *)(p + off + 9);</td>
                          <td className="mono">off+9 ∈ [13, 16] &lt; off+14 → Safe + Spectre mask</td>
                        </tr>
                      </tbody>
                    </table>
                    <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      Verifier checks a <strong>DAG (Directed Acyclic Graph)</strong> for termination, tracks bits with{' '}
                      <strong><code>tnum</code> (tristate number)</strong> (<code>0</code>, <code>1</code>, or{' '}
                      <code>unknown</code>) alongside <code>[smin,smax]</code> / <code>[umin,umax]</code> bounds,
                      refines <code>PTR_TO_MAP_VALUE_OR_NULL</code> on <code>if (!p)</code>, and injects{' '}
                      <strong>Spectre v1</strong> pointer-arithmetic masks!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.25rem' }}>
                      BTF + CO-RE (Compile Once – Run Everywhere) &amp; JIT
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Replaces legacy BCC</strong> (BPF Compiler Collection, which shipped a 100+ MiB Clang/LLVM compiler + <code>linux-headers</code> onto every prod host!).</li>
                      <li><strong>Compact BTF:</strong> <code>/sys/kernel/btf/vmlinux</code> (~4–6 MiB vs. hundreds of MiB for <strong>DWARF</strong> debug tables — Debugging With Attributed Record Formats). <code>libbpf</code> rewrites struct field offsets from <code>.BTF.ext</code> at load time.</li>
                      <li><strong>Native JIT:</strong> Maps eBPF regs <code>r0–r10</code> 1:1 onto native x86-64/ARM64 regs.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['tnum', 'abstract interpretation', 'PTR_TO_MAP_VALUE_OR_NULL', 'Spectre v1 mitigation', 'BTF', 'CO-RE', 'BCC', 'libbpf', 'CAP_BPF', 'CAP_PERFMON'],
          notes: (
            <>
              <p>
                Walk step-by-step through the 4-line packet-bounds Verifier trace on the left panel:
              </p>
              <ol>
                <li>
                  <strong>Line 1 (<code>p = ctx-&gt;data</code>):</strong> The Verifier types <code>p</code> as{' '}
                  <code>PTR_TO_PACKET</code> with <code>off=0, range=0</code> — meaning 0 packet bytes are proven
                  readable yet, so dereferencing <code>*p</code> here would be rejected.
                </li>
                <li>
                  <strong>Line 2 (<code>off = (raw &amp; 0x3) | 0x4</code>):</strong> Bitwise masking and ORing yields{' '}
                  <code>tnum(val=4, mask=3)</code> (<code>0b01xx</code>: bit 2 is known <code>1</code>, bits 0–1 are
                  unknown), tightening the unsigned interval to <code>[umin=4, umax=7]</code>.
                </li>
                <li>
                  <strong>Line 3 (<code>if (p + off + 14 &gt; data_end) return;</code>):</strong> Along the
                  fall-through branch, the Verifier proves <code>pkt_range &gt;= off + 14</code> bytes from{' '}
                  <code>ctx-&gt;data</code>.
                </li>
                <li>
                  <strong>Line 4 (<code>*(u8 *)(p + off + 9)</code>):</strong> Because <code>off + 9 ∈ [13, 16]</code>{' '}
                  is strictly less than the proven <code>off + 14</code> bound, the Verifier allows the load and emits a
                  Spectre v1 speculative pointer-masking sequence before JIT compilation.
                </li>
              </ol>
              <p>
                Before BTF and CO-RE (2019–2020), tools built on legacy <strong>BCC (BPF Compiler Collection)</strong>{' '}
                had to ship an entire embedded Clang/LLVM compiler (~100+ MiB) onto every production server and
                require matching <code>linux-headers</code> packages just to compile a 40-line tracer at runtime —
                consuming hundreds of megabytes of RAM and spiking CPU on agent startup.
              </p>
              <p>
                With <strong>CO-RE</strong>, you compile once in CI into a ~200 KiB static binary (using{' '}
                <code>libbpf</code>, <code>aya</code> in Rust, or <code>cilium/ebpf</code> in Go). At startup on
                a production host, the loader reads <code>/sys/kernel/btf/vmlinux</code>, reconciles any struct
                field shifts between your build kernel and the host kernel, patches the eBPF bytecode offsets in
                milliseconds, and submits it to <code>bpf(BPF_PROG_LOAD)</code>.
              </p>
              <Callout kind="production" title="Least-Privilege eBPF Security: CAP_BPF, unprivileged_bpf_disabled & Lockdown">
                Never grant full root or <code>CAP_SYS_ADMIN</code> to observability DaemonSets! Since Linux 5.8,
                split capabilities enforce least privilege:
                <ul>
                  <li>
                    <strong><code>CAP_BPF</code> + <code>CAP_PERFMON</code>:</strong> grants permission to load
                    tracing eBPF programs, create maps, and attach perf/fentry/tracepoint hooks without full
                    <code>CAP_SYS_ADMIN</code> (add <code>CAP_NET_ADMIN</code> only for XDP/tc networking agents).
                  </li>
                  <li>
                    <strong><code>kernel.unprivileged_bpf_disabled = 1</code>:</strong> enabled by default on
                    modern distributions to prevent unprivileged users from abusing Verifier bugs or Spectre
                    speculative side channels via eBPF.
                  </li>
                  <li>
                    <strong>Kernel Lockdown Mode (<code>confidentiality</code>):</strong> blocks arbitrary kernel
                    memory reading helpers (e.g., <code>bpf_probe_read_kernel</code>) on hardened Secure Boot hosts
                    so even privileged agents cannot exfiltrate kernel cryptographic keys from RAM.
                  </li>
                </ul>
              </Callout>
              <Callout kind="production" title="Real-World Application: Fleet Continuous Profiling & eBPF LSM Security">
                <ul>
                  <li>
                    <strong>Always-On Continuous Profiling (Parca, Pyroscope, OpenTelemetry eBPF Profiler):</strong>{' '}
                    Attaches a DaemonSet eBPF program to <code>perf_event</code> timers across the node, unwinding
                    C/C++/Rust/Go/JVM/Python stacks in-kernel (via frame pointers or ELF <code>.eh_frame</code>{' '}
                    unwinding tables loaded into eBPF maps) at ~19–99 Hz for &lt;1% CPU.
                  </li>
                  <li>
                    <strong>Runtime Security Enforcement (Cilium Tetragon, Falco):</strong> Hooks{' '}
                    <strong>eBPF LSM</strong> (Linux Security Modules, <code>BPF_PROG_TYPE_LSM</code>, Linux 5.7+)
                    on hooks like <code>bprm_check_security</code> (binary execution), <code>file_open</code>, and{' '}
                    <code>socket_connect</code> — synchronously returning <code>-EPERM</code> or issuing{' '}
                    <code>SIGKILL</code> before an unauthorized syscall completes (eliminating TOCTOU races!).
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'BPF CO-RE (Compile Once – Run Everywhere)',
              authors: 'Andrii Nakryiko',
              venue: 'Linux Plumbers Conference / Facebook Engineering',
              year: 2020,
            },
            {
              label: 'Sound, Precise, and Fast Abstract Interpretation with Tristate Numbers (tnum)',
              authors: 'Harishankar Vishwanathan, Matan Shachnai, Srinivas Narayana, Santosh Nagarakatte',
              venue: 'CGO',
              year: 2022,
              note: 'Formal verification of the Linux eBPF Verifier’s tnum abstract domain.',
            },
          ],
        },
        {
          id: 'ebpf-maps-and-ringbuf',
          title: 'Data Transport: BPF Maps & Zero-Copy RINGBUF vs. PERF_EVENT_ARRAY',
          subtitle: 'How eBPF programs store per-thread state in Ring 0 and stream outliers cleanly to userspace without copies or reordering.',
          tag: 'Data Transport',
          fragments: 1,
          takeaway: 'Aggregate high-frequency stats inside PERCPU_ARRAY/HASH maps; stream rare outliers through BPF_MAP_TYPE_RINGBUF for strict cross-CPU ordering and zero extra copies.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <RingbufVsPerfArraySvg />
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                <strong>MPSC</strong> = Multi-Producer Single-Consumer (all CPU cores write concurrently; one userspace reader consumes in global timestamp order).
              </div>
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      BPF_MAP_TYPE_HASH
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      In-kernel key-value store (e.g., <code>tid → entry_ts</code> across <code>fentry</code> →{' '}
                      <code>fexit</code>). Lookup returns <code>PTR_TO_MAP_VALUE_OR_NULL</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.2rem' }}>
                      BPF_MAP_TYPE_PERCPU_ARRAY
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      One cache-line-isolated slot per CPU — <strong>zero lock or atomic contention!</strong> Ideal
                      for in-kernel log₂ latency histograms (millions of events/s).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.2rem' }}>
                      BPF_MAP_TYPE_RINGBUF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      Zero-copy ordered event stream to userspace. Every <code>bpf_ringbuf_reserve()</code> MUST pair
                      with <code>submit()</code> or <code>discard()</code> on all paths!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['BPF_MAP_TYPE_HASH', 'BPF_MAP_TYPE_PERCPU_ARRAY', 'BPF_MAP_TYPE_RINGBUF', 'PERF_EVENT_ARRAY', 'zero-copy ring buffer'],
          notes: (
            <>
              <p>
                Walk through <code>RingbufVsPerfArraySvg</code> and the three BPF Map types above before reading the
                complete 46-line C program on the next slide:
              </p>
              <ul>
                <li>
                  <strong>Why <code>BPF_MAP_TYPE_RINGBUF</code> (Linux 5.8+) beats legacy <code>PERF_EVENT_ARRAY</code>:</strong>{' '}
                  <code>PERF_EVENT_ARRAY</code> allocates isolated per-CPU ring buffers — forcing eBPF programs to build
                  structs on the cramped 512 B stack and copy them into the perf ring, wasting memory on idle cores,
                  and delivering cross-CPU events <em>out of order</em>. <code>RINGBUF</code> uses a single shared{' '}
                  <strong>MPSC</strong> (Multi-Producer Single-Consumer) <code>mmap</code>’d ring: all CPUs reserve
                  variable-sized slots directly in shared memory via <code>bpf_ringbuf_reserve()</code>, write in
                  place (zero extra copy), and call <code>submit()</code>/<code>discard()</code> with strict global
                  timestamp ordering (verified leak-free by the Verifier!).
                </li>
                <li>
                  <strong><code>BPF_MAP_TYPE_HASH</code>:</strong> stores mutable per-thread/per-request state across
                  hooks (e.g., <code>tid → entry_ts</code> between <code>fentry</code> and <code>fexit</code>); lookups
                  return <code>PTR_TO_MAP_VALUE_OR_NULL</code> so the Verifier enforces a NULL check.
                </li>
                <li>
                  <strong><code>BPF_MAP_TYPE_PERCPU_ARRAY</code>:</strong> gives each core its own cache-line-isolated
                  array slot, eliminating lock/atomic contention for millions-per-second log₂ latency histograms.
                </li>
              </ul>
              <Callout kind="invariant" title="Filter & Aggregate In-Kernel — Stream Only Outliers">
                The golden rule of production eBPF telemetry: never push 1,000,000 raw events/sec across the
                kernel-to-userspace boundary! Compute latency deltas in-kernel, fold every call into a lock-free{' '}
                <code>BPF_MAP_TYPE_PERCPU_ARRAY</code> log₂ histogram, and reserve <code>BPF_MAP_TYPE_RINGBUF</code>{' '}
                records strictly for slow outliers (e.g., <code>delta &gt; 5 ms</code>) or security alerts.
              </Callout>
            </>
          ),
        },
        {
          id: 'ebpf-core-walkthrough',
          title: 'Code Walkthrough: Production eBPF CO-RE fentry/fexit Slow-Read Tracer',
          subtitle: 'Now put it all together — click highlighted lines or step through CO-RE relocations, Verifier null-checks, and zero-copy Ringbuf.',
          tag: 'Code Walkthrough',
          takeaway: 'Filter in-kernel, aggregate in maps, and stream only outliers through BPF_MAP_TYPE_RINGBUF to keep production tracing under 1% CPU.',
          visual: (
            <CodeWalkthrough
              title="vfs_slow_read.bpf.c (libbpf CO-RE + fentry/fexit + Ringbuf)"
              filename="vfs_slow_read.bpf.c"
              language="c"
              code={EBPF_CORE_CODE}
              steps={[
                {
                  title: 'vmlinux.h & CO-RE headers',
                  tag: 'BTF / CO-RE',
                  lines: [1, 2, 3, 4],
                  explanation:
                    'vmlinux.h is auto-generated from /sys/kernel/btf/vmlinux and contains every kernel struct definition. Compiling with clang -target bpf -g records symbolic field-access relocations in .BTF.ext so libbpf can adapt offsets to any target kernel version.',
                },
                {
                  title: 'In-kernel Hash Map & Shared Ring Buffer',
                  tag: 'BPF Maps',
                  lines: [6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18],
                  explanation:
                    'start_ts stores per-TID entry timestamps across fentry → fexit. events is a BPF_MAP_TYPE_RINGBUF (Linux 5.8+): a single shared mmap’d ring across all CPUs that preserves strict event ordering and eliminates the extra buffer copy required by legacy PERF_EVENT_ARRAY.',
                },
                {
                  title: 'fentry/vfs_read: Zero-Trap Entry Capture',
                  tag: 'BPF Trampoline',
                  lines: [20, 21, 22, 23, 24, 25, 26, 27],
                  explanation:
                    'BPF_PROG() unpacks BTF-typed kernel arguments directly from the trampoline context without pt_regs wrappers. Storing bpf_ktime_get_ns() keyed by thread ID (lower 32 bits of pid_tgid) keeps per-call overhead around ~20–40 ns.',
                },
                {
                  title: 'fexit/vfs_read & Verifier NULL-Check Proof',
                  tag: 'Verifier Safety',
                  lines: [29, 30, 31, 33, 34, 35, 36, 37],
                  explanation:
                    'bpf_map_lookup_elem() returns a pointer typed PTR_TO_MAP_VALUE_OR_NULL. Line 35 (if (!tsp) return 0;) is MANDATORY: without it, the in-kernel Verifier rejects loading the program because dereferencing *tsp on line 36 could crash Ring 0!',
                },
                {
                  title: 'CO-RE Pointer Chasing & Zero-Copy Ringbuf Submit',
                  tag: 'Zero-Copy Stream',
                  lines: [38, 39, 40, 41, 42, 43, 44, 45],
                  explanation:
                    'Line 38 drops >99.9% of fast reads in-kernel. For >5 ms outliers, bpf_ringbuf_reserve() reserves a typed slot directly inside ring memory (tracked as an acquired reference by the Verifier — every path MUST call submit or discard!). BPF_CORE_READ(file, f_inode, i_ino) emits safe probe reads whose field offsets libbpf relocates at load time.',
                },
              ]}
            />
          ),
          terms: ['vmlinux.h', 'BPF_CORE_READ', 'BPF_PROG', 'PTR_TO_MAP_VALUE_OR_NULL', 'bpf_ringbuf_reserve', 'bpf_ringbuf_submit'],
          notes: (
            <>
              <p>
                Notice the production architecture pattern in this 46-line program: instead of streaming every
                single <code>vfs_read()</code> to userspace (which would flood memory bandwidth and wake the
                collector daemon constantly), the eBPF program computes the latency delta <em>in-kernel</em> and
                only emits events exceeding the 5 ms SLO threshold via <code>BPF_MAP_TYPE_RINGBUF</code> (or
                aggregates every call into a lock-free <code>BPF_MAP_TYPE_PERCPU_ARRAY</code> log₂ histogram!).
              </p>
              <Callout kind="invariant" title="Reference-Leak Verification on Ringbuf Slots">
                If you call <code>bpf_ringbuf_reserve()</code> and forget to call either{' '}
                <code>bpf_ringbuf_submit()</code> or <code>bpf_ringbuf_discard()</code> along <em>any</em>{' '}
                branch, the eBPF Verifier refuses to load the program (<code>Unreleased reference id=1</code>)
                because an unsubmitted reservation would permanently wedge the ring buffer consumer!
              </Callout>
            </>
          ),
        },
        {
          id: 'ebpf-internals-check',
          title: 'Retrieval Check: Trampoline Speed & Verifier Safety Proofs',
          subtitle: 'Verify the exact hardware and static-analysis reasons eBPF is both fast and safe in Ring 0.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer converts a hot-path tracer from kprobe/vfs_read (int3 trap) to fentry/vfs_read, and accidentally deletes the if (!tsp) return 0; check right after u64 *tsp = bpf_map_lookup_elem(&start_ts, &tid);."
              prompt="What happens at load time, and why is fentry ~10× faster than an int3 kprobe once fixed?"
              options={[
                {
                  id: 'a',
                  label: 'Load fails in the Verifier (dereferencing PTR_TO_MAP_VALUE_OR_NULL); fentry patches a direct CALL to BPF_TRAMPOLINE instead of raising an int3 trap',
                  detail: 'Static type refinement requires proving non-NULL; trampoline eliminates exception + pt_regs overhead',
                },
                {
                  id: 'b',
                  label: 'Program loads and triggers a Kernel Oops at runtime; fentry is faster because it runs in Ring 3 userspace',
                  detail: 'eBPF programs run in userspace without kernel verification',
                },
                {
                  id: 'c',
                  label: 'Load succeeds with a warning; fentry is faster because it disables CPU interrupts across the call',
                  detail: 'Interrupt suppression removes tracing latency',
                },
                {
                  id: 'd',
                  label: 'Load fails in clang; fentry is faster because it uses uprobe XOL single-stepping',
                  detail: 'Compiler rejects map lookups without runtime verifier involvement',
                },
              ]}
              correctId="a"
              explanation="The eBPF Verifier tracks pointer provenance and marks the return value of bpf_map_lookup_elem() as PTR_TO_MAP_VALUE_OR_NULL. Dereferencing it without a dominating NULL branch is rejected statically at bpf(BPF_PROG_LOAD) time, guaranteeing it can never cause a kernel NULL dereference Oops. Once fixed, fentry overwrites the 5-byte ftrace NOP with a direct CALL to a JIT-compiled BPF_TRAMPOLINE with BTF-typed arguments — completely avoiding the #BP (int3) hardware exception, pt_regs save/restore, and single-stepping overhead."
            />
          ),
          terms: ['PTR_TO_MAP_VALUE_OR_NULL', 'BPF_TRAMPOLINE', 'int3', 'eBPF Verifier'],
          notes: (
            <>
              <p>
                This combination — <strong>compile-time/load-time memory &amp; termination safety</strong> plus{' '}
                <strong>direct native-JIT trampoline dispatch</strong> — is why eBPF has replaced out-of-tree C
                kernel modules across observability, networking (Cilium/XDP), and runtime security (Tetragon/Falco):
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> <code>bpf_map_lookup_elem()</code> returns{' '}
                  <code>PTR_TO_MAP_VALUE_OR_NULL</code>; without <code>if (!tsp) return 0;</code>, the Verifier
                  rejects <code>bpf(BPF_PROG_LOAD)</code> statically. Once fixed, <code>fentry</code> replaces the
                  5-byte <code>-mfentry</code> NOP with a direct <code>CALL BPF_TRAMPOLINE</code>, avoiding{' '}
                  <code>int3</code> traps and full <code>pt_regs</code> marshaling.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> eBPF executes in Ring 0 (not Ring 3) and cannot
                  crash the kernel when verified; <code>fentry</code> never disables interrupts; and{' '}
                  <code>clang</code> does not perform kernel Verifier pointer-provenance checks, nor does{' '}
                  <code>fentry</code> use userspace XOL single-stepping.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
