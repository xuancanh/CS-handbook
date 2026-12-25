import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function DependencyChainVsTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Sequential loop-carried dependency chain with Span N versus parallel associative tree reduction with Span log2 N"
    >
      <defs>
        <marker id="dp-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="dp-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Loop-Carried RAW Chain */}
      <rect x="12" y="10" width="398" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="26" y="31" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Loop-Carried RAW Dependency (T_∞ = N)
      </text>
      <text x="26" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        out[i] = out[i − 1] + in[i]  (serial chain)
      </text>

      {[0, 1, 2, 3].map((i) => {
        const x = 28 + i * 94;
        return (
          <g key={i} transform={`translate(${x}, 74)`}>
            <rect x="0" y="0" width="70" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
            <text x="35" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              out[{i}]
            </text>
            <text x="35" y="35" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
              step {i + 1}
            </text>
            {i < 3 && (
              <line x1="70" y1="22" x2="91" y2="22" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#dp-arr-red)" />
            )}
          </g>
        );
      })}

      <rect x="26" y="140" width="370" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="211" y="159" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        8-wide AVX2 SIMD &amp; 32-lane GPU Warps STALL
      </text>
      <text x="211" y="175" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 lane works, 7 or 31 lanes sit idle waiting for out[i − 1]
      </text>

      {/* Right: Associative Binary Tree */}
      <rect x="426" y="10" width="402" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="440" y="31" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Associative Tree Reduction (T_∞ = log₂ N)
      </text>
      <text x="440" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (a ⊕ b) ⊕ (c ⊕ d)  — reassociated for SIMD / Warps
      </text>

      {/* Leaves */}
      {[
        { label: 'x0', x: 452 },
        { label: 'x1', x: 528 },
        { label: 'x2', x: 644 },
        { label: 'x3', x: 720 },
      ].map((n) => (
        <g key={n.label} transform={`translate(${n.x}, 62)`}>
          <rect x="0" y="0" width="44" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
          <text x="22" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
        </g>
      ))}

      {/* Level 1 sums */}
      <line x1="474" y1="90" x2="504" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />
      <line x1="550" y1="90" x2="520" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />
      <line x1="666" y1="90" x2="696" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />
      <line x1="742" y1="90" x2="712" y2="112" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />

      <rect x="476" y="114" width="72" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="512" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x0 ⊕ x1
      </text>

      <rect x="668" y="114" width="72" height="26" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="704" y="131" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x2 ⊕ x3
      </text>

      {/* Root */}
      <line x1="548" y1="134" x2="588" y2="156" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />
      <line x1="668" y1="134" x2="628" y2="156" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#dp-arr-ok)" />

      <rect x="556" y="158" width="104" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="608" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Total (log₂ N)
      </text>
    </svg>
  );
}

function InclusiveVsExclusiveScanSvg() {
  const input = [3, 1, 7, 0, 4, 1, 6, 3];
  const inclusive = [3, 4, 11, 11, 15, 16, 22, 25];
  const exclusive = [0, 3, 4, 11, 11, 15, 16, 22];

  const renderRow = (label: string, vals: number[], y: number, fill: string, stroke: string, color: string) => (
    <g transform={`translate(18, ${y})`}>
      <text x="0" y="25" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
        {label}
      </text>
      {vals.map((v, idx) => (
        <g key={idx} transform={`translate(${172 + idx * 80}, 0)`}>
          <rect x="0" y="2" width="68" height="36" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <text x="34" y="25" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v}
          </text>
        </g>
      ))}
    </g>
  );

  return (
    <svg
      viewBox="0 0 840 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="8-element input array compared with Inclusive Scan and Exclusive Scan shifted right by identity 0"
    >
      <rect x="10" y="8" width="820" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <text key={i} x={190 + i * 80 + 34} y="25" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
          i = {i}
        </text>
      ))}
      {renderRow('Input A[i]', input, 32, 'var(--bg-subtle)', 'var(--border-strong)', 'var(--text-secondary)')}
      {renderRow('Inclusive Scan', inclusive, 80, 'var(--accent-soft)', 'var(--accent)', 'var(--accent)')}
      {renderRow('Exclusive Scan', exclusive, 128, 'var(--ok-soft)', 'var(--ok)', 'var(--ok)')}
    </svg>
  );
}

function StreamCompactionPipelineSvg() {
  const vals = [12, 5, 19, 3, 27, 14, 8, 31];
  const pred = [1, 0, 1, 0, 1, 1, 0, 1];
  const scan = [0, 1, 1, 2, 2, 3, 4, 4];

  return (
    <svg
      viewBox="0 0 840 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Stream compaction pipeline turning predicate filter x greater than 10 into lock-free scatter positions via exclusive scan"
    >
      <rect x="10" y="8" width="820" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Row 1: Input */}
      <text x="24" y="34" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1. Input X[i]
      </text>
      {vals.map((v, i) => (
        <g key={i} transform={`translate(${182 + i * 78}, 16)`}>
          <rect x="0" y="0" width="66" height="26" rx="5" fill={pred[i] ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={pred[i] ? 'var(--accent)' : 'var(--border)'} />
          <text x="33" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {v}
          </text>
        </g>
      ))}

      {/* Row 2: Predicate */}
      <text x="24" y="72" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        2. Pred (X &gt; 10)
      </text>
      {pred.map((p, i) => (
        <g key={i} transform={`translate(${182 + i * 78}, 54)`}>
          <rect x="0" y="0" width="66" height="26" rx="5" fill={p ? 'var(--purple-soft)' : 'var(--bg-subtle)'} stroke={p ? 'var(--purple)' : 'var(--border)'} />
          <text x="33" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={p ? 'var(--purple)' : 'var(--text-faint)'}>
            {p}
          </text>
        </g>
      ))}

      {/* Row 3: Exclusive Scan */}
      <text x="24" y="110" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Excl. Scan(Pred)
      </text>
      {scan.map((s, i) => (
        <g key={i} transform={`translate(${182 + i * 78}, 92)`}>
          <rect x="0" y="0" width="66" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x="33" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            dst = {s}
          </text>
        </g>
      ))}

      {/* Row 4: Compacted Output */}
      <text x="24" y="156" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        4. Scatter Out[dst]
      </text>
      {[12, 19, 27, 14, 31].map((v, idx) => (
        <g key={idx} transform={`translate(${182 + idx * 78}, 136)`}>
          <rect x="0" y="0" width="66" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
          <text x="33" y="14" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            out[{idx}]
          </text>
          <text x="33" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {v}
          </text>
        </g>
      ))}
      <text x="580" y="149" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Zero locks, zero atomics
      </text>
      <text x="580" y="164" fontSize="9.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Compacted len = 4 + 1 = 5
      </text>
    </svg>
  );
}

export const parallelScanReduceAndRadixTopic: Topic = {
  id: 'parallel-scan-reduce-radix',
  number: '7.1',
  title: 'Parallel Prefix Sum (Scan), Reduction & Compaction',
  summary:
    'Breaking loop-carried dependencies with associative monoids, comparing Hillis–Steele vs. Blelloch work-efficient tree scans, stream compaction, radix split, parallel merge, and CPU SIMD/Rayon adaptive coarsening.',
  status: 'ready',
  sections: [
    {
      id: 'data-parallelism-scan-concept',
      number: '7.1.1',
      title: 'Loop-Carried Dependencies, Associative Reduction & Scan Cost',
      depth: 'concept',
      summary:
        'Why serial accumulation stalls SIMD/GPU lanes, monoid associativity (and floating-point caveats), Inclusive vs. Exclusive Scan, and why Blelloch beats Hillis–Steele on total Work.',
      prerequisites: [
        'Ch 1: Concurrency vs. Hardware Parallelism',
        'Ch 5: Fork-Join Work T₁, Span T_∞ & Span Law',
      ],
      terms: [
        'Loop-Carried Dependency',
        'SIMD Lane',
        'Associative Monoid',
        'Work-Efficiency',
        'Inclusive Scan',
        'Exclusive Scan',
        'Hillis–Steele Scan',
        'Blelloch Scan',
      ],
      slides: [
        {
          id: 'loop-carried-dependency-wall',
          title: 'Why Loop-Carried Dependencies Stall Vector & GPU Lanes',
          subtitle: 'SIMD (8–16 CPU lanes) and GPU warps (32 lanes) demand independent elements—serial chains cap Span at T_∞ = N',
          tag: 'Concept · Motivating Failure',
          fragments: 3,
          takeaway:
            'A loop-carried Read-After-Write (RAW) chain forces Span T_∞ = N regardless of core or lane count; reassociating the operator collapses T_∞ to O(log N).',
          visual: (
            <div className="lab-card">
              <DependencyChainVsTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Serial RAW Chain</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <code>out[i] = out[i−1] + in[i]</code>, iteration <code>i</code> reads what <code>i−1</code> just
                      wrote. By the Span Law (Ch 5), <code>T_P ≥ T_∞ = N</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>SIMD vs. Lockstep Lanes</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>SIMD</strong> (Single Instruction, Multiple Data, e.g. x86 <code>AVX2</code> 256-bit = eight
                      32-bit lanes) executes one opcode across a vector register—useless if inputs depend serially.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Tree Reassociation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <code>⊕</code> is associative, grouping <code>(x0⊕x1) ⊕ (x2⊕x3)</code> turns a depth-<code>N</code>{' '}
                      chain into a depth-<code>log₂ N</code> tree!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Data Parallelism vs. Task Parallelism (Ch 5):</strong> Work-stealing schedulers (Ch 5) excel at
                irregular recursive Fork-Join DAGs across CPU cores. <strong>Data parallelism</strong> applies the{' '}
                <em>same operation simultaneously</em> across elements of dense arrays using wide vector units (CPU{' '}
                <code>AVX2</code>/<code>AVX-512</code>/<code>NEON</code>) or thousands of GPU lanes.
              </p>
              <Callout kind="invariant" title="Principle: Span Law Kills Naive Accumulation">
                Adding more cores or wider vector lanes cannot beat <code>T_∞</code>. Turning a linear{' '}
                <code>O(N)</code> prefix chain into an <code>O(log N)</code> parallel scan requires replacing sequential
                dataflow with a balanced tree of partial aggregates.
              </Callout>
            </>
          ),
        },
        {
          id: 'associativity-and-parallel-reduce',
          title: 'Formal Model: Monoid Associativity & Parallel Reduction',
          subtitle: 'Associativity enables arbitrary parenthesization—but IEEE-754 floating-point addition breaks strict associativity!',
          tag: 'Concept · Formal Foundation',
          takeaway:
            'Parallel reduction requires an associative monoid (S, ⊕, e) for T₁ = N−1 work and T_∞ = log₂ N span; float32 addition is NOT associative, causing non-bitwise-reproducible reductions.',
          visual: (
            <Derivation
              title="Work, Span & Work-Efficiency Criterion for Parallel Reduction"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Algebraic Hypothesis: Associative Monoid (S, ⊕, e)',
                  tex: '\\forall a, b, c \\in S:\\quad (a \\oplus b) \\oplus c = a \\oplus (b \\oplus c),\\qquad a \\oplus e = e \\oplus a = a',
                  note: 'Associativity lets a binary tree evaluate sub-expressions in parallel without changing the result; identity element e seeds empty/padded lanes.',
                },
                {
                  label: 'Binary Tree Reduction Work T₁ & Span T_∞ (PRAM / Fork-Join)',
                  tex: 'T_1(N) = \\sum_{k=0}^{\\log_2 N - 1} \\frac{N}{2^{k+1}} = N - 1,\\qquad T_\\infty(N) = \\log_2 N',
                  note: 'At level k, N/2^(k+1) independent pairs add in 1 synchronous step—total work matches sequential T_seq = N−1 exactly.',
                },
                {
                  label: 'Work-Efficiency Theorem (Blelloch 1990)',
                  tex: 'W(N) = \\Theta\\bigl(T_{\\text{seq}}(N)\\bigr) \\implies T_P(N) \\le \\frac{W(N)}{P} + O(T_\\infty(N)) = O\\!\\left(\\frac{N}{P} + \\log N\\right)',
                  note: 'By Brent’s Theorem (Ch 5), an algorithm only scales linearly with P processors if its total Work W(N) matches sequential work.',
                },
                {
                  label: 'IEEE-754 Floating-Point Pitfall',
                  tex: '(10^{8} + (-10^{8})) + 1.0 = 1.0 \\;\\neq\\; 10^{8} + ((-10^{8}) + 1.0) = 0.0',
                  note: 'In IEEE-754 float32 (24-bit mantissa), changing tree shape across P threads changes rounding! GPU/ML reductions are non-deterministic unless fixed-tree or Kahan/int64 quantized.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Note on Commutativity:</strong> Reduction only needs <em>associativity</em> (not commutativity!)
                so long as inputs stay in left-to-right array order in the binary tree. That is why matrix multiplication
                chains and string/FSM transitions can be parallelized via tree reduction and scan!
              </p>
              <Callout kind="pitfall" title="Production Trap: Non-Deterministic Float Reductions in ML & Finance">
                PyTorch/CUDA <code>torch.sum()</code> or NCCL AllReduce across dynamic batch/block schedules alters
                floating-point addition parenthesization, causing ULP drift across runs even with a fixed RNG seed.
                Deterministic CUDA kernels (<code>torch.use_deterministic_algorithms(True)</code>) enforce fixed tree
                shapes or two-pass split-K determinization at a throughput cost.
              </Callout>
            </>
          ),
        },
        {
          id: 'inclusive-vs-exclusive-scan',
          title: 'Inclusive vs. Exclusive Prefix Sum (Scan)',
          subtitle: 'Scan outputs every intermediate prefix—unlocking variable-length scatter without locks or atomics',
          tag: 'Concept · Worked Example',
          fragments: 2,
          takeaway:
            'Inclusive scan includes A[i] at output i; Exclusive scan shifts right with identity e at index 0, giving each thread its exact lock-free output write offset.',
          visual: (
            <div className="lab-card">
              <InclusiveVsExclusiveScanSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Inclusive Scan Definition</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>out[i] = A[0] ⊕ A[1] ⊕ … ⊕ A[i]</code>. Notice <code>out[7] = 25</code> equals the full
                      array reduction. Useful for running totals and time-series cumulative metrics.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Exclusive (Pre-) Scan Definition</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <code>out[0] = e</code>; <code>out[i] = A[0] ⊕ … ⊕ A[i−1]</code>. Because <code>out[i]</code> counts
                      all work strictly <em>before</em> element <code>i</code>, it gives exact disjoint write indices!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Converting between Inclusive and Exclusive scans is trivial in <code>O(1)</code> span and{' '}
                <code>O(N)</code> work: <code>inclusive[i] = exclusive[i] ⊕ A[i]</code>, or shift inclusive right by 1
                slot and insert identity <code>e</code> at index 0.
              </p>
              <Callout kind="research" title="Blelloch (1990): Scan as a Universal Primitive">
                Guy Blelloch (<em>Prefix Sums and Their Applications</em>, CMU-CS-90-190, 1990) proved that parallel
                prefix scan bridges regular SIMD hardware and irregular algorithms—powering quicksort partitioning,
                radix sort, sparse matrix-vector multiply, lexical analysis, and dynamic memory allocation in{' '}
                <code>O(log N)</code> span.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Prefix Sums and Their Applications',
              authors: 'Guy E. Blelloch',
              venue: 'CMU Technical Report CMU-CS-90-190',
              year: 1990,
              note: 'Foundational work-efficient parallel scan formulation and algorithmic reductions.',
            },
          ],
        },
        {
          id: 'hillis-steele-vs-blelloch-intro',
          title: 'Hillis–Steele vs. Blelloch: The Work-Efficiency Cliff',
          subtitle: 'Step-efficient O(N log N) scan burns 20× excess memory/ALU work at N = 1M compared to Blelloch O(N)',
          tag: 'Concept · Cost Crossover',
          takeaway:
            'Hillis–Steele finishes in log₂ N steps (great inside a 32-lane register warp) but wastes O(N log N) work; Blelloch uses 2·log₂ N steps to stay strictly O(N) work-efficient.',
          visual: (
            <MetricChart
              title="Total Additions Executed for N = 1,024 vs. N = 1,048,576 (Work Cost Comparison)"
              defaultScale="log"
              items={[
                {
                  label: 'Sequential Scan (N = 1,024)',
                  sublabel: 'Span T_∞ = 1,023 (no parallelism)',
                  value: 1023,
                  displayValue: '1,023 adds',
                  tone: 'teal',
                },
                {
                  label: 'Blelloch Scan (N = 1,024)',
                  sublabel: 'Work-efficient: 2(N − 1) · Span = 20 steps',
                  value: 2046,
                  displayValue: '2,046 adds (2×)',
                  tone: 'ok',
                },
                {
                  label: 'Hillis–Steele (N = 1,024)',
                  sublabel: 'N log₂N − N + 1 · Span = 10 steps',
                  value: 9217,
                  displayValue: '9,217 adds (9×)',
                  tone: 'warn',
                },
                {
                  label: 'Blelloch Scan (N = 1M = 2²⁰)',
                  sublabel: 'Work-efficient: 2(N − 1) · Span = 40 steps',
                  value: 2097150,
                  displayValue: '2.10M adds (2×)',
                  tone: 'ok',
                },
                {
                  label: 'Hillis–Steele (N = 1M = 2²⁰)',
                  sublabel: 'N log₂N − N + 1 · Span = 20 steps',
                  value: 19922945,
                  displayValue: '19.9M adds (19×)',
                  tone: 'danger',
                },
              ]}
              footnote="Log₁₀ scale highlights the O(N log N) divergence: on real hardware with finite P < N processors, Hillis–Steele is ~10× slower than Blelloch at N = 1M."
            />
          ),
          notes: (
            <>
              <p>
                <strong>Why did Hillis &amp; Steele (CACM 1986) design an O(N log N) scan?</strong> On the Connection
                Machine CM-1 (65,536 1-bit processors, where <code>P = N</code>!), minimizing step depth{' '}
                <code>log₂ N</code> mattered more than total processor operations because idle processors sat there anyway.
              </p>
              <p>
                <strong>Real Hardware Crossover (<code>P ≪ N</code>):</strong> On modern CPUs (16–128 cores) or GPUs
                scanning millions of elements, <code>P ≪ N</code>. Extra additions consume scarce register/SRAM
                bandwidth and double-buffering memory. Therefore: use <strong>Hillis–Steele only at warp scale</strong>{' '}
                (<code>N = 32</code> in registers via <code>__shfl_up_sync</code>) and <strong>Blelloch</strong> (or
                thread-coarsened sequential-in-thread + Blelloch) at block/array scale!
              </p>
            </>
          ),
          references: [
            {
              label: 'Data Parallel Algorithms',
              authors: 'W. Daniel Hillis, Guy L. Steele Jr.',
              venue: 'Communications of the ACM (CACM), 29(12)',
              year: 1986,
              note: 'Introduced the step-efficient O(log N)-span, O(N log N)-work parallel prefix scan.',
            },
          ],
        },
        {
          id: 'check-scan-work-span',
          title: 'Concept Check: Work-Efficiency & Scan Selection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          takeaway:
            'Only work-efficient O(N) scans scale linearly when array length N far exceeds hardware lanes P.',
          visual: (
            <CheckQuestion
              scenario="You need an exclusive prefix sum over an array of N = 16,777,216 (2²⁴) integers on a GPU whose shared/global memory bandwidth is already saturated."
              prompt="Why does Blelloch’s algorithm outperform Hillis–Steele at N = 2²⁴ despite having twice the tree depth (2·log₂ N vs. log₂ N)?"
              options={[
                {
                  id: 'a',
                  label: 'Hillis–Steele is work-efficient with O(N) additions and O(log N) span',
                  detail: 'Confuses step-efficiency (O(log N) span) with O(N) work-efficiency.',
                },
                {
                  id: 'b',
                  label: 'Blelloch removes associativity requirements so float sums stay exact',
                  detail: 'Both algorithms still require associativity to reassociate partial sums.',
                },
                {
                  id: 'c',
                  label: 'Hillis–Steele burns O(N log N) work while Blelloch keeps O(N) work',
                  detail: 'At N = 2²⁴, log₂ N = 24 means ~12× more operations and double-buffer traffic.',
                },
                {
                  id: 'd',
                  label: 'Sequential prefix sum has O(log N) span on modern AVX2 SIMD lanes',
                  detail: 'Loop-carried RAW dependencies pin sequential prefix sum to O(N) span.',
                },
              ]}
              correctId="c"
              explanation="By Brent’s Theorem, T_P ≤ W(N)/P + T_∞. When N = 2²⁴ ≫ P, the W(N)/P term dominates completely: Hillis–Steele performs Θ(N log N) = 24× work and requires ping-pong buffering, whereas Blelloch performs only 2(N − 1) = Θ(N) additions in-place."
            />
          ),
          notes: (
            <>
              <p>
                Notice the hardware duality: when <code>N = 32</code> (one GPU warp running in registers with no extra
                memory traffic), <code>log₂ 32 = 5</code> stages of Hillis–Steele <code>__shfl_up_sync</code> beats
                Blelloch’s 10 stages because all 32 warp lanes execute in lockstep anyway!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'blelloch-compaction-radix-merge',
      number: '7.1.2',
      title: 'Blelloch Sweep Mechanics, Compaction, Radix Sort & CPU SIMD/Rayon',
      depth: 'mechanism',
      summary:
        'Step-by-step 8-element Up-Sweep/Down-Sweep trace, Stream Compaction and 1-bit Radix Sort split, Cache-Aware Parallel Merge, and CPU AVX2 + Rayon adaptive coarsening.',
      prerequisites: [
        'Sec 7.1.1: Associative Monoids, Exclusive Scan & Work-Efficiency',
        'Ch 5: Chase–Lev Deques & Rayon Work-Stealing',
      ],
      terms: [
        'Up-Sweep (Reduce)',
        'Down-Sweep',
        'Stream Compaction',
        'Parallel Radix Split',
        'Merge Path Co-Ranking',
        'Adaptive Splitting Threshold',
      ],
      slides: [
        {
          id: 'blelloch-up-down-sweep-trace',
          title: 'Worked Trace: Blelloch Two-Phase Exclusive Scan (N = 8)',
          subtitle: 'Up-Sweep computes subtree sums in-place; setting root ← 0 + Down-Sweep propagates exact left-prefixes',
          tag: 'Mechanism · State Trace',
          takeaway:
            'Up-Sweep writes N−1 partial sums bottom-up; zeroing A[N−1] and running Down-Sweep (swap-and-add left/right) yields the exact Exclusive Scan in 2(N−1) adds.',
          visual: (
            <StateTrace
              title="Blelloch In-Place Exclusive Scan on A = [3, 1, 7, 0, 4, 1, 6, 3]"
              columns={['Phase / Stride', 'Array State A[0..7]', 'Operation']}
              steps={[
                {
                  label: 'Initial',
                  summary: '8-element input loaded into shared/local slots A[0..7].',
                  state: {
                    'A[0..3]': '[3, 1, 7, 0]',
                    'A[4..7]': '[4, 1, 6, 3]',
                    'Cumulative Adds': '0',
                  },
                },
                {
                  label: 'Up d=1',
                  summary: 'Odd indices add left neighbor: A[1]+=A[0], A[3]+=A[2], A[5]+=A[4], A[7]+=A[6].',
                  state: {
                    'A[0..3]': '[3, 4, 7, 7]',
                    'A[4..7]': '[4, 5, 6, 9]',
                    'Cumulative Adds': '4',
                  },
                },
                {
                  label: 'Up d=2',
                  summary: 'Stride-2 nodes collect 4-element sums: A[3]+=A[1] (11), A[7]+=A[5] (14).',
                  state: {
                    'A[0..3]': '[3, 4, 7, 11]',
                    'A[4..7]': '[4, 5, 6, 14]',
                    'Cumulative Adds': '6',
                  },
                },
                {
                  label: 'Up d=4',
                  summary: 'Root A[7] += A[3] computes total sum 25 in 7 = N−1 additions.',
                  status: 'ok',
                  state: {
                    'A[0..3]': '[3, 4, 7, 11]',
                    'A[4..7]': '[4, 5, 6, 25]',
                    'Cumulative Adds': '7',
                  },
                },
                {
                  label: 'Zero Root',
                  summary: 'Overwrite root A[7] ← 0 (identity) so every node starts with empty prefix to its right.',
                  state: {
                    'A[0..3]': '[3, 4, 7, 11]',
                    'A[4..7]': '[4, 5, 6, 0]',
                    'Cumulative Adds': '7',
                  },
                },
                {
                  label: 'Down d=4',
                  summary: 'Swap-and-add (3, 7): tmp=A[3]=11; A[3]=A[7]=0; A[7]=tmp+0=11.',
                  state: {
                    'A[0..3]': '[3, 4, 7, 0]',
                    'A[4..7]': '[4, 5, 6, 11]',
                    'Cumulative Adds': '8',
                  },
                },
                {
                  label: 'Down d=2',
                  summary: 'Swap-and-add (1,3) → (0, 4) and (5,7) → (11, 16).',
                  state: {
                    'A[0..3]': '[3, 0, 7, 4]',
                    'A[4..7]': '[4, 11, 6, 16]',
                    'Cumulative Adds': '10',
                  },
                },
                {
                  label: 'Down d=1',
                  summary: 'Final swap-and-add on adjacent pairs yields exact Exclusive Scan!',
                  status: 'ok',
                  state: {
                    'A[0..3]': '[0, 3, 4, 11]',
                    'A[4..7]': '[11, 15, 16, 22]',
                    'Cumulative Adds': '14 = 2(N−1)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Loop Invariant for Down-Sweep:</strong> At the start of any Down-Sweep step, each internal node{' '}
                <code>u</code> stores the <em>exclusive prefix sum of all elements strictly to the left of u’s entire subtree</em>.
                Passing <code>u</code>’s value untouched to its left child preserves that invariant for the left subtree,
                while passing <code>u_val + left_subtree_sum</code> (which Up-Sweep conveniently left cached inside the
                left child!) seeds the right subtree!
              </p>
            </>
          ),
        },
        {
          id: 'stream-compaction-and-radix-sort',
          title: 'Stream Compaction & Parallel Radix Sort via Prefix Scan',
          subtitle: 'Exclusive scan converts conditional branching and variable-length outputs into lock-free parallel scatters',
          tag: 'Mechanism · Algorithmic Applications',
          fragments: 2,
          takeaway:
            'Stream compaction computes dst = scan(pred) so every surviving element scatters lock-free; 1-bit radix split partitions 0s before 1s using one scan of e = 1 − bit.',
          visual: (
            <div className="lab-card">
              <StreamCompactionPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Parallel 1-Bit Radix Split</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For bit <code>b[i] ∈ {'{0,1}'}</code>, set <code>e[i] = 1 − b[i]</code> and scan{' '}
                      <code>f = ExclScan(e)</code>. Total zeros <code>F = e[n−1] + f[n−1]</code>. Destination:{' '}
                      <code>b[i]==0 ? f[i] : (i − f[i] + F)</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Scaling to 4/8-Bit Digits (CUB)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Checking 1 bit needs 32 passes for <code>u32</code>. Production GPU radix sorts (Merrill &amp;
                      Grimshaw 2010/2011; CUB <code>DeviceRadixSort</code>) process 4–8 bits/pass via 16/256-bin histograms
                      + scan.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Radix Sort Dominates GPUs:</strong> Comparison sorts require <code>O(N log N)</code> work
                and irregular pointer/branch behavior. For 32-bit or 64-bit keys, radix sort runs in <code>O(k · N)</code>{' '}
                work (8 passes for 4-bit digits on <code>u32</code>, or 4 passes for 8-bit digits), turning sorting into
                coalesced histogramming + prefix-scanned scatter!
              </p>
              <Callout kind="production" title="Production Use: Raytracing BVH, Graph Frontier & Database Filtering">
                GPU raytracers compact active shadow rays, BFS/PageRank graph engines compact active vertex frontiers,
                and columnar GPU databases (DuckDB/cuDF/RAPIDS) evaluate <code>WHERE</code> filters via predicate bitmask
                + exclusive-scan scatter.
              </Callout>
            </>
          ),
        },
        {
          id: 'cache-aware-parallel-merge',
          title: 'Cache-Aware Parallel Merge & Merge Path Co-Ranking',
          subtitle: 'Parallel binary search partitions two sorted arrays into disjoint L1-sized slices with zero locks',
          tag: 'Mechanism · Parallel Merge',
          takeaway:
            'Merge Path co-ranks each P-th output boundary via O(log N) binary search along A[i]+B[j] diagonals, giving O(N) work, O(log² N) span, and cache-hot sequential leaf merges.',
          visual: (
            <Derivation
              title="Merge Path Co-Ranking: Load-Balanced Parallel Merge (Green, McColl & Bader 2012)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Problem: Naive Split Breaks Load Balance',
                  tex: '\\text{Splitting } A \\text{ at } N/2 \\text{ leaves } B\\text{’s split unknown — linear search is } O(N)!',
                  note: 'Dividing A evenly does not divide B evenly; each worker needs the exact matching slice in B before merging.',
                },
                {
                  label: '2D Merge Grid Diagonal Invariant',
                  tex: 'i + j = k \\;\\text{ where }\\; k = \\left\\lfloor \\frac{p \\cdot (|A| + |B|)}{P} \\right\\rfloor',
                  note: 'Every output index k corresponds to a unique diagonal i + j = k where A[i−1] ≤ B[j] and B[j−1] < A[i].',
                },
                {
                  label: 'Parallel Binary Search for Exact Split (i_p, j_p)',
                  tex: '\\text{Binary search } i \\in [\\max(0, k-|B|),\\, \\min(k, |A|)] \\text{ in } O(\\log N) \\text{ time}',
                  note: 'All P workers independently find their exact disjoint slice A[i_p..i_{p+1}) and B[j_p..j_{p+1}) of size (|A|+|B|)/P.',
                },
                {
                  label: 'Cache-Aware Leaf Merge + Complexity',
                  tex: 'T_1(N) = O(N + P \\log N),\\qquad T_\\infty(N) = O(\\log^2 N)\\text{ (recursive merge sort)}',
                  note: 'Size slices to fit L1/L2 cache (~32–256 KiB on CPU, shared memory on GPU) so the inner merge streams purely from SRAM without DRAM thrashing.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Co-Ranking vs. Sequential Merge:</strong> When a single merge stage is parallelized by Merge Path,
                each worker receives an <em>identical</em> output quota <code>(|A| + |B|) / P</code> regardless of data
                skew—solving the classic worst-case imbalance where all elements of <code>A</code> are smaller than{' '}
                <code>B[0]</code>.
              </p>
              <Callout kind="research" title="Verified Lineage: Merge Path on GPUs & CPUs">
                Introduced for GPUs by <strong>Oded Green, Robert McColl, and David A. Bader</strong> (<em>GPU Merge Path: A GPU Merging Algorithm</em>,
                ACM ICS 2012), Merge Path also underpins modern CPU/GPU parallel sort libraries (NVIDIA CUB{' '}
                <code>DeviceMergeSort</code> and Rust/C++ parallel stdlib extensions).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'GPU Merge Path: A GPU Merging Algorithm',
              authors: 'Oded Green, Robert McColl, David A. Bader',
              venue: 'ACM International Conference on Supercomputing (ICS)',
              year: 2012,
              note: 'Diagonal binary-search co-ranking partitioning for balanced, cache-friendly parallel merge.',
            },
          ],
        },
        {
          id: 'cpu-simd-and-rayon-splitting',
          title: 'CPU Data Parallelism: AVX2 Vectorization + Rayon Coarsening',
          subtitle: 'Pair multi-core work-stealing (Ch 5) with intra-core SIMD lanes—and set min_len so fork overhead < leaf work',
          tag: 'Mechanism · Code Walkthrough',
          takeaway:
            'Optimal CPU data parallelism layers Rayon work-stealing across cores with AVX2/SIMD inside coarsened leaves (with_min_len ≥ ~4–16 KiB so steal overhead vanishes).',
          visual: (
            <CodeWalkthrough
              title="Two-Level CPU Parallel Scan: Rayon Work-Stealing + SIMD Chunking"
              filename="parallel_scan_rayon.rs"
              language="rust"
              code={`const CHUNK_LEN: usize = 4096; // 16 KiB fits L1d; amortizes fork/steal

pub fn parallel_exclusive_scan(data: &mut [u32]) {
    if data.len() <= CHUNK_LEN {
        seq_simd_exclusive_scan(data, 0); // Level 2: L1-hot SIMD loop
        return;
    }
    // Pass 1: Parallel per-chunk reductions via Rayon Chase-Lev deques
    let mut totals: Vec<u32> = data
        .par_chunks(CHUNK_LEN)      // splits only down to CHUNK_LEN
        .map(|chunk| chunk.iter().copied().sum()) // auto-vectorized AVX2
        .collect();
    // Sequential/recursive scan of tiny O(N / CHUNK_LEN) block totals
    seq_simd_exclusive_scan(&mut totals, 0);
    // Pass 2: Parallel seeded scan writing each chunk in-place
    data.par_chunks_mut(CHUNK_LEN)
        .zip(totals.into_par_iter())
        .for_each(|(chunk, seed)| seq_simd_exclusive_scan(chunk, seed));
}`}
              steps={[
                {
                  title: 'Adaptive Coarsening Threshold (CHUNK_LEN)',
                  lines: [1, 3, 4],
                  tag: 'Coarsening',
                  explanation:
                    'Splitting down to 1 element creates millions of Chase–Lev pushes (Ch 5). Setting CHUNK_LEN = 4096 (16 KiB) keeps each leaf inside L1 data cache (32–48 KiB) while generating enough tasks for P cores.',
                },
                {
                  title: 'Pass 1: Work-Stealing + Auto-Vectorized Reduction',
                  lines: [8, 9, 10, 11],
                  tag: 'Reduce',
                  explanation:
                    '`.par_chunks(CHUNK_LEN)` schedules chunks onto Rayon’s work-stealing pool. Inside each 4096-element leaf, `chunk.iter().sum()` lowers to 8-wide AVX2 `vpaddd` instructions with zero synchronization.',
                },
                {
                  title: 'Tiny Spine Scan (O(N / 4096))',
                  lines: [13, 14],
                  tag: 'Block Prefixes',
                  explanation:
                    'For N = 16M elements, `totals` has only 4,096 integers (16 KiB)—scanning it takes ~1 µs on one core (or recursively if N is huge).',
                },
                {
                  title: 'Pass 2: Disjoint In-Place Prefix Propagation',
                  lines: [15, 16, 17, 18],
                  tag: 'Down-Sweep',
                  explanation:
                    'Each thread receives a disjoint `&mut [u32]` slice and its exact prefix `seed`. Disjoint slices eliminate false sharing across 64 B cache lines (if CHUNK_LEN is a multiple of 16 u32s = 64 B)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>How CPU SIMD Executes Intra-Register Scan:</strong> Inside a single 256-bit <code>AVX2</code>{' '}
                register holding 8 <code>u32</code> values <code>[a0..a7]</code>, a Hillis–Steele shift-and-add across 3
                vector steps (<code>_mm256_slli_si256</code> by 4B, 8B, then cross-lane{' '}
                <code>_mm256_permute2f128_si256</code> by 16B) computes an 8-element vector prefix sum in ~6 cycles!
              </p>
              <Callout kind="pitfall" title="Tuning Cliff: Over-Splitting Rayon par_iter()">
                Calling <code>vec.par_iter().map(|x| x + 1)</code> with <code>with_min_len(1)</code> on tiny per-element
                work lets recursive fork/join and atomic work-stealing overhead exceed the actual arithmetic—making{' '}
                <code>par_iter</code> <strong>slower</strong> than a single-threaded SIMD loop. Always align{' '}
                <code>with_min_len</code> to cache-line multiples (≥ <code>64 B</code>) and ~5–20 µs of leaf compute.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-compaction-radix',
          title: 'Concept Check: Stream Compaction & Scatter Indexing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          takeaway:
            'Exclusive scan of the predicate bitmask directly supplies the unique, collision-free scatter index for every surviving element.',
          visual: (
            <CheckQuestion
              scenario="Given input X = [12, 5, 19, 3, 27, 14, 8, 31] and predicate (X > 10) producing pred = [1, 0, 1, 0, 1, 1, 0, 1], you run Exclusive Scan on pred."
              prompt="At index i = 5 (where X[5] = 14 and pred[5] = 1), what destination index does Exclusive Scan compute for 14, and why?"
              options={[
                {
                  id: 'a',
                  label: 'Index 3; exclusive scan counts surviving predecessors strictly left',
                  detail: 'pred[0..4] = [1, 0, 1, 0, 1] sums to 3, placing 14 cleanly at out[3].',
                },
                {
                  id: 'b',
                  label: 'Index 4; inclusive scan returns the final 1-based output slot offset',
                  detail: 'Confuses 0-indexed exclusive scatter offsets with inclusive counts.',
                },
                {
                  id: 'c',
                  label: 'Index 2; scatter position skips element zero in zero-indexed arrays',
                  detail: 'Incorrectly subtracts 1 from the predecessor count.',
                },
                {
                  id: 'd',
                  label: 'Index 5; compaction appends surviving elements after non-matching ids',
                  detail: 'Retains original array index 5 instead of compacting gaps out.',
                },
              ]}
              correctId="a"
              explanation="Strictly before index 5, pred[0..4] = [1, 0, 1, 0, 1] has sum 1 + 0 + 1 + 0 + 1 = 3. Because 3 surviving items precede X[5] = 14, Exclusive Scan yields dst = 3, letting thread 5 write out[3] = 14 directly with zero locks or atomics."
            />
          ),
          notes: (
            <>
              <p>
                Verify the remaining surviving elements: <code>i=0 → dst=0 (12)</code>, <code>i=2 → dst=1 (19)</code>,{' '}
                <code>i=4 → dst=2 (27)</code>, <code>i=5 → dst=3 (14)</code>, <code>i=7 → dst=4 (31)</code>. Notice
                that every element with <code>pred[i] == 0</code> simply skips its write—no two threads ever write to the
                same <code>out[dst]</code> slot!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
