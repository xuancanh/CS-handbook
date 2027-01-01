import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

function HappensBeforeGraphSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Happens-Before directed acyclic graph combining intra-thread Sequenced-Before edges, inter-thread Synchronizes-With release-acquire edge, and release sequence RMWs"
    >
      <defs>
        <marker id="hb-sb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="hb-sw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Thread 0 column */}
      <rect x="16" y="12" width="264" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="148" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Thread 0 (Producer)
      </text>

      <rect x="34" y="46" width="228" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="148" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A: data = 42; (non-atomic)
      </text>

      <line x1="148" y1="82" x2="148" y2="106" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hb-sb)" />
      <text x="158" y="98" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        sb (Sequenced-Before)
      </text>

      <rect x="34" y="110" width="228" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="148" y="128" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B: flag.store(1, release)
      </text>
      <text x="148" y="143" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Modification Order (mo) head
      </text>

      <rect x="34" y="162" width="228" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="148" y="183" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Optional RMW: fetch_add(1, relaxed)
      </text>

      {/* Synchronizes-With Arrow */}
      <path
        d="M 262 130 C 318 130, 326 92, 378 92"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.2"
        strokeDasharray="5 3"
        markerEnd="url(#hb-sw)"
      />
      <rect x="278" y="64" width="114" height="22" rx="11" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="335" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        sw (Reads 1!)
      </text>

      {/* Thread 1 column */}
      <rect x="382" y="12" width="264" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="514" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Thread 1 (Consumer)
      </text>

      <rect x="400" y="72" width="228" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="514" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        C: flag.load(acquire) → 1
      </text>
      <text x="514" y="105" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Observes B (or RMW chain)
      </text>

      <line x1="514" y1="112" x2="514" y2="144" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hb-sb)" />
      <text x="524" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        sb
      </text>

      <rect x="400" y="148" width="228" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="514" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        D: r1 = data; (== 42!)
      </text>
      <text x="514" y="181" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        A →hb B →sw C →hb D (DRF!)
      </text>

      {/* Right Summary Box: Release Sequence */}
      <rect x="662" y="12" width="162" height="196" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="743" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Release Sequence
      </text>
      <text x="674" y="56" fontSize="9.8" fill="var(--text-secondary)">
        In C++20, if B is a
      </text>
      <text x="674" y="72" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        release store
      </text>
      <text x="674" y="88" fontSize="9.8" fill="var(--text-secondary)">
        followed in mo by
      </text>
      <text x="674" y="104" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        relaxed RMWs
      </text>
      <text x="674" y="120" fontSize="9.8" fill="var(--text-secondary)">
        (fetch_sub / CAS),
      </text>
      <text x="674" y="136" fontSize="9.8" fill="var(--text-secondary)">
        an acquire load reading
      </text>
      <text x="674" y="152" fontSize="9.8" fill="var(--text-secondary)">
        any RMW still syncs
      </text>
      <text x="674" y="168" fontSize="9.8" fill="var(--text-secondary)">
        with B! (Used by
      </text>
      <text x="674" y="184" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Arc::drop / shared_ptr)
      </text>
    </svg>
  );
}

function MemoryOrderBarriersSvg() {
  const orders = [
    {
      name: 'relaxed',
      scope: 'Atomicity + Mod. Order only',
      rule: 'No cross-address barriers (R/W move freely)',
      use: 'Counters, stats, refcount increments',
      tone: 'var(--text-muted)',
      bg: 'var(--bg-subtle)',
    },
    {
      name: 'consume (C++26 deprec.)',
      scope: 'Data-dependency chain only',
      rule: 'Promoted to acquire (fragile compiler deps)',
      use: 'Historical Read-Copy-Update (RCU) deref',
      tone: 'var(--warn)',
      bg: 'var(--warn-soft)',
    },
    {
      name: 'acquire (loads / RMW)',
      scope: 'One-way downward barrier ↓',
      rule: 'No later R/W can hoist BEFORE this load',
      use: 'Lock acquisition, consumer flag/ptr load',
      tone: 'var(--accent)',
      bg: 'var(--accent-soft)',
    },
    {
      name: 'release (stores / RMW)',
      scope: 'One-way upward barrier ↑',
      rule: 'No earlier R/W can sink AFTER this store',
      use: 'Lock unlock, producer flag/payload publish',
      tone: 'var(--teal)',
      bg: 'var(--teal-soft)',
    },
    {
      name: 'acq_rel (RMW only)',
      scope: 'Both one-way barriers ↑↓',
      rule: 'Earlier ops stay above; later ops stay below',
      use: 'CAS loops, Arc::drop last-owner check',
      tone: 'var(--purple)',
      bg: 'var(--purple-soft)',
    },
    {
      name: 'seq_cst (default)',
      scope: 'acq_rel + Total Global Order S',
      rule: 'All seq_cst ops share 1 global order (no SB)',
      use: 'Dekker/Peterson flags, default safe atomics',
      tone: 'var(--ok)',
      bg: 'var(--ok-soft)',
    },
  ];

  return (
    <svg
      viewBox="0 0 920 234"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 920, margin: '0 auto' }}
      role="img"
      aria-label="Reference chart of the six C++20 memory orders from relaxed to seq_cst with barrier direction and production use cases"
    >
      <rect x="12" y="8" width="896" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="26" y="29" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        MEMORY ORDER
      </text>
      <text x="200" y="29" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        BARRIER SCOPE
      </text>
      <text x="398" y="29" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        REORDERING CONSTRAINT
      </text>
      <text x="652" y="29" fontSize="10.2" fontWeight="700" fill="var(--text-muted)">
        TYPICAL USE
      </text>
      <line x1="20" y1="36" x2="900" y2="36" stroke="var(--border)" />

      {orders.map((o, i) => {
        const y = 44 + i * 30;
        return (
          <g key={o.name} transform={`translate(20, ${y})`}>
            <rect x="0" y="0" width="170" height="24" rx="5" fill={o.bg} />
            <text x="9" y="16" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={o.tone}>
              {o.name}
            </text>
            <text x="180" y="16" fontSize="9.8" fontWeight="600" fill="var(--text)">
              {o.scope}
            </text>
            <text x="378" y="16" fontSize="9.6" fill="var(--text-secondary)">
              {o.rule}
            </text>
            <text x="632" y="16" fontSize="9.5" fill="var(--text-muted)">
              {o.use}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ArmLdaprVsLdarSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between ARMv8.0 RCsc STLR followed by LDAR stalling on store buffer drain versus ARMv8.3 RCpc STLR followed by LDAPR bypassing without stalling"
    >
      {/* Left: ARMv8.0 RCsc */}
      <rect x="16" y="12" width="394" height="182" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        ARMv8.0: STLR → LDAR (RCsc Over-Ordering)
      </text>
      <rect x="32" y="48" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="115" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        STLR w1, [x]
      </text>
      <text x="115" y="83" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Release store in SB
      </text>

      <rect x="224" y="48" width="170" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="309" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        LDAR w0, [y]
      </text>
      <text x="309" y="83" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        STALLS waiting STLR!
      </text>

      <rect x="32" y="106" width="362" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="44" y="127" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Why RCsc is stricter than C++ acquire:
      </text>
      <text x="44" y="146" fontSize="10" fill="var(--text-secondary)">
        RCsc forbids STLR → LDAR reordering across different addresses,
      </text>
      <text x="44" y="163" fontSize="10" fill="var(--text-secondary)">
        forcing LDAR to pay full seq_cst store-buffer drain latency!
      </text>

      {/* Right: ARMv8.3 RCpc */}
      <rect x="430" y="12" width="394" height="182" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="12" fontWeight="700" fill="var(--ok)">
        ARMv8.3+: STLR → LDAPR (True RCpc Acquire)
      </text>
      <rect x="446" y="48" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="529" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        STLR w1, [x]
      </text>
      <text x="529" y="83" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Release store in SB
      </text>

      <rect x="638" y="48" width="170" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="723" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        LDAPR w0, [y]
      </text>
      <text x="723" y="83" textAnchor="middle" fontSize="9.5" fill="var(--ok)">
        Executes immediately!
      </text>

      <rect x="446" y="106" width="362" height="72" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="458" y="127" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Matches C++20 acquire semantics exactly:
      </text>
      <text x="458" y="146" fontSize="10" fill="var(--text-secondary)">
        LDAPR blocks later ops hoisting above it, while permitting bypass
      </text>
      <text x="458" y="163" fontSize="10" fill="var(--text-secondary)">
        of prior STLR (unlocking ~15–30% faster mutex &amp; queue reads).
      </text>
    </svg>
  );
}

function OotaCausalLoopSvg() {
  return (
    <svg
      viewBox="0 0 840 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Out-of-Thin-Air circular justification paradox in Load Buffering with relaxed data dependencies"
    >
      <defs>
        <marker id="oota-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="16" y="12" width="360" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="32" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        LB + Data Dependency (Init: x = 0, y = 0)
      </text>
      <text x="32" y="56" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T0: r0 = x.load(relaxed);
      </text>
      <text x="32" y="75" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}y.store(r0, relaxed);
      </text>
      <text x="32" y="102" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T1: r1 = y.load(relaxed);
      </text>
      <text x="32" y="121" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}x.store(r1, relaxed);
      </text>
      <rect x="32" y="138" width="328" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="196" y="159" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive C++11/14 spec allows: r0 = 42, r1 = 42!
      </text>

      {/* Right: Circular self-fulfilling loop */}
      <rect x="404" y="12" width="420" height="174" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Circular Justification Violates Causality
      </text>
      <rect x="424" y="50" width="160" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="504" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. T0 guesses r0 = 42
      </text>
      <text x="504" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        writes y ← 42 early
      </text>

      <rect x="644" y="50" width="160" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="724" y="69" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. T1 reads y == 42
      </text>
      <text x="724" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--danger)">
        writes x ← 42
      </text>

      <path d="M 584 72 L 640 72" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#oota-arr)" />
      <path d="M 724 94 C 724 124, 504 124, 504 98" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#oota-arr)" />

      <text x="614" y="138" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        3. T1’s store x=42 retroactively justifies T0 reading 42!
      </text>
      <text x="614" y="158" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        No CPU does this—yet banning all R→W breaks optimization.
      </text>
      <text x="614" y="174" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--purple)">
        Solved formally by Promising Semantics 2.0 (POPL 2017 / PLDI 2020)
      </text>
    </svg>
  );
}

const ISA_LOWERING_CODE = `; === 1. x86-64 (TSO hardware preserves R->R, W->W, R->W) ===
load_acquire:   mov eax, [rdi]       ; 0 fences! TSO preserves R->R, R->W
store_release:  mov [rdi], esi       ; 0 fences! TSO preserves W->W, R->W
store_seq_cst:  xchg [rdi], esi      ; implicit LOCK drains Store Buffer!
load_seq_cst:   mov eax, [rdi]       ; 0 fences (XCHG on stores suffices)

; === 2. ARMv8.0 (RCsc) vs ARMv8.3-A (RCpc) ===
arm80_acquire:  ldar  w0, [x0]       ; RCsc: stalls behind older STLR!
arm83_acquire:  ldapr w0, [x0]       ; RCpc (-march=armv8.3-a): no STLR stall
arm_release:    stlr  w1, [x0]       ; RCsc/RCpc release store
arm_rmw_acqrel: ldaxr / stlxr (or ldaddal w1, w0, [x0] with LSE)

; === 3. RISC-V RVWMO ===
rv_acquire:     lw a0, 0(a1); fence r,rw
rv_release:     fence rw,w;   sw a0, 0(a1)
rv_store_sc:    fence rw,w;   sw a0, 0(a1); fence rw,rw
rv_rmw_sc:      amoswap.w.aqrl t0, a0, (a1)  ; atomic RMW without extra fence`;

const TOOLING_CLI_CODE = `# 1. Dynamic Happens-Before Race Detector (ThreadSanitizer)
clang++ -O2 -g -fsanitize=thread -fno-omit-frame-pointer lockfree.cpp -o test_tsan
RUSTFLAGS="-Zsanitizer=thread" cargo +nightly test --target x86_64-unknown-linux-gnu

# 2. Verify Emitted Barriers (Check LDAPR vs LDAR, XCHG vs MOV)
objdump -d -S --disassemble=ring_pop ./build/server_arm64
# Look for ldapr (with -march=armv8.3-a) instead of ldar or missing stlr!

# 3. Exhaustive Weak-Memory Permutation Checking (Rust Loom)
RUSTFLAGS="--cfg loom" cargo test --release --test spsc_loom

# 4. Hardware Cache-Line Bouncing / False Sharing Audit (Linux perf c2c)
perf c2c record -F 60000 -a -- ./server_bin
perf c2c report --stdio -i perf.data   # Inspect Remote/Local HITM cache lines`;

export const scDrfAndHardwareFencesTopic: Topic = {
  id: 'sc-drf-and-hardware-fences',
  number: '2.2',
  title: 'SC-DRF, Acquire-Release, ARM64 LDAPR & Production Tooling',
  summary:
    'Formalize the SC-for-DRF Theorem (Adve & Hill 1990), C++20/Rust happens-before and release sequences, Rust Send/Sync vs. JVM JMM, hardware lowering to x86-64 vs. ARMv8.3 LDAPR, the Out-of-Thin-Air frontier, and live TSan/objdump/Loom/perf-c2c tooling.',
  status: 'ready',
  sections: [
    {
      id: 'sc-drf-and-happens-before',
      number: '2.2.1',
      title: 'SC-DRF Theorem, Data Races & Happens-Before',
      depth: 'mechanism',
      summary:
        'Prove the SC-for-DRF contract, separate undefined-behavior Data Races from semantic race conditions, master the six C++20 memory orders, and contrast C++20, Rust Send/Sync, and JVM JMM.',
      prerequisites: ['Section 2.1.2 (Store Buffering, Message Passing, Hardware Reordering)'],
      terms: [
        'SC-for-DRF Theorem',
        'Data Race (UB vs. Benign)',
        'Sequenced-Before',
        'Synchronizes-With',
        'Happens-Before',
        'Release Sequence',
      ],
      slides: [
        {
          id: 'sc-drf-theorem-formal',
          title: 'The SC-for-DRF Theorem (Adve & Hill, ISCA 1990)',
          subtitle: 'The formal grand bargain uniting fast weak hardware with sane programmer reasoning',
          tag: 'Mechanism · Fundamental Theorem',
          takeaway:
            'SC-for-DRF guarantees that if a program using seq_cst synchronization has zero data races under all Sequentially Consistent executions, every weak-memory execution is indistinguishable from SC.',
          visual: (
            <Derivation
              title="Formalizing SC-for-DRF & Data-Race-Free Execution"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Conflicting Accesses on a Memory Location',
                  tex: String.raw`\text{Conflict}(a, b) \iff \text{loc}(a) \cap \text{loc}(b) \neq \emptyset \;\land\; (\text{isWrite}(a) \lor \text{isWrite}(b))`,
                  note: 'Two operations conflict if they touch the same scalar object (or overlapping bitfields) and at least one writes.',
                },
                {
                  label: '2. Formal Data Race (C++20 / Rust Definition)',
                  tex: String.raw`\text{DataRace}(a, b) \iff \text{Conflict}(a, b) \;\land\; \neg(a \prec_{\text{hb}} b) \;\land\; \neg(b \prec_{\text{hb}} a) \;\land\; (\neg\text{atomic}(a) \lor \neg\text{atomic}(b))`,
                  note: 'Conflicting accesses from different threads unordered by Happens-Before (hb) where at least one is non-atomic = Undefined Behavior (UB).',
                },
                {
                  label: '3. SC-for-DRF Theorem (Adve & Hill, 1990)',
                  tex: String.raw`\forall P\text{ (all atomics }\mathtt{seq\_cst}\text{)}:\;\; \text{DRF}_{\text{SC}}(P) \implies \text{Exec}_{\text{WeakHW}}(P) \equiv \text{Exec}_{\text{SC}}(P)`,
                  note: 'Antecedent requires all atomic operations to be memory_order_seq_cst (Adve–Hill synchronization): then zero data races in SC guarantees SC under weak hardware + compiler (relaxed/acq_rel can break SC without a data race!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Data Race ≠ Race Condition</strong>:
              </p>
              <ul>
                <li>
                  <strong>Data Race (Memory-Model Violation):</strong> Two conflicting unsynchronized accesses where at
                  least one is non-atomic. In C++11/20 and Rust, a single data race grants the compiler license to produce
                  <em>arbitrary Undefined Behavior (UB)</em> across the entire program (e.g., deleting null checks or
                  corrupting control flow).
                </li>
                <li>
                  <strong>Race Condition (Application Logic Bug):</strong> Two threads acquire a mutex properly (zero data
                  races!), yet execute a check-then-act sequence in an unintended interleaving (e.g., balance double
                  withdrawal). <code>std::atomic</code> and mutexes eliminate data races, not logic race conditions.
                </li>
              </ul>
              <Callout kind="research" title="Origin of Modern Memory Models">
                Sarita V. Adve and Mark D. Hill, <em>"Weak Ordering — A New Definition"</em> (ISCA 1990), formalized
                Sequential Consistency for Data-Race-Free programs (SC-for-DRF), which directly underpins C++11/20, Rust,
                and the Java Memory Model.
              </Callout>
            </>
          ),
          terms: ['SC-for-DRF Theorem', 'Data Race (UB vs. Benign)', 'Happens-Before'],
          references: [
            {
              label: 'Weak Ordering — A New Definition',
              authors: 'Sarita V. Adve, Mark D. Hill',
              venue: 'ACM/IEEE ISCA',
              year: 1990,
            },
          ],
        },
        {
          id: 'happens-before-relations-svg',
          title: 'Building Happens-Before: Sequenced-Before + Synchronizes-With',
          subtitle: 'Tracing exact directed edges and Release Sequences across producer and consumer threads',
          tag: 'Mechanism · Formal Axioms',
          fragments: 3,
          takeaway:
            'Happens-Before is the transitive closure of intra-thread Sequenced-Before and inter-thread Synchronizes-With—extending across atomic RMW release sequences.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HappensBeforeGraphSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Sequenced-Before (sb)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Intra-thread evaluation order: on Thread 0, <code>data = 42</code> is sequenced-before{' '}
                      <code>flag.store(1, release)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Synchronizes-With (sw)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Inter-thread runtime pairing: when an <code>acquire</code> load reads the value written by a{' '}
                      <code>release</code> store (or its release sequence), <code>B →sw C</code> forms.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Release Sequence (Arc::drop)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In reference counting, threads decrement via <code>fetch_sub(1, release)</code>; only the final
                      thread reaching <code>1 → 0</code> issues <code>fence(acquire)</code> and syncs with ALL prior drops!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                C++20 tightened the definition of a <strong>Release Sequence</strong> (via P0982R1): starting from a
                release store <code>B</code> on atomic <code>M</code>, the release sequence consists of <code>B</code>{' '}
                followed by any contiguous chain of <strong>atomic Read-Modify-Write (RMW) operations</strong> on{' '}
                <code>M</code> (even <code>memory_order_relaxed</code> RMWs) in <code>M</code>’s modification order{' '}
                <code>mo</code>. Plain non-RMW relaxed stores no longer extend a release sequence in C++20.
              </p>
              <p>
                This exact rule powers Rust’s <code>std::sync::Arc::drop</code> and C++’s <code>std::shared_ptr</code>:
                every clone decrement runs <code>refcount.fetch_sub(1, Release)</code>, and when the last owner sees{' '}
                <code>old == 1</code>, a single <code>atomic::fence(Acquire)</code> synchronizes with <em>every</em>{' '}
                earlier thread’s <code>Release</code> decrement before running the destructor!
              </p>
            </>
          ),
          terms: ['Sequenced-Before', 'Synchronizes-With', 'Happens-Before', 'Release Sequence'],
        },
        {
          id: 'six-memory-orders-reference',
          title: 'C++20 / Rust Atomic Ordering Spectrum: From Relaxed to SeqCst',
          subtitle: 'One-way roach-motel barriers (acquire/release) versus total global order (seq_cst)',
          tag: 'Mechanism · Reference Matrix',
          fragments: 2,
          takeaway:
            'Acquire/Release create a one-way barrier for single-variable handoff; SeqCst adds a single total global order S across ALL SeqCst operations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MemoryOrderBarriersSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.72rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Roach-Motel Semantics (Acquire / Release)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Operations can move <em>into</em> a critical section (store before <code>acquire</code> can sink;
                      load after <code>release</code> can hoist), never <em>out</em> of it—just like locking/unlocking a
                      mutex.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.72rem 0.9rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why acq_rel ≠ seq_cst
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>acq_rel</code> synchronizes threads touching the <em>same</em> atomic variable. Only{' '}
                      <code>seq_cst</code> establishes a single total order <code>S</code> across <em>different</em>{' '}
                      variables (preventing Store Buffering!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>How to Read the Six-Order Table Above:</strong> Start at the top with <code>relaxed</code>, which
                only guarantees atomicity of a single variable and a consistent per-variable Modification Order—allowing
                surrounding non-atomic loads and stores to cross it freely. Move down to <code>acquire</code> (loads)
                and <code>release</code> (stores), which act as one-way &ldquo;roach-motel&rdquo; gates around a
                critical section: work can move <em>into</em> the guarded region, never <em>out</em>.
              </p>
              <p>
                Note that Rust’s <code>std::sync::atomic::Ordering</code> exposes 5 of the 6 variants (omitting{' '}
                <code>consume</code>, which compilers universally promoted to <code>acquire</code> and C++26 formally
                deprecates). Also watch a classic subtlety: <code>seq_cst</code> only guarantees a single global order{' '}
                <code>S</code> among operations that <em>all</em> use <code>seq_cst</code>—mixing{' '}
                <code>relaxed</code> or <code>acq_rel</code> operations on a multi-variable litmus test drops back to
                acquire/release visibility.
              </p>
            </>
          ),
          terms: ['SC-for-DRF Theorem', 'Synchronizes-With'],
        },
        {
          id: 'rust-aliasing-and-jmm-comparison',
          title: 'Rust Ownership vs. C++20 vs. Java Memory Model (JMM)',
          subtitle: 'Three distinct language philosophies for enforcing or surviving Data-Race-Freedom',
          tag: 'Mechanism · Cross-Language Models',
          fragments: 2,
          takeaway:
            'C++20 trusts you to avoid Data Races (UB if violated); Rust proves DRF statically via Send/Sync; the JVM preserves memory safety even on racy code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ padding: '0.75rem 0.9rem', background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Language Memory Model Comparison Matrix</div>
                <table className="state-trace-table" style={{ fontSize: '0.8rem' }}>
                  <thead>
                    <tr>
                      <th>Language</th>
                      <th>Data Race Consequence</th>
                      <th>Enforcement Mechanism</th>
                      <th>Special Publication Guarantee</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>C++20 / C11</td>
                      <td><strong>Full-Program UB</strong></td>
                      <td>Programmer discipline (<code>std::atomic</code>, <code>std::mutex</code>)</td>
                      <td>Magic statics (function-local static init is thread-safe)</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>Rust</td>
                      <td><strong>Prevented in Safe Rust</strong> (UB in <code>unsafe</code>)</td>
                      <td><code>Send</code> / <code>Sync</code> traits + <code>&amp;mut</code> aliasing XOR mutability</td>
                      <td><code>UnsafeCell&lt;T&gt;</code> is the sole interior-mutability gate</td>
                    </tr>
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>JVM (JMM)</td>
                      <td><strong>No UB</strong> (Type &amp; memory safe)</td>
                      <td><code>volatile</code> (seq_cst) + <code>VarHandle</code> (<code>acquire/release/opaque</code>)</td>
                      <td><code>final</code> field freeze: safe publication without <code>volatile</code>!</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Rust’s Static DRF Proof
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because safe Rust forbids sharing a mutable reference (<code>&amp;mut T</code>) across threads
                      and marks raw unsynchronized cells <code>!Sync</code>, conflicting non-atomic accesses are a
                      compile error.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      JMM Security &amp; Final Freeze
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Java sandboxes untrusted bytecode: a data race cannot corrupt <code>String</code> immutability or
                      forge pointers. The JVM emits a store-store barrier after constructors with <code>final</code>{' '}
                      fields.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two subtle traps practitioners hit across languages:
              </p>
              <ul>
                <li>
                  <strong>Rust <code>unsafe</code> &amp; <code>&amp;mut</code> Aliasing UB:</strong> Even without
                  concurrency, creating two live <code>&amp;mut</code> references to the same address via raw pointers is
                  instant Undefined Behavior under Rust’s Stacked/Tree Borrows aliasing model (verified by <code>MIRI</code>).
                </li>
                <li>
                  <strong>Java 64-bit Tearing &amp; <code>VarHandle</code>:</strong> Prior to Java 9, only{' '}
                  <code>volatile</code> (full <code>seq_cst</code>) existed for lock-free fields. Since Java 9,{' '}
                  <code>java.lang.invoke.VarHandle</code> provides <code>getAcquire</code> / <code>setRelease</code> /{' '}
                  <code>getOpaque</code> so JVM libraries (like <code>ConcurrentHashMap</code> and Disruptor) can avoid
                  needless <code>seq_cst</code> store-buffer stalls on ARM64.
                </li>
              </ul>
              <Callout kind="research" title="Verified Foundations: JMM & RustBelt">
                Manson, Pugh, &amp; Adve, <em>"The Java Memory Model"</em> (POPL 2005); Jung, Jourdan, Krebbers, &amp;
                Dreyer, <em>"RustBelt: Securing the Foundations of the Rust Programming Language"</em> (POPL 2018).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Java Memory Model',
              authors: 'Jeremy Manson, William Pugh, Sarita V. Adve',
              venue: 'ACM POPL',
              year: 2005,
            },
            {
              label: 'RustBelt: Securing the Foundations of the Rust Programming Language',
              authors: 'Ralf Jung, Jacques-Henri Jourdan, Robbert Krebbers, Derek Dreyer',
              venue: 'ACM POPL',
              year: 2018,
            },
          ],
        },
        {
          id: 'sc-drf-check-question',
          title: 'Diagnostic Check: Acquire-Release vs. SeqCst',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'Release/Acquire prevents Message Passing anomalies on a shared flag, NOT Store Buffering across two independent variables.',
          visual: (
            <CheckQuestion
              scenario="In Store Buffering (x = 0, y = 0 initially), Thread 0 runs x.store(1, memory_order_release); r0 = y.load(memory_order_acquire); and Thread 1 runs y.store(1, memory_order_release); r1 = x.load(memory_order_acquire)."
              prompt="Can Thread 0 observe r0 == 0 AND Thread 1 observe r1 == 0 under C++20 / Rust Acquire-Release semantics?"
              options={[
                {
                  id: 'a',
                  label: 'No, because release flushes the CPU store buffer before the next acquire load runs.',
                  detail: 'Release forces every prior store globally visible immediately before any following load executes.',
                },
                {
                  id: 'b',
                  label: 'No, because release on x and acquire on y form a transitive synchronizes-with edge.',
                  detail: 'Pairing any release store with any acquire load establishes global Sequential Consistency.',
                },
                {
                  id: 'c',
                  label: 'Yes, because release prevents earlier ops sinking, NOT a later acquire load hoisting.',
                  detail: 'One-way barriers leave store-to-load ordering unconstrained and create no edge when reading 0.',
                },
                {
                  id: 'd',
                  label: 'Yes, because atomic stores without seq_cst are allowed to tear across 64-byte lines.',
                  detail: 'Atomicity prevents value tearing only when every atomic instruction uses memory_order_seq_cst.',
                },
              ]}
              correctId="c"
              explanation="Release only stops prior operations from sinking AFTER the store; Acquire only stops later operations from hoisting BEFORE the load. Neither prevents a younger acquire load from executing (or reading stale cache) ahead of an older release store—and when both loads read 0, no synchronizes-with edge forms. Preventing (0, 0) in Store Buffering requires memory_order_seq_cst."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Step-by-Step Reasoning:</strong> Recall the one-way barrier rule from the matrix above: a{' '}
                <code>release</code> store blocks <em>prior</em> operations from sinking past it, and an{' '}
                <code>acquire</code> load blocks <em>later</em> operations from hoisting before it. Neither prevents an{' '}
                <code>acquire</code> load from bypassing an <em>older</em> <code>release</code> store to a different
                address (which is why Option A and Option B are wrong).
              </p>
              <p>
                When Thread 0’s store <code>x = 1</code> sits in its store buffer and Thread 1’s store <code>y = 1</code>{' '}
                sits in its store buffer, both <code>acquire</code> loads read <code>0</code>—and because neither load
                read the value stored by the other thread, <em>zero Synchronizes-With edges form</em>. Only{' '}
                <code>memory_order_seq_cst</code> drains store buffers to forbid <code>(0, 0)</code>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'isa-lowering-and-ldapr',
      number: '2.2.2',
      title: 'Hardware Lowering: x86-64 vs. ARMv8 LDAR/STLR & LDAPR',
      depth: 'internals',
      summary:
        'Map C++20/Rust memory orders to exact assembly on x86-64, ARMv8.0 (RCsc LDAR/STLR), ARMv8.3 (RCpc LDAPR), and RISC-V RVWMO, and quantify local vs. cross-NUMA barrier latency cliffs.',
      prerequisites: ['Section 2.2.1 (C++20 memory_order semantics, Synchronizes-With, SeqCst)'],
      terms: [
        'LOCK XCHG / MFENCE',
        'LDAR / STLR (RCsc)',
        'ARMv8.3 LDAPR (RCpc)',
        'RISC-V RVWMO (.aq/.rl)',
      ],
      slides: [
        {
          id: 'isa-lowering-code-walkthrough',
          title: 'Compiling C++20 Atomics: x86-64 vs. ARMv8.0 vs. ARMv8.3+ & RISC-V',
          subtitle: 'Inspecting the exact machine instructions emitted by GCC/Clang/rustc across ISAs',
          tag: 'Internals · Compiler ISA Emission',
          takeaway:
            'On x86-64, acquire/release cost zero fence instructions (only seq_cst stores emit XCHG/MFENCE); on ARMv8.0, LDAR/STLR over-orders acquire-release as RCsc.',
          visual: (
            <CodeWalkthrough
              title="C++20 / Rust Atomic Lowering Across Three Production ISAs"
              filename="atomics_lowering.s"
              language="nasm"
              code={ISA_LOWERING_CODE}
              steps={[
                {
                  title: 'x86-64 Acquire & Release: Plain MOV!',
                  lines: [2, 3],
                  tag: 'x86-TSO',
                  explanation:
                    'Because x86-TSO preserves R→R, R→W, and W→W in hardware, memory_order_acquire and memory_order_release only constrain the COMPILER—they lower to plain MOV instructions with zero CPU barrier cost!',
                },
                {
                  title: 'x86-64 SeqCst Store: XCHG vs. MFENCE',
                  lines: [4, 5],
                  tag: 'Store-Buffer Drain',
                  explanation:
                    'To forbid Store Buffering (W→R), compilers emit XCHG (which carries an implicit LOCK prefix draining the Store Buffer) for seq_cst stores, while seq_cst loads remain plain MOV. Why? Because draining SB on every seq_cst store orders W→R!',
                },
                {
                  title: 'ARMv8.0 (LDAR/STLR) vs. ARMv8.3 (LDAPR)',
                  lines: [8, 9, 10, 11],
                  tag: 'ARM64',
                  explanation:
                    'ARMv8.0 lacked an RCpc load-acquire, forcing compilers to emit LDAR (RCsc) for acquire loads. ARMv8.3 introduced LDAPR (RCpc) so acquire loads no longer stall behind older STLR stores. LSE adds single-instruction RMWs (LDADDAL) replacing LL/SC loops.',
                },
                {
                  title: 'RISC-V RVWMO Fences & .aq/.rl',
                  lines: [14, 15, 16, 17],
                  tag: 'RISC-V',
                  explanation:
                    'RISC-V RVWMO encodes direction bits in FENCE (r,rw for acquire; rw,w for release; fence rw,w; sw; fence rw,rw for store seq_cst) and .aq/.rl flags on atomic RMWs (amoswap.w.aqrl without a redundant leading fence).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice an important Principle vs. Implementation detail: on x86-64, a compiler could theoretically put{' '}
                <code>MFENCE</code> on <code>load(seq_cst)</code> instead of <code>XCHG</code> on{' '}
                <code>store(seq_cst)</code>—both break Store Buffering. The SysV AMD64 ABI convention puts the cost on
                <code>store(seq_cst)</code> (via <code>XCHG</code>, which is faster than <code>MOV + MFENCE</code> on
                modern Intel/AMD cores) so reads stay a fast single <code>MOV</code>.
              </p>
              <Callout kind="production" title="Watch Out for Generic aarch64 Compiler Baselines">
                Many Linux distros compile C++/Rust binaries with baseline <code>-march=armv8-a</code>, omitting{' '}
                <code>LDAPR</code> and ARMv8.1 LSE atomics (<code>LDADDAL</code>/<code>CASAL</code>)! Enable{' '}
                <code>-march=armv8.3-a</code> (or GCC/Clang <code>-moutline-atomics</code> /{' '}
                <code>target-cpu=neoverse-v1</code>) on Graviton3/4 and Apple Silicon fleets.
              </Callout>
            </>
          ),
          terms: ['LOCK XCHG / MFENCE', 'LDAR / STLR (RCsc)', 'ARMv8.3 LDAPR (RCpc)', 'RISC-V RVWMO (.aq/.rl)'],
        },
        {
          id: 'armv83-ldapr-rcpc-internals',
          title: 'ARMv8.3 LDAPR (RCpc): Eliminating the Store-Load Stall',
          subtitle: 'How Release Consistency processor-consistent (RCpc) separates C++ acquire from seq_cst in silicon',
          tag: 'Internals · ARMv8.3 Microarchitecture',
          fragments: 3,
          takeaway:
            'ARMv8.3 LDAPR implements true RCpc acquire semantics, removing the artificial store-buffer drain stall that ARMv8.0 LDAR forced after every STLR.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ArmLdaprVsLdarSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. RCsc (ARMv8.0 LDAR)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Release Consistency sequentially consistent:</strong> forces all <code>STLR</code> stores
                      to drain globally before any younger <code>LDAR</code> can issue—paying full <code>seq_cst</code>{' '}
                      latency on every lock-free spin or mutex unlock→relock!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. RCpc (ARMv8.3 LDAPR)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Release Consistency processor consistent:</strong> permits <code>LDAPR</code> to execute
                      ahead of buffered <code>STLR</code>s to different addresses, while preserving all downward acquire
                      guarantees.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Real Fleet Impact
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In tight producer-consumer queues or back-to-back mutex critical sections on Neoverse/Apple M-series,
                      <code>LDAPR</code> (<code>FEAT_LRCPC</code>) eliminates ~15–30% pipeline stall cycles.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In formal architecture terminology (Gharachorloo et al. 1990; Pulte et al., POPL 2018),{' '}
                <strong>RCsc</strong> orders <code>Release → Acquire</code> pairs across different locations, whereas{' '}
                <strong>RCpc</strong> does not. C++11/20 <code>memory_order_release</code> +{' '}
                <code>memory_order_acquire</code> was intentionally specified to match <strong>RCpc</strong> so x86-TSO
                needed zero fences—which ironically left ARMv8.0 (which only shipped RCsc <code>STLR/LDAR</code>) slower
                than necessary until ARMv8.3 added <code>FEAT_LRCPC</code> (<code>LDAPR</code>), ARMv8.4 added{' '}
                <code>FEAT_LRCPC2</code> (<code>LDAPUR</code> unscaled offset), and ARMv8.9 added{' '}
                <code>FEAT_LRCPC3</code> (ordered <code>STLR</code>-compatible release variants).
              </p>
              <Callout kind="research" title="Formal ARMv8 Concurrency Model">
                Christopher Pulte, Shaked Flur, Will Deacon, Jon French, Susmit Sarkar, &amp; Peter Sewell,{' '}
                <em>"Simplifying ARM Concurrency: Multicopy-Atomic Axiomatic and Operational Models for ARMv8"</em>{' '}
                (POPL 2018).
              </Callout>
            </>
          ),
          terms: ['LDAR / STLR (RCsc)', 'ARMv8.3 LDAPR (RCpc)'],
          references: [
            {
              label: 'Simplifying ARM Concurrency: Multicopy-Atomic Axiomatic and Operational Models for ARMv8',
              authors: 'Christopher Pulte, Shaked Flur, Will Deacon, Jon French, Susmit Sarkar, Peter Sewell',
              venue: 'ACM POPL',
              year: 2018,
            },
          ],
        },
        {
          id: 'fence-latency-metric-chart',
          title: 'Measured Cost: Uncontended Atomic & Barrier Latency',
          subtitle: 'Why local acquire/release loads cost ~1 ns while seq_cst drains and cross-socket CAS cost 10–150× more',
          tag: 'Internals · Hardware Cost Profile',
          takeaway:
            'Uncontended acquire/release reads match plain L1 hits (~1–2 ns); the real latency cliff comes from store-buffer drains (seq_cst) and cross-core RFO cache-line bouncing.',
          visual: (
            <MetricChart
              title="Representative Server Silicon Latency (Hot 64 B Cache Line, ns)"
              defaultScale="linear"
              allowScaleToggle={true}
              items={[
                {
                  label: 'Relaxed Load (L1 Hit)',
                  sublabel: 'MOV / LDR · 0 barriers',
                  value: 1,
                  displayValue: '~1 ns',
                  tone: 'ok',
                },
                {
                  label: 'Acquire Load (x86 MOV / ARM LDAPR)',
                  sublabel: 'Uncontended RCpc read',
                  value: 2,
                  displayValue: '~1–2 ns',
                  tone: 'teal',
                },
                {
                  label: 'SeqCst Store (x86 XCHG / MFENCE)',
                  sublabel: 'Drains local Store Buffer',
                  value: 10,
                  displayValue: '~6–12 ns',
                  tone: 'accent',
                },
                {
                  label: 'Contended CAS (Same Socket L1→L1)',
                  sublabel: 'MESI RFO cache-line transfer',
                  value: 35,
                  displayValue: '~25–45 ns',
                  tone: 'warn',
                },
                {
                  label: 'Contended CAS (Cross-NUMA Socket)',
                  sublabel: 'Cross-die UPI / Infinity Fabric',
                  value: 120,
                  displayValue: '~90–160 ns',
                  tone: 'danger',
                },
              ]}
              footnote="Representative modern server CPU orders of magnitude (Intel Xeon / AMD EPYC / AWS Graviton). Cache-line bouncing dominates barrier latency by 10×+."
            />
          ),
          notes: (
            <>
              <p>
                Two operational lessons follow directly from these numbers:
              </p>
              <ul>
                <li>
                  <strong>Stop micro-optimizing uncontended <code>acquire</code> to <code>relaxed</code> prematurely:</strong>{' '}
                  On x86-64 and ARMv8.3+, an uncontended <code>acquire</code> load costs ~1–2 ns—virtually free compared to
                  a single L3/DRAM miss (~40–80 ns). Reserve <code>relaxed</code> for proven-hot counters or algorithms
                  whose correctness is formally checked (e.g., via Rust <code>loom</code>).
                </li>
                <li>
                  <strong>Avoid <code>seq_cst</code> inside hot loops and eliminate shared-line RFO traffic:</strong>{' '}
                  Upgrading a store from <code>release</code> to <code>seq_cst</code> pays ~6–12 ns of store-buffer stall
                  on every iteration, while false sharing or contended CAS across NUMA sockets explodes to ~90–160 ns
                  (the exact bottleneck Chapter 3 solves with MCS/CNA locks and cache-line padding).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'isa-lowering-check-question',
          title: 'Diagnostic Check: ARM64 Compiler Flags & Barriers',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Compiling for generic armv8-a lowers acquire loads to RCsc LDAR, stalling behind prior STLR stores until -march=armv8.3-a enables LDAPR.',
          visual: (
            <CheckQuestion
              scenario="Your C++20 lock-free ring buffer uses memory_order_release on producer tail stores and memory_order_acquire on consumer tail loads. Moving from x86-64 to AWS Graviton3 (ARMv8.4), you compile with generic -march=armv8-a and profile unexpected pipeline stalls right after STLR instructions."
              prompt="Which compiler/ISA mechanism causes those stalls, and how do you eliminate them without sacrificing correctness?"
              options={[
                {
                  id: 'a',
                  label: 'Generic armv8-a lowers acquire loads to DMB ISHLD, which flushes the L1 instruction cache.',
                  detail: 'Full data barriers invalidate instruction-cache lines on every consumer iteration.',
                },
                {
                  id: 'b',
                  label: 'Generic armv8-a lowers release stores to CAS loops that bounce cache lines across cores.',
                  detail: 'Release stores compile to exclusive load/store loops instead of single-instruction writes.',
                },
                {
                  id: 'c',
                  label: 'Generic armv8-a converts all acquire/release ops into seq_cst XCHG barriers in software.',
                  detail: 'The compiler inserts software spinlocks around atomic variables when targeting baseline ARM64.',
                },
                {
                  id: 'd',
                  label: 'Generic armv8-a emits RCsc LDAR instead of ARMv8.3 RCpc LDAPR, stalling behind STLR.',
                  detail: 'Enabling -march=armv8.3-a (or -mcpu=neoverse-v1) emits LDAPR, safely bypassing older STLR.',
                },
              ]}
              correctId="d"
              explanation="With generic -march=armv8-a, the compiler cannot assume FEAT_LRCPC (LDAPR) exists, so it emits LDAR (RCsc) for memory_order_acquire. Any LDAR following an STLR must stall until the STLR drains globally. Compiling with -march=armv8.3-a or -mcpu=neoverse-v1 emits LDAPR (RCpc), which legally executes past prior STLR stores while preserving C++ acquire semantics."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Connecting the Diagram to Your Binary:</strong> Recall the side-by-side ARMv8 comparison above:
                under generic <code>-march=armv8-a</code>, the compiler must assume ARMv8.0 silicon that lacks{' '}
                <code>LDAPR</code>, so it emits <code>LDAR</code> (RCsc) for every <code>memory_order_acquire</code>{' '}
                load. Whenever a consumer thread executes a release store (<code>STLR</code>) followed closely by an
                acquire load (<code>LDAR</code>), the CPU stalls waiting for <code>STLR</code> to drain globally.
              </p>
              <p>
                Compiling with <code>-march=armv8.3-a</code> or <code>-mcpu=neoverse-v1</code> switches those loads to{' '}
                <code>LDAPR</code> (RCpc), allowing reads to bypass older <code>STLR</code>s safely. You can verify the
                exact emitted instruction in any ARM64 binary using <code>objdump -d</code> by grepping for{' '}
                <code>ldar</code> vs. <code>ldapr</code> in lock-free hot loops.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'oota-and-production-tooling',
      number: '2.2.3',
      title: 'Out-of-Thin-Air (OOTA), Real Postmortems & Production Tooling',
      depth: 'sota',
      summary:
        'Explore the open Out-of-Thin-Air (OOTA) verification frontier (Promising Semantics 2.0), dissect iconic Linux RCU/Alpha and Double-Checked Locking failures, and run the live practitioner CLI playbook (TSan, objdump, Loom, perf c2c).',
      prerequisites: ['Section 2.2.2 (x86-64 vs. ARMv8 lowering, RCsc vs. RCpc)'],
      terms: [
        'Out-of-Thin-Air (OOTA)',
        'Thin-Air Read',
        'Promising Semantics',
        '-fsanitize=thread (TSan)',
        'objdump Barrier Audit',
      ],
      slides: [
        {
          id: 'oota-open-problem-sota',
          title: 'The Open Out-of-Thin-Air (OOTA) Problem in C++ & JMM',
          subtitle: 'Why giving relaxed atomics zero causal constraints allows impossible circular values',
          tag: 'State of the Art · Formal PL Theory',
          fragments: 3,
          takeaway:
            'Naive axiomatic rules for relaxed atomics allow circular "Out-of-Thin-Air" values—an open frontier tackled by Promising Semantics 2.0 and semantic dependency tracking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OotaCausalLoopSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why OOTA Breaks Security
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If <code>r0 = 42, r1 = 42</code> is valid in a spec, a racy thread could conjure an arbitrary secret
                      key or forged pointer out of nowhere, breaking Java/WebAssembly type safety!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Banning R→W Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Forbidding all <code>relaxed</code> Load→Store reordering would break common optimizations like
                      hoisting constant stores above loads when the compiler proves <code>x == 0</code> or{' '}
                      <code>if (x) y=1; else y=1;</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. SOTA Formal Solutions
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Promising Semantics 2.0</strong> (Lee et al., PLDI 2020) requires every speculative write
                      "promise" to be thread-locally certifiable without depending on itself—outlawing OOTA while
                      keeping compiler optimizations legal.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The Out-of-Thin-Air problem remains one of the most famous open challenges in programming-language memory
                models. The C++14/17/20 standard informally includes a prose note stating values should not appear "out
                of thin air," because no simple axiomatic graph condition simultaneously forbids OOTA <em>and</em> permits
                valid compiler value-range/control-flow optimizations.
              </p>
              <Callout kind="research" title="Modern PL Milestones (2014–2024)">
                Boehm &amp; Demsky, <em>"Outlawing Ghosts: Avoiding Out-of-Thin-Air Results"</em> (MSPC 2014); Kang et
                al., <em>"A Promising Semantics for Relaxed-Memory Concurrency"</em> (POPL 2017); Lee et al.,{' '}
                <em>"Promising 2.0: Global Optimizations in Relaxed Memory Concurrency"</em> (PLDI 2020).
              </Callout>
            </>
          ),
          terms: ['Out-of-Thin-Air (OOTA)', 'Thin-Air Read', 'Promising Semantics'],
          references: [
            {
              label: 'Outlawing Ghosts: Avoiding Out-of-Thin-Air Results',
              authors: 'Hans-J. Boehm, Brian Demsky',
              venue: 'ACM MSPC',
              year: 2014,
            },
            {
              label: 'Promising 2.0: Global Optimizations in Relaxed Memory Concurrency',
              authors: 'Sung-Hwan Lee, Minki Cho, Anton Podkopaev, Soham Chakraborty, Chung-Kil Hur, Ori Lahav, Viktor Vafeiadis',
              venue: 'ACM SIGPLAN PLDI',
              year: 2020,
            },
          ],
        },
        {
          id: 'real-world-postmortems-and-cves',
          title: 'When Memory Ordering Fails in Production: Three Iconic Traps',
          subtitle: 'Tracing real-world bugs from missing fences, broken Double-Checked Locking, and x86→ARM64 ports',
          tag: 'State of the Art · Production Incidents',
          fragments: 3,
          takeaway:
            'Memory-ordering bugs rarely crash deterministically in unit tests—they manifest as 1-in-a-million corrupted pointers during architecture migrations or load spikes.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Double-Checked Locking (DCLP)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Writing <code>if (!ptr) {'{ lock(); if (!ptr) ptr = new Obj(); }'}</code> without{' '}
                    <code>release/acquire</code> lets Thread 1 store non-null <code>ptr</code> BEFORE{' '}
                    <code>Obj</code>’s constructor fields flush—crashing Thread 2 on half-initialized state!
                  </p>
                  <div className="mono" style={{ marginTop: '0.55rem', fontSize: '0.75rem', color: 'var(--ok)' }}>
                    Fix: std::atomic&lt;T*&gt; (acq/rel) or std::call_once / OnceLock
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    2. Linux RCU (Read-Copy-Update) &amp; DEC Alpha
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Even <code>p = ptr; val = p-&gt;field;</code> (data-dependent load!) failed on DEC Alpha’s split L1
                    cache banks without <code>smp_read_barrier_depends()</code>. Linux 4.15 folded Alpha’s barrier into{' '}
                    <code>READ_ONCE()</code> so RCU consumers never read stale fields.
                  </p>
                  <div className="mono" style={{ marginTop: '0.55rem', fontSize: '0.75rem', color: 'var(--ok)' }}>
                    Fix: rcu_dereference() / acquire load
                  </div>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    3. x86 → ARM64 Ring-Buffer Silent Corruption
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Production SPSC/MPMC queues written with <code>volatile</code> or <code>relaxed</code> indices
                    worked cleanly on x86-TSO (<code>W→W</code>/<code>R→R</code> preserved), then silently delivered
                    zeroed slots under high throughput on Graviton/Apple Silicon!
                  </p>
                  <div className="mono" style={{ marginTop: '0.55rem', fontSize: '0.75rem', color: 'var(--ok)' }}>
                    Fix: tail.store(release) + load(acquire)
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In 2004, Scott Meyers and Andrei Alexandrescu published <em>"C++ and the Perils of Double-Checked Locking"</em>,
                demonstrating that before C++11’s memory model, there was <strong>no portable C++ way</strong> to write
                lock-free lazy initialization—even marking the pointer <code>volatile</code> failed on multiprocessors!
              </p>
              <p>
                Today, C++11+ guarantees thread-safe function-local <code>static</code> initialization ("magic statics",
                implemented via <code>__cxa_guard_acquire</code> / <code>__cxa_guard_release</code>), and Rust offers{' '}
                <code>std::sync::OnceLock</code>. When implementing custom lock-free DCLP for fast-path reads, always
                pair <code>std::atomic::store(..., release)</code> under the mutex with{' '}
                <code>std::atomic::load(acquire)</code> on the fast path.
              </p>
            </>
          ),
          references: [
            {
              label: 'C++ and the Perils of Double-Checked Locking',
              authors: 'Scott Meyers, Andrei Alexandrescu',
              venue: 'Dr. Dobb’s Journal',
              year: 2004,
            },
          ],
        },
        {
          id: 'production-tooling-cli-walkthrough',
          title: 'Practitioner Playbook: TSan, objdump Barrier Audits & Rust Loom',
          subtitle: 'Live diagnostics to prove DRF, verify emitted CPU fences, and catch weak-memory schedules',
          tag: 'State of the Art · Live Verification & CLI',
          takeaway:
            'Never guess memory barriers: catch data races dynamically with -fsanitize=thread, exhaustively explore weak schedules with Rust loom, and verify emitted instructions via objdump.',
          visual: (
            <CodeWalkthrough
              title="Practitioner CLI Workflow: Race Detection & Barrier Verification"
              filename="verify_memory_model.sh"
              language="bash"
              code={TOOLING_CLI_CODE}
              steps={[
                {
                  title: 'ThreadSanitizer (-fsanitize=thread)',
                  lines: [1, 2, 3],
                  tag: 'Dynamic HB Check',
                  explanation:
                    'Instruments every memory access with Happens-Before vector clocks (FastTrack algorithm, covered in Ch 10). Immediately reports unsynchronized conflicting accesses—with ~5–15× CPU and ~5× RAM overhead in CI.',
                },
                {
                  title: 'objdump Emitted-Instruction Audit',
                  lines: [5, 6, 7],
                  tag: 'Silicon Check',
                  explanation:
                    'Inspect compiled ARM64/x86-64 disassembly directly. Confirm release/acquire paths emit STLR/LDAPR (not plain STR/LDR, and not unintended RCsc LDAR stalls) and verify no accidental XCHG/seq_cst leaked into hot loops.',
                },
                {
                  title: 'Rust Loom Exhaustive Model Checker',
                  lines: [9, 10],
                  tag: 'Weak-Memory DPOR',
                  explanation:
                    'Unlike TSan (which only checks the single thread schedule that happened to run), Loom uses Dynamic Partial Order Reduction (DPOR) to simulate every valid C++11/Rust weak-memory permutation—catching rare Store Buffering and Message Passing bugs deterministically!',
                },
                {
                  title: 'Linux perf c2c Cache-Line Contention',
                  lines: [12, 13, 14],
                  tag: 'RFO / False Sharing',
                  explanation:
                    'Records hardware PEBS (Processor Event-Based Sampling) / IBS (Instruction-Based Sampling) cache-miss events and pinpoints Hit-In-Modified (HITM) contention hot spots—exposing adjacent atomics sharing a 64-byte cache line (bridging directly to Chapter 3!).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How to Use These Four Tools Together:</strong> Start with <strong>Step 1 (TSan)</strong> in CI
                on every pull request to catch unsynchronized non-atomic accesses with <code>-fsanitize=thread</code>. Next,
                use <strong>Step 2 (<code>objdump -d</code>)</strong> on performance-critical lock-free paths—especially on
                ARM64—to confirm the compiler actually emitted <code>STLR</code>/<code>LDAPR</code> rather than plain
                loads/stores or slow <code>LDAR</code>/<code>XCHG</code> instructions.
              </p>
              <p>
                For subtle <code>relaxed</code>/<code>acq_rel</code> state machines, run{' '}
                <strong>Step 3 (Rust <code>loom</code>)</strong> to exhaustively check weak-memory permutations, and run{' '}
                <strong>Step 4 (<code>perf c2c</code>)</strong> in staging to spot hardware cache-line bouncing (HITM)
                when throughput flattens.
              </p>
              <Callout kind="production" title="Critical TSan Blind Spot: Unobserved Schedules & Relaxed Atomics">
                ThreadSanitizer only detects data races along the <em>single interleaving</em> executed during a test run,
                and it models C++ atomics conservatively without simulating all ARM64 <code>relaxed</code> reorderings.
                Combine CI TSan runs (<code>-fsanitize=thread</code>) with exhaustive stateless model checking (
                <code>loom</code> / <code>CDSChecker</code>) on lock-free primitives!
              </Callout>
            </>
          ),
          terms: ['-fsanitize=thread (TSan)', 'objdump Barrier Audit'],
        },
        {
          id: 'chapter-2-synthesis-check',
          title: 'Diagnostic Check: End-to-End Memory Model Audit',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'volatile provides zero atomicity or happens-before edges; C++20 Double-Checked Locking requires std::atomic with release/acquire (or std::call_once).',
          visual: (
            <CheckQuestion
              scenario="A C++20 service uses Double-Checked Locking with volatile Singleton* instance = nullptr; to publish an initialized object across 16 cores on AWS Graviton4 (ARM64). Under -fsanitize=thread, CI reports a data race, and production sees rare segfaults reading instance->table."
              prompt="Why do BOTH C++20 semantics and ARM64 hardware allow crashes here—and what is the exact minimal fix?"
              options={[
                {
                  id: 'a',
                  label: 'volatile prevents compiler register caching only; replace it with relaxed atomics and MFENCE.',
                  detail: 'Relaxed atomics plus x86 MFENCE wrappers resolve ARM64 constructor publication ordering.',
                },
                {
                  id: 'b',
                  label: 'volatile is not atomic synchronization; use std::atomic with acquire/release (or std::call_once).',
                  detail: 'Release on store + acquire on load creates happens-before across threads and emits STLR/LDAPR.',
                },
                {
                  id: 'c',
                  label: 'volatile breaks on ARM64 because LDAR is missing; mark Singleton fields volatile as well.',
                  detail: 'Marking internal table fields volatile forces the compiler to flush constructor writes first.',
                },
                {
                  id: 'd',
                  label: 'volatile causes ThreadSanitizer false positives; disable TSan on ARM64 and keep locks only.',
                  detail: 'TSan misclassifies volatile pointers as races even when the CPU enforces constructor ordering.',
                },
              ]}
              correctId="b"
              explanation="In C++20, volatile only prevents eliding/reordering MMIO accesses; it provides zero atomicity, zero synchronizes-with edges, and zero ARM64 memory barriers—making concurrent access a formal Data Race (UB) and letting ARM64 publish the non-null pointer before constructor writes become visible. Using std::atomic<Singleton*> with memory_order_release (on publish) and memory_order_acquire (on read)—or std::call_once / magic statics—establishes valid happens-before."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Every Other Option Fails:</strong> Option A gets the hardware direction backwards—adding{' '}
                <code>MFENCE</code> is x86-only and using <code>relaxed</code> atomics leaves ARM64 free to reorder
                constructor writes past pointer publication. Option C fails because marking object fields{' '}
                <code>volatile</code> neither creates a <code>Synchronizes-With</code> edge nor stops Data Race UB in
                C++20. Option D ignores a real crash-inducing bug flagged legitimately by TSan.
              </p>
              <p>
                Only Option B establishes a formal <code>release → acquire</code> Happens-Before edge (or delegates safely
                to <code>std::call_once</code> / C++11 magic statics). With Language Memory Models, Store Buffers,{' '}
                <code>SC-DRF</code>, and <code>LDAPR</code> mastered, Chapter 3 builds scalable <strong>locks</strong>{' '}
                (spinlocks, MCS/CNA NUMA locks, false-sharing padding, and Gunther’s Universal Scalability Law) right on
                top of these exact hardware coherence and barrier costs.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
