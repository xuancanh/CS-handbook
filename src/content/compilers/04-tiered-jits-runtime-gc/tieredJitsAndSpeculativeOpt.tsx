import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

export function PropertyLookupPipelineSvg() {
  const stages = [
    {
      step: '1. Source Code',
      title: 'obj.x + obj.y',
      sub: 'Dynamic keys; no static layout',
      cost: '~100+ ns (if hashed)',
      x: 22,
      fill: 'var(--bg-subtle)',
      stroke: 'var(--border-strong)',
    },
    {
      step: '2. Hidden Class (Map)',
      title: 'Map#1 @ [obj + 0]',
      sub: 'Assigns x -> +8B, y -> +16B',
      cost: '1 shared Map pointer',
      x: 224,
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
    },
    {
      step: '3. Monomorphic IC',
      title: 'cmp [rdi], Map#1',
      sub: 'Caches (Map#1 -> +8B, +16B)',
      cost: '1 pointer compare',
      x: 426,
      fill: 'var(--purple-soft)',
      stroke: 'var(--purple)',
    },
    {
      step: '4. Native Fast Path',
      title: 'mov eax, [rdi+8]',
      sub: 'add eax, [rdi+16]',
      cost: '~1–2 cycles!',
      x: 628,
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 164"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Worked transformation of obj.x + obj.y from dynamic hash-table lookup to Hidden Class Map assignment, Monomorphic Inline Cache guard, and direct native x86-64 offset loads"
    >
      <defs>
        <marker
          id="comp-prop-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="148"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="22" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Worked Example: Turning Dynamic obj.x + obj.y Into Direct Offset Loads (rdi = obj)
      </text>

      {stages.map((s, idx) => (
        <g key={s.step}>
          <rect
            x={s.x}
            y={42}
            width="186"
            height="98"
            rx="8"
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth="1.5"
          />
          <text
            x={s.x + 93}
            y={60}
            textAnchor="middle"
            fontSize="9.4"
            fontWeight="700"
            fill={s.stroke}
          >
            {s.step}
          </text>
          <text
            x={s.x + 93}
            y={82}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {s.title}
          </text>
          <text
            x={s.x + 93}
            y={100}
            textAnchor="middle"
            fontSize="8.8"
            fill="var(--text-secondary)"
          >
            {s.sub}
          </text>
          <rect
            x={s.x + 12}
            y={111}
            width="162"
            height="20"
            rx="5"
            fill="var(--bg-elevated)"
            stroke="var(--border)"
          />
          <text
            x={s.x + 93}
            y={124.5}
            textAnchor="middle"
            fontSize="8.8"
            fontFamily="var(--font-mono)"
            fill="var(--text-muted)"
          >
            {s.cost}
          </text>
          {idx < stages.length - 1 && (
            <line
              x1={s.x + 186}
              y1={91}
              x2={stages[idx + 1].x - 3}
              y2={91}
              stroke="var(--text-muted)"
              strokeWidth="1.7"
              markerEnd="url(#comp-prop-arr)"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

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
        'Start from zero with managed-runtime intuition, eliminate branch-predictor thrashing in bytecode interpreters via computed-goto direct threading, and turn dynamic property lookups into 1-cycle offset loads via Hidden Classes and Inline Caches.',
      prerequisites: [
        'Basic programming, hash tables, and stack frames (BTB, safepoints, CAS, fences, and TLB aliasing are defined inline).',
      ],
      terms: [
        'Interpreter & Bytecode',
        'Computed-goto Direct Threading',
        'Branch Target Buffer (BTB)',
        'Hidden Class (Map / Shape)',
        'Inline Cache (IC)',
        'Monomorphic / Polymorphic / Megamorphic',
      ],
      slides: [
        {
          id: 'jit-opening-onramp',
          title: 'Why Interpreters, JITs & Managed Runtimes Exist',
          subtitle:
            'Trading instant startup against C-like peak speed — plus every hardware and concurrency primitive this chapter uses, defined inline',
          tag: 'On-Ramp · Starting From Zero',
          fragments: 2,
          takeaway:
            'Managed runtimes combine instant bytecode startup, runtime profiling, speculative native compilation, and automatic memory management — relying on five small hardware/OS primitives defined right here.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.7rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Ahead-Of-Time (AOT)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Compiles source to native machine code <em>before</em> running (C, Rust, C++).
                      Fastest execution, but needs static types and compile time up front.
                    </p>
                  </div>
                  <div
                    className="panel-box"
                    style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}
                  >
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Interpreter (Start Fast)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Translates source into compact <strong>bytecode</strong> and runs it in a
                      loop. Starts in milliseconds and handles dynamic types, but runs 10–50x slower
                      than native code.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Tiered JIT (Best of Both)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Starts in an interpreter, <em>watches</em> which functions run often and what
                      types they see, then compiles just those hot functions into fast native code.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">
                    Five Hardware &amp; Concurrency Primitives Used in Chapter 10 (Self-Contained)
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem 0.9rem',
                      fontSize: '0.79rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Branch Target Buffer (BTB):</strong> Small CPU cache remembering where
                      an indirect jump went last time, so the CPU can fetch the next instruction
                      early without stalling ~15–20 cycles.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Atomic CAS (Compare-And-Swap):</strong> A single indivisible CPU
                      instruction: &ldquo;if memory still holds <em>expected</em>, replace it with{' '}
                      <em>new</em>; else fail.&rdquo; Prevents race conditions without locks.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Memory Barrier / Fence:</strong> CPU/compiler ordering rule ensuring
                      reads and writes before the fence become visible to other CPU cores before
                      memory accesses after it.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>TLB / Virtual Page Aliasing:</strong> The CPU&apos;s Translation
                      Lookaside Buffer (TLB) caches virtual-to-physical page mappings. An OS can map
                      two different virtual addresses to the <em>same</em> physical RAM page
                      (aliasing).
                    </div>
                    <div style={{ minWidth: 0, gridColumn: '1 / -1' }}>
                      <strong>Safepoint:</strong> A known spot in generated code (e.g., loop
                      back-edge or function return) where a thread checks a flag and pauses cleanly
                      with a fully described stack layout — used by JIT deoptimization/OSR and GC
                      root scanning.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Chapter 10 answers a classic mystery: how can dynamic languages like JavaScript
                (V8 in Chrome and Node.js) or managed languages like Java (OpenJDK HotSpot) start
                almost instantly, accept flexible objects at runtime, automatically free unused
                memory, and <em>still</em> run hot numerical loops close to C speed?
              </p>
              <p>
                <strong>Top row (Step 1):</strong> Think of the three execution models as a tradeoff
                between <em>startup latency</em> and <em>steady-state speed</em>. Ahead-Of-Time
                compilers (like GCC or <code>rustc</code>) spend seconds up front producing optimal
                machine code. Pure interpreters skip compilation entirely and start executing compact
                bytecode immediately, but pay a decoding cost on every operation. A{' '}
                <strong>Tiered JIT</strong> combines both: cold code stays in the cheap interpreter,
                while hot code gets promoted to native machine code using real runtime observations.
              </p>
              <p>
                <strong>Bottom box (Step 2):</strong> You do <em>not</em> need to open a separate
                Computer Architecture or Concurrency book for this chapter. These five primitives
                are all the hardware vocabulary we need: the <strong>BTB</strong> explains why
                interpreter loops stall on indirect jumps (Slide 3); <strong>Safepoints</strong>{' '}
                mark clean handoff points for OSR, Deoptimization, and GC root scanning;{' '}
                <strong>atomic CAS</strong> and <strong>memory fences</strong> let multiple
                threads safely heal GC pointers and coordinate write barriers in Topic 10.2; and{' '}
                <strong>TLB / virtual page aliasing</strong> powers ZGC&apos;s classic colored
                pointers in Section 10.2.2.
              </p>
            </>
          ),
        },
        {
          id: 'dispatch-ic-vocab-primer',
          title: 'Vocabulary Primer & Worked Example: obj.x + obj.y',
          subtitle:
            'Every Topic 10.1 term in plain English, plus a concrete trace shrinking dynamic property access down to two x86-64 instructions',
          tag: 'Primer · Vocabulary & Example',
          fragments: 0,
          takeaway:
            'Hidden Classes turn unpredictable dynamic objects into fixed-offset layouts, Inline Caches memorize those offsets per call site, and Tiered JITs turn hot bytecode into guarded native code.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.45rem 0.75rem',
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Interpreter:</strong> Program that reads and executes instructions one by
                  one directly at runtime without emitting native CPU machine code first.
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Bytecode:</strong> Compact, portable intermediate instructions (like{' '}
                  <code>LOAD_LOCAL</code>, <code>ADD_INT</code>) designed for a virtual machine.
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Dispatch Loop:</strong> The interpreter&apos;s fetch-decode-execute loop
                  that reads the next bytecode opcode and jumps to its handler code.
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Switch vs. Computed-Goto Direct Threading:</strong> One shared jump in a{' '}
                  <code>switch</code> (poor BTB prediction) vs. each handler ending in its own{' '}
                  <code>goto *table[*pc++]</code> jump (accurate BTB prediction).
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Hidden Class (Map / Shape):</strong> Shared runtime layout descriptor
                  stored in an object&apos;s header recording which byte offset holds each named
                  field (called a <em>Map</em> in V8, <em>Shape</em> in SpiderMonkey/JSC).
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Inline Cache (IC: Mono / Poly / Mega):</strong> Per-call-site cache of
                  seen Hidden Classes &rarr; field offsets: <strong>Mono</strong> (1 shape),{' '}
                  <strong>Poly</strong> (2–4 shapes), <strong>Mega</strong> (&gt;4, hash fallback).
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>Tiered JIT:</strong> Multi-stage compiler pipeline that promotes hot
                  functions from cheap interpreter &rarr; fast baseline JIT &rarr; aggressive peak
                  optimizing JIT.
                </div>
                <div className="panel-box" style={{ minWidth: 0, padding: '0.55rem 0.75rem' }}>
                  <strong>OSR (On-Stack Replacement):</strong> Swapping a live interpreter stack
                  frame directly into optimized native code mid-loop without waiting for the
                  function to return.
                </div>
                <div
                  className="panel-box"
                  style={{ minWidth: 0, padding: '0.55rem 0.75rem', gridColumn: '1 / -1' }}
                >
                  <strong>Speculative Deoptimization (Deopt / Bailout):</strong> Safety escape
                  hatch: if a compiled assumption (like &ldquo;this field is always an int&rdquo;)
                  fails at runtime, the VM pauses that frame, rebuilds the exact matching
                  interpreter frame from saved metadata, and continues cleanly with zero lost work.
                </div>
              </div>

              <PropertyLookupPipelineSvg />
            </div>
          ),
          notes: (
            <>
              <p>
                Keep this slide handy as your quick map for Topic 10.1. Read the definitions from
                top-left to bottom-right — they form a single causal chain: first the VM needs to
                run <strong>bytecode</strong> quickly (<strong>interpreter</strong> +{' '}
                <strong>dispatch loop</strong> + <strong>computed-goto</strong>), then it needs to
                stop hashing property names (<strong>Hidden Class</strong> +{' '}
                <strong>Inline Cache</strong>), and finally it compiles hot loops aggressively (
                <strong>Tiered JIT</strong> + <strong>OSR</strong>) while staying 100% safe if a
                guess turns out wrong (<strong>Deoptimization</strong>).
              </p>
              <p>
                Now trace the diagram at the bottom left-to-right for the concrete function{' '}
                <code>function add(obj) &#123; return obj.x + obj.y; &#125;</code>:
              </p>
              <p>
                <strong>1. Source Code:</strong> In JavaScript, <code>obj</code> might have{' '}
                <code>x</code> and <code>y</code> anywhere — or even lack them. A naive VM looks up
                the string <code>&quot;x&quot;</code> and <code>&quot;y&quot;</code> in a hash table
                every call (~100+ ns).
              </p>
              <p>
                <strong>2. Hidden Class (Map):</strong> When your code creates{' '}
                <code>&#123; x: 1, y: 2 &#125;</code>, V8 assigns a hidden descriptor{' '}
                <code>Map#1</code> saying &ldquo;<code>x</code> lives at byte offset <code>+8</code>
                , <code>y</code> lives at byte offset <code>+16</code>,&rdquo; and stores a pointer
                to <code>Map#1</code> at offset <code>+0</code> of the object. Every other object
                created in the exact same order shares <code>Map#1</code>.
              </p>
              <p>
                <strong>3. Monomorphic IC:</strong> The call site memorizes the pair{' '}
                <code>(Map#1 &rarr; x @ +8B, y @ +16B)</code>. Checking{' '}
                <code>cmp [rdi], Map#1</code> (where CPU register <code>rdi</code> holds{' '}
                <code>obj</code>) is just one pointer comparison!
              </p>
              <p>
                <strong>4. Native Fast Path:</strong> Once TurboFan sees that the site is stably
                Monomorphic and holds 32-bit integers, the entire dynamic property addition collapses
                to <code>mov eax, [rdi+8]</code> followed by <code>add eax, [rdi+16]</code> — roughly
                1–2 CPU cycles, matching compiled C!
              </p>
            </>
          ),
          terms: [
            'Interpreter & Bytecode',
            'Hidden Class (Map / Shape)',
            'Inline Cache (IC)',
          ],
        },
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
                Walk through the code panel from top to bottom. Here <code>pc</code> is the
                interpreter&apos;s <em>program counter</em> (a pointer to the next 1-byte bytecode
                opcode), and <code>fp</code> is the current stack frame pointer holding local
                variables.
              </p>
              <p>
                <strong>Lines 2–8 (Classic switch):</strong> Every opcode finishes with{' '}
                <code>break</code>, looping right back to the single <code>switch (*pc++)</code>.
                Under the hood, the C compiler turns that <code>switch</code> into{' '}
                <em>one</em> indirect jump instruction (<code>jmp *table[opcode]</code>) in memory.
                Because the CPU&apos;s <strong>Branch Target Buffer (BTB)</strong> indexes its
                prediction by the <em>address of that jump instruction</em>, that one BTB slot sees
                100+ completely unrelated next opcodes (load, add, branch, return, call...) and
                guesses wrong roughly 60% of the time. Every wrong guess throws away ~15–20 cycles of
                speculatively fetched CPU work — far more expensive than the actual{' '}
                <code>a + b</code> addition!
              </p>
              <p>
                <strong>Lines 11–12 (Dispatch table):</strong> GCC and Clang support a C extension
                called <em>labels-as-values</em> (<code>&amp;&amp;L_LOAD</code>). We store each
                handler&apos;s machine-code address in a read-only jump table and define{' '}
                <code>DISPATCH()</code> to read the next opcode byte and jump straight to its
                handler.
              </p>
              <p>
                <strong>Lines 14–17 (Direct threading):</strong> Because <code>DISPATCH()</code> is
                copied into the end of <em>every</em> handler, <code>L_LOAD</code> and{' '}
                <code>L_ADD</code> now have completely separate indirect jump instructions at
                different machine-code addresses — so each gets its own BTB history!
              </p>
              <Callout kind="invariant" title="Hardware Branch Predictor Correlation">
                Bytecode streams exhibit strong local pairs (for example, <code>LOAD_LOCAL</code> is
                very often followed by <code>ADD_INT</code>). Splitting one shared{' '}
                <code>switch</code> branch into per-handler <code>DISPATCH()</code> sites exposes
                that opcode-to-next-opcode pattern directly to the CPU&apos;s BTB and indirect
                branch predictor.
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
                Step through all four states above and watch what changes in the{' '}
                <strong>Feedback Vector</strong> (a small per-function array where Ignition stores
                what shapes and types each expression has actually seen so far):
              </p>
              <p>
                <strong>Step 0 — Uninitialized:</strong> Before <code>getX(obj)</code> runs the
                first time, slot <code>0</code> is empty. On the very first object{' '}
                <code>&#123; x: 10, y: 20 &#125;</code>, the runtime builds <code>Map#1</code>{' '}
                (saying <code>x</code> is at offset <code>+8B</code>, <code>y</code> is at{' '}
                <code>+16B</code>; offset <code>+0</code> holds the Map pointer itself).
              </p>
              <p>
                <strong>Step 1 — Monomorphic (1 Map):</strong> For the next 500 calls, every object
                arrives with the same <code>Map#1</code>. Now the lookup is just two instructions:{' '}
                <code>cmp [obj], Map#1</code> (is it the expected shape?) and{' '}
                <code>mov rax, [obj+8]</code> (read <code>x</code> directly!). This is the golden
                case that TurboFan loves to inline.
              </p>
              <p>
                <strong>Step 2 — Polymorphic (2..4 Maps):</strong> Suddenly a caller passes{' '}
                <code>&#123; y: 20, x: 10 &#125;</code>. Same property names,{' '}
                <em>different insertion order</em>! Because Hidden Class transition trees follow
                property creation order, V8 creates <code>Map#2</code> with swapped offsets (
                <code>y</code> at <code>+8B</code>, <code>x</code> at <code>+16B</code>). The IC
                widens to check <code>Map#1</code>, else check <code>Map#2</code> — still fast for
                2 to 4 shapes, though it emits extra branches.
              </p>
              <p>
                <strong>Step 3 — Megamorphic (&gt;4 Maps):</strong> Once a 5th distinct shape
                arrives, linear checking stops paying off. V8 flips the slot to{' '}
                <strong>Megamorphic</strong> and routes lookups through a shared global hash table
                keyed by <code>(Map, &quot;x&quot;)</code>. It still works correctly, but loses
                direct-offset inlining in the optimizing JIT.
              </p>
              <Callout kind="pitfall" title="Silent Performance Cliff: Field Order & delete">
                Always initialize object fields in a consistent order (ideally via a class or
                factory function) so instances share one Hidden Class. And avoid{' '}
                <code>delete obj.x</code> on hot objects: deleting an interior field often forces V8
                to abandon fast Maps and convert the object into slow hash-dictionary mode. Assign{' '}
                <code>obj.x = undefined</code> instead when you need to clear a field.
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
            <>
              <p>
                Break down every option carefully to confirm both halves of your mental model:
              </p>
              <p>
                <strong>Why (a) is wrong:</strong> It gets both facts backwards. One shared{' '}
                <code>switch</code> indirect jump <em>increases</em> BTB conflicts (every opcode
                overwrites the same history slot), and V8 Maps depend strictly on key insertion
                order, so <code>&#123;x, y&#125;</code> and <code>&#123;y, x&#125;</code> cannot
                share one Map.
              </p>
              <p>
                <strong>Why (b) is wrong:</strong> Computed-goto actually <em>increases</em> code
                size slightly (because the dispatch jump sequence is duplicated at the end of every
                handler), and Inline Caches switch from Polymorphic to Megamorphic once more than 4
                Maps are seen.
              </p>
              <p>
                <strong>Why (c) is correct:</strong> Each opcode handler ends in its own indirect
                jump instruction, giving the BTB a dedicated entry per opcode to predict common
                pairs like <code>LOAD &rarr; ADD</code>. And reversed key order assigns two
                different Hidden Classes with swapped byte offsets, turning the IC from Monomorphic
                into a 2-entry Polymorphic stub.
              </p>
              <p>
                <strong>Why (d) is wrong:</strong> The CPU still cannot execute VM bytecode directly
                — software handlers still decode <code>*pc++</code> — and <code>delete</code> breaks
                fast Map transitions rather than leaving offsets intact.
              </p>
            </>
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
      prerequisites: [
        'Section 10.1.1 (Inline Caches), Chapter 4 (SSA IR), and Chapter 7 (Register Allocation).',
      ],
      terms: [
        'Tiered Compilation',
        'On-Stack Replacement (OSR)',
        'Speculative Deoptimization',
        'BailoutMetadata / FrameState',
      ],
      slides: [
        {
          id: 'v8-hotspot-tiers-plain-english',
          title: 'Inside V8 & HotSpot: Plain-English Guide to Every JIT Tier',
          subtitle:
            'Understanding what Ignition, Sparkplug, Maglev, TurboFan, C1, and C2 actually do before comparing their compile budgets',
          tag: 'On-Ramp · Production Pipelines',
          fragments: 2,
          takeaway:
            'Both V8 and HotSpot graduate code across tiers from cheap interpreter to aggressive speculative optimizer, spending heavy CPU only on functions that stay hot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      V8 (Chrome &amp; Node.js): 4 Tiers
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '1.1rem',
                        fontSize: '0.8rem',
                        lineHeight: 1.55,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <li>
                        <strong>Tier 0 — Ignition:</strong> Bytecode interpreter. Instant startup;
                        records seen object Maps and types into the <em>Feedback Vector</em>.
                      </li>
                      <li>
                        <strong>Tier 1 — Sparkplug:</strong> Non-optimizing baseline JIT. Walks
                        bytecode once and emits machine-code templates — zero intermediate
                        representation (IR), zero graph analysis.
                      </li>
                      <li>
                        <strong>Tier 2 — Maglev:</strong> Mid-tier optimizing JIT. Builds a fast
                        Control-Flow Graph in SSA form and uses linear-scan register allocation.
                      </li>
                      <li>
                        <strong>Tier 3 — TurboFan:</strong> Top-tier peak optimizer. Runs heavy
                        speculative optimizations (Sea-of-Nodes IR, inlining, escape analysis,
                        unboxed math) using Ignition&apos;s feedback.
                      </li>
                    </ul>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      OpenJDK HotSpot (Java): Interpreter + C1 / C2
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '1.1rem',
                        fontSize: '0.8rem',
                        lineHeight: 1.55,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <li>
                        <strong>Interpreter (Level 0):</strong> Executes JVM bytecode immediately
                        while counting method calls and loop back-edges.
                      </li>
                      <li>
                        <strong>C1 — Client Compiler (Levels 1–3):</strong> Fast baseline/mid-tier
                        JIT. Compiles quickly with light optimizations and inserts profiling
                        counters (branch ratios, observed receiver classes).
                      </li>
                      <li>
                        <strong>C2 — Server Compiler (Level 4):</strong> Aggressive peak JIT
                        analogous to TurboFan. Consumes C1&apos;s profile to inline virtual calls,
                        unroll loops, and eliminate temporary heap allocations — guarding guesses
                        with <em>uncommon traps</em> (deoptimization).
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">
                    Mini-Glossary: Terms You Will See on the Next Three Slides
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.45rem 0.9rem',
                      fontSize: '0.78rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong>Smi (Small Integer):</strong> V8 tags small integers directly inside a
                      pointer slot (lowest bit <code>0</code>) so they need zero heap allocation.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>HeapNumber:</strong> A floating-point or oversized number stored as a
                      heap object (lowest pointer tag bit <code>1</code>), not an inline Smi.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Feedback Vector:</strong> Per-function array where Ignition saves
                      observed types and Hidden Classes for every IC and operator.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Sea-of-Nodes IR:</strong> Graph IR used by TurboFan and HotSpot C2
                      that combines data-flow and control-flow edges for global optimization.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Before looking at pipeline diagrams and compile-latency charts, meet the actual
                compilers inside the two most widely deployed managed runtimes on Earth:
              </p>
              <p>
                <strong>V8 (left card):</strong> Notice why V8 evolved from 2 tiers to 4.
                Jumping straight from Ignition (~1x speed) to TurboFan (~35x speed) left a huge
                &ldquo;warmup gap&rdquo;: functions that ran 500 times were too cold to justify
                TurboFan&apos;s milliseconds of compile CPU, yet slow enough to hurt web responsiveness.
                Adding <strong>Sparkplug</strong> (microseconds to compile, ~4x faster) and{' '}
                <strong>Maglev</strong> (fast SSA mid-tier, ~12x faster) smoothly bridges startup to
                peak speed.
              </p>
              <p>
                <strong>OpenJDK HotSpot (right card):</strong> Java solves the same problem with
                fewer layers because JVM bytecode is statically typed and already carries class
                metadata. <strong>C1</strong> starts fast and collects rich runtime branch and
                type-profile data; once a method crosses the hotness threshold, <strong>C2</strong>{' '}
                compiles it in the background on a dedicated compiler thread.
              </p>
              <p>
                <strong>Mini-glossary (bottom box):</strong> Pay special attention to{' '}
                <strong>Smi vs. HeapNumber</strong>! Because x86-64/ARM64 heap addresses are aligned,
                V8 reserves the lowest bit as a tag: <code>0</code> means &ldquo;this word is an
                inline integer (Smi),&rdquo; while <code>1</code> means &ldquo;this is a heap
                pointer.&rdquo; That lets a JIT guard <code>CheckSmi(x)</code> test a single bit!
              </p>
            </>
          ),
        },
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
                  <div className="panel-box" style={{ minWidth: 0 }}>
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
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. OSR &amp; Speculative Deoptimization
                    </div>
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      Long-running loops cannot wait for the function to return before optimizing:{' '}
                      <strong>On-Stack Replacement (OSR)</strong> swaps an active interpreter frame
                      into native code at a loop back-edge safepoint. When a speculative guard (e.g.,{' '}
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
                Read the architecture diagram along its three horizontal lanes:
              </p>
              <p>
                <strong>Top lane (Tier promotion, left to right):</strong> A freshly loaded function
                begins in <strong>Tier 0 (Ignition)</strong> with zero compile delay and ~1x speed.
                As its invocation counter crosses thresholds, background or fast-path compilers
                promote it through <strong>Sparkplug (~4x)</strong>,{' '}
                <strong>Maglev / C1 (~12x)</strong>, and finally{' '}
                <strong>TurboFan / C2 (~35x)</strong>. Notice every promotion trades more compile
                CPU up front for faster per-iteration execution later.
              </p>
              <p>
                <strong>Middle green arrow (On-Stack Replacement / OSR):</strong> What if a function
                is only called <em>once</em> (like <code>main()</code>), yet runs a 100-million
                iteration loop? Waiting for the next function call would leave it stuck in Ignition
                forever! At a loop back-edge safepoint, <strong>OSR</strong> reads the live loop
                variables from the Ignition stack frame, builds a matching native frame, and jumps
                straight into the middle of TurboFan&apos;s compiled loop.
              </p>
              <p>
                <strong>Bottom dashed red arrow (Deoptimization Bailout):</strong> Speculative JITs
                only stay sound if every shortcut is guarded. If TurboFan assumed{' '}
                <code>x</code> is always a Smi and suddenly encounters a string or floating-point{' '}
                <code>HeapNumber</code>, the <code>CheckSmi</code> guard fails. The runtime jumps
                to a small stub that reads <code>BailoutMetadata</code> (a table mapping CPU
                registers and spill slots back to bytecode local variables and program counter),
                rebuilds the exact Ignition frame, updates the Feedback Vector with the new type,
                and resumes seamlessly in Ignition.
              </p>
              <Callout kind="production" title="V8 (Chrome/Node) vs. OpenJDK HotSpot Tiers">
                V8 uses 4 tiers: <code>Ignition</code> → <code>Sparkplug</code> →{' '}
                <code>Maglev</code> → <code>TurboFan</code>. OpenJDK HotSpot pairs its interpreter
                with <code>C1</code> (client/tiered compiler collecting profiling counters) and{' '}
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
                Notice the chart uses a <strong>logarithmic scale</strong> — each equal step to the
                right is roughly <strong>10x more compile CPU</strong>. Reading the four bars top to
                bottom shows the exact engineering tradeoff:
              </p>
              <p>
                <strong>Bar 1 (Ignition, ~1 µs decode):</strong> Zero upfront compile pause, ~1x
                runtime speed. Ideal for startup and code that only runs once.
              </p>
              <p>
                <strong>Bar 2 (Sparkplug, ~15 µs / KB):</strong> About 15x more upfront work than
                decoding one pass, yet still tiny (microseconds!) while jumping to ~4x execution
                speed because interpreter dispatch overhead vanishes.
              </p>
              <p>
                <strong>Bar 3 (Maglev / HotSpot C1, ~180 µs / KB):</strong> Pays ~12x more compile
                time than Sparkplug to construct fast SSA form and allocate registers linearly,
                reaching ~12x speed.
              </p>
              <p>
                <strong>Bar 4 (TurboFan / HotSpot C2, ~2.2 ms / KB):</strong> More than{' '}
                <strong>140x</strong> Sparkplug&apos;s compile budget! It earns that cost only when
                a function runs millions of iterations, unlocking Global Value Numbering (GVN),
                inlining, and escape analysis.
              </p>
              <p>
                Finally, appreciate how remarkable <code>BailoutMetadata</code> (also called{' '}
                <code>FrameState</code> or uncommon-trap descriptors) really is: even if TurboFan
                or C2 inlines five nested helper functions and eliminates a temporary object via{' '}
                <strong>SROA</strong> (Scalar Replacement of Aggregates — covered in Chapter
                4&apos;s SSA IR optimizations), a guard failure reconstructs all five interpreter
                frames and re-allocates the eliminated heap object on the fly! You can watch all of
                this live in Node.js with{' '}
                <code>node --trace-opt --trace-deopt --trace-ic app.js</code> and inspect the
                bytecode with <code>node --print-bytecode app.js</code>.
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
            <>
              <p>
                Walk through every option to lock in the mechanics of entering and leaving
                speculative native code:
              </p>
              <p>
                <strong>Why (a) is correct:</strong> OSR transfers the live loop frame from Ignition
                into TurboFan at a loop back-edge safepoint, and when iteration 8,000,000 trips{' '}
                <code>CheckSmi</code> (<em>before</em> mutating the accumulator!),{' '}
                <code>BailoutMetadata</code> reconstructs the Ignition frame right at iteration
                8,000,000 with exact register values mapped back to bytecode slots.
              </p>
              <p>
                <strong>Why (b) is wrong:</strong> Waiting for function return defeats the entire
                purpose of OSR, and restarting a loop from iteration 0 would repeat side effects
                (like logging or network writes) that already happened — violating program
                semantics!
              </p>
              <p>
                <strong>Why (c) is wrong:</strong> OSR specifically promotes hot loops to optimizing
                tiers (Maglev / TurboFan), and guard failures do not rewrite x86 instructions in
                place to handle arbitrary types — they bail out to Ignition.
              </p>
              <p>
                <strong>Why (d) is wrong:</strong> OSR runs on the single active frame without
                stopping unrelated worker threads, and re-parsing source AST is never needed because
                the bytecode already exists.
              </p>
              <p>
                With dynamic dispatch, tiered JIT compilation, OSR, and speculative deoptimization
                under our belt, we now turn to the runtime&apos;s other critical half: reclaiming
                heap memory concurrently without freezing application threads.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
