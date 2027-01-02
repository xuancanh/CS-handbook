import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { AlloyScopeCheckLab } from './labs/AlloyScopeCheckLab';

function ExplicitBfsArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Explicit-state Breadth-First Search model checker architecture showing Initial States, FIFO Queue, Seen Fingerprint Hash Table, Next-State Generator, and Invariant Checker"
    >
      <defs>
        <marker id="bfs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bfs-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="bfs-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="796" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Explicit-State BFS Engine (TLC): Queue-Driven Graph Traversal Over State Fingerprints
      </text>

      {/* Init box */}
      <rect x="28" y="64" width="110" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="83" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Init States
      </text>
      <text x="83" y="106" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Depth d = 0
      </text>

      <line x1="138" y1="93" x2="174" y2="93" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bfs-arr)" />

      {/* FIFO Frontier Queue */}
      <rect x="180" y="54" width="166" height="78" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="263" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        FIFO Frontier Queue
      </text>
      <text x="263" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        [s0, s1, s2, ...]
      </text>
      <text x="263" y="112" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Disk-buffered (RAM cache)
      </text>

      <line x1="346" y1="93" x2="386" y2="93" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#bfs-arr)" />

      {/* Expand Next(s) + Inv Check */}
      <rect x="392" y="54" width="184" height="78" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="484" y="75" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Expand Next(s)
      </text>
      <text x="484" y="94" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'s -> {s\'_1, s\'_2, ...}'}
      </text>
      <text x="484" y="112" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Canonicalize &amp; check Inv(s&apos;)
      </text>

      {/* Two outcomes: Seen Set vs Violation */}
      <line x1="576" y1="76" x2="624" y2="76" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#bfs-arr-ok)" />
      <rect x="630" y="50" width="162" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="711" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        64-bit Seen Set (RAM)
      </text>
      <text x="711" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        New fp? Insert + enqueue!
      </text>

      <line x1="576" y1="112" x2="624" y2="124" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#bfs-arr-danger)" />
      <rect x="630" y="106" width="162" height="48" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="711" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        not Inv(s&apos;) Violation!
      </text>
      <text x="711" y="142" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Shortest BFS trace returned
      </text>

      {/* Feedback loop arrow from Seen Set back to Queue */}
      <path d="M 711 50 L 711 40 L 263 40 L 263 50" fill="none" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#bfs-arr-ok)" />

      <text x="410" y="176" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        BFS explores level-by-level (d = 0, 1, 2, ...): first violation found is GUARANTEED minimal length!
      </text>
    </svg>
  );
}

function ObddReductionSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Ordered Binary Decision Diagram reduction collapsing a full Boolean tree for (x1 AND x2) OR x3 into a compact canonical Directed Acyclic Graph"
    >
      {/* Left: Unreduced Decision Tree */}
      <rect x="14" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        A. Unreduced Ordered Tree (2^n Leaves)
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Order x1 &lt; x2 &lt; x3 for f = (x1 AND x2) OR x3
      </text>

      {/* Tree edges */}
      <line x1="207" y1="74" x2="117" y2="110" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="207" y1="74" x2="297" y2="110" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="117" y1="110" x2="72" y2="148" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="117" y1="110" x2="162" y2="148" stroke="var(--accent)" strokeWidth="1.4" />
      <line x1="297" y1="110" x2="252" y2="148" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="297" y1="110" x2="342" y2="148" stroke="var(--accent)" strokeWidth="1.4" />

      {/* Tree nodes */}
      <circle cx="207" cy="72" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="207" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x1</text>

      <circle cx="117" cy="112" r="13" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="117" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x2</text>

      <circle cx="297" cy="112" r="13" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="297" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x2</text>

      {[
        { x: 72, lbl: 'x3', same: true },
        { x: 162, lbl: 'x3', same: true },
        { x: 252, lbl: 'x3', same: false },
        { x: 342, lbl: '1', same: false },
      ].map((n, i) => (
        <g key={i}>
          <rect
            x={n.x - 16}
            y="142"
            width="32"
            height="24"
            rx="5"
            fill={n.same ? 'var(--warn-soft)' : n.lbl === '1' ? 'var(--ok-soft)' : 'var(--accent-soft)'}
            stroke={n.same ? 'var(--warn)' : n.lbl === '1' ? 'var(--ok)' : 'var(--accent)'}
          />
          <text x={n.x} y="158" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.lbl}
          </text>
        </g>
      ))}
      <text x="207" y="192" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Left x2 is redundant (both branches lead to x3!); duplicate x3 &amp; 1 leaves!
      </text>

      {/* Right: Canonical ROBDD DAG */}
      <rect x="420" y="10" width="386" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Canonical ROBDD DAG (Merged &amp; Reduced)
      </text>
      <text x="436" y="48" fontSize="9.4" fill="var(--text-muted)">
        Dashed = 0 (low), Solid = 1 (high) · Unique node table gives O(1) equality
      </text>

      {/* DAG edges */}
      <line x1="613" y1="74" x2="540" y2="146" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="613" y1="74" x2="676" y2="108" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="676" y1="112" x2="554" y2="146" stroke="var(--border-strong)" strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="676" y1="112" x2="718" y2="168" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="540" y1="150" x2="540" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="540" y1="150" x2="704" y2="174" stroke="var(--ok)" strokeWidth="1.6" />

      <circle cx="613" cy="72" r="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="613" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x1</text>

      <circle cx="676" cy="110" r="14" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="676" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x2</text>

      <circle cx="540" cy="148" r="14" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="540" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">x3</text>

      {/* Terminal 0 and 1 boxes */}
      <rect x="524" y="174" width="32" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="540" y="189" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">0</text>

      <rect x="702" y="168" width="32" height="22" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="718" y="183" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">1</text>
    </svg>
  );
}

function Ic3ThreeStateSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Concrete 3-state transition system with unreachable bad state illustrating IC3/PDR frame pushing until F3 equals F2"
    >
      <defs>
        <marker id="ic3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ic3-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Tiny 3-state machine + unreachable bad state */}
      <rect x="14" y="10" width="358" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="32" fontSize="11.4" fontWeight="700" fill="var(--accent)">
        A. Tiny 3-State Machine + Unreachable s_bad
      </text>
      <text x="30" y="48" fontSize="9.4" fill="var(--text-muted)">
        Init: s0 · Trans: s0 -&gt; s1 -&gt; s2 (self-loop) · Prop P: not s_bad
      </text>

      {/* s0 -> s1 -> s2 */}
      <rect x="30" y="72" width="84" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="72" y="91" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s0: Idle</text>
      <text x="72" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Init (d=0)</text>

      <line x1="114" y1="94" x2="144" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ic3-arr)" />

      <rect x="148" y="72" width="86" height="44" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="191" y="91" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s1: Busy</text>
      <text x="191" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">lock = 1</text>

      <line x1="234" y1="94" x2="264" y2="94" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ic3-arr)" />

      <rect x="268" y="72" width="88" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="312" y="91" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">s2: Done</text>
      <text x="312" y="106" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">stays Done</text>

      {/* Self loop on s2 */}
      <path d="M 332 72 C 332 54, 292 54, 292 68" fill="none" stroke="var(--ok)" strokeWidth="1.5" markerEnd="url(#ic3-arr-ok)" />

      {/* Unreachable s_bad */}
      <rect x="116" y="142" width="154" height="48" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="193" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">s_bad: BothCrit</text>
      <text x="193" y="178" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">No incoming edge from s0, s1, s2</text>

      {/* Right: Frame progression */}
      <rect x="388" y="10" width="418" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="404" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. IC3 / PDR Frame Push (Clause c = not s_bad)
      </text>
      <text x="404" y="48" fontSize="9.4" fill="var(--text-muted)">
        Each frame Fi over-approximates states reachable in &lt;= i steps
      </text>

      {[
        { y: 62, frame: 'F0', desc: '{s0} — exact initial state; satisfies P', tone: 'accent' },
        { y: 98, frame: 'F1', desc: '{s0, s1} — blocks s_bad via 1-step SAT check', tone: 'teal' },
        { y: 134, frame: 'F2', desc: '{s0, s1, s2} — pushes c forward; closed!', tone: 'purple' },
        { y: 170, frame: 'F3', desc: '{s0, s1, s2} == F2 -> FIXED POINT! Proven!', tone: 'ok' },
      ].map((row) => {
        const fill =
          row.tone === 'ok'
            ? 'var(--ok-soft)'
            : row.tone === 'purple'
            ? 'var(--purple-soft)'
            : row.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--accent-soft)';
        const stroke =
          row.tone === 'ok'
            ? 'var(--ok)'
            : row.tone === 'purple'
            ? 'var(--purple)'
            : row.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--accent)';
        return (
          <g key={row.frame}>
            <rect x="404" y={row.y} width="386" height="29" rx="6" fill={fill} stroke={stroke} strokeWidth="1.3" />
            <text x="418" y={row.y + 19} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {row.frame}
            </text>
            <text x="454" y={row.y + 19} fontSize="9.6" fill="var(--text)">
              {row.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function EngineLandscapeSvg() {
  const engines = [
    {
      name: 'Alloy / Kodkod',
      method: 'Bounded Relational SAT',
      strength: 'Rich graph / policy invariants (scope k)',
      limit: 'Falsifies <= k only; no infinite domains',
      tone: 'accent' as const,
    },
    {
      name: 'TLC (TLA+)',
      method: 'Explicit-State BFS + Fingerprints',
      strength: 'Shortest trace + easy distributed protocols',
      limit: 'RAM wall when reachable states > 10^9',
      tone: 'teal' as const,
    },
    {
      name: 'NuSMV / OBDD',
      method: 'Symbolic Fixed-Point Images',
      strength: 'CTL liveness + compact regular control logic',
      limit: 'Exponential node blowup on multipliers/bad order',
      tone: 'purple' as const,
    },
    {
      name: 'IC3 / PDR (ABC)',
      method: 'Incremental Inductive SAT Frames',
      strength: 'Unbounded safety proofs + hardware RTL scale',
      limit: 'Safety first (liveness via k-liveness reduction)',
      tone: 'ok' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of four model checking engines: Alloy/Kodkod bounded SAT, TLC explicit BFS, OBDD symbolic fixed point, and IC3/PDR unbounded SAT"
    >
      <rect x="14" y="8" width="812" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Model Checking Engine Spectrum: Choosing the Right Solver for the Job
      </text>

      {engines.map((eng, idx) => {
        const y = 42 + idx * 43;
        const fill =
          eng.tone === 'ok'
            ? 'var(--ok-soft)'
            : eng.tone === 'purple'
            ? 'var(--purple-soft)'
            : eng.tone === 'teal'
            ? 'var(--teal-soft)'
            : 'var(--accent-soft)';
        const stroke =
          eng.tone === 'ok'
            ? 'var(--ok)'
            : eng.tone === 'purple'
            ? 'var(--purple)'
            : eng.tone === 'teal'
            ? 'var(--teal)'
            : 'var(--accent)';
        return (
          <g key={eng.name} transform={`translate(26, ${y})`}>
            <rect x="0" y="0" width="788" height="36" rx="6" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <text x="12" y="22" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill={stroke}>
              {eng.name}
            </text>
            <text x="166" y="15" fontSize="9.8" fontWeight="700" fill="var(--text)">
              {eng.method}
            </text>
            <text x="166" y="29" fontSize="9.2" fill="var(--ok)">
              + {eng.strength}
            </text>
            <text x="776" y="22" textAnchor="end" fontSize="9.1" fill="var(--danger)">
              Limit: {eng.limit}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const IC3_PDR_CODE = `# IC3 / PDR Core Loop (Bradley 2011; Een et al. 2011)
def ic3_prove_safety(Init, Trans, Prop):
    F = [Init]  # Over-approximate frames: F[0] <= F[1] <= ... <= F[k]
    if sat(Init & ~Prop):
        return ("UNSAFE", [Init])

    while True:
        k = len(F) - 1
        while sat(F[k] & ~Prop):             # 1. Bad state candidate s in F[k]
            s = extract_cube(F[k] & ~Prop)
            if not block_cube(s, k, F, Trans):
                return ("UNSAFE", trace)     # Real counterexample from Init!

        F.append(Prop)                       # 2. Open new frame F[k+1]
        for i in range(1, k + 1):            # 3. Propagate inductive clauses forward
            for clause in F[i].clauses:
                if unsat(F[i] & Trans & ~clause_prime(clause)):
                    F[i + 1].add_clause(clause)
            if F[i] == F[i + 1]:             # 4. Fixed point! F[i] is inductive invariant
                return ("PROVEN_SAFE", F[i])`;

export const modelCheckingEnginesAndPdrTopic: Topic = {
  id: 'model-checking-engines-and-pdr',
  number: '3.2',
  title: 'Explicit-State, Symbolic OBDD & IC3/PDR Model Checking',
  summary:
    'Contrast explicit Breadth-First Search (BFS) and symmetry reduction in TLC against symbolic Ordered Binary Decision Diagrams (OBDD), Bounded Model Checking (BMC), and unbounded IC3 / Property-Directed Reachability (PDR).',
  status: 'ready',
  sections: [
    {
      id: 'explicit-bfs-symmetry-tlc',
      number: '3.2.1',
      title: 'Explicit-State BFS & Symmetry Reduction (TLC)',
      depth: 'mechanism',
      summary:
        'Trace how TLC enumerates reachable states with Breadth-First Search (BFS), fits billions of states into RAM via 64-bit fingerprints, and collapses factorial permutations via Symmetry sets.',
      prerequisites: [
        'Chapter 2 (TLA+ Init/Next/Invariant specifications)',
        'Topic 3.1 (Symmetry breaking in finite models)',
      ],
      terms: [
        'Breadth-First Search (BFS)',
        'Temporal Logic Checker (TLC)',
        'State Fingerprint',
        'Symmetry Reduction',
        'Partial-Order Reduction (POR)',
      ],
      slides: [
        {
          id: 'explicit-state-bfs-tlc',
          title: 'Explicit-State Breadth-First Search (BFS): Exploring the Reachable State Graph (TLC)',
          subtitle: 'Level-by-level traversal with First-In, First-Out (FIFO) queues and Random Access Memory (RAM) fingerprint sets in Temporal Logic Checker (TLC) vs. Depth-First Search (DFS)',
          tag: 'Mechanism · Explicit BFS',
          fragments: 2,
          takeaway:
            'Explicit-state model checkers like TLC run Breadth-First Search over concrete states, guaranteeing the shortest counterexample trace while storing 64-bit fingerprints in RAM.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ExplicitBfsArchitectureSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why BFS Beats DFS for Safety Debugging</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Depth-First Search (DFS) can wander 10,000 steps deep before hitting a bug, producing an unreadable
                      counterexample. Breadth-First Search (BFS) expands depth <MathFormula tex="d = 0, 1, 2, \dots" />{' '}
                      so the very first invariant violation is guaranteed to be a <strong>minimal-length trace</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Disk Queues + 64-Bit RAM Fingerprints
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Full TLA+ states easily consume 200–1,000 bytes each. TLC streams the FIFO frontier queue to Solid-State Drive (SSD)
                      and keeps only an <strong>8-byte (64-bit) state fingerprint</strong> in a lock-free RAM hash set—fitting{' '}
                      <MathFormula tex="10^9" /> distinct states in ~12 GB of memory!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the explicit-state engine diagram above from left to right. The <strong>Temporal Logic Checker (TLC)</strong>{' '}
                begins at every initial state (depth <MathFormula tex="d = 0" />) and places them into a First-In,
                First-Out (<strong>FIFO</strong>) frontier queue. On each step, TLC pops the oldest state{' '}
                <code>s</code>, computes all valid next states <code>Next(s)</code>, canonicalizes each successor, and
                immediately tests whether the safety invariant <code>Inv(s&apos;)</code> still holds.
              </p>
              <p>
                If <code>Inv(s&apos;)</code> fails, TLC halts immediately and walks back along parent pointers to
                return a minimal-length counterexample—something Depth-First Search (DFS) cannot guarantee because DFS
                may wander thousands of steps deep first. Otherwise, TLC hashes the successor into an{' '}
                <strong>8-byte (64-bit) state fingerprint</strong> and checks a lock-free Random Access Memory (RAM)
                table. Only unseen fingerprints get inserted and enqueued onto the Solid-State Drive (SSD) backed
                frontier, preventing infinite loops over cycles.
              </p>
              <p>
                Keep the birthday-paradox trade-off of 64-bit hashing in mind: at <MathFormula tex="10^9" /> distinct
                states, the chance of two different states sharing one 64-bit fingerprint is roughly{' '}
                <MathFormula tex="N^2 / 2^{65} \approx 10^{18} / 3.7 \times 10^{19} \approx 2.7\%" />. For smaller
                models (<MathFormula tex="N \le 10^7" />), collision risk drops near{' '}
                <MathFormula tex="10^{-5}" />, and TLC can switch to wider 128-bit fingerprints or exact state storage
                for final release audits.
              </p>
              <Callout kind="production" title="When Explicit BFS Hits the Memory Wall">
                Even at 8 bytes per fingerprint, <MathFormula tex="10^{10}" /> states require 80 GB RAM, and{' '}
                <MathFormula tex="10^{12}" /> states are infeasible on a single machine—which is why model reduction
                (symmetry sets, state constraints, and symbolic solvers) is essential.
              </Callout>
            </>
          ),
          terms: ['Breadth-First Search (BFS)', 'Temporal Logic Checker (TLC)', 'State Fingerprint'],
          references: [
            {
              label: 'Model Checking TLA+ Specifications',
              authors: 'Yu, Y., Manolios, P. & Lamport, L.',
              venue: 'Correct Hardware Design and Verification Methods (CHARME), LNCS 1703, pp. 54–66',
              year: 1999,
            },
          ],
        },
        {
          id: 'state-space-explosion-reductions',
          title: 'Beating State-Space Explosion: Fingerprints, Symmetry & POR',
          subtitle: 'Collapsing factorial interleavings with Symmetry sets and Partial-Order Reduction (POR)',
          tag: 'Mechanism · State Reduction',
          fragments: 2,
          takeaway:
            'Symmetry canonicalization collapses N! isomorphic node states into 1 representative, while Partial-Order Reduction prunes redundant interleavings of independent thread steps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Reachable States Explored for a 4-Node Distributed Lock Protocol"
                defaultScale="log"
                items={[
                  {
                    label: 'Raw Full-State Graph',
                    sublabel: 'No symmetry, 400 B/state',
                    value: 2400000,
                    displayValue: '2.4M states (~960 MB)',
                    tone: 'danger',
                  },
                  {
                    label: 'With 64-bit Fingerprints',
                    sublabel: 'Same graph, 8 B/state',
                    value: 2400000,
                    displayValue: '2.4M fps (~19 MB)',
                    tone: 'warn',
                  },
                  {
                    label: 'SYMMETRY Perms (4! = 24x)',
                    sublabel: 'Canonicalized node IDs',
                    value: 100000,
                    displayValue: '100K states (~0.8 MB)',
                    tone: 'accent',
                  },
                  {
                    label: 'Symmetry + POR',
                    sublabel: 'Ample-set commuting steps',
                    value: 18000,
                    displayValue: '18K states (~144 KB)',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative scaling for N=4 symmetric processes: Symmetry reduction cuts O(N!) permutations; POR avoids exploring every interleaving of local independent steps."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Symmetry Reduction (SYMMETRY)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When node IDs <code>{'{N1, N2, N3, N4}'}</code> appear only symmetrically in the spec, TLC
                      canonicalizes every newly generated state by sorting/permuting node names before hashing—shrinking
                      explored states by up to <MathFormula tex="N!" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Partial-Order Reduction (POR)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If thread A updates local register <code>rA</code> and thread B updates <code>rB</code>, both
                      interleavings <code>A;B</code> and <code>B;A</code> reach the exact same state. <strong>POR</strong>{' '}
                      (ample sets / sleep sets, used in Spin &amp; Rust <code>loom</code>) explores only one order!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the logarithmic bar chart above from top to bottom to see how engineers attack state-space
                explosion in layers. For a 4-node distributed lock protocol, storing full 400-byte states consumes nearly
                1 GB of memory across 2.4 million reachable states. Switching to 64-bit fingerprints shrinks RAM by 50x
                (down to ~19 MB) while still visiting every single one of those 2.4 million states.
              </p>
              <p>
                To shrink the <em>number of states themselves</em>, you exploit equivalence. Declaring the four
                interchangeable nodes a <code>SYMMETRY</code> set collapses <MathFormula tex="4! = 24" /> relabeled
                copies of each global state into one canonical representative, plunging the search from 2.4 million to
                100,000 states (~0.8 MB). Adding <strong>Partial-Order Reduction (POR)</strong>—which notices that two
                threads modifying separate local variables commute—cuts redundant interleavings another fivefold down
                to just 18,000 states (~144 KB).
              </p>
              <p>
                Remember one critical soundness rule: symmetry reduction is completely sound for checking{' '}
                <em>safety invariants</em> (<code>[]Inv</code>, meaning &ldquo;Inv holds at every step&rdquo;), because
                any violating permutation maps to a violating canonical representative. However, permuting node IDs
                across transitions can distort <em>liveness</em> (fairness) checks, so disable symmetry when auditing
                eventual-progress properties.
              </p>
              <Callout kind="pitfall" title="Do Not Break Symmetry Accidentally">
                If your TLA+ spec breaks symmetry—for example by writing <code>n1 &lt; n2</code> on model values used
                as a <code>SYMMETRY</code> set—TLC’s canonicalization can miss real bugs! Only declare a set symmetric
                when the spec treats its elements solely via equality (<code>=</code>, <code>!=</code>).
              </Callout>
            </>
          ),
          terms: ['Symmetry Reduction', 'Partial-Order Reduction (POR)'],
          references: [
            {
              label: 'Model Checking (2nd ed.)',
              authors: 'Clarke, E. M., Grumberg, O., Kroening, D., Peled, D. & Veith, H.',
              venue: 'MIT Press',
              year: 2018,
            },
          ],
        },
        {
          id: 'explicit-bfs-trace-walkthrough',
          title: 'Tracing an Explicit BFS Counterexample Search',
          subtitle: 'Level-by-level expansion finding the shortest lost-update race at depth 3',
          tag: 'Mechanism · BFS Trace',
          fragments: 0,
          takeaway:
            'BFS tracks the parent pointer of each newly discovered state fingerprint so that hitting ¬Inv reconstructs the exact shortest counterexample path.',
          visual: (
            <StateTrace
              title="Explicit BFS Frontier Finding Lost-Update Violation (Inv: counter == done_count)"
              columns={['Engine Component', 'Current Value', 'BFS Transition']}
              steps={[
                {
                  label: 'Depth 0 (Init)',
                  summary: 'Enqueue initial state s0 (counter=0, pc0=Load, pc1=Load). Insert fp(s0) into Seen Set.',
                  state: {
                    'Popped State': 's0: cnt=0, pc0=Load, pc1=Load',
                    'Frontier Queue': '[s0]',
                    'Seen Fingerprints': '{fp(s0)} (size 1)',
                    'Invariant Check': 'Inv(s0): 0 == 0 (PASS)',
                  },
                },
                {
                  label: 'Depth 1 (Both Load)',
                  summary: 'Expand s0 -> s1 (T0 loads 0) and s2 (T1 loads 0); enqueue both unseen fingerprints.',
                  state: {
                    'Popped State': 's1: cnt=0, r0=0, pc0=Store, pc1=Load',
                    'Frontier Queue': '[s2, s3(both loaded 0)]',
                    'Seen Fingerprints': '{fp(s0)..fp(s3)} (size 4)',
                    'Invariant Check': 'Inv: 0 == 0 (PASS)',
                  },
                },
                {
                  label: 'Depth 2 (T0 Stores 1)',
                  summary: 'Expand s3 -> s4 where T0 stores r0+1 = 1 while T1 still holds stale r1 = 0.',
                  state: {
                    'Popped State': 's4: cnt=1, r1=0, pc0=Done, pc1=Store',
                    'Frontier Queue': '[..., s4]',
                    'Seen Fingerprints': '{fp(s0)..fp(s6)} (size 7)',
                    'Invariant Check': 'Inv(s4): 1 == 1 (PASS)',
                  },
                },
                {
                  label: 'Depth 3 (!Inv Hit!)',
                  status: 'fault',
                  summary: 'T1 stores stale r1+1 = 1! Both threads are Done (expected 2), but cnt = 1. BFS halts immediately!',
                  state: {
                    'Popped State': 's7: cnt=1, pc0=Done, pc1=Done',
                    'Frontier Queue': 'HALTED (violation at depth 3)',
                    'Seen Fingerprints': '7 visited before halt',
                    'Invariant Check': 'Inv(s7): 1 == 2 -> VIOLATED!',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through this classic lost-update race level by level to see why explicit BFS is so pleasant to
                debug. At depth 0, both threads sit at <code>Load</code> with <code>cnt = 0</code>, and the invariant{' '}
                <code>counter == done_count</code> holds. At depth 1, each thread loads the stale value 0 into its own
                local register (<code>r0 = 0</code>, <code>r1 = 0</code>); still no thread is finished, so the
                invariant continues to pass.
              </p>
              <p>
                At depth 2, thread T0 writes <code>r0 + 1 = 1</code> back to memory and moves to <code>Done</code>.
                Because 1 thread is done and <code>cnt = 1</code>, state <code>s4</code> still looks completely healthy.
                Only at depth 3—when thread T1 writes its stale <code>r1 + 1 = 1</code> over T0’s work—does{' '}
                <code>Inv(s7)</code> evaluate <code>1 == 2</code> and trigger a violation halt!
              </p>
              <p>
                How does TLC print the exact bug scenario? Every time a fresh fingerprint enters the FIFO queue, TLC
                writes a tiny predecessor index pointing back to its parent state in a disk trace file. The instant{' '}
                <code>s7</code> fails, following those parent pointers backward recovers the exact shortest path from{' '}
                <code>s0</code> to <code>s7</code>—no wasted steps and no guessing.
              </p>
            </>
          ),
        },
        {
          id: 'check-explicit-bfs-tlc',
          title: 'Diagnostic Check: Explicit-State BFS & Symmetry Reduction',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Explicit BFS guarantees minimal-length safety counterexamples and uses 64-bit fingerprints to fit orders of magnitude more states in RAM.',
          visual: (
            <CheckQuestion
              scenario="A TLA+ model of a 4-server replication protocol uses TLC with default Breadth-First Search (BFS) and declares Server == {S1, S2, S3, S4} as a SYMMETRY set. TLC reports a safety invariant violation at trace depth 6."
              prompt="What is guaranteed about that 6-step counterexample—and what happens if the spec secretly breaks symmetry with S1 < S2?"
              options={[
                {
                  id: 'a',
                  label: 'No shorter counterexample exists (<= 5 steps); breaking symmetry can hide real bugs',
                  detail: 'BFS checks all states at depth <= 5 first; non-symmetric ops invalidate canonical pruning.',
                },
                {
                  id: 'b',
                  label: 'DFS would find an even shorter trace; symmetry never affects safety soundness',
                  detail: 'DFS can return arbitrarily long traces; invalid SYMMETRY sets can prune distinct reachable behaviors.',
                },
                {
                  id: 'c',
                  label: 'BFS explores all 4! permutations anyway; 64-bit fingerprints eliminate collisions completely',
                  detail: 'SYMMETRY collapses permutations, and 64-bit hashing has non-zero birthday collision probability.',
                },
                {
                  id: 'd',
                  label: 'TLC converts the state graph to 3-CNF first, so depth 6 means 6 SAT variables',
                  detail: 'TLC is an explicit-state enumerator, not a SAT/CNF compiler.',
                },
              ]}
              correctId="a"
              explanation="Breadth-First Search explores every state at distance 0..5 before examining distance 6, so the first invariant violation discovered is guaranteed minimal length. However, SYMMETRY assumes every operation treats elements of the set identically; using < breaks symmetry and can cause TLC to skip the non-canonical failing permutation."
            />
          ),
          notes: (
            <>
              <p>
                Option <strong>a</strong> captures both core invariants of explicit-state checking in TLC. Because
                BFS expands the frontier strictly by distance, discovering a violation at depth 6 guarantees no shorter
                trace exists at depths 0 through 5. At the same time, enabling <code>SYMMETRY</code> promises TLC that
                server IDs are completely indistinguishable; comparing <code>S1 &lt; S2</code> breaks that promise and
                risks skipping a real failing trace.
              </p>
              <p>
                The distractors swap in common confusions: DFS yields arbitrary-length traces (not minimal ones),
                64-bit hashing always carries a tiny non-zero collision probability, and TLC enumerates concrete states
                rather than compiling them to 3-CNF SAT clauses.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'symbolic-obdd-and-ic3-pdr',
      number: '3.2.2',
      title: 'Symbolic OBDD Image Computation & IC3/PDR Internals',
      depth: 'internals',
      summary:
        'Represent exponential state sets symbolically as Reduced Ordered Binary Decision Diagrams (ROBDDs), contrast Bounded Model Checking (BMC) against unbounded IC3 / Property-Directed Reachability (PDR), and trace relative inductiveness.',
      prerequisites: [
        'Section 3.2.1 (Explicit-state BFS and the RAM state-explosion wall)',
        'Section 3.1.2 (Kodkod CNF compilation & black-box SAT oracles)',
      ],
      terms: [
        'Ordered Binary Decision Diagram (OBDD)',
        'Reduced Ordered Binary Decision Diagram (ROBDD)',
        'Symbolic Image Computation',
        'Bounded Model Checking (BMC)',
        'IC3 / Property-Directed Reachability (PDR)',
        'Relative Inductiveness',
      ],
      slides: [
        {
          id: 'symbolic-obdd-representation',
          title: 'Symbolic Model Checking with Ordered Binary Decision Diagrams (OBDD)',
          subtitle: 'Compressing 10^20 states into a Reduced Ordered Binary Decision Diagram (ROBDD) Directed Acyclic Graph (DAG)',
          tag: 'Internals · Symbolic OBDD',
          fragments: 2,
          takeaway:
            'An OBDD encodes sets of states as Boolean characteristic functions in a canonical DAG; fixed-point image computation handles huge regular state spaces unless bad variable ordering triggers blowup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ObddReductionSvg />
              <div
                className="panel-box"
                style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)', fontSize: '0.79rem', color: 'var(--text-secondary)' }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked 3-variable check:</strong> For{' '}
                <code className="mono">f = (x1 AND x2) OR x3</code>: when <code className="mono">x1 = 0</code>, the
                output is simply <code className="mono">x3</code> regardless of <code className="mono">x2</code> (left{' '}
                <code className="mono">x2</code> node disappears!). When <code className="mono">x1 = 1, x2 = 1</code>,
                it outputs <code className="mono">1</code> immediately. All three <code className="mono">x3</code>{' '}
                subtrees merge into one shared node—8 truth-table rows shrink to just 3 decision nodes!
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Symbolic Set-at-a-Time Reachability</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of enumerating states one by one, symbolic model checking encodes the entire reachable set{' '}
                      <MathFormula tex="R_k(S)" /> (states reached in <MathFormula tex="\le k" /> steps) and transition
                      relation <MathFormula tex="T(S, S')" /> (linking current bits <MathFormula tex="S" /> to next bits{' '}
                      <MathFormula tex="S'" />) as OBDDs, computing all next states in one image step:{' '}
                      <MathFormula tex="R_{k+1}(S') = \exists S \,.\, R_k(S) \land T(S, S')" /> (<MathFormula tex="\exists S" />{' '}
                      means &ldquo;there exists a predecessor state <MathFormula tex="S" />&rdquo;).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Canonical O(1) Equality vs. Variable-Order Cliff
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For a fixed variable order, ROBDDs are <strong>canonical</strong>—checking fixed-point convergence{' '}
                      <MathFormula tex="R_{k+1} = R_k" /> is a single pointer comparison! Yet choosing a bad variable
                      order (or verifying integer multipliers) blows up ROBDD node count exponentially.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the tiny 3-variable function <MathFormula tex="f = (x_1 \land x_2) \lor x_3" /> in the diagram
                above by hand. Panel A draws the full ordered decision tree under variable order{' '}
                <MathFormula tex="x_1 &lt; x_2 &lt; x_3" />: dashed lines follow <code>0</code> and solid lines follow{' '}
                <code>1</code>. Notice that on the left side (where <code>x1 = 0</code>), both branches of{' '}
                <code>x2</code> lead to the exact same sub-question (<code>x3</code>), so <code>x2</code> is completely
                redundant and gets deleted. On the right side (<code>x1 = 1, x2 = 1</code>), the formula is already 1,
                and all remaining identical <code>x3</code>, <code>0</code>, and <code>1</code> nodes merge into shared
                copies—turning Panel A’s tree into Panel B’s compact 3-node Directed Acyclic Graph.
              </p>
              <p>
                That same compression unlocked symbolic model checking in the early 1990s, letting researchers verify
                hardware state machines with more than <MathFormula tex="10^{20}" /> reachable states. Rather than
                storing individual states, the engine stores one Boolean characteristic function{' '}
                <MathFormula tex="R_k(S)" /> that returns 1 for every state reachable within <MathFormula tex="k" />{' '}
                steps. Computing one breadth-first layer becomes a single Boolean image operation combining{' '}
                <MathFormula tex="R_k(S)" /> with the transition relation <MathFormula tex="T(S, S')" /> and
                eliminating the old state bits via <MathFormula tex="\exists S" />.
              </p>
              <p>
                Because a Reduced OBDD is canonical once the variable order is fixed, checking whether the reachable
                set has stopped growing (<MathFormula tex="R_{k+1} = R_k" />) takes <MathFormula tex="O(1)" /> time:
                just compare two root pointers! The catch is that existential quantifier elimination often creates
                enormous intermediate graphs—and circuits like multipliers blow up under every variable order—which
                drove the field toward SAT-based engines like BMC and IC3/PDR.
              </p>
              <Callout kind="invariant" title="Two Reduction Rules Make ROBDDs Canonical">
                Given a strict variable order <MathFormula tex="x_1 &lt; x_2 &lt; \dots &lt; x_n" />: (1) delete any
                decision node whose 0-child and 1-child point to the same node; (2) merge any two nodes with the same
                variable and identical (low, high) child pointers in a global hash table.
              </Callout>
            </>
          ),
          terms: [
            'Ordered Binary Decision Diagram (OBDD)',
            'Reduced Ordered Binary Decision Diagram (ROBDD)',
            'Symbolic Image Computation',
          ],
          references: [
            {
              label: 'Graph-Based Algorithms for Boolean Function Manipulation',
              authors: 'Bryant, R. E.',
              venue: 'IEEE Transactions on Computers, C-35(8), pp. 677–691',
              year: 1986,
            },
            {
              label: 'Symbolic Model Checking: 10^20 States and Beyond',
              authors: 'Burch, J. R., Clarke, E. M., McMillan, K. L., Dill, D. L. & Hwang, L. J.',
              venue: 'Information and Computation, 98(2), pp. 142–170',
              year: 1992,
            },
          ],
        },
        {
          id: 'bmc-vs-ic3-pdr',
          title: 'Bounded Model Checking (BMC) vs. IC3 / Property-Directed Reachability (PDR)',
          subtitle: 'Replacing k-step unrolling in Bounded Model Checking (BMC) with Incremental Construction of Inductive Clauses for Indubitable Correctness (IC3) / Property-Directed Reachability (PDR) over Boolean Satisfiability (SAT)',
          tag: 'Internals · IC3 / PDR',
          fragments: 0,
          takeaway:
            'While BMC unrolls k copies of T to find shallow bugs, IC3/PDR uses 1-step SAT queries to learn inductive blocking clauses across frames F0 <= ... <= Fk until F[i] == F[i+1] proves unbounded safety.',
          visual: (
            <CodeWalkthrough
              title="IC3 / PDR Unbounded Safety Algorithm (1-Step Relative Inductiveness)"
              filename="ic3_pdr.py"
              language="python"
              code={IC3_PDR_CODE}
              steps={[
                {
                  title: 'Initialize Frame F[0] = Init & Check Depth 0',
                  lines: [2, 3, 4, 5],
                  tag: 'Init',
                  explanation:
                    'Unlike BMC (which builds one giant k-unrolled SAT formula Init & T^0 & T^1 ... & ~Prop_k), IC3 keeps a sequence of over-approximations F[0] <= F[1] <= ... <= F[k] representing states reachable in at most i steps.',
                },
                {
                  title: 'Block Bad Predecessors via 1-Step SAT Queries',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Property-Directed',
                  explanation:
                    'block_cube(s, k) asks a 1-step SAT query: can any state in F[k-1] transition into bad cube s? If NO (unsat(F[k-1] & ~s & T & s\')), we generalize ~s into a minimal inductive blocking clause and add it to F[0..k]!',
                },
                {
                  title: 'Propagate Clauses Forward Across Frames',
                  lines: [14, 15, 16, 17, 18],
                  tag: 'Push',
                  explanation:
                    'For each learned clause c in F[i], check if F[i] & T => c\'. Whenever a clause holds one step further, push it into F[i+1], tightening future frames closer to an inductive invariant.',
                },
                {
                  title: 'Detect Fixed Point F[i] == F[i+1] (Unbounded Proof!)',
                  lines: [19, 20],
                  tag: 'Convergence',
                  explanation:
                    'The moment two adjacent frames become syntactically equal (F[i] == F[i+1]), F[i] satisfies Init => F[i], F[i] & T => F[i]\', and F[i] => Prop—proving safety for ALL unbounded depths!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the Python pseudocode above to see how Aaron Bradley’s 2011 <strong>IC3</strong> algorithm
                (refined as <strong>PDR</strong> by Een, Mishchenko, and Brayton the same year) solves two limitations
                at once. Instead of unrolling <MathFormula tex="k" /> copies of the transition relation like Bounded
                Model Checking (BMC), IC3 keeps an ordered sequence of over-approximate step sets called{' '}
                <strong>frames</strong>: <MathFormula tex="F_0 \le F_1 \le \dots \le F_k" />, where{' '}
                <MathFormula tex="F_0 = \text{Init}" /> and every frame satisfies the safety property{' '}
                <MathFormula tex="P" />.
              </p>
              <p>
                The inner loop on lines 8–12 works backward from violations. Whenever a bad state candidate{' '}
                <code>s</code> lies inside <MathFormula tex="F_k" />, <code>block_cube</code> asks a tiny{' '}
                <em>1-step</em> SAT query: can any state in <MathFormula tex="F_{k-1}" /> jump into <code>s</code>? If
                it can, the search recursively tries to block that predecessor back toward <code>Init</code> (finding a
                real counterexample if it reaches depth 0). If no transition reaches <code>s</code>, the solver learns a
                blocking clause ruling out <code>s</code> (and similar bad states) in frames{' '}
                <MathFormula tex="F_0 \dots F_k" />.
              </p>
              <p>
                Lines 14–20 perform the forward push: every clause <MathFormula tex="c" /> that holds in frame{' '}
                <MathFormula tex="F_i" /> and remains true after one step (<MathFormula tex="F_i \land T \implies c'" />)
                is copied into <MathFormula tex="F_{i+1}" />. Unlike OBDDs, there is zero fragile variable ordering;
                unlike BMC, the loop stops with a complete unbounded safety proof the moment two neighboring frames
                agree (<MathFormula tex="F_i = F_{i+1}" />).
              </p>
              <Callout kind="research" title="Relative Inductiveness Is the Secret Sauce">
                A clause <MathFormula tex="c" /> is <em>inductive relative to</em> frame <MathFormula tex="F_i" /> when{' '}
                <MathFormula tex="F_i \land c \land T \implies c'" /> (here <MathFormula tex="c'" /> is the same clause
                evaluated on the next-state variables). Dropping unnecessary literals using the SAT solver’s UNSAT core
                (a minimal subset of assumptions causing the contradiction) yields compact inductive invariants
                automatically, powered by modern Conflict-Driven Clause Learning (CDCL) SAT engines.
              </Callout>
            </>
          ),
          terms: ['Bounded Model Checking (BMC)', 'IC3 / Property-Directed Reachability (PDR)', 'Relative Inductiveness'],
          references: [
            {
              label: 'Symbolic Model Checking without BDDs',
              authors: 'Biere, A., Cimatti, A., Clarke, E. & Zhu, Y.',
              venue: 'Tools and Algorithms for the Construction and Analysis of Systems (TACAS), LNCS 1579, pp. 193–207',
              year: 1999,
            },
            {
              label: 'SAT-Based Model Checking without Unrolling',
              authors: 'Bradley, A. R.',
              venue: 'Verification, Model Checking, and Abstract Interpretation (VMCAI), LNCS 6538, pp. 70–87',
              year: 2011,
            },
            {
              label: 'Efficient Implementation of Property Directed Reachability',
              authors: 'Een, N., Mishchenko, A. & Brayton, R.',
              venue: 'Formal Methods in Computer-Aided Design (FMCAD), pp. 125–134',
              year: 2011,
            },
          ],
        },
        {
          id: 'ic3-pdr-3-state-example',
          title: 'Worked Example: 3-State IC3/PDR Frame Push to Convergence',
          subtitle: 'Watching blocking clause c = ¬s_bad propagate until F3 equals F2 for an unbounded safety proof',
          tag: 'Internals · Worked Trace',
          fragments: 2,
          takeaway:
            'On a tiny 3-state machine with an unreachable bad state, IC3 learns c = ¬s_bad once, pushes it across frames, and proves safety forever as soon as F3 == F2.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Ic3ThreeStateSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Blocking the Unreachable Bad State</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Frame <MathFormula tex="F_0 = \{s_0\}" /> satisfies property{' '}
                      <MathFormula tex="P \equiv \neg s_{\text{bad}}" /> (<MathFormula tex="\neg" /> means NOT). When
                      opening <MathFormula tex="F_1" />, IC3 asks whether any edge in transition relation{' '}
                      <MathFormula tex="T" /> connects <MathFormula tex="F_0" /> to <MathFormula tex="s_{\text{bad}}" />.
                      None exists—so clause <MathFormula tex="c = \neg s_{\text{bad}}" /> is added to{' '}
                      <MathFormula tex="F_1" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Frame Fixed Point F3 = F2
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Next step yields <MathFormula tex="F_2 = \{s_0, s_1, s_2\}" />. Because{' '}
                      <MathFormula tex="s_2" /> only loops back to itself and no state jumps to{' '}
                      <MathFormula tex="s_{\text{bad}}" />, pushing one step further produces{' '}
                      <MathFormula tex="F_3 = F_2" /> (<MathFormula tex="F_2 \land T \implies F_2'" />, where{' '}
                      <MathFormula tex="\implies" /> means implies and prime marks next-state variables). Done forever!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Nothing clarifies IC3/PDR faster than tracing it by hand on four tiny states. In panel A above, our
                machine starts at <code>s0: Idle</code>, moves to <code>s1: Busy</code>, and settles into{' '}
                <code>s2: Done</code> with a self-loop back to <code>s2</code>. The forbidden state{' '}
                <code>s_bad: BothCrit</code> sits completely isolated with zero incoming edges.
              </p>
              <p>
                Now watch panel B construct the frames one step at a time. Frame <MathFormula tex="F_0" /> contains
                only <code>s0</code>, which trivially satisfies <MathFormula tex="P \equiv \neg s_{\text{bad}}" />.
                One step later, <MathFormula tex="F_1" /> admits <code>s0</code> and <code>s1</code>; a single SAT
                query confirms that <code>s0</code> cannot jump to <code>s_bad</code>, so the engine records the
                blocking clause <MathFormula tex="c = \neg s_{\text{bad}}" />. By <MathFormula tex="F_2" />, the
                reachable set expands to <code>{'{s0, s1, s2}'}</code> while still excluding <code>s_bad</code>.
              </p>
              <p>
                Here comes the magic moment at <MathFormula tex="F_3" />: checking every transition out of{' '}
                <MathFormula tex="F_2" /> shows that <code>s0</code> goes to <code>s1</code>, <code>s1</code> goes to{' '}
                <code>s2</code>, and <code>s2</code> loops back to <code>s2</code>—no new state appears! Because{' '}
                <MathFormula tex="F_3 = F_2" />, the set <MathFormula tex="\{s_0, s_1, s_2\}" /> is a true inductive
                invariant. No execution of length 10, 10,000, or a billion can ever enter <code>s_bad</code>.
              </p>
            </>
          ),
          terms: ['IC3 / Property-Directed Reachability (PDR)', 'Relative Inductiveness'],
        },
      ],
    },
    {
      id: 'production-sota-and-alloy-lab',
      number: '3.2.3',
      title: 'Engine Tradeoffs, Production Verification & Interactive Lab',
      depth: 'sota',
      summary:
        'Compare all four verification engines side-by-side, see how AWS and silicon teams deploy Alloy, TLC, and IC3/PDR in production State of the Art (SOTA), experiment in AlloyScopeCheckLab, and test your mastery.',
      prerequisites: [
        'Section 3.2.1 (Explicit BFS & Symmetry Reduction)',
        'Section 3.2.2 (OBDD & IC3/PDR Internals)',
      ],
      terms: ['Bounded Falsification vs. Unbounded Proof', 'Inductive Invariant Synthesis'],
      slides: [
        {
          id: 'engine-tradeoffs-and-production-sota',
          title: 'State of the Art (SOTA): Choosing Engines & Production Case Studies',
          subtitle: 'Deploying Finite State Machine (FSM) verifiers across Identity and Access Management (IAM), distributed storage, and Register-Transfer Level (RTL) silicon',
          tag: 'SOTA · Production Bridge',
          fragments: 3,
          takeaway:
            'Use Alloy/Kodkod for structural/policy graphs, TLC for distributed protocol design, OBDD for small control FSMs, and IC3/PDR (plus SMT solvers) for unbounded safety proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EngineLandscapeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Distributed Protocols (AWS)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Amazon Web Services (AWS) used <strong>TLC</strong> (explicit BFS + fingerprints) on TLA+ specs of
                      Simple Storage Service (S3), DynamoDB, and Elastic Block Store (EBS)—uncovering a 35-step subtle
                      replication bug in DynamoDB before production deployment (Newcombe et al., 2015).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Alloy &amp; Cloud Security Policies</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Alloy / Kodkod</strong> models network routing, Chord/Raft topology invariants, and
                      access-control graphs in minutes, while cloud IAM analyzers (like AWS Zelkova) compile policies
                      to SAT and Satisfiability Modulo Theories (SMT—an extension of SAT adding integers, bitvectors,
                      and strings) to reject overly permissive buckets at deploy time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Silicon RTL &amp; k-Liveness
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern hardware verifiers (Berkeley <code>ABC</code>, <code>nuXmv</code>, <code>avr</code>) run{' '}
                      <strong>IC3/PDR</strong> in parallel with BMC to prove RTL cache coherence &amp; arbitration
                      invariants unboundedly—and reduce liveness to safety via <em>k-liveness</em>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four rows of the engine spectrum above as a practical decision guide. No single solver wins
                every problem. Start on the whiteboard with <strong>Alloy / Kodkod</strong> when the hard part is
                structural shape—access-control graphs, pointer invariants, or routing topologies—because Kodkod
                returns readable counterexamples in seconds inside a small scope.
              </p>
              <p>
                Shift to <strong>TLC</strong> when the hard part is distributed message interleavings across time,
                just as Amazon Web Services did for S3, DynamoDB, and EBS to uncover a subtle 35-step replication bug
                before launch. For compact regular control logic where you want exact symbolic sets or CTL liveness
                checks, <strong>OBDD</strong> engines like NuSMV still excel as long as variable ordering stays tame.
              </p>
              <p>
                When you need an <em>unbounded</em> safety proof with no scope cliff—especially across wide hardware
                datapaths or arbitration logic—reach for <strong>IC3/PDR</strong> (or an SMT solver such as Z3, which
                extends SAT with integers, bitvectors, and arrays for software verification). In industry, teams rarely
                guess upfront; they launch a portfolio of engines in parallel and take the first definitive answer.
              </p>
              <Callout kind="production" title="Portfolio Solvers in Industry">
                Modern formal verification suites (e.g., <code>nuXmv</code>, JasperGold, SymbiYosys) spawn a{' '}
                <em>portfolio</em> of engines in parallel cores: Core 1 runs BMC (fast shallow bugs), Core 2 runs IC3/PDR
                (unbounded proofs), and Core 3 runs OBDD/k-induction—returning whichever finishes first!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'How Amazon Web Services Uses Formal Methods',
              authors: 'Newcombe, C., Rath, T., Zhang, F., Munteanu, B., Brooker, M. & Deardeuff, M.',
              venue: 'Communications of the ACM (CACM), 58(4), pp. 66–73',
              year: 2015,
            },
            {
              label: 'Semantic-Based Automated Reasoning for AWS Access Policies using SMT',
              authors: 'Backes, J., Bolignano, P., Cook, B., Dodge, C., Gacek, A., Luckow, K., Rungta, N., Tkachuk, O. & Varming, C.',
              venue: 'Formal Methods in Computer-Aided Design (FMCAD), pp. 1–9',
              year: 2018,
            },
          ],
        },
        {
          id: 'interactive-lab-alloy-scope-check',
          title: 'Interactive Lab: Alloy Scopes, Symmetry Breaking & Unbounded IC3/PDR',
          subtitle: 'Predict–Observe–Explain (POE) across bounded SAT scope cliffs, vacuous facts, SBP pruning, and IC3 frame convergence',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Test your intuition before stepping: bounded check misses bugs above scope k and passes vacuously on contradictory facts, while SBP prunes k! isomorphic copies and IC3/PDR proves unbounded safety.',
          visual: <AlloyScopeCheckLab />,
          notes: (
            <>
              <p>
                Take a moment to make a prediction before clicking Next on each of the four presets in the lab above.
                Start with <strong>Scope k=3 vs k=4 Cliff</strong> to watch a 4-node split-ring bug slip straight past{' '}
                <code>check NoTwoLeaders for 3</code>, confirming firsthand why bounded UNSAT is never a proof for
                larger topologies.
              </p>
              <p>
                Next, open <strong>Vacuous Fact Trap</strong> to see how two innocent-looking <code>fact</code> blocks
                cancel each other out and leave zero valid worlds, making <code>assert NoAdminLeak</code> pass even
                when the policy is broken. Then switch to <strong>Symmetry Breaking (SBP)</strong> and toggle SBP ON
                versus OFF to watch lex-leader clauses prune 23 redundant atom permutations while keeping the genuine
                canonical <code>P0 &lt;-&gt; P1</code> deadlock cycle.
              </p>
              <p>
                Finish with <strong>Unbounded IC3 / PDR Proof</strong>, where the matrix shifts from atom adjacency bits
                to frame clauses. Stepping through to convergence shows how <code>F2 == F1</code> synthesizes an
                inductive invariant covering every execution depth—bridging directly into SMT-based inductive proofs
                in Chapter 5.
              </p>
            </>
          ),
        },
        {
          id: 'check-obdd-vs-ic3-pdr',
          title: 'Diagnostic Check: OBDDs, BMC & IC3/PDR Fixed-Point Proofs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          fragments: 0,
          takeaway:
            'IC3/PDR learns inductive clauses via 1-step SAT queries and terminates with an unbounded proof when adjacent frames match (F[i] == F[i+1]), avoiding both BMC depth limits and OBDD variable-ordering blowup.',
          visual: (
            <CheckQuestion
              scenario="A hardware verification team needs an UNBOUNDED safety proof (never deadlock) on a 128-bit arithmetic pipeline. Bounded Model Checking (BMC) runs fast up to depth k=20 but cannot prove safety for depth > 20, while an OBDD engine runs out of RAM due to variable-ordering blowup."
              prompt="Which technique solves this without k-step unrolling or global BDD variable ordering—and what condition signals an unbounded safety proof?"
              options={[
                {
                  id: 'a',
                  label: 'Explicit-state BFS in TLC with 64-bit fingerprints; halts when the queue hits 1 GB',
                  detail: 'A 128-bit pipeline has > 2^128 reachable states, far beyond explicit enumeration.',
                },
                {
                  id: 'b',
                  label: 'Alloy Kodkod with check for 20; UNSAT proves safety for all cycle depths',
                  detail: 'Bounded SAT at scope 20 only rules out bugs within that finite bound.',
                },
                {
                  id: 'c',
                  label: 'IC3 / PDR; halts with an unbounded proof when two adjacent frames match (F[i] == F[i+1])',
                  detail: 'Equal adjacent frames form an inductive invariant covering every depth 0..infinity.',
                },
                {
                  id: 'd',
                  label: 'Symmetry-Breaking Predicates on the 128-bit pipeline; lex-leader proves induction',
                  detail: 'SBP prunes isomorphic atom permutations in bounded search, not unbounded temporal steps.',
                },
              ]}
              correctId="c"
              explanation="IC3 / Property-Directed Reachability (PDR) avoids both k-step SAT unrolling and global OBDD trees. It incrementally tightens step-bounded over-approximations F[0] <= F[1] <= ... <= F[k] using 1-step relative-inductiveness SAT queries; as soon as F[i] == F[i+1], F[i] is an inductive invariant proving safety for all unbounded depths."
            />
          ),
          notes: (
            <>
              <p>
                Option <strong>c</strong> is correct because <strong>IC3 / PDR</strong> combines the strengths of SAT
                solving with mathematical induction: each query looks only one transition ahead, avoiding BMC’s
                <MathFormula tex="k" />-step unrolling and OBDD’s brittle variable ordering. The instant two adjacent
                frames match (<MathFormula tex="F_i = F_{i+1}" />), that frame is a complete inductive invariant
                proving safety for every future cycle forever.
              </p>
              <p>
                Each distractor fails for a fundamental reason: explicit BFS cannot enumerate{' '}
                <MathFormula tex="2^{128}" /> states, bounded Alloy <code>check</code> stops at scope 20, and SBP
                collapses isomorphic atom permutations rather than proving temporal induction. From here, you are ready
                to lift these SAT ideas into Satisfiability Modulo Theories (SMT, e.g., Z3) to reason natively about
                unbounded integers, bitvectors, and software verification!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
