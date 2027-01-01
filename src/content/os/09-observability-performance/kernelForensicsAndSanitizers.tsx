import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, StateTrace } from '@/primitives';

function KdumpPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux kdump kexec crash-capture pipeline from production kernel panic to vmcore analysis in crash utility"
    >
      <defs>
        <marker id="kdumpArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="kdumpOkArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Box 1: Production Kernel */}
      <rect x="10" y="14" width="175" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="97" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        1. Production Panic
      </text>
      <text x="97" y="55" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        BUG / Oops / NMI lockup
      </text>
      <text x="97" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Cannot trust crashed kernel’s
      </text>
      <text x="97" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        disk or network drivers!
      </text>
      <rect x="24" y="110" width="147" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="97" y="132" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--danger)">
        machine_kexec() jump
      </text>

      <line x1="185" y1="88" x2="215" y2="88" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#kdumpArrow)" />

      {/* Box 2: Reserved Crash Kernel */}
      <rect x="217" y="14" width="184" height="148" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="309" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Capture Kernel (kexec)
      </text>
      <text x="309" y="55" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        crashkernel=256M RAM
      </text>
      <text x="309" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Boots clean kernel in pre-
      </text>
      <text x="309" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        reserved RAM (no BIOS POST!)
      </text>
      <rect x="231" y="110" width="156" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="309" y="132" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--warn)">
        Old RAM preserved intact
      </text>

      <line x1="401" y1="88" x2="431" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#kdumpOkArrow)" />

      {/* Box 3: makedumpfile */}
      <rect x="433" y="14" width="175" height="148" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="520" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        3. Filter /proc/vmcore
      </text>
      <text x="520" y="55" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        makedumpfile -d 31 -c
      </text>
      <text x="520" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Bitmask 31 drops zero/cache/
      </text>
      <text x="520" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        user/free; compresses kernel
      </text>
      <rect x="447" y="110" width="147" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="520" y="132" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--accent)">
        512 GiB RAM → ~1–4 GiB
      </text>

      <line x1="608" y1="88" x2="638" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#kdumpOkArrow)" />

      {/* Box 4: crash / gdb */}
      <rect x="640" y="14" width="170" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="725" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        4. Post-Mortem Forensics
      </text>
      <text x="725" y="55" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        crash vmlinux vmcore
      </text>
      <text x="725" y="76" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Inspect every CPU’s stack,
      </text>
      <text x="725" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        dmesg, slabs, locks &amp; structs
      </text>
      <rect x="654" y="110" width="142" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="725" y="132" textAnchor="middle" fontSize="9.4" fontWeight="650" fill="var(--ok)">
        bt -a · log · kmem · ps -m
      </text>
    </svg>
  );
}

function KernelSanitizersSvg() {
  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Visual diagrams of Lockdep lock-class cycle detection, KASAN 8-to-1 shadow memory and ARM64 MTE pointer tag matching, and KCSAN software watchpoint race detection"
    >
      <defs>
        <marker id="sanArrowAccent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sanArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="sanArrowPurple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Panel 1: Lockdep DAG */}
      <rect x="8" y="8" width="256" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="136" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Lockdep Lock-Class DAG
      </text>

      {/* Class A & B nodes */}
      <rect x="26" y="48" width="84" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="68" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Class A</text>

      <rect x="162" y="48" width="84" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="204" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">Class B</text>

      {/* A -> B (10:00 AM) */}
      <path d="M 110 56 Q 136 38 160 56" fill="none" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#sanArrowAccent)" />
      <text x="136" y="43" textAnchor="middle" fontSize="8.5" fill="var(--accent)">CPU 0 (10:00)</text>

      {/* B -> A (10:05 AM) CYCLE! */}
      <path d="M 162 72 Q 136 92 112 72" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#sanArrowDanger)" />
      <text x="136" y="96" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--danger)">CPU 3 (10:05) → CYCLE!</text>

      {/* IRQ inversion box */}
      <rect x="22" y="108" width="228" height="82" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="136" y="126" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--text)">
        Class (type) ≠ single instance
      </text>
      <text x="136" y="143" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        Also flags IRQ-safety inversions:
      </text>
      <text x="136" y="160" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        hold L (IRQs ON) + hardirq takes L
      </text>
      <text x="136" y="177" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Proves deadlock with ZERO contention!
      </text>

      {/* Panel 2: KASAN Shadow vs ARM64 MTE */}
      <rect x="276" y="8" width="276" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="414" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        2. KASAN (8:1 Shadow) vs. ARM64 MTE
      </text>

      {/* Generic KASAN Shadow */}
      <rect x="290" y="38" width="248" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="414" y="53" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        KASAN: shadow = (addr &gt;&gt; 3) + offset
      </text>
      <rect x="302" y="61" width="54" height="20" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="329" y="75" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">0x00 OK</text>
      <rect x="360" y="61" width="56" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="388" y="75" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">0xFA OOB</text>
      <rect x="420" y="61" width="56" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="448" y="75" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--danger)">0xFB UAF</text>
      <rect x="480" y="61" width="48" height="20" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="504" y="75" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">Quar.</text>
      <text x="414" y="94" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        1 shadow B / 8 RAM B (1/8 RAM, ~2–3× CPU)
      </text>

      {/* ARM64 MTE */}
      <rect x="290" y="108" width="248" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="414" y="123" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--ok)">
        ARMv8.5 MTE (Silicon Tag Check — Prod!)
      </text>
      <rect x="302" y="131" width="44" height="20" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="324" y="145" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">Tag:A</text>
      <rect x="348" y="131" width="84" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="390" y="145" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">56-bit VA</text>
      <text x="444" y="145" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">≠</text>
      <rect x="456" y="131" width="72" height="20" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="492" y="145" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">16B Tag:C</text>
      <text x="414" y="167" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Top-Byte Ignore (TBI): 4-bit ptr tag
      </text>
      <text x="414" y="180" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        ≠ 16 B granule tag → instant fault!
      </text>

      {/* Panel 3: KCSAN Watchpoints */}
      <rect x="564" y="8" width="248" height="196" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="688" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. KCSAN Watchpoint Stall
      </text>

      <rect x="578" y="42" width="220" height="38" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="688" y="58" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        CPU 0: Plain Read/Write to addr X
      </text>
      <text x="688" y="72" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Sets SW watchpoint[X] + stalls ~80 µs
      </text>

      <line x1="688" y1="80" x2="688" y2="104" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#sanArrowPurple)" />

      <rect x="578" y="106" width="220" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="688" y="122" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        CPU 1: Concurrent Write to X!
      </text>
      <text x="688" y="136" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Hits watchpoint (or changes value at X)
      </text>

      <rect x="578" y="152" width="220" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="688" y="168" textAnchor="middle" fontSize="8.8" fontWeight="650" fill="var(--text)">
        Software table (no HW DR0–DR3 limit)
      </text>
      <text x="688" y="181" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Catches missing locks / READ_ONCE / WRITE_ONCE
      </text>
    </svg>
  );
}

function DualWatchdogSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Linux dual-watchdog architecture showing watchdog/N FIFO thread checked by hrtimer IRQ for soft lockups and hrtimer checked by hardware PMU NMI for hard lockups"
    >
      <defs>
        <marker id="wdArrowWarn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="wdArrowDanger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Layer 1: watchdog/N thread */}
      <rect x="12" y="14" width="234" height="162" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="129" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. watchdog/N Thread
      </text>
      <text x="129" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        SCHED_FIFO (priority 99)
      </text>
      <text x="129" y="76" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Runs on CPU N every ~4 s and
      </text>
      <text x="129" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        updates per-CPU timestamp
      </text>
      <rect x="26" y="110" width="206" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="129" y="128" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        What starves it?
      </text>
      <text x="129" y="143" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        Kernel loop with preemption OFF
      </text>
      <text x="129" y="156" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        (e.g., spin_lock() bug — IRQs ON!)
      </text>

      <line x1="246" y1="94" x2="286" y2="94" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#wdArrowWarn)" />
      <text x="266" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">checked</text>
      <text x="266" y="109" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">by</text>

      {/* Layer 2: Per-CPU hrtimer IRQ */}
      <rect x="288" y="14" width="240" height="162" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="408" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        2. Per-CPU hrtimer IRQ
      </text>
      <text x="408" y="54" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Requires IRQs ENABLED!
      </text>
      <text x="408" y="76" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Fires every ~4 s; increments
      </text>
      <text x="408" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        hrtimer_interrupts &amp; checks ts
      </text>
      <rect x="302" y="110" width="212" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="408" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        SOFT LOCKUP (&gt;20 s)
      </text>
      <text x="408" y="143" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        IRQs ON, hrtimer alive, but
      </text>
      <text x="408" y="156" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        watchdog/N never scheduled!
      </text>

      <line x1="528" y1="94" x2="568" y2="94" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#wdArrowDanger)" />
      <text x="548" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">checked</text>
      <text x="548" y="109" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">by</text>

      {/* Layer 3: PMU NMI Watchdog */}
      <rect x="570" y="14" width="238" height="162" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="689" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        3. PMU NMI Watchdog
      </text>
      <text x="689" y="54" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Pierces CLI / local_irq_disable()!
      </text>
      <text x="689" y="76" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        Hardware Non-Maskable Interrupt
      </text>
      <text x="689" y="92" textAnchor="middle" fontSize="9.3" fill="var(--text-secondary)">
        checks if hrtimer ticks advanced
      </text>
      <rect x="584" y="110" width="210" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="689" y="128" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        HARD LOCKUP (&gt;10 s)
      </text>
      <text x="689" y="143" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        IRQs OFF (spin_lock_irqsave()
      </text>
      <text x="689" y="156" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        deadlock / MMIO hang) → 0 ticks!
      </text>
    </svg>
  );
}

function NumaFirstTouchSvg() {
  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of default Linux NUMA first-touch Node 0 exhaustion causing swap insanity versus numactl --interleave=all balanced placement"
    >
      {/* Left: First-Touch Swap Insanity */}
      <rect x="10" y="10" width="388" height="164" rx="9" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="204" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Default First-Touch: “MySQL Swap Insanity”
      </text>

      {/* Node 0 Full */}
      <rect x="28" y="44" width="160" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="108" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Node 0 (128 / 128 GiB)</text>
      <text x="108" y="79" textAnchor="middle" fontSize="9" fill="var(--text)">100% FULL — Direct Reclaim</text>
      <text x="108" y="94" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--danger)">&amp; SWAPPING! numa_miss ↑</text>

      {/* Node 1 Empty */}
      <rect x="218" y="44" width="162" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="299" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">Node 1 (12 / 128 GiB)</text>
      <text x="299" y="79" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">116 GiB FREE sitting idle!</text>
      <text x="299" y="94" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">numa_foreign ↑ on spill</text>

      <text x="204" y="128" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        1 init thread touches 200 GiB DB pool on Node 0 first.
      </text>
      <text x="204" y="144" textAnchor="middle" fontSize="9.1" fill="var(--danger)">
        With vm.zone_reclaim_mode=1, Node 0 swaps locally instead of
      </text>
      <text x="204" y="159" textAnchor="middle" fontSize="9.1" fill="var(--danger)">
        allocating free Node 1 RAM across UPI/xGMI!
      </text>

      {/* Right: Interleave=all */}
      <rect x="422" y="10" width="388" height="164" rx="9" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="616" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Fix: numactl --interleave=all + zone_reclaim_mode=0
      </text>

      {/* Node 0 Balanced */}
      <rect x="440" y="44" width="160" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="520" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Node 0 (70 / 128 GiB)</text>
      <text x="520" y="79" textAnchor="middle" fontSize="9" fill="var(--text)">Even pages striped here</text>
      <text x="520" y="94" textAnchor="middle" fontSize="8.8" fill="var(--ok)">58 GiB headroom for cache</text>

      {/* Node 1 Balanced */}
      <rect x="630" y="44" width="162" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="711" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Node 1 (70 / 128 GiB)</text>
      <text x="711" y="79" textAnchor="middle" fontSize="9" fill="var(--text)">Odd pages striped here</text>
      <text x="711" y="94" textAnchor="middle" fontSize="8.8" fill="var(--ok)">58 GiB headroom for cache</text>

      <text x="616" y="128" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Round-robin page placement balances shared DB pools across sockets
      </text>
      <text x="616" y="144" textAnchor="middle" fontSize="9.1" fill="var(--ok)">
        (or shard 1 DB process per NUMA socket with --cpunodebind --membind).
      </text>
      <text x="616" y="159" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        vm.zone_reclaim_mode=0 prefers ~145 ns remote RAM over ~5 ms swap!
      </text>
    </svg>
  );
}

export const kernelForensicsAndSanitizersTopic: Topic = {
  id: 'kernel-forensics-and-sanitizers',
  number: '11.3',
  title: 'Kernel Forensics, Sanitizers & Production Failure Modes',
  summary:
    'Decode x86-64 Kernel Oops/Panic dumps down to faulting opcodes and CR2 offsets, capture post-mortem RAM via kdump/crash, run live ftrace call graphs, catch deadlocks and races before prod with Lockdep/KASAN/MTE/KFENCE/KCSAN, and master Staff OOM, lockup, RCU stall, and NUMA triage.',
  status: 'ready',
  sections: [
    {
      id: 'kernel-oops-kdump-ftrace',
      number: '11.3.1',
      title: 'Decoding Kernel Oops / Panics, kdump / crash & Live ftrace',
      depth: 'internals',
      summary:
        'Learn Oops vs. Panic and every field of a raw x86-64 crash dump, walk step-by-step to the offending C struct offset, capture full post-mortem RAM via kdump/makedumpfile, and compare ftrace vs. perf vs. eBPF.',
      prerequisites: ['Chapter 4 (x86-64 #PF Error Codes & CR2)', 'Chapter 7 (Traps, Interrupts & NVMe I/O)'],
      terms: ['Kernel Oops', 'Kernel Panic', 'CR2', 'RIP', '#PF error code', 'Tainted flags', 'Code disassembly', 'kdump', 'kexec', 'makedumpfile', 'vmlinux vs vmlinuz', 'vmcore', 'crash utility', 'ftrace function_graph', 'hung_task'],
      slides: [
        {
          id: 'oops-vs-panic-anatomy',
          title: 'Kernel Oops vs. Kernel Panic & Anatomy of an x86-64 Crash Dump',
          subtitle: 'Before decoding a real crash, know how Linux classifies Ring 0 faults and what every cryptic header field means.',
          tag: 'Foundation',
          fragments: 1,
          takeaway: 'An Oops kills one task (taint D) and limps on with leaked locks; a Panic halts/kdumps the host — and 6 fields in dmesg pinpoint the exact faulting C line.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.4rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.1rem' }}>
                    Kernel Oops (Process Context)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    Ring 0 fault in task context: dumps trace, sets taint <code>D</code>, kills task (may leak locks).
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.4rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.1rem' }}>
                    Kernel Panic (Fatal)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    Fault in <code>in_interrupt()</code>, idle, PID 1, or <code>panic_on_oops=1</code> → halts /{' '}
                    <code>kdump</code>.
                  </p>
                </div>
                <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.4rem 0.65rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.1rem' }}>
                    WARN_ON() vs. BUG_ON()
                  </div>
                  <p style={{ margin: 0, fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                    <code>WARN_ON()</code> logs stack (taint <code>W</code>); <code>BUG_ON()</code> traps via{' '}
                    <code>ud2</code> → Oops.
                  </p>
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
                      Raw x86-64 dmesg Oops Dump
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.68rem',
                        lineHeight: 1.45,
                        background: 'var(--bg-code)',
                        padding: '0.45rem 0.55rem',
                        borderRadius: 6,
                        color: 'var(--text)',
                        overflowX: 'auto',
                      }}
                    >
                      {`BUG: kernel NULL pointer dereference, address: 0000000000000038
#PF: supervisor read access in kernel mode · error_code(0x0000)
Oops: 0000 [#1] PREEMPT SMP NOPTI
CPU: 4 PID: 1842 Comm: kworker/4:1 Tainted: G    O    E  6.6.12
RIP: 0010:nvme_queue_rq+0x44/0x1a0
Code: 48 8b 7f 10 48 85 ff 74 20 <48> 8b 40 38 48 89 c7 e8 ...
RAX: 0000000000000000 RBX: ffff888104a2c000 ...
Call Trace: blk_mq_dispatch_rq_list+0x1b2/0x7c0`}
                    </pre>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      Field-by-Field Syntax Decoder
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.42 }}>
                      <li><strong><code>address: 0x38</code> (CR2):</strong> Fault VA = <code>NULL + 0x38</code> (56 B struct offset).</li>
                      <li><strong><code>error_code(0x0000)</code>:</strong> <code>P=0</code> (unmapped), <code>W/R=0</code> (read), <code>U/S=0</code> (kernel).</li>
                      <li><strong><code>Oops: 0000 [#1]</code>:</strong> 1st Oops since boot; <code>PREEMPT</code> (preemptible kernel), <code>SMP</code> (Symmetric Multiprocessing), <code>NOPTI</code> (No Page-Table Isolation).</li>
                      <li><strong><code>Tainted: G O E</code>:</strong> <code>G</code>=GPL-clean, <code>O</code>=out-of-tree, <code>E</code>=unsigned, <code>D</code>=prior Oops.</li>
                      <li><strong><code>RIP: 0010:fn+0x44/0x1a0</code>:</strong> Kernel CS <code>0010</code>, offset <code>+0x44</code>, size <code>0x1a0</code>.</li>
                      <li><strong><code>Code: ... &lt;48&gt; 8b 40 38</code>:</strong> Exact faulting byte; AT&amp;T <code>mov 0x38(%rax),%rax</code>.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Kernel Oops', 'Kernel Panic', 'WARN_ON', 'BUG_ON', 'CR2', 'Tainted flags', 'RIP', 'Code disassembly', 'AT&T syntax'],
          notes: (
            <>
              <p>
                Notice why <code>Tainted: G</code> confuses so many engineers: <strong><code>G</code> is NOT a
                taint</strong> — it stands for <em>all modules are GPL-compatible</em> (clean of proprietary{' '}
                <code>P</code> modules). Always scan the letters <em>after</em> <code>G</code>: <code>O</code>{' '}
                (out-of-tree vendor module), <code>E</code> (unsigned module), <code>D</code> (previous Oops —
                meaning the current crash may be secondary fallout!), and <code>S</code> (CPU hardware out-of-spec).
              </p>
              <Callout kind="production" title="Capturing Oops Logs When Disks Are Dead: pstore & netconsole">
                If a crash wedges the NVMe driver, logs written to <code>/var/log/kern.log</code> never hit disk!
                Production fleets pair <code>kdump</code> with <strong><code>pstore</code></strong> (writes the last
                dmesg tail into persistent ACPI/EFI NVRAM readable after reboot at <code>/sys/fs/pstore</code>) and{' '}
                <strong><code>netconsole</code></strong> (streams kernel printk lines over raw UDP packets before
                the host dies).
              </Callout>
            </>
          ),
        },
        {
          id: 'oops-forensic-trace',
          title: 'Forensic Walkthrough: Decoding a Real x86-64 Linux Kernel Oops',
          subtitle: 'Now apply the anatomy decoder step-by-step to trace that raw dmesg Oops straight to req->mq_hctx == NULL.',
          tag: 'Forensic State Trace',
          takeaway: 'CR2 gives the exact struct offset (0x38 from NULL), #PF error_code tells you read/write/kernel, Tainted flags warn of out-of-tree modules, and <bytes> in Code: identify the exact faulting instruction.',
          visual: (
            <StateTrace
              title="x86-64 Kernel Oops Forensic Triage (4-Stage Breakdown)"
              columns={['Oops Field', 'Observed Value / Decoding', 'Diagnostic Progression']}
              steps={[
                {
                  label: 'Fault Header & CR2',
                  status: 'fault',
                  summary:
                    'CR2 = 0x0000000000000038 is NOT literally 0 — it is offset +0x38 (56 bytes) off a NULL struct pointer! Immediately suspect ptr->field where ptr == NULL.',
                  state: {
                    'Oops Header': 'BUG: kernel NULL pointer dereference, address: 0000000000000038',
                    'CR2 (Fault VA)': '0x0000000000000038  (= NULL + 0x38 struct member offset)',
                    '#PF Error Code': '(pending inspection)',
                    'Tainted Flags': '(pending inspection)',
                    'RIP & Code:': '(pending inspection)',
                    'Root-Cause Clues': 'Near-zero VA < 4 KiB ⇒ dereference of field at +0x38 of a NULL pointer',
                  },
                },
                {
                  label: '#PF Error Code & Taint',
                  status: 'normal',
                  summary:
                    'error_code(0x0000) decodes to P=0 (non-present), W/R=0 (read), U/S=0 (supervisor/kernel). Tainted: G O E warns an out-of-tree (O), unsigned (E) module is loaded!',
                  state: {
                    'Oops Header': 'BUG: kernel NULL pointer dereference, address: 0000000000000038',
                    'CR2 (Fault VA)': '0x0000000000000038',
                    '#PF Error Code': '0x0000 (P=0 not-present, W/R=0 read, U/S=0 kernel mode)',
                    'Tainted Flags': 'Tainted: G    O    E  (GPL-clean, Out-of-tree mod, Unsigned mod)',
                    'RIP & Code:': '(pending inspection)',
                    'Root-Cause Clues': 'Check lsmod / Call Trace for out-of-tree vendor driver!',
                  },
                },
                {
                  label: 'RIP, Registers & Code:',
                  status: 'fault',
                  summary:
                    'RIP points to nvme_queue_rq+0x44/0x1a0. The bracketed bytes <48> 8b 40 38 disassemble to mov 0x38(%rax), %rax — and register dump shows RAX = 0x0000000000000000!',
                  state: {
                    'Oops Header': 'BUG: kernel NULL pointer dereference, address: 0000000000000038',
                    'CR2 (Fault VA)': '0x0000000000000038  (matches RAX + 0x38!)',
                    '#PF Error Code': '0x0000 (supervisor read of unmapped address)',
                    'Tainted Flags': 'Tainted: G    O    E',
                    'RIP & Code:': 'RIP: 0010:nvme_queue_rq+0x44/0x1a0 | Code: <48> 8b 40 38 (mov 0x38(%rax), %rax) | RAX=0',
                    'Root-Cause Clues': 'scripts/decodecode + faddr2line maps +0x44 to exact C line!',
                  },
                },
                {
                  label: 'Call Trace & Post-Mortem',
                  status: 'ok',
                  summary:
                    'Call Trace (blk_mq_dispatch_rq_list → nvme_queue_rq) reveals the caller; dereferencing req->mq_hctx (blk-mq hardware queue pointer on struct request) faulted when NULL. If in_interrupt(), escalates to Panic + kdump.',
                  state: {
                    'Oops Header': 'Oops: 0000 [#1] PREEMPT SMP NOPTI  (First Oops since boot)',
                    'CR2 (Fault VA)': '0x0000000000000038',
                    '#PF Error Code': '0x0000 (supervisor read)',
                    'Tainted Flags': 'Tainted: G  D O    E  (D = kernel has now Died/Oopsed!)',
                    'RIP & Code:': 'nvme_queue_rq+0x44/0x1a0 → req->mq_hctx (blk-mq queue ptr) was NULL',
                    'Root-Cause Clues': 'Confirm via crash vmlinux vmcore: bt, struct request <addr>, log',
                  },
                },
              ]}
            />
          ),
          terms: ['CR2', 'RIP', 'Code disassembly', 'decodecode', 'faddr2line', 'Tainted flags', 'Oops vs Panic'],
          notes: (
            <>
              <p>
                Walk all four stages of the <code>StateTrace</code> above to see how an engineer reads a crash dump from
                top to bottom:
              </p>
              <ol>
                <li>
                  <strong>Stage 1 (Fault Header &amp; CR2):</strong> <code>CR2 = 0x38</code> is not a literal zero; it is
                  a 56-byte offset (<code>+0x38</code>) added to a <code>NULL</code> struct base pointer.
                </li>
                <li>
                  <strong>Stage 2 (#PF Error Code &amp; Taint):</strong> <code>error_code(0x0000)</code> decodes to
                  non-present (<code>P=0</code>), read (<code>W/R=0</code>), supervisor (<code>U/S=0</code>), while{' '}
                  <code>Tainted: G O E</code> immediately flags an out-of-tree (<code>O</code>), unsigned (<code>E</code>)
                  module.
                </li>
                <li>
                  <strong>Stage 3 (RIP, Registers &amp; Code):</strong> The angle-bracketed byte{' '}
                  <code>&lt;48&gt; 8b 40 38</code> disassembles to <code>mov 0x38(%rax), %rax</code>, matching{' '}
                  <code>RAX = 0</code> in the register dump.
                </li>
                <li>
                  <strong>Stage 4 (Call Trace &amp; Post-Mortem):</strong> <code>blk_mq_dispatch_rq_list → nvme_queue_rq</code>{' '}
                  pinpoints <code>req-&gt;mq_hctx == NULL</code> (verified offline via <code>crash vmlinux vmcore</code>).
                </li>
              </ol>
              <Callout kind="production" title="Always Set kernel.panic_on_oops=1 on Stateless Fleet Nodes">
                A post-Oops kernel (Taint <code>D</code>) frequently holds orphaned spinlocks or corrupted SLUB
                freelists, causing zombie hosts that half-fail health checks for hours. Setting{' '}
                <code>kernel.panic_on_oops=1</code> with <code>kdump</code> (or <code>pstore</code>/netconsole)
                captures clean forensic state and triggers fast automated recovery.
              </Callout>
              <p>
                Two essential Linux forensic commands every Systems Engineer keeps memorized:
              </p>
              <ul>
                <li>
                  <code>./scripts/decodecode &lt; oops.txt</code> — automatically disassembles the hex{' '}
                  <code>Code:</code> line around <code>&lt;RIP&gt;</code> into x86-64/ARM64 assembly.
                </li>
                <li>
                  <code>./scripts/faddr2line vmlinux nvme_queue_rq+0x44/0x1a0</code> — resolves the exact C
                  source file, line number, and inlined function stack using debug symbols (<code>vmlinux</code>).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'kdump-and-ftrace',
          title: 'Post-Mortem kdump / makedumpfile / crash Pipeline (& D-State Triage)',
          subtitle: 'Capture full kernel RAM safely after a panic without trusting crashed drivers — and shrink 512 GiB dumps to ~2 GiB.',
          tag: 'Post-Mortem Forensics',
          fragments: 1,
          takeaway: 'kdump uses kexec to boot a clean capture kernel in reserved RAM; makedumpfile -d 31 strips non-kernel pages; crash pairs uncompressed vmlinux symbols with vmcore.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <KdumpPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      makedumpfile -d 31 Bitmask &amp; vmlinux vs. vmlinuz
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong><code>-d 31</code> (= 1+2+4+8+16):</strong> strips <strong>zero</strong> (1), <strong>non-private cache</strong> (2), <strong>private cache</strong> (4), <strong>user data</strong> (8), and <strong>free</strong> (16) pages — keeping only kernel slabs/stacks/tables!</li>
                      <li><strong><code>kexec</code> &amp; <code>BIOS POST</code>:</strong> <code>kexec</code> warm-boots the capture kernel directly without running <strong>BIOS POST</strong> (Power-On Self-Test), preserving RAM intact.</li>
                      <li><strong><code>vmlinux</code> vs. <code>vmlinuz</code>:</strong> <code>vmlinuz</code> (in <code>/boot</code>) is compressed &amp; stripped; <code>crash</code> / <code>faddr2line</code> require uncompressed <strong><code>vmlinux</code></strong> with DWARF debuginfo!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', marginBottom: '0.25rem' }}>
                      crash Utility Commands &amp; Live Hung-Task (D-State) Triage
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong>In <code>crash vmlinux vmcore</code>:</strong> <code>bt -a</code> (all CPU stacks), <code>log</code> (unflushed dmesg), <code>kmem -s</code> (<strong>SLUB</strong>, the default kernel slab allocator), <code>ps -m</code> (longest <code>UN</code>/D-state waits).</li>
                      <li><strong>Live D-state hangs (far more common than panics!):</strong> check <code>/proc/&lt;pid&gt;/stack</code>, <code>hung_task_timeout_secs</code> (default 120 s), or trigger <code>echo w &gt; /proc/sysrq-trigger</code> (<code>sysrq-w</code>) to dump all blocked D-state stacks to <code>dmesg</code>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['kdump', 'kexec', 'makedumpfile -d 31', 'vmlinux', 'vmlinuz', 'vmcore', 'crash utility', 'hung_task_timeout_secs', 'sysrq-w'],
          notes: (
            <>
              <p>
                Why can’t a panicking kernel just write its own RAM dump directly to an NVMe drive? Because the
                panic may have occurred <em>inside</em> the NVMe driver, ext4 journal, or with corrupted slab
                allocators and interrupts disabled! <strong><code>kdump</code></strong> solves this cleanly: at
                boot time, Linux reserves a tiny slice of physical RAM (e.g., <code>crashkernel=256M</code>) and
                pre-loads a clean capture kernel image. On panic, <code>machine_kexec()</code> jumps directly
                into that pristine capture kernel without running a hardware reset or BIOS memory clear, exposing
                the crashed kernel’s untouched RAM as an ELF image at <code>/proc/vmcore</code>.
              </p>
              <Callout kind="production" title="Hung Task / D-State Triage in Database & Storage Fleets">
                In real database fleets, full Kernel Panics are rare, whereas <strong>D-state
                (<code>TASK_UNINTERRUPTIBLE</code>) storage/NFS hangs</strong> happen regularly (wedged iSCSI LUN,
                stalled NVMe controller, deadlocked journal commit). Always inspect <code>cat /proc/&lt;pid&gt;/stack</code>{' '}
                (zero-overhead live kernel stack!), watch kernel warnings from{' '}
                <code>kernel.hung_task_timeout_secs</code> (default 120 s), and use{' '}
                <code>echo w &gt; /proc/sysrq-trigger</code> (<code>sysrq-w</code>) to dump every D-state thread’s
                exact wait chain into <code>dmesg</code> without rebooting!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Kdump (Documentation/admin-guide/kdump/kdump.rst)',
              authors: 'Vivek Goyal, Maneesh Soni, Hariprasad Nellitheertha',
              venue: 'Linux Kernel Documentation',
            },
          ],
        },
        {
          id: 'ftrace-vs-perf-vs-ebpf',
          title: 'Live Kernel Call Tracing: ftrace (function_graph) vs. perf vs. eBPF',
          subtitle: 'Trace indented microsecond kernel call trees natively via /sys/kernel/tracing — zero packages, zero compilation.',
          tag: 'Live Tracing',
          fragments: 1,
          takeaway: 'ftrace patches the same 5-byte -mfentry prologue NOPs as eBPF fentry — use ftrace for instant zero-install call trees, perf for PMU sampling, and eBPF for programmable fleet filters.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--teal)', padding: '0.6rem 0.8rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.25rem' }}>
                      How ftrace Works (/sys/kernel/tracing)
                    </div>
                    <p style={{ margin: '0 0 0.4rem', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Built into every production Linux kernel (Steven Rostedt). Patches the compiler’s 5-byte{' '}
                      <code>-mfentry</code> prologue <code>NOP</code> (the exact same hook <code>fentry</code> eBPF
                      uses!) to record entry/exit timestamps into lock-free per-CPU kernel ring buffers:
                    </p>
                    <pre
                      className="mono"
                      style={{
                        margin: 0,
                        fontSize: '0.7rem',
                        background: 'var(--bg-code)',
                        padding: '0.45rem 0.6rem',
                        borderRadius: 5,
                        color: 'var(--text)',
                        lineHeight: 1.45,
                      }}
                    >
                      {`cd /sys/kernel/tracing
echo function_graph > current_tracer
echo ext4_sync_file > set_graph_function
cat trace_pipe`}
                    </pre>
                  </div>
                </Fragment>

                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.6rem 0.8rem', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.25rem' }}>
                      Indented Microsecond Call-Tree Output
                    </div>
                    <pre
                      className="mono"
                      style={{
                        margin: '0 0 0.4rem',
                        fontSize: '0.69rem',
                        background: 'var(--bg-code)',
                        padding: '0.45rem 0.6rem',
                        borderRadius: 5,
                        color: 'var(--text)',
                        lineHeight: 1.45,
                        overflowX: 'auto',
                      }}
                    >
                      {`# DURATION      FUNCTION CALLS
 4)               |  ext4_sync_file() {
 4)   1.842 us    |    file_write_and_wait_range();
 4)               |    jbd2_complete_transaction() {
 4) ! 4812.4 us   |      jbd2_log_wait_commit();
 4) ! 4814.1 us   |    }
 4) ! 4819.3 us   |  }`}
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <code>!</code> highlights calls &gt;100 µs (<code>+</code> &gt;10 µs) — instantly pinning a 4.8 ms{' '}
                      <code>fsync()</code> spike on journal commit wait!
                    </p>
                  </div>
                </Fragment>
              </div>

              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.55rem 0.85rem' }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.3rem' }}>
                    Choosing the Right Live Linux Tracer: ftrace vs. perf vs. eBPF
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.75rem' }}>
                    <thead>
                      <tr>
                        <th>Tool</th>
                        <th>Mechanism</th>
                        <th>Best For</th>
                        <th>Limitation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--teal)' }}>ftrace</td>
                        <td>Live <code>-mfentry</code> NOP patching → tracefs ring</td>
                        <td>Zero-install ad-hoc kernel call-graph latency on bare hosts (or via <code>trace-cmd</code>)</td>
                        <td>No custom in-kernel aggregation/maps or user stack correlation</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--accent)' }}>perf</td>
                        <td>Hardware PMU NMI sampling &amp; counters</td>
                        <td>CPU/cache/TLB profiling, On-CPU flamegraphs, Top-Down TMA</td>
                        <td>Statistical sampling only; blind to off-CPU sleeps &amp; custom filtering</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontWeight: 650, color: 'var(--ok)' }}>eBPF</td>
                        <td>Verified JIT bytecode on tracepoints/fentry/probes</td>
                        <td>In-kernel histograms, outlier filtering, off-CPU stacks, fleet agents &amp; LSM security</td>
                        <td>Requires CO-RE binary/loader &amp; <code>CAP_BPF</code>+<code>CAP_PERFMON</code></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['ftrace', 'function_graph', '/sys/kernel/tracing', 'trace-cmd', 'perf', 'eBPF'],
          notes: (
            <>
              <p>
                Walk through the indented <code>ext4_sync_file()</code> trace above: CPU 4 entered{' '}
                <code>ext4_sync_file()</code> and flushed dirty page-cache data via{' '}
                <code>file_write_and_wait_range()</code> in just <strong>1.842 µs</strong>, then entered{' '}
                <code>jbd2_complete_transaction()</code> and stalled inside <code>jbd2_log_wait_commit()</code> for{' '}
                <strong>4,812.4 µs</strong> (~4.8 ms, flagged by <code>!</code> because duration exceeded 100 µs).
                That single journal-commit wait accounts for 99.8% of the total <strong>4,819.3 µs</strong>{' '}
                <code>fsync()</code> latency!
              </p>
              <p>
                Think of <strong><code>ftrace</code></strong> as your emergency Swiss Army knife when SSH’d into a
                stripped-down production box with no <code>bpftrace</code>, no <code>perf</code>, and no debug
                packages installed: everything is controlled via plain text writes to{' '}
                <code>/sys/kernel/tracing</code> (or wrapped ergonomically via <code>trace-cmd</code>). Always
                filter with <code>set_graph_function</code> or <code>set_ftrace_pid</code> so you do not trace every
                function on every CPU!
              </p>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: ftrace — Function Tracer',
              authors: 'Steven Rostedt',
              venue: 'Documentation/trace/ftrace.rst',
            },
          ],
        },
        {
          id: 'oops-kdump-check',
          title: 'Retrieval Check: Decoding CR2, #PF Error Code & Tainted Flags',
          subtitle: 'Read three raw lines of a kernel crash dump and deduce the exact bug class without even opening gdb.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A host panics and prints via pstore: BUG: kernel NULL pointer dereference, address: 0000000000000020 · #PF: error_code(0x0002) - not-present page · Tainted: G    O    E."
              prompt="What exact memory operation faulted — and what do the Tainted flags tell you?"
              options={[
                {
                  id: 'a',
                  label: 'Kernel-mode WRITE (W/R=1, U/S=0, P=0) to offset +0x20 of a NULL struct pointer; GPL-clean (G) but an out-of-tree (O), unsigned (E) module is loaded',
                  detail: 'error_code 0x0002 = bit 1 set (Write), bit 0 clear (not-present), bit 2 clear (supervisor); CR2 = NULL + 0x20',
                },
                {
                  id: 'b',
                  label: 'Userspace READ of address 0x20; Tainted G means a proprietary closed-source module corrupted RAM',
                  detail: 'Bit 1 in #PF error_code indicates a userspace read, and G marks proprietary drivers',
                },
                {
                  id: 'c',
                  label: 'Kernel-mode READ of a valid present page with bad permissions; Tainted O E means the kernel already Oopsed twice',
                  detail: 'error_code 0x0002 indicates protection violation on a present page',
                },
                {
                  id: 'd',
                  label: 'Hardware ECC DRAM failure at physical address 0x20; Tainted G means GPU driver failure',
                  detail: 'CR2 holds physical DRAM error addresses reported by EDAC',
                },
              ]}
              correctId="a"
              explanation="Recall x86-64 #PF error_code bits: bit 0 (P) = 0 means non-present page; bit 1 (W/R) = 1 (0x0002!) means a WRITE access; bit 2 (U/S) = 0 means Ring 0 supervisor (kernel) mode. CR2 = 0x20 (32 bytes) is a classic NULL + 0x20 struct member write (e.g., ptr->field = val where ptr == NULL). Finally, Tainted: G O E means GPL-compatible (G is clean, NOT tainted!), with an out-of-tree (O) and unsigned (E) module loaded — immediately suspect that vendor module!"
            />
          ),
          terms: ['CR2', '#PF error_code', 'Tainted flags', 'NULL pointer dereference'],
          notes: (
            <>
              <p>
                Memorizing the lowest three bits of x86-64 <code>#PF error_code</code> — <code>0x0</code> (kernel
                not-present read), <code>0x2</code> (kernel not-present write), <code>0x1</code>/<code>0x3</code>{' '}
                (present-page protection fault) — lets you triage crash dumps in seconds before <code>vmcore</code>{' '}
                even finishes downloading:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> <code>0x0002</code> has bit 1 (<code>W/R=1</code>) set and bits
                  0 (<code>P=0</code>) and 2 (<code>U/S=0</code>) clear — a Ring 0 kernel write to an unmapped page at{' '}
                  <code>CR2 = NULL + 0x20</code>, while <code>G O E</code> marks GPL-clean plus an out-of-tree (
                  <code>O</code>), unsigned (<code>E</code>) kernel module.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> <code>G</code> means GPL-clean (<code>P</code> marks
                  proprietary); <code>0x0002</code> has <code>P=0</code> (not present, not protection fault) and{' '}
                  <code>W/R=1</code> (write, not read); and <code>CR2</code> holds a virtual address, not a physical
                  ECC DRAM address.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'sanitizers-and-production-triage',
      number: '11.3.2',
      title: 'Kernel Sanitizers (Lockdep, KASAN/MTE/KFENCE, KCSAN) & Staff Failure Playbook',
      depth: 'sota',
      summary:
        'Visualize how Lockdep proves deadlocks before they happen, how ARM64 MTE and x86-64 KFENCE bring memory safety to production fleets, how KCSAN traps data races, and master the dual-watchdog lockup, RCU stall, OOM, and NUMA triage playbooks.',
      prerequisites: ['Chapter 4 (SLUB & Reclaim)', 'Chapter 5 (Spinlocks, Mutexes & RCU)', 'Section 11.3.1 (Kernel Oops & kdump)'],
      terms: ['Lockdep', 'lock class', 'KASAN', 'shadow memory', 'ARM64 MTE', 'KFENCE', 'KCSAN', 'watchpoint', 'OOM killer', 'oom_score_adj', 'soft lockup', 'hard lockup', 'hrtimer', 'NMI watchdog', 'RCU CPU stall', 'jiffies', 'NUMA imbalance', 'zone_reclaim_mode'],
      slides: [
        {
          id: 'dynamic-kernel-sanitizers',
          title: 'Dynamic Kernel Sanitizers: Lockdep, KASAN (Shadow + MTE + KFENCE) & KCSAN',
          subtitle: 'Runtime detectors that turn rare production Heisenbugs into deterministic CI, syzkaller fuzzer, or canary fleet reports.',
          tag: 'State of the Art',
          fragments: 2,
          takeaway: 'Lockdep proves deadlocks mathematically on lock classes; ARM64 MTE & x86-64 KFENCE bring slab safety to production; KCSAN traps data races via software watchpoints.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <KernelSanitizersSvg />
              <div className="lab-grid-3">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.5rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.18rem' }}>
                      1. Lockdep (CI &amp; syzkaller)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Tracks <strong>lock classes</strong> (type/init-site, not per-instance) + IRQ contexts. Proves{' '}
                      <strong>AB-BA</strong> &amp; IRQ-inversion deadlocks with <em>zero</em> timing luck! Runs in CI &amp;{' '}
                      <code>syzkaller</code> (kernel fuzzer).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.5rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.18rem' }}>
                      2. KASAN + MTE + KFENCE (Prod!)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Catches <strong>OOB</strong> (Out-of-Bounds) &amp; <strong>UAF</strong> (Use-After-Free) bugs.{' '}
                      <strong>KASAN</strong> (Kernel Address Sanitizer, CI): 8:1 shadow + quarantine.{' '}
                      <strong>Prod fleets:</strong> <strong>ARMv8.5 MTE</strong> (Memory Tagging Extension, 4-bit HW
                      tags, ~5–10%) &amp; <strong>KFENCE</strong> (Kernel Electric-Fence, ~0–1% sampling guard-page
                      slab!).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.5rem 0.72rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.18rem' }}>
                      3. KCSAN (Data Races, 5.8+)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      <strong>KCSAN</strong> (Kernel Concurrency Sanitizer) probabilistically sets a{' '}
                      <strong>software watchpoint</strong> on plain memory accesses and stalls ~80 µs. If another CPU
                      concurrently writes without locks/<code>WRITE_ONCE</code> → instant race report!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Lockdep', 'lock class', 'AB-BA deadlock', 'KASAN', 'shadow memory', 'ARM64 MTE', 'KFENCE', 'KCSAN', 'watchpoint', 'syzkaller'],
          notes: (
            <>
              <p>
                Notice why <strong>Lockdep</strong> (Ingo Molnár, 2006) tracks <strong>lock classes</strong> rather
                than individual lock instances: a filesystem might have 100,000 <code>struct inode</code> locks, all
                sharing one lock class. If CPU 0 takes <code>class A → class B</code> at 10:00 AM and CPU 3 takes{' '}
                <code>class B → class A</code> at 10:05 AM (5 minutes later, zero contention!), Lockdep spots the
                cycle in its DAG and prints a mathematical proof of the deadlock! It also catches{' '}
                <strong>IRQ-safety inversions</strong> (taking a spinlock with IRQs enabled when a hardirq handler
                also acquires that same lock class — causing an instant single-CPU self-deadlock if the IRQ arrives
                mid-critical-section).
              </p>
              <Callout kind="research" title="Production Parity: ARM64 MTE & x86-64 KFENCE">
                Generic KASAN’s 1/8 RAM shadow + 2–3× CPU overhead plus freed-object <strong>quarantine</strong>{' '}
                (delaying slab reuse so UAF writes hit <code>0xFB</code> poison bytes) is too heavy for prod. In
                production fleets:
                <ul>
                  <li>
                    <strong>KFENCE (Kernel Electric-Fence, Linux 5.12+):</strong> ~0–1% overhead sampling allocator
                    on both x86-64 and ARM64 that randomly allocates objects from a dedicated pool bordered by
                    unmapped guard pages — catching rare slab OOB/UAF bugs across millions of servers.
                  </li>
                  <li>
                    <strong>ARMv8.5-A MTE (Memory Tagging Extension):</strong> stores a 4-bit allocation tag in the
                    top byte of every 64-bit pointer (ignored by address translation via TBI — Top Byte Ignore) and
                    compares it in silicon against a 4-bit tag on each 16-byte memory granule!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Runtime Locking Correctness Validator (Lockdep)',
              authors: 'Ingo Molnár',
              venue: 'Linux Kernel Documentation (Documentation/locking/lockdep-design.rst)',
              year: 2006,
            },
            {
              label: 'KCSAN: Kernel Concurrency Sanitizer',
              authors: 'Marco Elver (Google)',
              venue: 'Linux 5.8+ (Documentation/dev-tools/kcsan.rst)',
              year: 2020,
            },
            {
              label: 'KFENCE: Kernel Electric-Fence Sampling Memory Error Detector',
              authors: 'Marco Elver & Alexander Potapenko (Google)',
              venue: 'Linux 5.12+ (Documentation/dev-tools/kfence.rst)',
              year: 2021,
            },
          ],
        },
        {
          id: 'lockups-and-rcu-stalls',
          title: 'Dual-Watchdog Lockups (Soft vs. Hard) & RCU (Read-Copy-Update) CPU Stalls',
          subtitle: 'How Linux’s 3-layer heartbeat detects wedged CPUs even when hardware interrupts are disabled — and how RCU stalls trigger secondary OOMs.',
          tag: 'Failure Mechanics',
          fragments: 1,
          takeaway: 'Soft Lockup = IRQs ON (hrtimer sees watchdog/N starved >20s); Hard Lockup = IRQs OFF (PMU NMI bypasses CLI Clear-Interrupt-Flag / local_irq_disable() and sees 0 hrtimer ticks >10s).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <DualWatchdogSvg />
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', marginBottom: '0.2rem' }}>
                      RCU (Read-Copy-Update) CPU Stalls
                    </div>
                    <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--purple)', marginBottom: '0.25rem' }}>
                      rcu: INFO: rcu_preempt self-detected stall on CPU 7 (t=21000 jiffies)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      At <code>HZ=1000</code>, <code>21000 jiffies</code> = 21 seconds of kernel timer ticks without
                      CPU 7 passing a <strong>quiescent state</strong> (e.g., stuck inside <code>rcu_read_lock()</code>,
                      infinite kernel loop, or 100% <code>SCHED_FIFO</code> starvation). Frozen grace periods back up
                      millions of deferred <code>call_rcu()</code> frees → <strong>cascading OOM (Out-of-Memory)!</strong>
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.2rem' }}>
                      Triage Contrast: Soft vs. Hard Lockup vs. D-State Hung Task
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      <li><strong>Soft Lockup (&gt;20s):</strong> CPU spins in kernel with <em>IRQs ON</em> (<code>preempt_disable</code> / <code>spin_lock</code>).</li>
                      <li><strong>Hard Lockup (&gt;10s):</strong> CPU spins with <em>IRQs OFF</em> (x86 <code>CLI</code> Clear Interrupt Flag / <code>spin_lock_irqsave()</code> deadlock) — only PMU <strong>NMI</strong> breaks in!</li>
                      <li><strong>Hung Task (&gt;120s):</strong> Task sleeps in <strong>D-state</strong> (storage/NFS hang, CPU idle) — triage via <code>/proc/&lt;pid&gt;/stack</code> &amp; <code>sysrq-w</code>!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['soft lockup', 'hard lockup', 'watchdog/N', 'hrtimer', 'NMI watchdog', 'CLI', 'local_irq_disable', 'RCU CPU stall', 'jiffies', 'quiescent state'],
          notes: (
            <>
              <p>
                Understanding this exact 3-layer heartbeat hierarchy explains why Linux needs <em>both</em> a soft
                and hard lockup detector:
              </p>
              <ul>
                <li>
                  The <strong>soft-lockup detector</strong> runs inside a per-CPU <code>hrtimer</code> interrupt
                  handler. Every ~4 seconds it checks whether the pinned <code>SCHED_FIFO</code> thread{' '}
                  <code>watchdog/N</code> has touched its timestamp. If kernel code loops with preemption disabled
                  (IRQs still enabled), the <code>hrtimer</code> still fires and reports{' '}
                  <code>BUG: soft lockup - CPU#N stuck for 23s!</code>.
                </li>
                <li>
                  If buggy kernel code executes <code>CLI</code> / <code>local_irq_disable()</code> (for instance,
                  deadlocking on <code>spin_lock_irqsave()</code> or wedging in an MMIO driver read), even the
                  per-CPU <code>hrtimer</code> stops firing — completely blinding the soft-lockup detector! Only
                  the hardware <strong>PMU NMI watchdog</strong> fires a Non-Maskable Interrupt that ignores{' '}
                  <code>CLI</code>, sees zero <code>hrtimer</code> ticks over 10 seconds, and raises a{' '}
                  <strong>Hard Lockup</strong> (optionally triggering <code>kdump</code> via{' '}
                  <code>kernel.hardlockup_panic=1</code>).
                </li>
                <li>
                  <strong>Why an RCU CPU Stall Cascades into OOM:</strong> <code>RCU</code> (Read-Copy-Update)
                  defers freeing old kernel objects (<code>dentry</code>, <code>inode</code>, <code>sk_buff</code>)
                  via <code>call_rcu()</code> until every CPU passes a <strong>quiescent state</strong> (ending an
                  RCU read-side critical section / context switch). When one CPU stalls for{' '}
                  <code>t=21000 jiffies</code> (21 s at <code>HZ=1000</code>), grace periods freeze globally across
                  the entire host, queuing millions of unfreed structs until memory exhausts and triggers an OOM kill.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Linux Kernel Documentation: Softlockup and Hardlockup Detectors',
              authors: 'Linux Kernel Developers',
              venue: 'Documentation/admin-guide/lockup-watchdogs.rst',
            },
            {
              label: 'Linux Kernel Documentation: Debugging RCU CPU Stall Warnings',
              authors: 'Paul E. McKenney',
              venue: 'Documentation/RCU/stallwarn.rst',
            },
          ],
        },
        {
          id: 'production-failure-playbook',
          title: 'OOM (Out-of-Memory) Killer, NUMA (Non-Uniform Memory Access) Swap Insanity & Failure Playbook',
          subtitle: 'Visualize first-touch NUMA Node-0 exhaustion and master the complete 4-mode production triage cheat-sheet.',
          tag: 'Staff Playbook',
          fragments: 1,
          takeaway: 'Launch shared multi-socket DBs with numactl --interleave=all + vm.zone_reclaim_mode=0; protect critical daemons with oom_score_adj=-1000 and shed load early via PSI.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <NumaFirstTouchSvg />

              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--danger)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', marginBottom: '0.2rem' }}>
                      OOM Killer Hygiene (Global &amp; cgroup v2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                      When <code>kswapd</code> + direct reclaim fail, Linux kills the task maximizing{' '}
                      <code>RSS + swap + oom_score_adj</code> (range <strong><code>−1000</code> = immune</strong>{' '}
                      for <code>sshd</code>/<code>kubelet</code> to <strong><code>+1000</code> = kill first</strong>{' '}
                      for batch jobs). Track <code>memory.events</code> (<code>oom_kill</code>) &amp; pair{' '}
                      <code>memory.high</code> + <code>systemd-oomd</code> PSI triggers to shed load before thrashing!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', padding: '0.55rem 0.8rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', marginBottom: '0.2rem' }}>
                      4-Mode Staff Triage Quick Reference
                    </div>
                    <table className="state-trace-table" style={{ fontSize: '0.71rem' }}>
                      <tbody>
                        <tr>
                          <td className="mono" style={{ fontWeight: 650, color: 'var(--danger)' }}>OOM Kill</td>
                          <td><code>dmesg: Killed process</code> · check <code>memory.events</code> &amp; <code>oom_score_adj</code></td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ fontWeight: 650, color: 'var(--warn)' }}>Lockup</td>
                          <td>Soft (IRQs ON, &gt;20s) vs. Hard (NMI, IRQs OFF, &gt;10s)</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ fontWeight: 650, color: 'var(--purple)' }}>RCU Stall</td>
                          <td><code>t=21000 jiffies</code> → blocked quiescent state → cascading OOM</td>
                        </tr>
                        <tr>
                          <td className="mono" style={{ fontWeight: 650, color: 'var(--accent)' }}>NUMA Skew</td>
                          <td><code>numastat</code>: <code>numa_miss</code> (Node 0 spilled) / <code>numa_foreign</code> (Node 1 took it)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['OOM killer', 'oom_score_adj', 'NUMA swap insanity', 'numa_miss', 'numa_foreign', 'zone_reclaim_mode', 'numactl --interleave=all'],
          notes: (
            <>
              <Callout kind="production" title="Real-World Application: Kernel & Database Production Reliability Forensics">
                Large-scale stateful databases (PostgreSQL, MySQL/InnoDB, RocksDB, ClickHouse) stress every OS
                subsystem from Chapters 1–9:
                <ul>
                  <li>
                    <strong>NUMA “Swap Insanity” &amp; <code>vm.zone_reclaim_mode</code>:</strong> When a single
                    initialization thread allocates a 200 GiB shared buffer pool on a 256 GiB dual-socket server,
                    Linux’s default first-touch policy maps all 128 GiB of Node 0 first. With{' '}
                    <code>vm.zone_reclaim_mode=1</code>, the kernel aggressively reclaims and swaps Node 0 pages
                    rather than spilling to free RAM on Node 1! Always set <code>vm.zone_reclaim_mode=0</code>{' '}
                    (remote DRAM at ~145 ns is ~30,000× faster than NVMe swap!) and launch large shared DBs with{' '}
                    <code>numactl --interleave=all</code> (or shard one instance per NUMA socket).
                  </li>
                  <li>
                    <strong>Reading <code>numastat</code>:</strong> <code>numa_miss</code> counts pages intended
                    for a node that spilled elsewhere because it was full; <code>numa_foreign</code> is the
                    matching counter on the remote node that absorbed that spilled allocation.
                  </li>
                  <li>
                    <strong>RCU Stalls Cascading into OOM:</strong> A single storage or NIC driver bug stuck in
                    a kernel loop blocks RCU grace periods system-wide; within seconds, millions of freed{' '}
                    <code>dentry</code>/<code>inode</code>/<code>sk_buff</code> structs queued on{' '}
                    <code>call_rcu()</code> cannot be reclaimed, triggering secondary OOM kills that look like
                    a memory leak unless you check <code>dmesg</code> for the earlier{' '}
                    <code>rcu_preempt self-detected stall</code>!
                  </li>
                </ul>
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The MySQL “Swap Insanity” Problem and the Effects of the NUMA Architecture',
              authors: 'Jeremy Cole',
              year: 2010,
              note: 'Classic production post-mortem explaining first-touch NUMA imbalance and numactl --interleave=all.',
            },
          ],
        },
        {
          id: 'forensics-capstone-check',
          title: 'Capstone Retrieval Check: Hard Lockup vs. Soft Lockup vs. RCU Stall',
          subtitle: 'Diagnose the exact hardware mechanism behind a fatal production watchdog message.',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="A production database host freezes and kdump captures the following dmesg line right before panic: NMI watchdog: Watchdog detected hard LOCKUP on cpu 14 (triggered after 10 seconds)."
              prompt="What exact condition on CPU 14 caused the NMI watchdog to fire — and why could the normal soft-lockup detector NOT catch it?"
              options={[
                {
                  id: 'a',
                  label: 'CPU 14 had hardware interrupts (IRQs) disabled for >10s (e.g., spin_lock_irqsave deadlock), stopping its hrtimer tick — only a Non-Maskable Interrupt (PMU NMI) could preempt it',
                  detail: 'Soft lockup relies on hrtimer interrupts still firing to notice that watchdog/14 hasn’t scheduled',
                },
                {
                  id: 'b',
                  label: 'CPU 14 ran a userspace while(1) loop at SCHED_OTHER priority for >10s, starving the kernel',
                  detail: 'Userspace loops disable hardware interrupts on Linux',
                },
                {
                  id: 'c',
                  label: 'CPU 14 suffered an OOM kill inside cgroup v2 memory.max',
                  detail: 'OOM kills always manifest as NMI hard lockups',
                },
                {
                  id: 'd',
                  label: 'CPU 14 was throttled by cgroup cpu.max for 10 seconds',
                  detail: 'cgroup bandwidth throttling triggers the NMI PMU watchdog',
                },
              ]}
              correctId="a"
              explanation="The soft-lockup detector runs inside a per-CPU hrtimer interrupt handler and checks whether the high-priority watchdog/N thread has been scheduled recently — so it only works while hardware interrupts are ENABLED. When buggy kernel code disables IRQs (e.g., deadlocking while holding spin_lock_irqsave()), even timer interrupts stop firing on CPU 14. The hardware PMU NMI watchdog fires a Non-Maskable Interrupt that cannot be masked by CLI/local_irq_disable(), observes zero hrtimer ticks over 10 seconds, and raises a Hard Lockup!"
            />
          ),
          terms: ['hard lockup', 'soft lockup', 'NMI watchdog', 'hrtimer', 'spin_lock_irqsave'],
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 11 — the Staff/Principal Systems Engineering capstone! Let’s review
                why each option resolves cleanly:
              </p>
              <ul>
                <li>
                  <strong>Why (a) is right:</strong> Soft lockups require <code>hrtimer</code> interrupts to keep
                  firing while kernel preemption is disabled. When a bug holds IRQs disabled (<code>CLI</code> /{' '}
                  <code>spin_lock_irqsave()</code>), timer interrupts never run on CPU 14 — only the hardware{' '}
                  <strong>PMU NMI</strong> breaks in, observes 0 <code>hrtimer</code> ticks over 10 s, and triggers the
                  Hard Lockup.
                </li>
                <li>
                  <strong>Why (b), (c), and (d) fail:</strong> A userspace <code>SCHED_OTHER</code> loop runs with
                  IRQs enabled and preemptible, so timer interrupts and <code>watchdog/14</code> still run normally;
                  cgroup <code>memory.max</code> OOM kills and <code>cpu.max</code> bandwidth throttling never mask
                  hardware interrupts or trigger the NMI watchdog.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
