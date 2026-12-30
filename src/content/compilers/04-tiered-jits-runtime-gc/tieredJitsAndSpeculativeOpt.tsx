import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

export function TieredJitOsrDeoptSvg() {
  const tiers = [
    {
      title: 'Tier 0 · Ignition',
      sub: 'Bytecode Interpreter',
      detail: '~1x speed · 0 compile ms',
      x: 22,
      tone: 'default' as const,
    },
    {
      title: 'Tier 1 · Sparkplug',
      sub: 'Baseline Non-Opt JIT',
      detail: '~4x · 1-pass template',
      x: 222,
      tone: 'accent' as const,
    },
    {
      title: 'Tier 2 · Maglev / C1',
      sub: 'Fast SSA Mid-Tier JIT',
      detail: '~12x · Control-Flow SSA',
      x: 422,
      tone: 'purple' as const,
    },
    {
      title: 'Tier 3 · TurboFan / C2',
      sub: 'Speculative Peak JIT',
      detail: '~35x · Value Num + Maps',
      x: 622,
      tone: 'ok' as const,
    },
  ];

  const palette = {
    default: { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
    purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 840 315"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Tiered Just-In-Time compilation pipeline from Ignition interpreter through Sparkplug baseline, Maglev mid-tier, and TurboFan speculative optimizing JIT, showing On-Stack Replacement entry and Deoptimization bailout"
    >
      <defs>
        <marker
          id="comp-jit-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="comp-jit-muted-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker
          id="comp-deopt-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="299"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Tiered Just-In-Time (JIT) Pipeline: On-Stack Replacement (OSR) &amp; Speculative Deoptimization
      </text>

      {tiers.map((t, idx) => {
        const p = palette[t.tone];
        return (
          <g key={t.title}>
            <rect
              x={t.x}
              y={54}
              width="174"
              height="86"
              rx="8"
              fill={p.fill}
              stroke={p.stroke}
              strokeWidth="1.6"
            />
            <text
              x={t.x + 87}
              y={76}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="var(--text)"
            >
              {t.title}
            </text>
            <text
              x={t.x + 87}
              y={94}
              textAnchor="middle"
              fontSize="9.8"
              fontWeight="600"
              fill={p.stroke}
            >
              {t.sub}
            </text>
            <rect
              x={t.x + 10}
              y={106}
              width="154"
              height="24"
              rx="5"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />
            <text
              x={t.x + 87}
              y={122}
              textAnchor="middle"
              fontSize="9.2"
              fontFamily="var(--font-mono)"
              fill="var(--text-secondary)"
            >
              {t.detail}
            </text>

            {idx < tiers.length - 1 && (
              <line
                x1={t.x + 174}
                y1={97}
                x2={tiers[idx + 1].x - 3}
                y2={97}
                stroke="var(--text-muted)"
                strokeWidth="1.8"
                markerEnd="url(#comp-jit-muted-arr)"
              />
            )}
          </g>
        );
      })}

      {/* OSR forward arc (strictly below tier boxes y=140..215) */}
      <path
        d="M 109 140 L 109 182 L 709 182 L 709 143"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2"
        markerEnd="url(#comp-jit-arr)"
      />
      <rect
        x="248"
        y="170"
        width="344"
        height="22"
        rx="11"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.2"
      />
      <text
        x="420"
        y="185"
        textAnchor="middle"
        fontSize="9.6"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        On-Stack Replacement (OSR): jump mid-loop at back-edge
      </text>

      {/* Deopt bailout arc (strictly below OSR arc y=220..280) */}
      <path
        d="M 744 140 L 744 246 L 76 246 L 76 143"
        fill="none"
        stroke="var(--danger)"
        strokeWidth="2"
        strokeDasharray="6 4"
        markerEnd="url(#comp-deopt-arr)"
      />
      <rect
        x="218"
        y="234"
        width="404"
        height="22"
        rx="11"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.2"
      />
      <text
        x="420"
        y="249"
        textAnchor="middle"
        fontSize="9.6"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        Deoptimization Bailout: guard fails -&gt; rebuild Ignition frame
      </text>

      <text
        x="420"
        y="289"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-mono)"
        fill="var(--text-muted)"
      >
        Invariant: Speculative optimizations assume profiled type feedback; BailoutMetadata guarantees exact rollback
      </text>
    </svg>
  );
}

export const tieredJitsAndSpeculativeOptTopic: Topic = {
  id: 'comp-04-tiered-jits',
  number: '10.1',
  title: 'Bytecode Dispatch, Inline Caches & Tiered JIT Compilation',
  summary:
    'From interpreter indirect-branch prediction and dynamic object Hidden Classes to multi-tier Just-In-Time (JIT) pipelines, On-Stack Replacement (OSR), and speculative Deoptimization.',
  status: 'ready',
  sections: [
    {
      id: 'comp-04-dispatch-ic',
      number: '10.1.1',
      title: 'Bytecode Dispatch, Hidden Classes & Inline Caches',
      depth: 'concept',
      summary:
        'Eliminate hardware branch-predictor thrashing in bytecode interpreters via computed-goto direct threading, and turn dynamic hash-table property accesses into 1-cycle offset loads via Hidden Classes and Inline Caches.',
      prerequisites: ['Basic CPU pipelines (Branch Target Buffer)', 'Hash tables and stack frames'],
      terms: [
        'Computed-goto Direct Threading',
        'Branch Target Buffer (BTB)',
        'Hidden Class (Map / Shape)',
        'Inline Cache (IC)',
        'Monomorphic / Polymorphic / Megamorphic',
      ],
      slides: [
        {
          id: 'bytecode-dispatch-threading',
          title: 'Bytecode Dispatch: Switch Loops vs. Computed-goto Direct Threading',
          subtitle:
            'Why a single switch dispatch thrashes the Central Processing Unit (CPU) Branch Target Buffer (BTB) — and how direct threading eliminates the bottleneck',
          tag: 'Concept · Interpreter Loop',
          fragments: 0,
          takeaway:
            'Computed-goto direct threading places an independent indirect jump at the end of every opcode handler, letting the CPU Branch Target Buffer (BTB) predict common opcode pairs.',
          visual: (
            <CodeWalkthrough
              title="Switch-Loop Dispatch vs. Computed-goto Direct Threading"
              filename="vm_dispatch.c"
              language="c"
              code={`// 1. Classic switch loop: ONE shared indirect jump at loop bottom
while (1) {
    switch (*pc++) { // BTB sees 1 PC predicting 100+ opcode targets -> ~60% miss!
        case OP_LOAD_LOCAL: push(fp[*pc++]); break;
        case OP_ADD_INT:    b = pop(); a = pop(); push(a + b); break;
        case OP_HALT:       return pop();
    }
}

// 2. Direct-threaded computed-goto (CPython, LuaJIT, Ruby YARV)
static const void *dispatch_table[] = { &&L_LOAD, &&L_ADD, &&L_HALT };
#define DISPATCH() goto *dispatch_table[*pc++]

DISPATCH();
L_LOAD: push(fp[*pc++]); DISPATCH();          // Dedicated jmpq *%rax -> predicts L_ADD!
L_ADD:  b = pop(); a = pop(); push(a + b); DISPATCH(); // Separate BTB entry!
L_HALT: return pop();`}
              steps={[
                {
                  title: 'The Switch-Dispatch BTB Bottleneck',
                  tag: 'Lines 2–8',
                  lines: [2, 3, 4, 5, 6, 7, 8],
                  explanation:
                    'A switch statement compiles to ONE indirect branch instruction shared by every bytecode opcode. Because its target varies wildly across opcodes, the CPU Branch Target Buffer (BTB) mispredicts constantly, stalling the pipeline for 15–20 cycles per bytecode.',
                },
                {
                  title: 'Handler Address Dispatch Table',
                  tag: 'Lines 11–12',
                  lines: [11, 12],
                  explanation:
                    'Using the GNU C label-as-value extension (&&label), the VM builds a read-only array mapping each 1-byte opcode to its native machine-code handler address.',
                },
                {
                  title: 'Per-Handler Indirect Jump Sites',
                  tag: 'Lines 14–17',
                  lines: [14, 15, 16, 17],
                  explanation:
                    'Inlining DISPATCH() at the tail of every handler gives L_LOAD its own indirect jmp instruction and dedicated BTB history. When LOAD is usually followed by ADD, the CPU predicts L_LOAD -> L_ADD accurately.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Bytecode interpreters spend far more cycles <strong>dispatching</strong> the next
                instruction than executing arithmetic. On modern out-of-order CPUs, a mispredicted
                indirect branch flushes the entire instruction window (~15–20 cycles per dispatch).
              </p>
              <Callout kind="invariant" title="Hardware Branch Predictor Correlation">
                Bytecode streams exhibit strong local pairs (e.g., <code>LOAD_FAST</code> followed
                by <code>BINARY_OP</code>). Splitting one shared <code>switch</code> branch into
                per-handler <code>DISPATCH()</code> sites exposes that Markov transition directly to
                the CPU Branch Target Buffer (BTB) and indirect branch predictor.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Threaded Code',
              authors: 'Bell, J. R.',
              venue: 'Communications of the ACM, 16(6), pp. 370–372',
              year: 1973,
              note: 'Original formulation of threaded interpreter dispatch.',
            },
            {
              label: 'The Structure and Performance of Efficient Interpreters',
              authors: 'Ertl, M. A. & Gregg, D.',
              venue: 'Journal of Instruction-Level Parallelism, 5, pp. 1–25',
              year: 2003,
              note: 'Demonstrates 2x speedups from direct threading due to BTB prediction accuracy.',
            },
          ],
          terms: ['Computed-goto Direct Threading', 'Branch Target Buffer (BTB)'],
        },
        {
          id: 'hidden-classes-inline-caches',
          title: 'V8 Hidden Classes (Maps/Shapes) & Inline Caches (ICs)',
          subtitle:
            'Turning dynamic dictionary property lookups into single-instruction byte-offset loads via Hidden Classes (Maps) and Monomorphic / Polymorphic / Megamorphic Inline Caches (ICs)',
          tag: 'Concept · Dynamic Dispatch',
          fragments: 0,
          takeaway:
            'Hidden Classes (Maps/Shapes) assign identical in-memory byte offsets to objects sharing a property creation sequence, allowing Inline Caches (ICs) to guard on one pointer comparison.',
          visual: (
            <StateTrace
              title="Inline Cache (IC) Specialization Trace for: function getX(obj) { return obj.x; }"
              columns={['Runtime Component', 'Observed State', 'Lookup Strategy & Cost']}
              steps={[
                {
                  label: 'Uninitialized',
                  status: 'normal',
                  summary: 'Call site getX() has never run yet; Feedback Vector slot[0] holds the UNINITIALIZED sentinel.',
                  state: {
                    'IC Slot State': 'UNINITIALIZED',
                    'Cached Map(s)': '(none)',
                    'Incoming Object': '{ x: 10, y: 20 } (Map#1)',
                    'Fast-Path Cost': 'Runtime slow path builds Map#1',
                  },
                },
                {
                  label: 'Monomorphic (1 Map)',
                  status: 'ok',
                  summary: 'Calls 1..500 pass { x, y } sharing Map#1 (x @ +8B). IC caches (Map#1 -> +8B) for a 1-comparison fast path.',
                  state: {
                    'IC Slot State': 'MONOMORPHIC',
                    'Cached Map(s)': '[Map#1 -> offset +8B]',
                    'Incoming Object': '{ x: 42, y: 99 } (Map#1)',
                    'Fast-Path Cost': 'cmp [obj], Map#1; mov rax, [obj+8]',
                  },
                },
                {
                  label: 'Polymorphic (2..4 Maps)',
                  status: 'normal',
                  summary: 'Caller passes { y: 20, x: 10 }! Reversed key order creates Map#2 (y @ +8B, x @ +16B). IC widens to a 2-entry Polymorphic stub.',
                  state: {
                    'IC Slot State': 'POLYMORPHIC (2 of 4)',
                    'Cached Map(s)': '[Map#1 -> +8B, Map#2 -> +16B]',
                    'Incoming Object': '{ y: 20, x: 10 } (Map#2)',
                    'Fast-Path Cost': 'Linear check across 2..4 cached Maps',
                  },
                },
                {
                  label: 'Megamorphic (>4 Maps)',
                  status: 'fault',
                  summary: '5th distinct shape arrives ({x, y, z, ...}). Linear Map probing saturates; IC degrades to shared Megamorphic hash stub.',
                  state: {
                    'IC Slot State': 'MEGAMORPHIC',
                    'Cached Map(s)': 'Overflow (>4 Maps) -> Global Stub',
                    'Incoming Object': '{ a: 1, b: 2, x: 3 } (Map#5)',
                    'Fast-Path Cost': 'Hash(Map, "x") probe; inlining blocked',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Dynamic languages (JavaScript, Python, Ruby) lack static C-style struct layouts.
                Instead of storing a hash table inside every heap object, V8 attaches a shared{' '}
                <strong>Hidden Class</strong> (called a <strong>Map</strong> in V8 or{' '}
                <strong>Shape</strong> in SpiderMonkey/JavaScriptCore) in the object&apos;s first
                word. Objects that add properties in the exact same order share a Map transition path
                and place every field at identical byte offsets.
              </p>
              <Callout kind="pitfall" title="Silent Performance Cliff: Field Order & delete">
                Initializing fields in different orders (<code>&#123;x, y&#125;</code> vs.{' '}
                <code>&#123;y, x&#125;</code>) forks the Hidden Class tree and pushes call sites from
                Monomorphic to Polymorphic or Megamorphic. Worse, running <code>delete obj.x</code>{' '}
                often forces V8 to drop the fast Map altogether and convert the object into slow
                dictionary mode (assign <code>obj.x = undefined</code> instead).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Efficient Implementation of SELF, a Dynamically-Typed Object-Oriented Language Based on Prototypes',
              authors: 'Chambers, C., Ungar, D., & Lee, E.',
              venue: 'ACM OOPSLA, pp. 49–70',
              year: 1989,
              note: 'Introduced Maps (Hidden Classes) to share layout descriptors across dynamic instances.',
            },
            {
              label: 'Optimizing Dynamically-Typed Object-Oriented Languages With Polymorphic Inline Caches',
              authors: 'Hölzle, U., Chambers, C., & Ungar, D.',
              venue: 'ECOOP, LNCS 512, pp. 21–38',
              year: 1991,
              note: 'Formalized Monomorphic, Polymorphic (PIC), and Megamorphic call-site caches.',
            },
          ],
          terms: [
            'Hidden Class (Map / Shape)',
            'Inline Cache (IC)',
            'Monomorphic / Polymorphic / Megamorphic',
          ],
        },
        {
          id: 'check-dispatch-and-ic',
          title: 'Diagnostic Check: Bytecode Threading & Inline Caches',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'Computed-goto threading eliminates single-site BTB aliasing, while property initialization order determines whether V8 Hidden Classes keep Inline Caches Monomorphic.',
          visual: (
            <CheckQuestion
              scenario="A JavaScript hot loop calls getX(pt) across objects created as { x: 1, y: 2 } and { y: 2, x: 1 }, inside an interpreter comparing switch dispatch against computed-goto direct threading."
              prompt="Why does computed-goto accelerate the interpreter, and how do the two objects affect the getX Inline Cache?"
              options={[
                {
                  id: 'a',
                  label: 'Switch dispatch reduces BTB pressure; V8 shares one Map across key orders',
                  detail: 'Single indirect jump trains BTB globally while Maps hash key names.',
                },
                {
                  id: 'b',
                  label: 'Computed-goto cuts instruction cache size; IC stays Mono past four Maps',
                  detail: 'Threaded handlers shrink code footprint and merge distinct Maps inline.',
                },
                {
                  id: 'c',
                  label: 'Computed-goto gives each opcode a BTB entry; key order splits Hidden Maps',
                  detail: 'Per-handler indirect jumps predict pairs; differing Maps make IC Poly.',
                },
                {
                  id: 'd',
                  label: 'Direct threading eliminates opcode decoding; Maps ignore deleted fields',
                  detail: 'Hardware fetches bytecode directly while delete leaves field offsets.',
                },
              ]}
              correctId="c"
              explanation="Computed-goto places a distinct indirect jump at the end of each opcode handler, giving the CPU Branch Target Buffer (BTB) per-opcode history instead of thrashing one shared switch branch. Meanwhile, V8 Hidden Classes (Maps) track property creation order, so {x, y} and {y, x} receive two distinct Maps—moving the Inline Cache from Monomorphic to Polymorphic."
            />
          ),
          notes: (
            <p>
              Keep both invariants together: interpreter speed depends on predictable hardware
              indirect-branch targets, while JIT specialization depends on predictable Hidden Class
              transitions feeding Monomorphic Inline Caches.
            </p>
          ),
        },
      ],
    },
    {
      id: 'comp-04-tiered-osr-deopt',
      number: '10.1.2',
      title: 'Tiered Compilation, OSR & Speculative Deoptimization',
      depth: 'mechanism',
      summary:
        'Scale from instant startup to C-like peak speed with multi-tier JIT pipelines (Ignition -> Sparkplug -> Maglev -> TurboFan; HotSpot C1/C2), On-Stack Replacement (OSR) for hot loops, and exact Deoptimization frame reconstruction.',
      prerequisites: ['Section 10.1.1 (Inline Caches)', 'Ch 4 SSA IR & Ch 7 Register Allocation'],
      terms: [
        'Tiered Compilation',
        'On-Stack Replacement (OSR)',
        'Speculative Deoptimization',
        'BailoutMetadata / FrameState',
      ],
      slides: [
        {
          id: 'tiered-jit-osr-deopt-architecture',
          title: 'Tiered Compilation: Ignition → Sparkplug → Maglev → TurboFan',
          subtitle:
            'Combining fast baseline codegen, mid-tier Static Single Assignment (SSA) optimization, On-Stack Replacement (OSR), and speculative Deoptimization (also HotSpot C1 / C2)',
          tag: 'Mechanism · Tiered JIT',
          fragments: 2,
          takeaway:
            'Multi-tier JITs avoid spending expensive SSA/graph-coloring compile time on cold code while using OSR and BailoutMetadata to enter and exit speculative native code safely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <TieredJitOsrDeoptSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Four Tiers Beat One?</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Most functions execute only a handful of times. Running full Sea-of-Nodes SSA
                      optimization (TurboFan / HotSpot C2) on every function would stall page loads
                      for seconds. <strong>Sparkplug</strong> compiles bytecode in one linear pass
                      with zero IR, while <strong>Maglev / C1</strong> bridges warmup using fast
                      SSA + linear-scan register allocation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. OSR &amp; Speculative Deoptimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Long-running loops cannot wait for the function to return before optimizing:
                      <strong>On-Stack Replacement (OSR)</strong> swaps an active interpreter frame
                      into native code at a loop back-edge. When a speculative guard (e.g.,{' '}
                      <code>CheckSmi</code> for Small Integers (Smi) or <code>CheckMap</code>)
                      fails, <strong>Deoptimization</strong> uses <code>BailoutMetadata</code> to
                      rebuild the exact bytecode stack frame and resume in Ignition.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every tier trades <strong>compile-time CPU budget</strong> for{' '}
                <strong>runtime throughput</strong>:
              </p>
              <Callout kind="production" title="V8 (Chrome/Node) vs. OpenJDK HotSpot Tiers">
                V8 uses 4 tiers: <code>Ignition</code> (register bytecode interpreter gathering IC
                feedback) → <code>Sparkplug</code> (non-optimizing template JIT) →{' '}
                <code>Maglev</code> (fast CFG-SSA mid-tier JIT) → <code>TurboFan</code> (top-tier
                speculative Sea-of-Nodes JIT). OpenJDK HotSpot pairs an interpreter with{' '}
                <code>C1</code> (client/tiered compiler collecting profiling counters) and{' '}
                <code>C2</code> (aggressive escape-analysis &amp; loop-optimizing server compiler).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Java HotSpot Server Compiler',
              authors: 'Paleczny, M., Vick, C., & Click, C.',
              venue: 'USENIX JVM Symposium, pp. 1–12',
              year: 2001,
              note: 'Describes Sea-of-Nodes IR, speculative type profiling, and uncommon-trap deoptimization in C2.',
            },
            {
              label: 'Debugging Optimized Code with Dynamic Deoptimization',
              authors: 'Hölzle, U., Chambers, C., & Ungar, D.',
              venue: 'ACM PLDI, pp. 32–43',
              year: 1992,
              note: 'Foundational technique for reconstructing unoptimized source frames from optimized machine frames.',
            },
          ],
          terms: [
            'Tiered Compilation',
            'On-Stack Replacement (OSR)',
            'Speculative Deoptimization',
          ],
        },
        {
          id: 'tiered-jit-cost-and-deopt-metrics',
          title: 'Warmup vs. Peak Speed: Tier Latency & Deopt Cliffs',
          subtitle:
            'Comparing execution latency per iteration against compile-time cost across interpreter, baseline, mid-tier SSA, and speculative Just-In-Time (JIT) tiers',
          tag: 'Mechanism · Cost Model',
          fragments: 0,
          takeaway:
            'Each higher JIT tier pays 10–100x more compile CPU to cut per-iteration execution cost by 3–10x; repeated guard failures trigger deoptimization loops unless feedback widens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Typical Relative Compile Latency per KB of Bytecode (Log Scale)"
                defaultScale="log"
                items={[
                  {
                    label: 'Ignition (Bytecode Decode)',
                    sublabel: '0 ms compile · ~1x execution speed',
                    value: 1,
                    displayValue: '~1 us (decode)',
                    tone: 'teal',
                  },
                  {
                    label: 'Sparkplug (Baseline JIT)',
                    sublabel: '1-pass template · ~4x execution speed',
                    value: 15,
                    displayValue: '~15 us / KB',
                    tone: 'accent',
                  },
                  {
                    label: 'Maglev / HotSpot C1',
                    sublabel: 'Fast SSA + linear scan · ~12x speed',
                    value: 180,
                    displayValue: '~180 us / KB',
                    tone: 'purple',
                  },
                  {
                    label: 'TurboFan / HotSpot C2',
                    sublabel: 'Global Value Numbering (GVN), escape analysis · ~35x speed',
                    value: 2200,
                    displayValue: '~2.2 ms / KB',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative relative budgets: Tier 3 spends >100x more compile CPU than Tier 1, so only hot loops/functions earn promotion."
              />
              <Callout kind="pitfall" title="Deoptimization Ping-Pong (Bailout Cliff)">
                If an optimized function guards on <code>x &gt; 0</code> or <code>CheckSmi</code>{' '}
                (Small Integer tag guard) and fails without recording the new type in its Feedback
                Vector, re-optimizing it emits the exact same failing guard! Production JITs track a
                per-function <strong>deopt counter</strong> and mark the site{' '}
                <code>no-opt</code> (or widen the IC) after repeated bailouts to avoid burning CPU
                in compile-deopt cycles.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>BailoutMetadata</code> (also called <code>FrameState</code> /
                uncommon-trap descriptors) must record the virtual bytecode PC, inlined call stack,
                and register/spill-slot mapping at every guard site. Even when TurboFan or C2
                inlines five nested functions and scalar-replaces an allocated object (SROA from Ch
                2), a guard failure reconstructs all five interpreter frames and materializes the
                eliminated heap object on the fly! Inspect Ignition bytecode, Inline Cache shifts,
                tier-ups, and bailouts in Node.js/V8 using{' '}
                <code>node --trace-opt --trace-deopt --trace-ic app.js</code> and{' '}
                <code>node --print-bytecode app.js</code>.
              </p>
            </>
          ),
          terms: ['BailoutMetadata / FrameState'],
        },
        {
          id: 'check-tiered-osr-deopt',
          title: 'Diagnostic Check: OSR & Speculative Deoptimization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'On-Stack Replacement (OSR) enters optimized code mid-loop at a back-edge, while BailoutMetadata preserves exact register-to-bytecode mappings so Deoptimization never loses loop progress.',
          visual: (
            <CheckQuestion
              scenario="A 10-million-iteration loop starts in Ignition, enters TurboFan mid-loop via OSR assuming Small Integers (Smi), and encounters a floating-point HeapNumber at iteration 8,000,000."
              prompt="How do OSR and Speculative Deoptimization interact to keep both peak throughput and exact semantics?"
              options={[
                {
                  id: 'a',
                  label: 'OSR jumps mid-loop to native code; Deopt rebuilds Ignition from metadata',
                  detail: 'BailoutMetadata maps machine registers back to exact bytecode locals.',
                },
                {
                  id: 'b',
                  label: 'OSR waits for function return; Deopt restarts the loop from iteration 0',
                  detail: 'Compiled code only enters on fresh calls and aborts partial loop state.',
                },
                {
                  id: 'c',
                  label: 'OSR compiles only Sparkplug templates; Deopt patches machine code inline',
                  detail: 'Guard failures rewrite x86 instructions in place without leaving JIT.',
                },
                {
                  id: 'd',
                  label: 'OSR freezes all worker threads; Deopt falls back to a Megamorphic cache',
                  detail: 'Runtime pauses execution to re-parse source AST before resuming loop.',
                },
              ]}
              correctId="a"
              explanation="On-Stack Replacement (OSR) transitions a live Ignition loop frame into compiled TurboFan code at a loop back-edge without waiting for the function to return. When iteration 8,000,000 fails the CheckSmi guard, Deoptimization uses BailoutMetadata to reconstruct the Ignition stack frame at iteration 8,000,000 with exact accumulator/local state and continues cleanly."
            />
          ),
          notes: (
            <p>
              With dynamic dispatch, tiered JIT compilation, OSR, and speculative deoptimization
              under our belt, we now turn to the runtime&apos;s other critical half: reclaiming heap
              memory concurrently without freezing mutator threads.
            </p>
          ),
        },
      ],
    },
  ],
};
