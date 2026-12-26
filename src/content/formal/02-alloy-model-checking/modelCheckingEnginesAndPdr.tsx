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
                Notice the trade-off of 64-bit fingerprinting (birthday paradox): at <MathFormula tex="10^9" /> distinct
                states, collision probability is roughly <MathFormula tex="N^2 / 2^{65} \approx 10^{18} / 3.7 \times 10^{19} \approx 2.7\%" />.
                For small models (<MathFormula tex="N \le 10^7" />), collision risk is negligible (~<MathFormula tex="10^{-5}" />),
                and TLC also supports <code>-fpbits</code> / 128-bit fingerprints or exact state storage for final audits.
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
                Notice an important subtlety with <strong>Symmetry Reduction</strong> in TLA+: symmetry is 100% sound
                for checking <em>safety invariants</em> (<code>[]Inv</code>), because if any permutation violates{' '}
                <code>Inv</code>, its canonical representative also violates <code>Inv</code>. However, symmetry
                canonicalization can break <em>liveness</em> (fairness) properties when permutations shuffle process
                identities across steps!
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
                Notice how cleanly BFS reconstructs the error trace: every time a new state is inserted into the queue,
                TLC stores its predecessor fingerprint index (in a disk trace file). When <code>s7</code> fails{' '}
                <code>Inv</code>, walking backwards yields the exact 3-step race <code>s0 -&gt; s1 -&gt; s3 -&gt; s4 -&gt; s7</code>.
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
              scenario="A TLA+ model of a 4-server replication protocol uses TLC with default Breadth-First Search (BFS) and declares `Server == {S1, S2, S3, S4}` as a `SYMMETRY` set. TLC reports a safety invariant violation at trace depth 6."
              prompt="What is guaranteed about that 6-step counterexample—and what happens if the spec secretly breaks symmetry with `S1 < S2`?"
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
              explanation="Breadth-First Search explores every state at distance 0..5 before examining distance 6, so the first invariant violation discovered is guaranteed minimal length. However, `SYMMETRY` assumes every operation treats elements of the set identically; using `<` breaks symmetry and can cause TLC to skip the non-canonical failing permutation."
            />
          ),
          notes: (
            <>
              <p>
                Always validate symmetry assumptions before enabling <code>SYMMETRY</code> in production TLA+ CI jobs,
                and remember that TLC’s explicit search complements (rather than replaces) symbolic engines when state
                counts exceed billions.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ObddReductionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Symbolic Set-at-a-Time Reachability</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of enumerating states one by one, symbolic model checking encodes the entire reachable set{' '}
                      <MathFormula tex="R_k(S)" /> and transition relation <MathFormula tex="T(S, S')" /> as OBDDs,
                      computing all next states in one Boolean image step:{' '}
                      <MathFormula tex="R_{k+1}(S') = \exists S \,.\, R_k(S) \land T(S, S')" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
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
                Randy Bryant’s 1986 <strong>OBDD</strong> paper plus Burch, Clarke, McMillan, Dill, and Hwang (1992)
                broke the explicit-state barrier, verifying hardware pipelines with over <MathFormula tex="10^{20}" />{' '}
                states in seconds!
              </p>
              <p>
                The catch is existential quantifier elimination (<MathFormula tex="\exists S" />): during symbolic image
                computation, intermediate BDDs frequently swell far larger than the final reachable state set—a
                memory cliff that motivated SAT-based methods like BMC and IC3/PDR.
              </p>
              <Callout kind="invariant" title="Two Reduction Rules Make ROBDDs Canonical">
                Given a strict variable order <MathFormula tex="x_1 &lt; x_2 &lt; \dots &lt; x_n" />: (1) delete any
                decision node whose 0-child and 1-child point to the same node; (2) merge any two nodes with the same
                variable and identical `(low, high)` child pointers in a global hash table.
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
                    'Unlike BMC (which builds one giant k-unrolled SAT formula `Init & T^0 & T^1 ... & ~Prop_k`), IC3 keeps a sequence of over-approximations F[0] <= F[1] <= ... <= F[k] representing states reachable in at most i steps.',
                },
                {
                  title: 'Block Bad Predecessors via 1-Step SAT Queries',
                  lines: [8, 9, 10, 11, 12],
                  tag: 'Property-Directed',
                  explanation:
                    '`block_cube(s, k)` asks a 1-step SAT query: can any state in F[k-1] transition into bad cube `s`? If NO (`unsat(F[k-1] & ~s & T & s\')`), we generalize `~s` into a minimal inductive blocking clause and add it to F[0..k]!',
                },
                {
                  title: 'Propagate Clauses Forward Across Frames',
                  lines: [14, 15, 16, 17, 18],
                  tag: 'Push',
                  explanation:
                    'For each learned clause c in F[i], check if `F[i] & T => c\'`. Whenever a clause holds one step further, push it into F[i+1], tightening future frames closer to an inductive invariant.',
                },
                {
                  title: 'Detect Fixed Point F[i] == F[i+1] (Unbounded Proof!)',
                  lines: [19, 20],
                  tag: 'Convergence',
                  explanation:
                    'The moment two adjacent frames become syntactically equal (`F[i] == F[i+1]`), F[i] satisfies `Init => F[i]`, `F[i] & T => F[i]\'`, and `F[i] => Prop`—proving safety for ALL unbounded depths!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Aaron Bradley’s 2011 <strong>IC3</strong> algorithm (refined into <strong>PDR</strong> by Een,
                Mishchenko, and Brayton later that year) revolutionized formal hardware and software verification. Notice
                why it dominates both OBDDs and plain BMC:
              </p>
              <ul>
                <li>
                  <strong>Versus OBDDs:</strong> Zero fragile global variable ordering, zero quantifier-elimination blowup.
                </li>
                <li>
                  <strong>Versus BMC:</strong> Never unrolls <MathFormula tex="k" /> copies of the transition relation in
                  memory, and terminates with a <em>complete unbounded safety proof</em> (an inductive invariant) instead
                  of stopping at depth <MathFormula tex="k" />!
                </li>
              </ul>
              <Callout kind="research" title="Relative Inductiveness Is the Secret Sauce">
                A clause <MathFormula tex="c" /> is <em>inductive relative to</em> frame <MathFormula tex="F_i" /> when{' '}
                <MathFormula tex="F_i \land c \land T \implies c'" />. Dropping unnecessary literals from a blocking
                cube via UNSAT-core queries to a black-box SAT oracle yields remarkably compact inductive invariants
                automatically (we unpack CDCL implication graphs and 1-UIP clause learning inside that oracle in Chapter 4).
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
            'Use Alloy/Kodkod for structural/policy graphs, TLC for distributed protocol design, OBDD for small control FSMs, and IC3/PDR (plus SMT in Ch 4) for unbounded safety proofs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EngineLandscapeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Distributed Protocols (AWS)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Amazon Web Services (AWS) used <strong>TLC</strong> (explicit BFS + fingerprints) on TLA+ specs of
                      Simple Storage Service (S3), DynamoDB, and Elastic Block Store (EBS)—uncovering a 35-step subtle
                      replication bug in DynamoDB before production deployment (Newcombe et al., 2015).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Alloy &amp; Cloud Security Policies</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Alloy / Kodkod</strong> models network routing, Chord/Raft topology invariants, and
                      access-control graphs in minutes, while cloud IAM analyzers (like AWS Zelkova) compile policies
                      to SAT and Satisfiability Modulo Theories (SMT, Ch 4) to reject overly permissive buckets at deploy time.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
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
                Notice how real engineering teams rarely rely on a single solver:
              </p>
              <ul>
                <li>
                  Run <strong>Alloy</strong> early on the whiteboard to catch missing edge cases in data models and
                  security graphs within seconds.
                </li>
                <li>
                  Run <strong>TLC</strong> on TLA+ state machines to inspect shortest-path distributed protocol traces.
                </li>
                <li>
                  When you need an <em>unbounded</em> proof across all execution depths (no scope cliff!), invoke{' '}
                  <strong>IC3/PDR</strong> (for bit-level/FSM safety) or <strong>SMT/Z3 inductive proofs</strong> (Chapter 4!).
                </li>
              </ul>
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
            'Test your intuition before stepping: bounded `check` misses bugs above scope k and passes vacuously on contradictory facts, while SBP prunes k! isomorphic copies and IC3/PDR proves unbounded safety.',
          visual: <AlloyScopeCheckLab />,
          notes: (
            <>
              <p>
                Walk through all 4 scenarios in the lab:
              </p>
              <ol>
                <li>
                  <strong>Scope k=3 vs k=4 Cliff:</strong> See why a 4-node split-ring bug slips right past{' '}
                  <code>check NoTwoLeaders for 3</code>.
                </li>
                <li>
                  <strong>Vacuous Fact Trap:</strong> Watch contradictory <code>fact</code> blocks produce 0 valid
                  worlds so <code>assert</code> passes falsely.
                </li>
                <li>
                  <strong>Symmetry Breaking (SBP):</strong> Toggle SBP ON vs OFF to see how lex-leader clauses keep 1
                  canonical counterexample out of 24 permutations.
                </li>
                <li>
                  <strong>Unbounded IC3/PDR:</strong> Observe how frame fixed-point convergence{' '}
                  <code>F2 == F1</code> yields an inductive invariant covering all depths—setting up Chapter 4’s
                  SMT/Z3 inductive proofs!
                </li>
              </ol>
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
              scenario="A hardware verification team needs an UNBOUNDED safety proof (`never deadlock`) on a 128-bit arithmetic pipeline. Bounded Model Checking (BMC) runs fast up to depth k=20 but cannot prove safety for depth > 20, while an OBDD engine runs out of RAM due to variable-ordering blowup."
              prompt="Which technique solves this without k-step unrolling or global BDD variable ordering—and what condition signals an unbounded safety proof?"
              options={[
                {
                  id: 'a',
                  label: 'Explicit-state BFS in TLC with 64-bit fingerprints; halts when the queue hits 1 GB',
                  detail: 'A 128-bit pipeline has > 2^128 reachable states, far beyond explicit enumeration.',
                },
                {
                  id: 'b',
                  label: 'Alloy Kodkod with `check for 20`; UNSAT proves safety for all cycle depths',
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
                In Chapter 4, we lift these SAT-based ideas beyond pure Booleans into <strong>SMT (Satisfiability Modulo Theories)</strong>{' '}
                with <strong>Z3</strong>—handling unbounded integers, bitvectors, arrays, and Hoare-logic crash-safety
                proofs for real kernels and storage engines!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
