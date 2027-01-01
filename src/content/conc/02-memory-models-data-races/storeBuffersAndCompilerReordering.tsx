import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';
import { CppMemoryOrderLitmusLab } from './labs/CppMemoryOrderLitmusLab';

function ScGapStackSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Lamport Sequential Consistency single-switch memory model and modern multicore compiler plus store-buffer execution stack"
    >
      <defs>
        <marker id="sc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="sc-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Idealized SC Model */}
      <rect x="16" y="14" width="330" height="208" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="181" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Idealized Model: Sequential Consistency (1979)
      </text>
      <rect x="38" y="56" width="110" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="93" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Thread 0
      </text>
      <rect x="214" y="56" width="110" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="269" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Thread 1
      </text>

      <line x1="93" y1="92" x2="164" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sc-arr)" />
      <line x1="269" y1="92" x2="198" y2="128" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#sc-arr)" />
      <circle cx="181" cy="134" r="14" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="181" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        SW
      </text>
      <rect x="76" y="162" width="210" height="38" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="181" y="185" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Single Shared Memory
      </text>

      {/* Right: Real Hardware + Compiler Stack */}
      <rect x="374" y="14" width="450" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="599" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Real Execution Stack: Two Reordering Layers
      </text>

      {[
        { y: 45, title: '1. Source Code (C++ / Rust / Java)', sub: 'Program order you write', fill: 'var(--bg-subtle)', bd: 'var(--border-strong)' },
        { y: 88, title: '2. Optimizing Compiler (-O2 / -O3)', sub: 'Register promotion · hoisting · dead-store elimination', fill: 'var(--warn-soft)', bd: 'var(--warn)' },
        { y: 131, title: '3. CPU Core (OOO + Store Buffer + Inv Queue)', sub: 'Speculative loads bypass buffered writes', fill: 'var(--danger-soft)', bd: 'var(--danger)' },
        { y: 174, title: '4. Coherent L1/L2 Cache (MESI) & DRAM', sub: 'Modified/Exclusive/Shared/Invalid per address—NOT global', fill: 'var(--accent-soft)', bd: 'var(--accent)' },
      ].map((layer, idx) => (
        <g key={layer.title} transform={`translate(394, ${layer.y})`}>
          <rect x="0" y="0" width="410" height="35" rx="6" fill={layer.fill} stroke={layer.bd} strokeWidth="1.3" />
          <text x="12" y="14.5" fontSize="10.4" fontWeight="700" fill="var(--text)">
            {layer.title}
          </text>
          <text x="12" y="28.5" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {layer.sub}
          </text>
          {idx < 3 && (
            <line x1="205" y1="35" x2="205" y2="43" stroke="var(--warn)" strokeWidth="1.6" markerEnd="url(#sc-warn)" />
          )}
        </g>
      ))}
    </svg>
  );
}

function BoehmCompilerHazardsSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three compiler transformations from Boehm PLDI 2005: register promotion, speculative store hoisting, and adjacent bitfield tearing"
    >
      {/* Panel 1: Register Promotion */}
      <g transform="translate(14, 14)">
        <rect x="0" y="0" width="262" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
        <text x="14" y="22" fontSize="11.5" fontWeight="700" fill="var(--accent)">
          1. Register Promotion
        </text>
        <text x="14" y="38" fontSize="9.8" fill="var(--text-muted)">
          Source spin loop:
        </text>
        <rect x="12" y="45" width="238" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="20" y="66" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
          while (!done) {'{ /* wait */ }'}
        </text>
        <text x="14" y="96" fontSize="9.8" fontWeight="700" fill="var(--danger)">
          Compiler -O2 rewrite:
        </text>
        <rect x="12" y="103" width="238" height="52" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
        <text x="20" y="122" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
          reg = done; // hoisted!
        </text>
        <text x="20" y="140" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
          if (!reg) while (true) {'{}'}
        </text>
        <text x="14" y="176" fontSize="9.8" fill="var(--text-secondary)">
          Never reloads done → infinite hang
        </text>
      </g>

      {/* Panel 2: Speculative Store */}
      <g transform="translate(289, 14)">
        <rect x="0" y="0" width="262" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
        <text x="14" y="22" fontSize="11.5" fontWeight="700" fill="var(--purple)">
          2. Speculative Store (Phantom Write)
        </text>
        <text x="14" y="38" fontSize="9.8" fill="var(--text-muted)">
          Source (cond == false on T0):
        </text>
        <rect x="12" y="45" width="238" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="20" y="66" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
          if (cond) x = 42;
        </text>
        <text x="14" y="96" fontSize="9.8" fontWeight="700" fill="var(--danger)">
          Branchless rewrite / spill:
        </text>
        <rect x="12" y="103" width="238" height="52" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
        <text x="20" y="122" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
          tmp = x; x = 42;
        </text>
        <text x="20" y="140" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--danger)">
          if (!cond) x = tmp; // race!
        </text>
        <text x="14" y="176" fontSize="9.8" fill="var(--text-secondary)">
          Overwrites T1’s concurrent store to x
        </text>
      </g>

      {/* Panel 3: Adjacent Bitfield Tearing */}
      <g transform="translate(564, 14)">
        <rect x="0" y="0" width="262" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
        <text x="14" y="22" fontSize="11.5" fontWeight="700" fill="var(--teal)">
          3. Adjacent Bitfield Tearing
        </text>
        <text x="14" y="38" fontSize="9.8" fill="var(--text-muted)">
          Shared 32-bit word (struct S):
        </text>
        <rect x="12" y="45" width="130" height="34" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
        <text x="77" y="66" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
          a : 17 bits (T0)
        </text>
        <rect x="144" y="45" width="106" height="34" rx="4" fill="var(--purple-soft)" stroke="var(--purple-border)" />
        <text x="197" y="66" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text)">
          b : 15 bits (T1)
        </text>
        <text x="14" y="96" fontSize="9.8" fontWeight="700" fill="var(--danger)">
          Both emit 32-bit RMW:
        </text>
        <rect x="12" y="103" width="238" height="52" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
        <text x="20" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
          T0: LD 32b → mask b → ST 32b
        </text>
        <text x="20" y="140" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
          T1: LD 32b → mask a → ST 32b
        </text>
        <text x="14" y="176" fontSize="9.8" fill="var(--text-secondary)">
          T0’s store clobbers T1’s update to b!
        </text>
      </g>
    </svg>
  );
}

function StoreBufferMicroarchSvg() {
  return (
    <svg
      viewBox="0 0 840 214"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Dual-core CPU microarchitecture showing private store buffers, invalidation queues, and shared MESI coherence interconnect"
    >
      <defs>
        <marker id="sb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Core 0 */}
      <rect x="16" y="14" width="356" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--accent)">
        Core 0 (x86-TSO / ARM64)
      </text>
      <rect x="30" y="44" width="152" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="106" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Store Buffer (SB0)
      </text>
      <text x="106" y="79" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [x ← 1] waits RFO
      </text>

      <rect x="198" y="44" width="160" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="278" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Inv Queue (ARM/RISC-V)
      </text>
      <text x="278" y="79" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Lazy ACK → stale L1
      </text>

      <rect x="30" y="102" width="328" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="194" y="126" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 0 L1 Data Cache (64 B MESI Lines)
      </text>

      {/* Core 1 */}
      <rect x="468" y="14" width="356" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="482" y="34" fontSize="12" fontWeight="700" fill="var(--teal)">
        Core 1 (x86-TSO / ARM64)
      </text>
      <rect x="482" y="44" width="152" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="558" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Store Buffer (SB1)
      </text>
      <text x="558" y="79" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [y ← 1] waits RFO
      </text>

      <rect x="650" y="44" width="160" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="730" y="62" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Inv Queue (ARM/RISC-V)
      </text>
      <text x="730" y="79" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Lazy ACK → stale L1
      </text>

      <rect x="482" y="102" width="328" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="646" y="126" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Core 1 L1 Data Cache (64 B MESI Lines)
      </text>

      {/* Bottom Coherency Bus */}
      <line x1="194" y1="142" x2="194" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sb-arr)" />
      <line x1="646" y1="142" x2="646" y2="170" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sb-arr)" />
      <rect x="16" y="172" width="808" height="32" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="420" y="192" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Shared MESI Coherence Fabric: guarantees Single-Writer / Multiple-Reader per address—NOT cross-address order!
      </text>
    </svg>
  );
}

function MpVsTsoArmSvg() {
  const rows = [
    { model: 'Sequential Consistency (SC)', wr: 'Ordered', ww: 'Ordered', rr: 'Ordered', rw: 'Ordered', tone: 'var(--ok)' },
    { model: 'x86-64 / SPARC TSO', wr: 'REORDERED', ww: 'Ordered', rr: 'Ordered', rw: 'Ordered', tone: 'var(--warn)' },
    { model: 'ARMv8 / RISC-V RVWMO', wr: 'REORDERED', ww: 'REORDERED', rr: 'REORDERED', rw: 'REORDERED', tone: 'var(--danger)' },
  ];

  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Message Passing litmus test failure on ARM64 alongside hardware memory ordering matrix comparing SC, x86-TSO, and ARMv8/RISC-V"
    >
      {/* Top: Message Passing failure trace */}
      <rect x="16" y="10" width="808" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Message Passing (MP) — Init: data = 0, flag = 0 (Non-atomic / relaxed)
      </text>
      <text x="30" y="50" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T0: data = 42;  flag = 1;  (W→W reorders on ARM64!)
      </text>
      <text x="30" y="69" fontSize="10.8" fontFamily="var(--font-mono)" fill="var(--text)">
        T1: while (flag == 0) {'{}'}  r1 = data;  →  Reads r1 == 0! (R→R / Inv Queue)
      </text>
      <rect x="594" y="24" width="214" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="701" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Silent on x86-TSO!
      </text>
      <text x="701" y="59" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Breaks on Graviton / Apple M
      </text>

      {/* Bottom: 4-Pair Reordering Matrix */}
      <rect x="16" y="94" width="808" height="114" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="32" y="114" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">
        HARDWARE MEMORY MODEL
      </text>
      {['W → R', 'W → W', 'R → R', 'R → W'].map((h, i) => (
        <text key={h} x={380 + i * 110} y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
          {h}
        </text>
      ))}
      <line x1="28" y1="122" x2="812" y2="122" stroke="var(--border)" />

      {rows.map((r, rowIdx) => {
        const y = 143 + rowIdx * 26;
        const cols = [r.wr, r.ww, r.rr, r.rw];
        return (
          <g key={r.model}>
            <text x="32" y={y} fontSize="11" fontWeight="700" fill={r.tone}>
              {r.model}
            </text>
            {cols.map((val, cIdx) => (
              <text
                key={cIdx}
                x={380 + cIdx * 110}
                y={y}
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fontFamily="var(--font-mono)"
                fill={val === 'REORDERED' ? 'var(--danger)' : 'var(--ok)'}
              >
                {val}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

const COMPILER_TRACE_CODE = `// 1. Register promotion on non-atomic flag
int ready = 0;
void wait_loop(void) {
  while (!ready) { } // -O2 hoists load out of loop!
}

// 2. Adjacent bitfield tearing in a 32-bit word
struct Flags {
  unsigned a : 16;   // bits [15:0]
  unsigned b : 16;   // bits [31:16]
};

void thread0(struct Flags *f) { f->a = 1; } // 32-bit RMW!
void thread1(struct Flags *f) { f->b = 2; } // 32-bit RMW!`;

export const storeBuffersAndCompilerReorderingTopic: Topic = {
  id: 'store-buffers-compiler-reordering',
  number: '2.1',
  title: 'Why Compilers & Store Buffers Break Sequential Consistency',
  summary:
    'Trace why Lamport Sequential Consistency breaks at both the optimizing compiler (-O2 register promotion, speculative stores, bitfield tearing) and the CPU microarchitecture (store buffers, invalidation queues), using Store Buffering and Message Passing litmus tests.',
  status: 'ready',
  sections: [
    {
      id: 'compiler-reordering-breaks-sc',
      number: '2.1.1',
      title: 'Why Threads Break Single-Threaded Compiler Assumptions',
      depth: 'concept',
      summary:
        'See why Chapter 1’s Sequential Consistency assumption collapses under single-threaded "as-if" compiler optimizations—register promotion, speculative store hoisting, and adjacent bitfield tearing (Boehm, PLDI 2005).',
      prerequisites: ['Chapter 1 (Sequential Consistency, atomic RMWs, non-atomic volatile)'],
      terms: [
        'Sequential Consistency (SC)',
        'As-If Rule',
        'Register Promotion',
        'Speculative Store Hoisting',
        'Bitfield Tearing',
      ],
      slides: [
        {
          id: 'sc-illusion-vs-reality',
          title: 'The Sequential Consistency Gap: Why Peterson’s Fails on Real CPUs',
          subtitle: 'Comparing Lamport’s idealized global switch against modern compilers and multicore pipelines',
          tag: 'Concept · Motivating Failure',
          fragments: 3,
          takeaway:
            'Between your source code and RAM sit two reordering layers—the optimizing compiler and the CPU microarchitecture—both invisible to single-threaded tests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ScGapStackSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Chapter 1 Assumption
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Sequential Consistency (Lamport 1979) models memory as a single switch: every thread’s loads and
                      stores hit shared RAM immediately in program order.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Compiler Layer (-O2)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compilers follow the single-threaded <strong>as-if rule</strong>: any transformation preserving
                      single-thread observable behavior is legal, including hoisting loads into registers.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      3. Silicon Layer (Buffers)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      CPU cores queue stores in private <strong>store buffers</strong> and execute younger loads ahead of
                      older writes, breaking global SC order even with <strong>MESI</strong> (Modified / Exclusive /
                      Shared / Invalid) coherent caches.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 1, we traced Peterson’s 2-thread mutual exclusion algorithm and reasoned about interleavings of
                individual reads and writes under <strong>Sequential Consistency (SC)</strong>. Under SC, every execution
                behaves as if all cores took turns flipping a single switch into one shared memory.
              </p>
              <p>
                On real multicore hardware programmed in C, C++, Rust, or Java, that model breaks in <strong>two
                independent places</strong>: first, the compiler transforms your source code under single-threaded
                optimization passes; second, the CPU executes instructions out of order across private buffers and
                queues. Fixing only one layer is never enough.
              </p>
              <Callout kind="invariant" title="Principle vs. Implementation">
                Sequential Consistency is an idealized mathematical consistency model (Lamport 1979), not how modern
                CPUs or optimizing compilers actually execute plain memory accesses.
              </Callout>
            </>
          ),
          terms: ['Sequential Consistency (SC)', 'As-If Rule'],
          references: [
            {
              label: 'How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs',
              authors: 'Leslie Lamport',
              venue: 'IEEE Transactions on Computers',
              year: 1979,
            },
          ],
        },
        {
          id: 'boehm-compiler-reordering',
          title: 'Boehm (PLDI 2005): Three Ways Compilers Break "Threads as a Library"',
          subtitle: 'Why pthreads alone cannot rescue a language without a concurrency memory model',
          tag: 'Concept · Compiler Hazards',
          fragments: 3,
          takeaway:
            'Under a single-threaded "as-if" contract, compilers legally invent infinite loops, phantom writes, and word-tearing—making a formal language memory model mandatory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BoehmCompilerHazardsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Register Promotion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a loop body calls no unknown function and never modifies <code>done</code>, caching{' '}
                      <code>done</code> in a register turns a wait loop into an infinite spin.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Speculative Stores
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Writing a global before branching (<code>tmp = x; x = 42; if (!c) x = tmp</code>) creates a race
                      even when <code>cond</code> is false!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Bitfield Word Tearing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Hardware lacks 17-bit stores: updating adjacent bitfields in one 32-bit word compiles to competing
                      read-modify-write sequences.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before C++11 and Java 5, languages like C and C++98 had no notion of threads in their language standard.
                POSIX threads (<code>pthreads</code>) were treated as an external C library. In his landmark 2005 paper,
                Hans Boehm proved this architecture is fundamentally broken: <strong>threads cannot be implemented as a
                library</strong> because the compiler itself must know which memory locations are shared and which
                operations constrain reordering.
              </p>
              <p>
                Even when programmers dutifully protected variables with <code>pthread_mutex_lock()</code>, compilers
                could still legally hoist speculative loads or adjacent-struct updates across code regions—and lock-free
                flags had zero semantic protection against register promotion or speculative writes.
              </p>
              <Callout kind="research" title="Foundational Paper: Boehm (PLDI 2005)">
                Hans-J. Boehm, <em>"Threads Cannot Be Implemented as a Library"</em> (PLDI 2005), catalyzed the joint
                memory-model effort with Sarita Adve (PLDI 2008) that became the C++11/C11 memory model.
              </Callout>
            </>
          ),
          terms: ['Register Promotion', 'Speculative Store Hoisting', 'Bitfield Tearing'],
          references: [
            {
              label: 'Threads Cannot Be Implemented as a Library',
              authors: 'Hans-J. Boehm',
              venue: 'ACM SIGPLAN PLDI',
              year: 2005,
            },
          ],
        },
        {
          id: 'compiler-register-promotion-trace',
          title: 'Worked Trace: Register Promotion & Adjacent Bitfield Tearing',
          subtitle: 'Inspecting the exact machine instructions emitted by -O2 without atomic semantics',
          tag: 'Mechanism · Concrete Code Trace',
          takeaway:
            'Without atomic memory-location rules, -O2 eliminates repeated flag loads and lowers sub-word bitfield updates into destructive 32-bit read-modify-writes.',
          visual: (
            <CodeWalkthrough
              title="Compiler Transformations Under Single-Threaded -O2"
              filename="boehm_hazards.c"
              language="c"
              code={COMPILER_TRACE_CODE}
              steps={[
                {
                  title: 'Plain Flag Loop (Source)',
                  lines: [2, 3, 4],
                  tag: 'Register Promotion',
                  explanation:
                    'Under single-threaded semantics, wait_loop() does not write to ready or call an opaque barrier. At -O2, GCC/Clang hoists mov eax, [ready] before the loop and emits test eax, eax; jz .hang—spinning forever even if another core writes ready = 1.',
                },
                {
                  title: 'Why volatile Is Not Enough',
                  lines: [4],
                  tag: 'Ch 1 Link',
                  explanation:
                    'Marking ready volatile forces a reload on every iteration, fixing register promotion—but as Chapter 1 showed, volatile emits zero CPU memory barriers and cannot prevent adjacent bitfield tearing or store-buffer reordering.',
                },
                {
                  title: 'Shared 32-Bit Struct Word',
                  lines: [8, 9, 10, 11],
                  tag: 'Memory Location',
                  explanation:
                    'Fields a and b occupy bits [15:0] and [31:16] of a single 32-bit word (initial value 0x0000_0000). In C++11/Rust, a contiguous sequence of non-zero-length bitfields counts as ONE shared memory location!',
                },
                {
                  title: 'Destructive 32-Bit RMW Race',
                  lines: [13, 14],
                  tag: 'Word Tearing',
                  explanation:
                    'Thread 0 loads 0x0000_0000, sets bits [15:0] → 0x0000_0001. Concurrently Thread 1 loads 0x0000_0000, sets bits [31:16] → 0x0002_0000. Whichever 32-bit store lands second silently erases the other thread’s field!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how the C++11/20 memory model solves bitfield tearing by defining a <strong>memory location</strong>
                precisely: every scalar object (such as an <code>int</code> or pointer) is its own memory location, whereas
                a maximal contiguous sequence of bitfields of non-zero width shares <em>one</em> memory location.
              </p>
              <p>
                Writing concurrently to <code>f-&gt;a</code> and <code>f-&gt;b</code> without a lock is therefore a formal
                data race in C++20, whereas writing concurrently to two separate <code>uint16_t</code> fields in a
                struct is race-free on byte-addressable architectures (x86-64, ARM64).
              </p>
              <Callout kind="pitfall" title="Production Bitfield Bug: Unpacked Flags in Structs">
                Never split bitfields across unsynchronized threads (e.g., <code>uint32_t active:1; uint32_t dirty:1;</code>).
                Either guard the struct with a mutex, pack updates into a single <code>std::atomic&lt;uint32_t&gt;</code>{' '}
                using <code>fetch_or</code>/CAS, or separate them into distinct byte-sized <code>std::atomic&lt;bool&gt;</code>{' '}
                fields.
              </Callout>
            </>
          ),
          terms: ['Bitfield Tearing', 'Register Promotion'],
        },
        {
          id: 'compiler-reordering-check',
          title: 'Diagnostic Check: Compilers & Threads as a Library',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Disjoint bitfields inside one machine word share one C++ memory location; concurrent writes compile to overlapping 32-bit RMWs.',
          visual: (
            <CheckQuestion
              scenario="Thread 1 writes config.a = 7 (a 17-bit bitfield inside a 32-bit struct S) while Thread 2 concurrently writes config.b = 3 (the remaining 15-bit bitfield in the same 32-bit word). Neither thread touches the other's field, and the code compiles at -O2 without locks."
              prompt="Why can Thread 1's update silently erase Thread 2's update even though their logical fields are disjoint?"
              options={[
                {
                  id: 'a',
                  label: 'The CPU store buffer drops writes to odd bit offsets when two cores share a cache line.',
                  detail: 'Store buffers track whole cache-line byte writes and never discard sub-word bit offsets.',
                },
                {
                  id: 'b',
                  label: 'The compiler emits a 32-bit read-modify-write for each field, clobbering sibling bits.',
                  detail: 'Both threads load the old 32-bit word, mask in their own bits, and overwrite the whole word.',
                },
                {
                  id: 'c',
                  label: 'The OS scheduler preempts Thread 2 before its register file flushes to the L1 data cache.',
                  detail: 'Context switches save and restore architectural registers cleanly without altering RAM.',
                },
                {
                  id: 'd',
                  label: 'The linker aligns 17-bit fields onto 64-byte boundaries that alias across virtual pages.',
                  detail: 'Bitfields pack densely within a single machine word rather than padding to cache lines.',
                },
              ]}
              correctId="b"
              explanation="CPUs have no 17-bit or 15-bit store instructions. The compiler lowers each bitfield assignment into a 32-bit load, bitmask/OR, and 32-bit store. When Thread 1 and Thread 2 load the initial word concurrently, the second 32-bit store overwrites the sibling bits written by the first."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why Disjoint Fields Still Collide:</strong> Look at the 32-bit word layout in the earlier
                diagram: fields <code>a</code> (bits <code>[15:0]</code>) and <code>b</code> (bits <code>[31:16]</code>)
                pack into one 4-byte word. Because x86-64 and ARM64 lack arbitrary bit-slice write instructions,
                assigning <code>config.a = 7</code> compiles into a 32-bit load, bit-mask, and 32-bit store—so concurrent
                writes to <code>config.a</code> and <code>config.b</code> overwrite each other’s sibling bits.
              </p>
              <p>
                In C++11/20 and Rust, adjacent bitfields share a single formal <em>memory location</em>, making
                unsynchronized writes to <code>config.a</code> and <code>config.b</code> a Data Race (Undefined Behavior).
                Options A, C, and D invent nonexistent hardware behaviors: store buffers operate on bytes, context
                switches preserve registers cleanly, and bitfields are never padded to 64-byte pages.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'store-buffers-and-litmus-tests',
      number: '2.1.2',
      title: 'Store Buffers, Invalidation Queues & Classic Litmus Tests',
      depth: 'mechanism',
      summary:
        'Dissect how CPU store buffers break Sequential Consistency even on coherent MESI caches (x86-TSO Store Buffering), why ARM64/RISC-V invalidation queues break Message Passing, and experiment in the interactive Litmus Lab.',
      prerequisites: ['Section 2.1.1 (Sequential Consistency gap, compiler reordering)'],
      terms: [
        'Store Buffer',
        'Total Store Order (x86-TSO)',
        'Invalidation Queue',
        'Weak Memory Ordering',
        'Litmus Test (SB / MP / IRIW)',
      ],
      slides: [
        {
          id: 'hardware-store-buffer-architecture',
          title: 'Why CPUs Break SC: Store Buffers & Invalidation Queues',
          subtitle: 'Cache coherence orders a single address; memory consistency orders operations across addresses',
          tag: 'Mechanism · Hardware Microarchitecture',
          fragments: 3,
          takeaway:
            'Store buffers let a core’s reads bypass its own buffered writes (x86-TSO); invalidation queues and out-of-order pipelines let ARM64/RISC-V reorder almost any unrelated pair.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StoreBufferMicroarchSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Store Buffers Exist
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Writing to a shared cache line requires a Read-For-Ownership (RFO) broadcast (~40–100 cycles). A
                      FIFO <strong>Store Buffer</strong> lets the core keep executing while RFO completes.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. x86-TSO (Store-Load)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On x86-64, loads only bypass older stores to <em>different</em> addresses in the core’s own Store
                      Buffer (with store-forwarding if same address). All other orders hold!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Invalidation Queues (ARM/RV)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Weak architectures buffer incoming invalidations to ACK fast, allowing a core to read stale L1
                      lines—plus OOO execution reorders <code>W→W</code>, <code>R→R</code>, and <code>R→W</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A perennial source of confusion is conflating <strong>Cache Coherence</strong> with <strong>Memory
                Consistency</strong>:
              </p>
              <ul>
                <li>
                  <strong>Cache Coherence (MESI/MOESI):</strong> Governs a <em>single memory address</em>. Guarantees
                  Single-Writer / Multiple-Reader (SWMR) and a single global modification order per cache line.
                </li>
                <li>
                  <strong>Memory Consistency:</strong> Governs the apparent order of reads and writes across{' '}
                  <em>multiple different addresses</em> (e.g., <code>x</code> and <code>y</code>).
                </li>
              </ul>
              <p>
                Even when L1 caches are 100% coherent, private FIFO <strong>store buffers</strong> sit <em>above</em>{' '}
                L1. A core’s write sits locally in its store buffer while its younger read to a different address hits L1
                immediately—breaking Sequential Consistency without violating cache coherence.
              </p>
              <Callout kind="research" title="Rigorous Hardware Formalization: x86-TSO">
                Sewell, Sarkar, Owens, Zappa Nardelli, &amp; Myreen, <em>"x86-TSO: A Rigorous and Usable Programmer's
                Model for x86 Multiprocessors"</em> (CACM 2010), proved that real Intel/AMD processors implement Total
                Store Order: a FIFO store buffer per hardware thread plus a global lock for <code>MFENCE</code> /{' '}
                <code>LOCK</code> instructions.
              </Callout>
            </>
          ),
          terms: ['Store Buffer', 'Total Store Order (x86-TSO)', 'Invalidation Queue', 'Weak Memory Ordering'],
          references: [
            {
              label: 'x86-TSO: A Rigorous and Usable Programmer’s Model for x86 Multiprocessors',
              authors: 'Peter Sewell, Susmit Sarkar, Scott Owens, Francesco Zappa Nardelli, Magnus O. Myreen',
              venue: 'Communications of the ACM',
              year: 2010,
            },
          ],
        },
        {
          id: 'sb-litmus-worked-trace',
          title: 'Worked Trace: Store Buffering (SB) Breaking Dekker/Peterson',
          subtitle: 'Step-by-step microarchitectural trace showing how (r0 == 0 && r1 == 0) happens on x86-TSO',
          tag: 'Mechanism · Store Buffering (SB) Litmus',
          takeaway:
            'In Store Buffering (T0: x=1; r0=y || T1: y=1; r1=x), r0 == 0 && r1 == 0 is impossible under SC—yet routine on x86-TSO without MFENCE/LOCK.',
          visual: (
            <StateTrace
              title="Store Buffering (SB) Litmus Trace — Init: x = 0, y = 0"
              columns={['Hardware Component', 'State', 'Transition']}
              steps={[
                {
                  label: 'Initial State',
                  summary: 'Both x and y start at 0 in coherent L1 caches / RAM. Store buffers SB0 and SB1 are empty.',
                  state: {
                    'Core 0 Op': 'ready (x = 1; r0 = y)',
                    'Core 1 Op': 'ready (y = 1; r1 = x)',
                    'SB0 (Core 0 Buffer)': '[]',
                    'SB1 (Core 1 Buffer)': '[]',
                    'Coherent L1 / RAM': 'x = 0, y = 0',
                    'Registers (r0, r1)': 'r0 = ?, r1 = ?',
                  },
                },
                {
                  label: 'Both Stores Buffered',
                  summary: 'Core 0 executes x=1 into SB0; Core 1 executes y=1 into SB1 while awaiting MESI ownership. RAM still holds 0!',
                  state: {
                    'Core 0 Op': 'issued x = 1',
                    'Core 1 Op': 'issued y = 1',
                    'SB0 (Core 0 Buffer)': '[x ← 1]',
                    'SB1 (Core 1 Buffer)': '[y ← 1]',
                    'Coherent L1 / RAM': 'x = 0, y = 0',
                    'Registers (r0, r1)': 'r0 = ?, r1 = ?',
                  },
                },
                {
                  label: 'Loads Bypass Store Buffers',
                  summary: 'Core 0 reads y from L1 (0) before SB1 drains; Core 1 reads x from L1 (0) before SB0 drains.',
                  status: 'fault',
                  state: {
                    'Core 0 Op': 'r0 = load(y) → 0',
                    'Core 1 Op': 'r1 = load(x) → 0',
                    'SB0 (Core 0 Buffer)': '[x ← 1]',
                    'SB1 (Core 1 Buffer)': '[y ← 1]',
                    'Coherent L1 / RAM': 'x = 0, y = 0',
                    'Registers (r0, r1)': 'r0 = 0, r1 = 0',
                  },
                },
                {
                  label: 'Store Buffers Drain (Non-SC!)',
                  summary: 'SB0 and SB1 drain to coherent memory: x=1, y=1 in RAM, yet r0 == 0 && r1 == 0! Peterson’s / Dekker’s fails.',
                  status: 'fault',
                  state: {
                    'Core 0 Op': 'retired',
                    'Core 1 Op': 'retired',
                    'SB0 (Core 0 Buffer)': '[] (drained)',
                    'SB1 (Core 1 Buffer)': '[] (drained)',
                    'Coherent L1 / RAM': 'x = 1, y = 1',
                    'Registers (r0, r1)': 'r0 = 0, r1 = 0 (SC VIOLATION)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why is <code>r0 == 0 &amp;&amp; r1 == 0</code> impossible under Sequential Consistency? Try every possible
                interleaving of the four instructions: whichever store occurs <em>first</em> in the global SC order (say{' '}
                <code>x = 1</code>) precedes <code>r0 = y</code>, which cannot finish until <code>y = 1</code> is still
                pending or already committed—no matter where you place the other thread’s operations, the second store
                must precede the first thread’s load or vice versa, forcing at least one register to observe <code>1</code>.
              </p>
              <p>
                This exact Store Buffering anomaly is why Chapter 1’s <strong>Peterson’s and Dekker’s algorithms fail on
                modern x86-64 and ARM64 CPUs</strong> unless a full fence (<code>MFENCE</code> / <code>DMB ISH</code> /{' '}
                <code>seq_cst</code>) flushes the store buffer between setting <code>flag[i]</code> and reading{' '}
                <code>flag[j]</code>.
              </p>
            </>
          ),
          terms: ['Litmus Test (SB / MP / IRIW)', 'Store Buffer'],
        },
        {
          id: 'mp-and-hardware-models-comparison',
          title: 'Message Passing (MP) & The Hardware Consistency Spectrum',
          subtitle: 'Why code that "worked for years on x86" silently corrupts data when ported to ARM64',
          tag: 'Mechanism · MP Litmus & ISA Spectrum',
          fragments: 3,
          takeaway:
            'x86-TSO preserves W→W and R→R ordering, masking missing synchronization on Message Passing—until you port to ARM64 or RISC-V.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MpVsTsoArmSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Masked on x86-TSO
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      x86 FIFO store buffers preserve <code>W→W</code> (stores drain in order) and <code>R→R</code>{' '}
                      (loads do not overtake loads), so hardware rarely exposes missing barriers in MP.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Exposed on ARM64 / RISC-V
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On AWS Graviton, Apple Silicon, or RISC-V, plain stores/loads reorder across independent
                      addresses—letting <code>flag == 1</code> appear while <code>data == 0</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      3. Multi-Copy Atomicity (MCA)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In the <strong>IRIW</strong> litmus test (4 threads), two readers observe two writers’ stores in
                      opposite orders unless the ISA is multi-copy atomic (ARMv8 since 2018 &amp; x86 are; POWER is not).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the three classic litmus tests used by hardware and compiler verification teams (Alglave,
                Maranget, &amp; Tautschnig, TOPLAS 2014):
              </p>
              <ul>
                <li>
                  <strong>SB (Store Buffering):</strong> Tests <code>W→R</code> reordering (fails even on x86-TSO).
                </li>
                <li>
                  <strong>MP (Message Passing):</strong> Tests <code>W→W</code> + <code>R→R</code> ordering (passes on
                  x86-TSO hardware, fails on ARM64/RISC-V without barriers).
                </li>
                <li>
                  <strong>IRIW (Independent Reads of Independent Writes):</strong> Tests whether two observers can see
                  writes from two independent cores in conflicting orders (non-multi-copy-atomicity, possible on older
                  IBM POWER and pre-2018 ARM specs, forbidden in ARMv8’s revised multicopy-atomic model).
                </li>
              </ul>
              <Callout kind="pitfall" title="The x86-to-ARM64 Fleet Migration Trap">
                Teams migrating C++/Rust services from x86-64 to ARM64 (AWS Graviton, Apple Silicon, Ampere Altra)
                routinely uncover latent <code>memory_order_relaxed</code> or missing-barrier MP bugs that x86-TSO
                silicon masked for years.
              </Callout>
            </>
          ),
          terms: ['Litmus Test (SB / MP / IRIW)', 'Weak Memory Ordering', 'Total Store Order (x86-TSO)'],
          references: [
            {
              label: 'Herding Cats: Modelling, Simulation, Testing, and Data Mining for Weak Memory',
              authors: 'Jade Alglave, Luc Maranget, Michael Tautschnig',
              venue: 'ACM TOPLAS',
              year: 2014,
            },
          ],
        },
        {
          id: 'litmus-interactive-lab',
          title: 'Interactive Lab: C++20 Memory Order & Hardware Litmus Explorer',
          subtitle: 'Predict the register outcome first, then step through Store Buffers, Invalidation Queues, and emitted ISA',
          tag: 'Interactive Lab · Litmus Simulator',
          takeaway:
            'Acquire-Release fixes Message Passing and Load Buffering, whereas Store Buffering still fails until you upgrade to seq_cst.',
          visual: <CppMemoryOrderLitmusLab />,
          notes: (
            <>
              <p>
                Use this Predict → Observe → Explain (POE) workflow on the simulator:
              </p>
              <ol>
                <li>
                  <strong>SB on x86-TSO with <code>acq / rel</code>:</strong> Notice that emitted assembly is plain{' '}
                  <code>MOV</code>—the store buffer still produces <code>(r0=0, r1=0)</code>! Switch to{' '}
                  <code>seq_cst</code> to see <code>XCHG</code> drain the store buffer.
                </li>
                <li>
                  <strong>MP with <code>relaxed</code> on x86-TSO vs. ARMv8.3:</strong> Compare why x86 silicon hides
                  <code>W→W</code> reordering (leaving only a C++ compiler-reordering UB hazard) while ARM64 breaks in
                  hardware—then fix both with <code>acq / rel</code>.
                </li>
                <li>
                  <strong>LB with <code>acq / rel</code>:</strong> Observe why Load Buffering <em>is</em> forbidden by{' '}
                  <code>acquire / release</code> alone (unlike Store Buffering!).
                </li>
              </ol>
            </>
          ),
          terms: ['Litmus Test (SB / MP / IRIW)', 'Store Buffer', 'Invalidation Queue'],
        },
        {
          id: 'litmus-check-question',
          title: 'Diagnostic Check: Store Buffering vs. Message Passing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Message Passing fails on ARM64 without barriers because W→W and R→R are unordered; x86-TSO preserves both in hardware while compiler barriers prevent compiler hoisting.',
          visual: (
            <CheckQuestion
              scenario="On a dual-core ARM64 server, Thread 0 executes payload = 99; ready = 1; and Thread 1 executes if (ready == 1) assert(payload == 99); (both start at 0, compiled with a compiler barrier only—no CPU hardware fence)."
              prompt="Why does this Message Passing pattern behave differently in x86-64 hardware vs. ARM64—and what hardware reordering breaks ARM64?"
              options={[
                {
                  id: 'a',
                  label: 'x86-TSO preserves W→W and R→R order; ARM64 reorders both without a CPU barrier.',
                  detail: 'ARM64 needs store-release / load-acquire hardware barriers (plus compiler ordering) to stop W→W and R→R reordering.',
                },
                {
                  id: 'b',
                  label: 'x86-TSO flushes store buffers on every write; ARM64 only needs volatile on payload.',
                  detail: 'x86-TSO buffers stores in FIFO order; volatile prevents compiler caching without emitting ARM64 CPU fences.',
                },
                {
                  id: 'c',
                  label: 'x86-64 disables L1 data caching for globals; ARM64 needs volatile on both fields.',
                  detail: 'x86-64 uses coherent L1 caches too; volatile emits zero hardware ordering barriers on ARM64 pipelines.',
                },
                {
                  id: 'd',
                  label: 'x86-TSO enforces global W→R order; ARM64 only reorders loads after older writes.',
                  detail: 'x86-TSO allows W→R store-buffer bypass; ARM64 reorders W→W, R→R, R→W, and W→R unless fenced.',
                },
              ]}
              correctId="a"
              explanation="On x86-TSO, FIFO store buffers preserve W→W order and loads preserve R→R order, so hardware alone never reorders Message Passing (though C++ still treats plain concurrent writes as a compiler data race—Section 2.2.1!). On ARM64, out-of-order execution and invalidation queues allow both W→W reordering (ready=1 visible before payload=99) and R→R reordering (reading stale payload=0 after ready=1), requiring hardware store-release / load-acquire barriers."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Diagram Walkthrough &amp; Why Hardware Matters:</strong> Compare the two columns of the Message
                Passing diagram earlier in this section. On <strong>x86-TSO</strong>, FIFO store buffers drain writes in
                program order (<code>W→W</code> holds) and loads do not overtake older loads (<code>R→R</code> holds),
                so hardware never lets <code>ready == 1</code> appear with <code>payload == 0</code> once the compiler
                is prevented from reordering them.
              </p>
              <p>
                On <strong>ARM64</strong>, out-of-order execution and lazy invalidation queues allow both{' '}
                <code>W→W</code> and <code>R→R</code> reordering across independent addresses, so a compiler barrier alone
                still fails in silicon. Section 2.2.1 unifies both layers into C++20/Rust <code>release</code> and{' '}
                <code>acquire</code> operations so one source program works safely on both x86-64 and ARM64.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
