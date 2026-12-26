import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ComputationDagSvg() {
  const nodes = [
    { id: 't0', label: 'split (1)', x: 84, y: 108, crit: true },
    { id: 't1', label: 'left (2)', x: 244, y: 48, crit: true },
    { id: 't2', label: 'mid (1)', x: 244, y: 108, crit: false },
    { id: 't3', label: 'right (1)', x: 244, y: 168, crit: false },
    { id: 't4', label: 'subA (2)', x: 422, y: 48, crit: true },
    { id: 't5', label: 'subB (1)', x: 422, y: 108, crit: false },
    { id: 't6', label: 'subC (1)', x: 422, y: 168, crit: false },
    { id: 't7', label: 'join (1)', x: 598, y: 108, crit: true },
  ];
  const edges = [
    { from: 't0', to: 't1', crit: true },
    { from: 't0', to: 't2', crit: false },
    { from: 't0', to: 't3', crit: false },
    { from: 't1', to: 't4', crit: true },
    { from: 't1', to: 't5', crit: false },
    { from: 't2', to: 't5', crit: false },
    { from: 't3', to: 't6', crit: false },
    { from: 't4', to: 't7', crit: true },
    { from: 't5', to: 't7', crit: false },
    { from: 't6', to: 't7', crit: false },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Task Directed Acyclic Graph showing Work T1 equals 10 units and Critical Path Span T-infinity equals 6 units"
    >
      <defs>
        <marker id="ws-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
        <marker id="ws-arr-crit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="644" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Task Directed Acyclic Graph (DAG): Nodes = Unit Tasks, Edges = Data Dependencies
      </text>

      {edges.map((e, i) => {
        const s = nodes.find((n) => n.id === e.from)!;
        const d = nodes.find((n) => n.id === e.to)!;
        return (
          <line
            key={i}
            x1={s.x + 44}
            y1={s.y}
            x2={d.x - 44}
            y2={d.y}
            stroke={e.crit ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={e.crit ? 2.2 : 1.4}
            markerEnd={e.crit ? 'url(#ws-arr-crit)' : 'url(#ws-arr)'}
          />
        );
      })}

      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x - 42}
            y={n.y - 15}
            width={84}
            height={30}
            rx={6}
            fill={n.crit ? 'var(--danger-soft)' : 'var(--accent-soft)'}
            stroke={n.crit ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth={n.crit ? 1.9 : 1.4}
          />
          <text
            x={n.x}
            y={n.y + 4}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* Summary card on right */}
      <rect x="668" y="10" width="140" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="738" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        DAG Metrics
      </text>
      <rect x="680" y="48" width="116" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="738" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Work T₁ = 10
      </text>
      <text x="738" y="83" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Sum of all node costs
      </text>

      <rect x="680" y="102" width="116" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="738" y="121" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Span T∞ = 6
      </text>
      <text x="738" y="137" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        1 + 2 + 2 + 1 chain
      </text>

      <rect x="680" y="156" width="116" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="738" y="173" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T₁ / T∞ = 1.67×
      </text>
      <text x="738" y="188" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        Avg Parallelism
      </text>
    </svg>
  );
}

function GreedySchedulingSvg() {
  return (
    <svg
      viewBox="0 0 820 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of complete steps executing P tasks versus incomplete steps that shorten the remaining critical path by 1"
    >
      {/* Left: Complete Step */}
      <rect x="12" y="10" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Complete Step (≥ P Ready Tasks)
      </text>
      <text x="28" y="51" fontSize="10" fill="var(--text-muted)">
        All P = 4 processor cores stay busy on P unit tasks
      </text>

      {[0, 1, 2, 3].map((c) => (
        <g key={`comp-${c}`}>
          <text x="28" y={78 + c * 24} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Core {c}
          </text>
          <rect x="86" y={62 + c * 24} width="128" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x="150" y={75 + c * 24} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Ready Task {c + 1}
          </text>
        </g>
      ))}
      <rect x="232" y="64" width="152" height="90" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="308" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Work −= P
      </text>
      <text x="308" y="114" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        At most ⌊T₁ / P⌋
      </text>
      <text x="308" y="131" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        complete steps total
      </text>

      <text x="206" y="182" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--accent)">
        No core sits idle whenever ≥ P tasks are unblocked
      </text>

      {/* Right: Incomplete Step */}
      <rect x="420" y="10" width="388" height="190" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="34" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        B. Incomplete Step (&lt; P Ready Tasks)
      </text>
      <text x="436" y="51" fontSize="10" fill="var(--text-muted)">
        Every unblocked root of the remaining DAG runs right now!
      </text>

      {[0, 1].map((c) => (
        <g key={`inc-${c}`}>
          <text x="436" y={78 + c * 24} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Core {c}
          </text>
          <rect x="494" y={62 + c * 24} width="128" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.3" />
          <text x="558" y={75 + c * 24} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Critical Root {c + 1}
          </text>
        </g>
      ))}
      {[2, 3].map((c) => (
        <g key={`idle-${c}`}>
          <text x="436" y={78 + c * 24} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            Core {c}
          </text>
          <rect x="494" y={62 + c * 24} width="128" height="18" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="3 2" />
          <text x="558" y={75 + c * 24} textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
            idle (blocked)
          </text>
        </g>
      ))}

      <rect x="640" y="64" width="152" height="90" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="716" y="92" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Span −= 1
      </text>
      <text x="716" y="114" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        At most T∞
      </text>
      <text x="716" y="131" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        incomplete steps total
      </text>

      <text x="614" y="182" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--danger)">
        Every source node in the remaining DAG executes → Span drops by 1!
      </text>
    </svg>
  );
}

export const workSpanAndBrentTopic: Topic = {
  id: 'work-span-and-brent',
  number: '2.1',
  title: 'Computation DAGs, Work–Span Bounds & Brent’s Scheduling Theorem',
  summary:
    'Model parallel algorithms cleanly without baking in core counts: separate total Work (T₁) from critical-path Span (T∞), derive the Work and Span Laws, and prove Brent’s Theorem for greedy schedulers.',
  status: 'ready',
  sections: [
    {
      id: 'work-span-parallelism-model',
      number: '2.1.1',
      title: 'Task DAGs, Work (T₁), Span (T∞) & Parallelism',
      depth: 'concept',
      summary:
        'Represent any parallel computation as a Directed Acyclic Graph (DAG) of tasks and dependencies, quantify Work (T₁), Span (T∞), and Parallelism (T₁/T∞), and establish the fundamental Work and Span Laws.',
      prerequisites: ['Chapter 1 (parallel-04-threads-simd): OS threads vs. tasks, CPU SIMD lanes & MESI false sharing'],
      terms: [
        'Computation DAG',
        'Work (T₁)',
        'Span / Critical Path (T∞)',
        'Parallelism (T₁ / T∞)',
        'Work Law & Span Law',
      ],
      slides: [
        {
          id: 'computation-dag-work-span',
          title: 'Modeling Parallel Programs as Task Directed Acyclic Graphs (DAGs)',
          subtitle: 'Separating total compute cost (Work T₁) from the longest dependency chain (Span T∞) independent of core count',
          tag: 'Concept · Computation DAG',
          fragments: 2,
          takeaway:
            'Every parallel execution reduces to a task Directed Acyclic Graph (DAG) characterized by two hardware-independent invariants: total Work T₁ and critical-path Span T∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ComputationDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Work (T₁) — Total Execution Cost</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Work</strong> <MathFormula tex="T_1" /> is the total time to execute the entire DAG on{' '}
                      <strong>1 processor core</strong>—equivalently, the sum of execution weights across every task
                      node in the graph. It measures total energy and compute demand.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Span (T∞) — Critical Path Length
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Span</strong> <MathFormula tex="T_\infty" /> (also called <em>depth</em> or{' '}
                      <em>critical-path length</em>) is the longest directed dependency path from start to finish—the
                      fastest runtime possible even with <strong>infinite cores</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why avoid measuring parallel algorithms immediately in terms of a fixed core count{' '}
                <code>P</code>? Because hardware changes every generation (4 cores on a laptop, 128 cores on a server
                socket, thousands of lanes on a graphics processor), while the <strong>algorithm’s intrinsic structure</strong>{' '}
                stays fixed.
              </p>
              <p>
                Modeling a computation as a <strong>Directed Acyclic Graph (DAG)</strong>{' '}
                <MathFormula tex="G = (V, E)" /> cleanly separates algorithm structure from scheduler details:
              </p>
              <ul>
                <li>
                  Each vertex <MathFormula tex="u \in V" /> is a sequential strand of instructions (often normalized to
                  unit cost 1, or weighted by duration <MathFormula tex="w(u)" />).
                </li>
                <li>
                  Each directed edge <MathFormula tex="(u, v) \in E" /> expresses a happens-before dependency: task{' '}
                  <MathFormula tex="v" /> cannot begin until task <MathFormula tex="u" /> finishes (via fork/spawn or
                  join/sync edges).
                </li>
              </ul>
              <Callout kind="invariant" title="Hardware-Independent Algorithm Signature">
                Once you know <MathFormula tex="T_1(n)" /> and <MathFormula tex="T_\infty(n)" /> for an algorithm of
                input size <MathFormula tex="n" />, you can immediately predict its scaling ceiling on <em>any</em>{' '}
                machine size <MathFormula tex="P" /> without rewriting the proof.
              </Callout>
            </>
          ),
          terms: ['Computation DAG', 'Work (T₁)', 'Span / Critical Path (T∞)'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 26: Multithreaded Algorithms)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D. & Leiserson, C. E.',
              venue: 'Journal of the ACM, 46(5), pp. 720–748',
              year: 1999,
            },
          ],
        },
        {
          id: 'parallelism-ratio-and-speedup-laws',
          title: 'Parallelism (T₁ / T∞), Speedup Bounds & Efficiency',
          subtitle: 'Two hard lower bounds govern any P-processor execution: the Work Law and the Span Law',
          tag: 'Concept · Fundamental Bounds',
          fragments: 2,
          takeaway:
            'No P-core schedule can beat T_P ≥ max(T₁/P, T∞), capping speedup at S_P ≤ min(P, T₁/T∞) and making T₁/T∞ the algorithm’s true Parallelism.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Speedup Bounds from the Work Law and Span Law"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Work Law (Conservation of Compute)',
                    tex: 'T_P \\ge \\frac{T_1}{P}',
                    note: 'In each time unit, P cores complete at most P units of work. Finishing T₁ total work requires at least T₁ / P time.',
                  },
                  {
                    label: 'Span Law (Causality Along the Critical Path)',
                    tex: 'T_P \\ge T_\\infty',
                    note: 'An ideal machine with P = ∞ cores still cannot shorten a sequential chain of dependent tasks; a P-core machine has strictly fewer resources.',
                  },
                  {
                    label: 'Combined Speedup Ceiling',
                    tex: 'S_P = \\frac{T_1}{T_P} \\le \\min\\!\\left(P,\\; \\frac{T_1}{T_\\infty}\\right)',
                    note: 'Dividing T₁ by max(T₁/P, T∞) yields two regimes: compute-bound linear scaling up to P, and dependency-bound saturation at T₁ / T∞.',
                  },
                  {
                    label: 'Parallelism & Parallel Slackness',
                    tex: '\\bar{P} = \\frac{T_1}{T_\\infty}, \\qquad \\text{Slackness} = \\frac{\\bar{P}}{P} = \\frac{T_1}{P \\cdot T_\\infty}',
                    note: 'T₁ / T∞ is the average work executable per unit of critical path. Near-linear speedup (S_P ≈ P) requires high slackness (T₁ / T∞ ≫ P).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Parallel Efficiency (E_P)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Efficiency <MathFormula tex="E_P = S_P / P = T_1 / (P \cdot T_P) \in (0, 1]" /> measures the
                      fraction of cycles spent doing useful work rather than idling on critical-path barriers. Once{' '}
                      <MathFormula tex="P &gt; T_1 / T_\infty" />, efficiency necessarily drops below{' '}
                      <MathFormula tex="(T_1 / T_\infty) / P" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Work-Efficiency Matters
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A parallel algorithm that blows up <MathFormula tex="T_1" /> from <MathFormula tex="O(n)" /> to{' '}
                      <MathFormula tex="O(n \log n)" /> pays a permanent <MathFormula tex="\log n" /> Work tax even
                      when <MathFormula tex="T_\infty" /> is small—requiring <MathFormula tex="P &gt; \log n" /> cores
                      just to break even with 1 sequential core!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle distinction between <strong>Speedup</strong> relative to the <em>same</em> parallel
                algorithm on 1 core (<MathFormula tex="T_1 / T_P" />) versus <strong>Absolute Speedup</strong> relative
                to the fastest known sequential algorithm (<MathFormula tex="T_{\text{seq}}^* / T_P" />).
              </p>
              <p>
                An algorithm is called <strong>work-efficient</strong> when its parallel work matches the optimal
                sequential complexity: <MathFormula tex="T_1(n) = \Theta(T_{\text{seq}}^*(n))" />. In Chapter 3, we
                will see how Blelloch’s parallel prefix scan carefully preserves <MathFormula tex="T_1 = \Theta(n)" />{' '}
                while achieving <MathFormula tex="T_\infty = \Theta(\log n)" />, whereas naive Hillis–Steele scan
                incurs <MathFormula tex="T_1 = \Theta(n \log n)" />.
              </p>
              <Callout kind="pitfall" title="Superlinear Speedup Myths">
                Under the pure DAG model, <MathFormula tex="S_P &gt; P" /> is mathematically impossible by the Work Law.
                In real hardware, apparent superlinear speedup only happens when splitting an input across{' '}
                <code>P</code> private L1/L2 caches lets the working set fit in fast static memory instead of spilling
                to main memory, or when randomized parallel search gets lucky earlier.
              </Callout>
            </>
          ),
          terms: ['Parallelism (T₁ / T∞)', 'Work Law & Span Law'],
          references: [
            {
              label: 'Bounds on Multiprocessing Timing Anomalies',
              authors: 'Graham, R. L.',
              venue: 'SIAM Journal on Applied Mathematics, 17(2), pp. 416–429',
              year: 1969,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 26: Multithreaded Algorithms)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'work-span-complexity-examples',
          title: 'Canonical Work–Span Profiles: Serial Loops vs. Divide-and-Conquer',
          subtitle: 'Why identical O(n) sequential work yields vastly different parallelism (1 vs. n / log n)',
          tag: 'Concept · Algorithm Profiles',
          fragments: 2,
          takeaway:
            'Breaking loop-carried dependencies via associative divide-and-conquer leaves Work T₁ unchanged at Θ(n) while collapsing Span T∞ from Θ(n) to Θ(log n).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Maximum Parallelism (T₁ / T∞) at Input Size n = 1,024"
                defaultScale="log"
                items={[
                  {
                    label: 'Serial Loop Accumulator',
                    sublabel: 'T₁ = n, T∞ = n (loop-carried chain)',
                    value: 1,
                    displayValue: '1×',
                    tone: 'danger',
                  },
                  {
                    label: 'Parallel Merge Sort (serial merge)',
                    sublabel: 'T₁ = n log n, T∞ = 2n',
                    value: 5.1,
                    displayValue: '~5.1×',
                    tone: 'warn',
                  },
                  {
                    label: 'Parallel Merge Sort (parallel merge)',
                    sublabel: 'T₁ = n log n, T∞ = Θ(log³ n)',
                    value: 34,
                    displayValue: '~34× (log³ n)',
                    tone: 'purple',
                  },
                  {
                    label: 'Binary-Tree Reduce / Blelloch Scan',
                    sublabel: 'T₁ = Θ(n), T∞ = Θ(log n)',
                    value: 102,
                    displayValue: '~102× (n / log n)',
                    tone: 'teal',
                  },
                  {
                    label: 'Embarrassingly Parallel Map',
                    sublabel: 'T₁ = n, T∞ = 1',
                    value: 1024,
                    displayValue: '1,024× (n)',
                    tone: 'ok',
                  },
                ]}
                footnote="Log₁₀ scale highlights orders-of-magnitude parallelism gains achieved purely by restructuring the dependency DAG."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Breaking Loop-Carried Chains</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Writing <code>for (i=0; i&lt;n; i++) sum += a[i]</code> chains every addition onto the prior
                      iteration (<MathFormula tex="T_\infty = n" />, parallelism <MathFormula tex="1" />). Using
                      associativity to sum pairs in a binary tree keeps <MathFormula tex="T_1 = n - 1" /> while
                      shrinking <MathFormula tex="T_\infty = \lceil \log_2 n \rceil" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Beware Hidden Sequential Bottlenecks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Parallelizing the two recursive calls of Merge Sort while keeping a{' '}
                      <strong>sequential</strong> <MathFormula tex="\Theta(n)" /> merge yields{' '}
                      <MathFormula tex="T_\infty(n) = T_\infty(n/2) + \Theta(n) = \Theta(n)" />—capping parallelism at{' '}
                      <MathFormula tex="\Theta(\log n)" />! You must parallelize the merge step itself to unlock{' '}
                      <MathFormula tex="T_\infty = \Theta(\log^3 n)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the recurrence lesson from Parallel Merge Sort:
              </p>
              <ul>
                <li>
                  With a <strong>sequential merge</strong>: <MathFormula tex="T_\infty(n) = T_\infty(n/2) + \Theta(n) = \Theta(n)" />,
                  so even on 1,000 cores at <MathFormula tex="n = 1{,}024" />, speedup cannot exceed{' '}
                  <MathFormula tex="n \log_2 n / (2n) \approx 5\times" />!
                </li>
                <li>
                  With a <strong>binary-search parallel merge</strong>: merging two sorted halves takes{' '}
                  <MathFormula tex="T_\infty^{\text{merge}}(n) = \Theta(\log^2 n)" />, giving total span{' '}
                  <MathFormula tex="T_\infty(n) = \Theta(\log^3 n)" /> while maintaining work{' '}
                  <MathFormula tex="T_1(n) = \Theta(n \log n)" />.
                </li>
              </ul>
              <Callout kind="production" title="Floating-Point Non-Associativity Caveat">
                In IEEE-754 floating-point arithmetic, <code>(a + b) + c</code> is not bit-identical to{' '}
                <code>a + (b + c)</code>. Tree reductions unlock <MathFormula tex="n / \log n" /> parallelism, but
                reproducible numerical pipelines (like deterministic distributed training) fix the reduction tree
                topology so results remain bit-reproducible across runs.
              </Callout>
            </>
          ),
        },
        {
          id: 'check-work-span-bounds',
          title: 'Diagnostic Check: Work Law, Span Law & Parallelism Ceiling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Whenever P exceeds T₁ / T∞, the Span Law T_P ≥ T∞ dominates and caps achievable speedup at T₁ / T∞.',
          visual: (
            <CheckQuestion
              scenario="A parallel graph algorithm has total Work T₁ = 120 ms and critical-path Span T∞ = 15 ms. You run it on an ideal P = 16-core machine with zero scheduling overhead."
              prompt="What is the theoretical minimum runtime T₁₆ and maximum possible speedup S₁₆?"
              options={[
                {
                  id: 'a',
                  label: 'T₁₆ ≥ 15 ms, maximum speedup S₁₆ = 8×',
                  detail: 'Span Law forces T₁₆ ≥ 15 ms even though Work Law only asks for 120/16 = 7.5 ms.',
                },
                {
                  id: 'b',
                  label: 'T₁₆ ≥ 7.5 ms, maximum speedup S₁₆ = 16×',
                  detail: 'Dividing T₁ by P = 16 always determines the fastest possible execution.',
                },
                {
                  id: 'c',
                  label: 'T₁₆ ≥ 22.5 ms, maximum speedup S₁₆ = 5.33×',
                  detail: 'Total runtime adds T₁/P and T∞ as a strict lower bound.',
                },
                {
                  id: 'd',
                  label: 'T₁₆ ≥ 120 ms, maximum speedup S₁₆ = 1×',
                  detail: 'Graph dependencies force sequential execution whenever P > 8.',
                },
              ]}
              correctId="a"
              explanation="By the Work Law, T₁₆ ≥ T₁/16 = 120/16 = 7.5 ms. By the Span Law, T₁₆ ≥ T∞ = 15 ms. Taking the maximum of both lower bounds gives T₁₆ ≥ 15 ms, so S₁₆ = 120 / 15 = 8× (equal to the algorithm’s parallelism T₁/T∞ = 120/15 = 8). Notice Option C confuses Brent’s upper bound (≤ T₁/P + T∞) with a lower bound!"
            />
          ),
          notes: (
            <p>
              Keep the direction of inequalities crystal clear: <MathFormula tex="\max(T_1/P, T_\infty)" /> is a{' '}
              <strong>lower bound</strong> on runtime <MathFormula tex="T_P" />, while in Section 2.1.2 Brent’s Theorem
              proves <MathFormula tex="T_1/P + T_\infty" /> is an <strong>upper bound</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'brents-theorem-and-greedy-scheduling',
      number: '2.1.2',
      title: 'Brent’s Scheduling Theorem & Greedy Scheduler Bounds',
      depth: 'mechanism',
      summary:
        'Prove Brent’s Theorem (T_P ≤ T₁/P + T∞), extend it to online greedy work-conserving schedulers via Graham’s complete/incomplete step argument, inspect Graham’s scheduling anomaly, and apply task coarsening.',
      prerequisites: ['Section 2.1.1 (Task DAGs, Work, Span & Parallelism)'],
      terms: [
        "Brent's Scheduling Theorem",
        'Greedy (Work-Conserving) Scheduler',
        "Graham's List-Scheduling Anomaly",
        'Parallel Slackness & Coarsening',
      ],
      slides: [
        {
          id: 'brents-theorem-derivation',
          title: 'Brent’s Scheduling Theorem: Tₚ ≤ T₁ / P + T∞',
          subtitle: 'Proving that any task DAG can be scheduled within a factor of 2 of optimal using level-by-level packing',
          tag: 'Mechanism · Brent (1974)',
          fragments: 1,
          takeaway:
            'Brent’s Theorem proves T_P ≤ (T₁ − T∞)/P + T∞ ≤ T₁/P + T∞, guaranteeing at least half of ideal efficiency whenever P ≤ T₁ / T∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Proof of Brent’s Scheduling Theorem (Level-by-Level Packing)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Partition DAG by Longest-Path Depth',
                    tex: 'V = L_1 \\sqcup L_2 \\sqcup \\cdots \\sqcup L_{T_\\infty}, \\qquad \\sum_{k=1}^{T_\\infty} |L_k| = T_1',
                    note: 'Assign every unit task u to level k equal to the length of the longest path ending at u. Each level L_k has n_k = |L_k| ≥ 1 independent tasks.',
                  },
                  {
                    label: 'Execute Level k in Batches of Size P',
                    tex: 't_k = \\left\\lceil \\frac{n_k}{P} \\right\\rceil \\le \\left\\lfloor \\frac{n_k - 1}{P} \\right\\rfloor + 1 \\le \\frac{n_k - 1}{P} + 1',
                    note: 'Within level L_k, zero edges exist between tasks, so P cores finish n_k unit tasks in ceil(n_k / P) steps (using n_k ≥ 1).',
                  },
                  {
                    label: 'Sum Over All T∞ Levels',
                    tex: 'T_P \\le \\sum_{k=1}^{T_\\infty} \\left(\\frac{n_k - 1}{P} + 1\\right) = \\frac{T_1 - T_\\infty}{P} + T_\\infty \\le \\frac{T_1}{P} + T_\\infty',
                    note: 'Summing n_k gives T₁ and summing 1 over k = 1..T∞ gives T∞. This yields both the tight bound (T₁−T∞)/P + T∞ and clean T₁/P + T∞.',
                  },
                  {
                    label: '2-Approximation Optimality Corollary',
                    tex: 'T_P \\le \\frac{T_1}{P} + T_\\infty \\le 2 \\max\\!\\left(\\frac{T_1}{P},\\, T_\\infty\\right) \\le 2\\, T_P^*',
                    note: 'Since optimal runtime T_P* must satisfy both lower bounds, Brent’s schedule is guaranteed to be within 2× of the global optimum!',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Linear Speedup Regime (High Parallel Slackness)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    When parallelism vastly exceeds core count (<MathFormula tex="T_1 / T_\infty \gg P" />), the{' '}
                    <MathFormula tex="T_\infty" /> term becomes negligible relative to <MathFormula tex="T_1 / P" />,
                    so <MathFormula tex="T_P \approx T_1 / P" /> and speedup approaches <MathFormula tex="P" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Richard Brent (1974) originally proved this theorem for evaluating parallel arithmetic expression trees,
                and it generalizes immediately to arbitrary unit-task DAGs.
              </p>
              <p>
                Look at the sharp exact form:
                <MathFormula tex="T_P \le \frac{T_1 - T_\infty}{P} + T_\infty" display />
                Notice a sanity check when <MathFormula tex="P = 1" />: the formula evaluates to{' '}
                <MathFormula tex="(T_1 - T_\infty) + T_\infty = T_1" /> (exact!), whereas the looser{' '}
                <MathFormula tex="T_1 / P + T_\infty" /> gives <MathFormula tex="T_1 + T_\infty" />.
              </p>
              <Callout kind="invariant" title="From Ideal Packing to Online Schedulers">
                Level-by-level barrier synchronization would waste cycles waiting for stragglers at the end of every
                level. Remarkably, an online <strong>greedy scheduler</strong> that never leaves a core idle when ready
                tasks exist achieves the <em>exact same</em> <MathFormula tex="(T_1 - T_\infty)/P + T_\infty" /> bound
                without ever computing levels up front!
              </Callout>
            </>
          ),
          terms: ["Brent's Scheduling Theorem"],
          references: [
            {
              label: 'The Parallel Evaluation of General Arithmetic Expressions',
              authors: 'Brent, R. P.',
              venue: 'Journal of the ACM, 21(2), pp. 201–206',
              year: 1974,
            },
            {
              label: 'Bounds on Multiprocessing Timing Anomalies',
              authors: 'Graham, R. L.',
              venue: 'SIAM Journal on Applied Mathematics, 17(2), pp. 416–429',
              year: 1969,
            },
          ],
        },
        {
          id: 'greedy-scheduling-and-anomalies',
          title: 'Greedy Scheduling Mechanics & Graham’s List-Scheduling Bound',
          subtitle: 'Why keeping every idle core busy guarantees Tₚ ≤ T₁/P + T∞—and when scheduling anomalies occur',
          tag: 'Mechanism · Online Scheduling',
          fragments: 2,
          takeaway:
            'Every step of a greedy scheduler is either Complete (retires P work) or Incomplete (retires every source node, shrinking remaining Span by 1), capping runtime at ⌊T₁/P⌋ + T∞.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <GreedySchedulingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Two-Color Step Accounting</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Classify each time step as <strong>Complete</strong> (all <MathFormula tex="P" /> cores busy) or{' '}
                      <strong>Incomplete</strong> (fewer than <MathFormula tex="P" /> tasks ready). There are at most{' '}
                      <MathFormula tex="\lfloor T_1 / P \rfloor" /> complete steps. In any incomplete step,{' '}
                      <em>every</em> unblocked task runs—shortening the remaining DAG’s Span by at least 1, so there
                      are at most <MathFormula tex="T_\infty" /> incomplete steps!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Graham’s Anomaly (1969): More Cores Can Slow Down!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In non-preemptive list scheduling with heterogeneous task durations, <strong>adding cores</strong>,
                      making individual tasks <strong>faster</strong>, or deleting dependency edges can paradoxically
                      change tie-breaking and <em>lengthen</em> makespan (bounded by the{' '}
                      <MathFormula tex="(2 - 1/P)" /> greedy approximation envelope).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why the greedy incomplete-step argument is one of the cleanest proofs in parallel algorithms:
              </p>
              <ol>
                <li>
                  Suppose at step <MathFormula tex="t" />, fewer than <MathFormula tex="P" /> tasks are ready (no
                  unmet predecessors).
                </li>
                <li>
                  Because the scheduler is <strong>work-conserving</strong> (greedy), it never leaves a ready task
                  sitting in a queue while a core sits idle—so <em>every</em> ready task in the remaining DAG executes
                  at step <MathFormula tex="t" />.
                </li>
                <li>
                  Every longest path in any DAG must start at a ready (in-degree 0) node. Executing all ready nodes
                  therefore chops the head off every longest path, reducing remaining Span by 1!
                </li>
              </ol>
              <Callout kind="research" title="From Greedy Theory to Work-Stealing Runtimes">
                Real runtimes (Cilk, Tokio, Go, Rayon) cannot maintain a single global ready queue without creating an{' '}
                <MathFormula tex="O(P)" /> lock contention bottleneck. Chapter 3 shows how randomized{' '}
                <strong>Chase–Lev work-stealing deques</strong> approximate greedy scheduling with{' '}
                <MathFormula tex="O(T_1 / P + T_\infty)" /> expected time and tiny synchronization overhead!
              </Callout>
            </>
          ),
          terms: ['Greedy (Work-Conserving) Scheduler', "Graham's List-Scheduling Anomaly"],
          references: [
            {
              label: 'Bounds on Multiprocessing Timing Anomalies',
              authors: 'Graham, R. L.',
              venue: 'SIAM Journal on Applied Mathematics, 17(2), pp. 416–429',
              year: 1969,
            },
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D. & Leiserson, C. E.',
              venue: 'Journal of the ACM, 46(5), pp. 720–748',
              year: 1999,
            },
          ],
        },
        {
          id: 'parallel-slackness-and-granularity',
          title: 'Parallel Slackness & Task Coarsening in Runtime Schedulers',
          subtitle: 'Real fork–join runtimes amortize spawn overhead by coarsening leaves once subproblem work beats threshold τ',
          tag: 'Mechanism · Runtime Engineering',
          fragments: 0,
          takeaway:
            'Spawning down to 1-element tasks multiplies T₁ by scheduler overhead; coarsening leaves to a sequential cutoff τ preserves small T∞ while keeping T₁ ≈ T_seq.',
          visual: (
            <CodeWalkthrough
              title="Coarsened Divide-and-Conquer Fork–Join Sum (Cilk / OpenMP Pattern)"
              filename="coarsened_sum.c"
              language="c"
              code={`// Coarsen below COARSEN_THRESHOLD to amortize spawn cost (~100-500 ns)
#define COARSEN_THRESHOLD 4096

double par_sum(const double *a, size_t lo, size_t hi) {
    size_t n = hi - lo;
    if (n <= COARSEN_THRESHOLD) {
        double acc = 0.0;                  // Sequential leaf: zero spawn tax
        for (size_t i = lo; i < hi; ++i) acc += a[i];
        return acc;
    }
    size_t mid = lo + n / 2;
    double left = 0.0, right = 0.0;
    left  = spawn par_sum(a, lo, mid);     // Fork left subproblem onto deque
    right = par_sum(a, mid, hi);           // Run right inline (continuation)
    sync;                                  // Join barrier before combining
    return left + right;
}`}
              steps={[
                {
                  title: '1. Sequential Coarsening Cutoff (COARSEN_THRESHOLD)',
                  lines: [2, 6, 7, 8, 9, 10],
                  tag: 'Amortizing Work Tax',
                  explanation:
                    'If n ≤ 4,096 doubles (32 KiB, fits inside L1 cache), execute a tight SIMD-friendly loop directly. Spawning down to n = 1 would create n − 1 tasks, inflating T₁ by orders of magnitude.',
                },
                {
                  title: '2. Recursive Fork (spawn) & Inline Continuation',
                  lines: [12, 13, 14],
                  tag: 'Balanced Span',
                  explanation:
                    'Dividing at mid creates a binary recursion tree of depth log₂(n / τ). With τ = 4,096 on n = 16M elements, depth is only log₂(4096) = 12 levels—plenty of slackness for 64–128 cores.',
                },
                {
                  title: '3. Join Synchronization (sync) & Work–Span Balance',
                  lines: [15, 16],
                  tag: 'Brent Tradeoff',
                  explanation:
                    'Effective Span becomes T∞ ≈ τ + c_spawn · log₂(n / τ) while Work stays T₁ ≈ T_seq + c_spawn · (n / τ). Choosing τ ≥ 10·c_spawn keeps spawn overhead below 10% of Work.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the quantitative tuning rule for task granularity <MathFormula tex="\tau" />:
              </p>
              <ul>
                <li>
                  Suppose a runtime spawn/sync pair costs <MathFormula tex="c_{\text{spawn}} \approx 200\text{ ns}" />{' '}
                  and leaf work per element is <MathFormula tex="1\text{ ns}" />.
                </li>
                <li>
                  With <strong>no coarsening</strong> (<MathFormula tex="\tau = 1" />), summing <MathFormula tex="10^6" />{' '}
                  elements incurs <MathFormula tex="200\text{ ms}" /> of pure spawn overhead—<MathFormula tex="200\times" />{' '}
                  slower than a 1 ms sequential loop!
                </li>
                <li>
                  With <MathFormula tex="\tau = 4096" />, only <MathFormula tex="244" /> leaves are spawned (total
                  spawn tax <MathFormula tex="&lt; 0.05\text{ ms}" />, under 5% of Work) while exposing{' '}
                  <MathFormula tex="244" /> independent tasks—ample slackness for <MathFormula tex="P \le 64" /> cores!
                </li>
              </ul>
              <Callout kind="production" title="Choosing τ in Rayon, TBB, and ForkJoinPool">
                Production schedulers (Rust <code>rayon::par_iter</code>, Intel <code>oneTBB</code>, Java{' '}
                <code>ForkJoinPool</code>) auto-split or recommend targeting leaf tasks of roughly{' '}
                <strong>10–50 microseconds</strong> (tens of thousands of CPU cycles)—long enough to dwarf deque
                bookkeeping, yet short enough to maintain <MathFormula tex="\bar{P} \gg P" /> for load balancing.
              </Callout>
            </>
          ),
          terms: ['Parallel Slackness & Coarsening'],
          references: [
            {
              label: 'Scheduling Multithreaded Computations by Work Stealing',
              authors: 'Blumofe, R. D. & Leiserson, C. E.',
              venue: 'Journal of the ACM, 46(5), pp. 720–748',
              year: 1999,
            },
            {
              label: 'Introduction to Algorithms (4th ed., Ch. 26: Multithreaded Algorithms)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-brent-scheduling',
          title: 'Diagnostic Check: Applying Brent’s Scheduling Theorem',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'Brent’s Theorem bounds greedy runtime from above by T_P ≤ T₁/P + T∞ (and tightly by (T₁ − T∞)/P + T∞), guaranteeing near-linear speedup when T₁/P ≫ T∞.',
          visual: (
            <CheckQuestion
              scenario="A parallel task DAG has Work T₁ = 400 ms and Span T∞ = 20 ms, executed by a greedy work-conserving scheduler on P = 10 cores with negligible spawn overhead."
              prompt="Which runtime guarantee does Brent’s Scheduling Theorem establish for T₁₀?"
              options={[
                {
                  id: 'a',
                  label: 'T₁₀ is guaranteed to equal exactly 40 ms (T₁ / P)',
                  detail: 'Greedy schedulers always eliminate all critical-path stalls.',
                },
                {
                  id: 'b',
                  label: '40 ms ≤ T₁₀ ≤ 60 ms (and tight Brent bound ≤ 58 ms)',
                  detail: 'Lower bound max(400/10, 20) = 40 ms; Brent upper bound ≤ 400/10 + 20 = 60 ms.',
                },
                {
                  id: 'c',
                  label: 'T₁₀ ≤ 20 ms because P = 10 saturates the critical path',
                  detail: 'Span acts as an upper bound whenever P ≥ 10.',
                },
                {
                  id: 'd',
                  label: 'T₁₀ ≥ 60 ms because every core waits 20 ms per barrier',
                  detail: 'T₁/P + T∞ gives the minimum possible execution time.',
                },
              ]}
              correctId="b"
              explanation="The Work Law and Span Law give T₁₀ ≥ max(400/10, 20) = 40 ms. Brent’s Theorem guarantees any greedy work-conserving scheduler finishes in T₁₀ ≤ T₁/P + T∞ = 400/10 + 20 = 60 ms (or using the tighter formula (400 − 20)/10 + 20 = 58 ms). Thus T₁₀ is guaranteed to lie in [40 ms, 58 ms]."
            />
          ),
          notes: (
            <p>
              Notice how high slackness helps here: <MathFormula tex="\bar{P} = T_1 / T_\infty = 400 / 20 = 20" />, which
              is <MathFormula tex="2\times" /> the core count <MathFormula tex="P = 10" />—ensuring speedup of at least{' '}
              <MathFormula tex="400 / 58 \approx 6.9\times" /> and up to <MathFormula tex="10\times" /> regardless of
              greedy tie-breaking order.
            </p>
          ),
        },
      ],
    },
  ],
};
