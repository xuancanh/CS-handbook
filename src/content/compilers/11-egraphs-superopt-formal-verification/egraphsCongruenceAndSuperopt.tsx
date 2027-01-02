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

export function PhaseOrderingVsEGraphSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of destructive rewriting getting stuck in a local optimum on (a * 2) / 2 versus an E-graph preserving both a * 2 and a << 1 in one E-class to simplify to a"
    >
      <defs>
        <marker id="comp11-po-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="232"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        The Phase-Ordering Paradox vs. Non-Destructive E-Graph Rewriting on (a * 2) / 2
      </text>

      {/* Left: Destructive Pipeline */}
      <rect x="24" y="46" width="384" height="176" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="40" y="67" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Destructive Pass Pipeline (Order-Dependent)
      </text>

      <rect x="40" y="84" width="118" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="99" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">(a * 2) / 2</text>
      <text x="99" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Initial IR</text>

      <rect x="190" y="84" width="122" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="251" y="104" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">(a &lt;&lt; 1) / 2</text>
      <text x="251" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">a * 2 erased</text>

      <rect x="326" y="84" width="66" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="359" y="104" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">STUCK</text>
      <text x="359" y="120" textAnchor="middle" fontSize="7.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">2 ops</text>

      <rect x="40" y="150" width="352" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="216" y="172" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Rule (x * 2) / 2 -&gt; x cannot match (a &lt;&lt; 1) / 2
      </text>
      <text x="216" y="190" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local optimum: compiler emits a shift plus a costly division
      </text>

      <line x1="158" y1="107" x2="186" y2="107" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp11-po-arr)" />
      <line x1="312" y1="107" x2="323" y2="107" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp11-po-arr)" />

      {/* Right: E-Graph */}
      <rect x="432" y="46" width="384" height="176" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="67" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Equality Saturation (Additive E-Classes)
      </text>

      <rect x="448" y="84" width="166" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="531" y="104" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">{'c3 = { a * 2, a << 1 }'}</text>
      <text x="531" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">Both kept together</text>

      <rect x="644" y="84" width="156" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="722" y="104" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">{'c4 = { c3 / 2, a }'}</text>
      <text x="722" y="120" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">Rule 2 still matches</text>

      <rect x="448" y="150" width="352" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="624" y="172" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cost extractor selects a (0 ops, phase-order free)
      </text>
      <text x="624" y="190" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Compact graph packs many equivalent programs simultaneously
      </text>

      <line x1="614" y1="107" x2="640" y2="107" stroke="var(--text-muted)" strokeWidth="1.6" markerEnd="url(#comp11-po-arr)" />
    </svg>
  );
}

export function EGraphAnatomySvg() {
  return (
    <svg
      viewBox="0 0 840 264"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Diagram of E-graph anatomy for (a * 2) / 2 showing dashed E-class containers holding E-nodes whose child edges point to E-class containers rather than individual nodes"
    >
      <defs>
        <marker id="comp11-anat-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="comp11-anat-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="248" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        E-Graph Anatomy on (a * 2) / 2: Dashed Boxes = E-Classes, Solid Boxes = E-Nodes
      </text>

      {/* E-class c4 (root) */}
      <rect x="44" y="48" width="230" height="72" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="6 4" />
      <text x="58" y="66" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">E-class c4 (root)</text>
      <rect x="80" y="75" width="158" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="159" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">div(c3, c2)</text>

      {/* E-class c3 (with two equivalent e-nodes) */}
      <rect x="330" y="48" width="322" height="92" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" strokeDasharray="6 4" />
      <text x="346" y="66" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">E-class c3 (two equivalent E-nodes)</text>
      <rect x="348" y="78" width="136" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="416" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">mul(c1, c2)</text>
      <text x="416" y="114" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">a * 2</text>

      <rect x="500" y="78" width="136" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="568" y="100" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">shl(c1, c5)</text>
      <text x="568" y="114" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">a &lt;&lt; 1</text>

      {/* Leaf E-classes */}
      <rect x="76" y="176" width="150" height="62" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="92" y="194" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">E-class c1</text>
      <rect x="108" y="202" width="86" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="151" y="219" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">a</text>

      <rect x="330" y="176" width="150" height="62" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="346" y="194" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">E-class c2</text>
      <rect x="362" y="202" width="86" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="405" y="219" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">2</text>

      <rect x="502" y="176" width="150" height="62" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="518" y="194" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">E-class c5</text>
      <rect x="534" y="202" width="86" height="26" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="577" y="219" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">1</text>

      {/* Right legend box */}
      <rect x="676" y="48" width="140" height="190" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="746" y="70" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--purple)">Key Rule</text>
      <text x="690" y="96" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">Edges ALWAYS point</text>
      <text x="690" y="112" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">to an E-CLASS ID,</text>
      <text x="690" y="128" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">never directly to</text>
      <text x="690" y="144" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">a single E-node.</text>
      <text x="690" y="176" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">So div(c3, c2)</text>
      <text x="690" y="192" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">represents BOTH</text>
      <text x="690" y="208" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">(a*2)/2 &amp; (a&lt;&lt;1)/2</text>
      <text x="690" y="224" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--purple)">with zero copying!</text>

      {/* Edges pointing from E-nodes to E-class borders */}
      <line x1="238" y1="92" x2="326" y2="92" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp11-anat-arr-ok)" />
      <path d="M 196 109 L 196 156 L 368 156 L 368 172" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#comp11-anat-arr)" />
      <path d="M 380 122 L 380 150 L 151 150 L 151 172" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#comp11-anat-arr)" />
      <line x1="422" y1="122" x2="422" y2="172" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#comp11-anat-arr)" />
      <path d="M 544 122 L 544 162 L 190 162 L 190 172" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#comp11-anat-arr)" />
      <line x1="577" y1="122" x2="577" y2="172" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#comp11-anat-arr)" />
    </svg>
  );
}

export function UnionFindHashconsSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing Union-Find canonicalization redirecting c4 to c1 so two parent E-nodes g(c4) and g(c1) collide in the hashcons table and trigger a congruence merge"
    >
      <defs>
        <marker id="comp11-uf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
        <marker id="comp11-uf-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="824" height="216" rx="12" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Union-Find + Hashcons Repair: Why Merging c4 into c1 Propagates to Parent g(...)
      </text>

      {/* Step 1 */}
      <rect x="24" y="48" width="242" height="158" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="145" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">1. Union-Find Merge</text>
      <rect x="40" y="86" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="145" y="108" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">union(c4, c1)</text>
      <rect x="40" y="136" width="210" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="145" y="158" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">parent[c4] = c1</text>
      <text x="145" y="176" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--accent)">find(c4) now returns c1</text>

      {/* Step 2 */}
      <rect x="299" y="48" width="242" height="158" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="420" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">2. Canonicalize Parents</text>
      <rect x="315" y="86" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="420" y="108" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">c6: g(c4)  |  c7: g(c1)</text>
      <rect x="315" y="136" width="210" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="420" y="158" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">Rewrite child IDs via find():</text>
      <text x="420" y="176" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">BOTH become g(c1)!</text>

      {/* Step 3 */}
      <rect x="574" y="48" width="242" height="158" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="695" y="70" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">3. Hashcons Collision</text>
      <rect x="590" y="86" width="210" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="695" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">hashcons[g(c1)] == c7</text>
      <rect x="590" y="136" width="210" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="695" y="158" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Merge union(c6, c7)!</text>
      <text x="695" y="176" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">Repeat upward to fixpoint</text>

      <line x1="266" y1="127" x2="295" y2="127" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp11-uf-arr)" />
      <line x1="541" y1="127" x2="570" y2="127" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp11-uf-ok)" />
    </svg>
  );
}

export function EggExtractionDagSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Illustration of tree extraction O(E) dynamic programming versus optimal shared-DAG extraction NP-hardness when an expensive subexpression is reused twice"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="216"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        E-Graph Extraction: Why Optimal Shared-DAG Extraction is NP-Hard
      </text>

      <rect x="24" y="48" width="386" height="158" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Tree Cost (Local Greedy / Bottom-Up DP — O(|E|))
      </text>
      <text x="40" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Assumes every parent pays full cost of its children:
      </text>
      <text x="40" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'cost(f(c1, c1)) = cost(f) + 2 * cost(c1)'}
      </text>
      <text x="40" y="144" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fast &amp; exact for AST trees, but misses CSE sharing
      </text>
      <text x="40" y="164" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        when c1 can be computed once and reused!
      </text>

      <rect x="430" y="48" width="386" height="158" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="446" y="70" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        DAG Cost (With Sharing / CSE — NP-Hard!)
      </text>
      <text x="446" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        If root uses c1 twice, c1 is paid ONLY ONCE!
      </text>
      <text x="446" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        Selecting E-nodes to maximize overlap reduces from
      </text>
      <text x="446" y="138" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Minimum Set Cover (NP-hard; needs ILP / heuristics!)
      </text>
      <text x="446" y="164" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Production: bottom-up greedy + ILP (egg / extraction-gym)
      </text>
    </svg>
  );
}

export const egraphsCongruenceAndSuperoptTopic: Topic = {
  id: 'egraphs-congruence-superopt',
  number: '9.1',
  title: 'Equality Saturation (E-Graphs), Congruence Closure & Superoptimization',
  summary:
    'Solve the classic compiler phase-ordering paradox with non-destructive E-graphs and congruence closure, understand egg deferred rebuild() amortized invariant maintenance, analyze why optimal DAG extraction is NP-hard, and compare enumerative vs. stochastic superoptimization (Souper & STOKE).',
  status: 'ready',
  sections: [
    {
      id: 'phase-ordering-and-congruence-closure',
      number: '9.1.1',
      title: 'The Phase-Ordering Paradox & E-Graph Congruence Closure',
      depth: 'concept',
      summary:
        'Hand-trace the phase-ordering paradox on (a * 2) / 2, learn the zero-jargon anatomy of E-nodes, E-classes, E-graphs, hashconsing, and Union-Find canonicalization, and see how congruence closure drives Equality Saturation.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: GVN, SCCP & Peephole Optimizations)',
        'Chapter 5 (comp-08-loop-polyhedral: Operator Strength Reduction)',
      ],
      terms: [
        'Phase-Ordering Paradox',
        'E-Node, E-Class & E-Graph',
        'Hashcons & Union-Find Canonicalization',
        'Congruence Closure',
        'Equality Saturation',
      ],
      slides: [
        {
          id: 'phase-ordering-paradox',
          title: 'The Phase-Ordering Paradox in Destructive Rewriting',
          subtitle:
            'Hand-tracing (a * 2) / 2 to see why running Pass A before Pass B blocks Pass B—yet reversing them breaks a different expression',
          tag: 'Concept · Phase Ordering',
          fragments: 2,
          takeaway:
            'Destructive in-place rewrites erase earlier syntactic forms, trapping compilers in pass-order-dependent local optima; Equality Saturation keeps all equivalent forms alive simultaneously.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PhaseOrderingVsEGraphSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Phase-Ordering Paradox (Defined)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      The <strong>phase-ordering paradox</strong> happens when applying one valid
                      optimization pass first destroys the pattern needed by another pass later—yet
                      swapping their order helps <code>(a * 2) / 2</code> while breaking another
                      expression like <code>(a * 2) + (a &lt;&lt; 1)</code> (which needs Strength
                      Reduction first to reveal a common subexpression!). LLVM runs{' '}
                      <code>InstCombine</code> up to 8 times inside <code>-O3</code> just to cope
                      with this tension.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Equality Saturation: Add, Never Delete
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Equality saturation</strong> breaks the deadlock by separating{' '}
                      <em>discovery</em> from <em>selection</em>. Instead of overwriting{' '}
                      <code>a * 2</code>, the optimizer adds <code>a &lt;&lt; 1</code> alongside it
                      inside a shared equivalence group called an <strong>E-class</strong> inside an{' '}
                      <strong>E-graph</strong>. Both patterns stay visible for downstream rules, and
                      one final extraction step chooses the cheapest equivalent program globally.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the left half of the diagram line by line on <code>(a * 2) / 2</code>. Suppose
                the compiler has two completely sound rewrite rules: Rule 1 (Strength Reduction) says{' '}
                <code>x * 2 → x &lt;&lt; 1</code> because a bit-shift is cheaper than a multiply on
                many CPUs; Rule 2 (Algebraic Cancellation) says <code>(x * 2) / 2 → x</code> (assuming
                no overflow). If Strength Reduction executes first, it <em>mutates the IR in place</em>:
                <code>(a * 2) / 2</code> becomes <code>(a &lt;&lt; 1) / 2</code>, and the{' '}
                <code>a * 2</code> syntax vanishes forever. When Rule 2 runs next, it looks for a
                multiplication inside a division, misses, and the compiler gets stuck emitting a shift
                plus a slow division instruction!
              </p>
              <p>
                Now ask the natural follow-up: why not just always run Algebraic Cancellation before
                Strength Reduction? Because another snippet in the same function—such as{' '}
                <code>(a * 2) + (a &lt;&lt; 1)</code>—needs Strength Reduction first to turn both
                sides into <code>a &lt;&lt; 1</code> so Common Subexpression Elimination (CSE) can
                compute it once! No single linear pass order wins everywhere. Look at the right half
                of the diagram: Equality Saturation (Tate et al., 2009) keeps <em>both</em>{' '}
                <code>a * 2</code> and <code>a &lt;&lt; 1</code> alive inside one shared group{' '}
                <code>c3</code>, so Rule 2 still matches and adds <code>a</code> into root group{' '}
                <code>c4</code>. The next slide unpacks the exact building blocks inside that box.
              </p>
            </>
          ),
          references: [
            {
              label: 'Equality Saturation: A New Approach to Optimization',
              authors: 'Tate, R., Stepp, M., Tatlock, Z. & Lerner, S.',
              venue: 'ACM POPL, pp. 264–276',
              year: 2009,
              note: 'Pioneered E-graph equality saturation as a phase-order-free compiler optimizer.',
            },
          ],
          terms: ['Phase-Ordering Paradox', 'Equality Saturation'],
        },
        {
          id: 'egraph-core-vocabulary',
          title: 'First Principles: E-Node, E-Class, E-Graph, Hashcons & Union-Find',
          subtitle:
            'Zero-jargon definitions of the five building blocks—illustrated directly on (a * 2) / 2 before any formal invariants',
          tag: 'Concept · Core Vocabulary',
          fragments: 2,
          takeaway:
            'An E-node is an operator whose children are E-class IDs (never raw subtrees); an E-class groups equivalent E-nodes; hashcons deduplicates nodes; Union-Find tracks which E-classes have merged.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EGraphAnatomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. E-Node, E-Class &amp; E-Graph</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>E-node:</strong> One operator applied to E-class IDs—such as{' '}
                      <code>mul(c1, c2)</code> or leaf <code>a</code>.<br />
                      • <strong>E-class:</strong> A dashed container holding a set of E-nodes proven
                      semantically equivalent—such as <code>c3 = {'{mul(c1, c2), shl(c1, c5)}'}</code>.<br />
                      • <strong>E-graph:</strong> The whole collection of E-classes connected by
                      child pointers, representing a family of equivalent programs compactly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Hashcons &amp; Union-Find (Canonicalization)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Hashcons:</strong> A deduplicating hash table mapping each canonical
                      E-node (like <code>mul(c1, c2)</code>) to its owning E-class ID so identical
                      expressions are never stored twice.<br />
                      • <strong>Union-Find (Canonicalization):</strong> A disjoint-set structure that
                      merges E-class IDs when two expressions are declared equal; calling{' '}
                      <code>find(id)</code> always returns the single official representative ID for
                      that merged class.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause on the diagram above—this single picture explains 80% of how every E-graph
                engine works. In a normal Abstract Syntax Tree (AST), the node <code>div</code>{' '}
                points directly to one concrete child node <code>mul</code>. In an E-graph, every
                solid box is an <strong>E-node</strong>, and every dashed box is an{' '}
                <strong>E-class</strong> (short for equivalence class). Notice where the arrows go:
                <code>div(c3, c2)</code> does <em>not</em> point directly to <code>mul(c1, c2)</code>;
                it points to the entire dashed box <code>c3</code>!
              </p>
              <p>
                That single indirection is pure magic. The moment we place <code>shl(c1, c5)</code>{' '}
                inside <code>c3</code>, the parent node <code>div(c3, c2)</code> automatically
                represents <em>both</em> <code>(a * 2) / 2</code> and <code>(a &lt;&lt; 1) / 2</code>{' '}
                without copying <code>div</code> at all. On the bottom row, the two helper data
                structures keep this graph tidy: the <strong>hashcons</strong> table prevents creating
                duplicate E-nodes (just like Global Value Numbering deduplicates identical expressions
                in Chapter 4), and <strong>Union-Find</strong> records merged IDs so that once two
                E-classes become equal, every lookup maps both old IDs to one canonical leader ID.
              </p>
            </>
          ),
          terms: ['E-Node, E-Class & E-Graph', 'Hashcons & Union-Find Canonicalization'],
        },
        {
          id: 'egraph-invariants-congruence-closure',
          title: 'Tracing Congruence Closure & the Two Core E-Graph Invariants',
          subtitle:
            'Walking (a * 2) / 2 step-by-step from initial insertion to a saturated root class containing a',
          tag: 'Concept · Congruence Closure',
          fragments: 2,
          takeaway:
            'Congruence closure guarantees that whenever x ≡ y, every enclosing operator satisfies f(x) ≡ f(y)—letting a single rewrite cascade across all parent contexts automatically.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Tracing E-Classes & Congruence Closure on (a * 2) / 2"
                columns={['E-Class / Invariant', 'Contents / Union-Find State', 'Step Effect']}
                steps={[
                  {
                    label: 'Init E-Graph',
                    summary: 'Insert bottom-up via hashcons: each leaf and operator starts in its own singleton E-class.',
                    status: 'normal',
                    state: {
                      c1: '{ a }',
                      c2: '{ 2 }',
                      c3: '{ mul(c1, c2) }',
                      c4: '{ div(c3, c2) }',
                      Congruence: 'Every E-node child is a canonical E-class ID',
                    },
                  },
                  {
                    label: 'Add a << 1 & Union',
                    summary: 'Rule x * 2 => x << 1 inserts c5 = { 1 }, shl(c1, c5), and unions it with c3.',
                    status: 'normal',
                    state: {
                      c1: '{ a }',
                      c2: '{ 2 }  |  c5: { 1 }',
                      c3: '{ mul(c1, c2), shl(c1, c5) }',
                      c4: '{ div(c3, c2) }',
                      Congruence: 'c4 automatically covers both (a * 2) / 2 and (a << 1) / 2',
                    },
                  },
                  {
                    label: 'Apply (x * 2) / 2 => x',
                    summary: 'Rule matches div(mul(c1, c2), c2) in c4 and calls union(c4, c1).',
                    status: 'ok',
                    state: {
                      'c1 (= c4)': '{ a, div(c3, c2) }',
                      c2: '{ 2 }  |  c5: { 1 }',
                      c3: '{ mul(c1, c2), shl(c1, c5) }',
                      'Parent Congruence': 'Any parent g(c4) and g(c1) share canonical child ID -> merged',
                      Congruence: 'Saturated! Root class contains a (cost = 1).',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Two Formal E-Graph Invariants</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      • <strong>Hashcons Invariant:</strong> No two identical canonical E-nodes exist
                      in different E-classes—an operator applied to canonical IDs{' '}
                      <code>op(c_i, c_j)</code> maps to exactly one E-class.<br />
                      • <strong>Congruence Invariant:</strong> If <code>c_a ≡ c_b</code>, then{' '}
                      <code>f(c_a)</code> and <code>f(c_b)</code> MUST reside in the same E-class.
                      Enforcing this everywhere is called <strong>congruence closure</strong>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Congruence Multiplies Rewrites Compactly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If an expression has 10 subtrees and each subtree has 2 equivalent forms, a
                      flat list of ASTs needs <span className="mono">2¹⁰ = 1,024</span> trees. An
                      E-graph stores the Cartesian product inside just 10 E-classes—packing millions
                      of equivalent expressions into kilobytes of RAM. (Watch out for cycles: rules
                      like <code>x ≡ x + 0</code> create self-loops, so extraction must avoid them!)
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Click through all three steps of the state trace carefully. In Step 1, we insert{' '}
                <code>(a * 2) / 2</code> bottom-up: leaves <code>a</code> and <code>2</code> get
                singleton classes <code>c1</code> and <code>c2</code>; then <code>mul(c1, c2)</code>{' '}
                gets <code>c3</code>; finally <code>div(c3, c2)</code> gets <code>c4</code>. In
                Step 2, Strength Reduction fires on <code>mul(c1, c2)</code> inside <code>c3</code>:
                we add <code>1</code> (new class <code>c5</code>), add <code>shl(c1, c5)</code>, and
                union it with <code>c3</code>. Notice that <code>c4</code> was not even touched, yet
                it now represents both <code>(a * 2) / 2</code> and <code>(a &lt;&lt; 1) / 2</code>!
              </p>
              <p>
                In Step 3, Algebraic Cancellation inspects <code>div(c3, c2)</code>, checks inside{' '}
                <code>c3</code>, <em>still finds</em> <code>mul(c1, c2)</code>, and unions root class{' '}
                <code>c4</code> with leaf class <code>c1</code>. That last line in Step 3 captures{' '}
                <strong>congruence closure</strong>: if some larger expression outside this snippet
                computed <code>g((a * 2) / 2)</code> and another computed <code>g(a)</code>, merging{' '}
                <code>c4</code> and <code>c1</code> automatically forces <code>g(c4)</code> and{' '}
                <code>g(c1)</code> to merge too! Be aware of one subtlety learners often miss: E-graphs
                are allowed to contain <em>cycles</em>—adding <code>x ≡ x + 0</code> places{' '}
                <code>add(c1, c_zero)</code> inside <code>c1</code> itself—which is why extractors
                must guard against infinite paths.
              </p>
            </>
          ),
          terms: ['Congruence Closure'],
        },
        {
          id: 'union-find-canonicalization-trace',
          title: 'How Union-Find & Hashcons Maintain Congruence Automatically',
          subtitle:
            'Following parent pointers and hashcons collisions upward whenever two E-classes merge',
          tag: 'Concept · Canonicalization Mechanics',
          fragments: 2,
          takeaway:
            'Merging two E-classes redirects one ID to the other in Union-Find, which can make two parent E-nodes identical after canonicalization—triggering cascading congruence merges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <UnionFindHashconsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Canonicalizing an E-Node with find()</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Union-Find keeps a tiny parent array mapping each E-class ID to its leader (or
                      to itself if it is the root). With path compression and union-by-rank, calling{' '}
                      <code>find(id)</code> runs in nearly <code>O(1)</code> amortized time. An
                      E-node <code>g(c4)</code> is <strong>canonical</strong> only after every child
                      ID is replaced by <code>find(child)</code>—turning <code>g(c4)</code> into{' '}
                      <code>g(c1)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Immediate Repair Motivates Deferred Rebuild
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose <code>g(c4)</code> lived in <code>c6</code> and <code>g(c1)</code>{' '}
                      lived in <code>c7</code>. Merging <code>c4</code> into <code>c1</code> makes
                      both canonicalize to <code>g(c1)</code>, colliding in the hashcons table and
                      forcing <code>union(c6, c7)</code>—which can collide <em>their</em> parents
                      too! Doing this repair after every single union wastes work; Section 9.1.2
                      shows how <code>egg</code> batches all repairs into one fast pass.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Many explanations treat congruence closure as magic, so this slide shows the exact
                three-step mechanical loop underneath. Start on the left: when a rewrite calls{' '}
                <code>union(c4, c1)</code>, the Union-Find array records{' '}
                <code>parent[c4] = c1</code>. Now <code>c4</code> and <code>c1</code> represent the
                same equivalence class, and <code>c1</code> is the canonical representative.
                Immediately afterward, notice the stale entries sitting in the graph: some parent
                E-class <code>c6</code> still holds the E-node <code>g(c4)</code>, while another
                parent E-class <code>c7</code> holds <code>g(c1)</code>.
              </p>
              <p>
                Move to the middle box: canonicalizing every child ID through <code>find()</code>{' '}
                rewrites <code>g(c4)</code> into <code>g(c1)</code>. Move to the right box: when we
                re-insert that canonicalized node into the <strong>hashcons</strong> table, we
                discover a collision—<code>hashcons[g(c1)]</code> already points to <code>c7</code>!
                That collision is literally the proof that <code>c6</code> and <code>c7</code> must
                be congruent, so the algorithm calls <code>union(c6, c7)</code> and repeats upward
                until no collisions remain. Because cascading merges can happen repeatedly inside
                one rewrite batch, modern engines defer this repair pass instead of running it after
                every single union—which leads straight into <code>egg</code> in Section 9.1.2.
              </p>
            </>
          ),
          terms: ['Hashcons & Union-Find Canonicalization', 'Congruence Closure'],
        },
        {
          id: 'check-ch9-1-1',
          title: 'Diagnostic Check: Phase Ordering & E-Graph Congruence Invariants',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'E-graphs represent exponentially many equivalent expressions compactly because E-nodes point to E-class IDs rather than concrete AST children.',
          visual: (
            <CheckQuestion
              scenario="A middle-end pass sees y = (a * 4) >> 2. If Strength Reduction destructively converts a * 4 to a << 2, a later pass expecting (x * 4) >> 2 fails to simplify it to a. An engineer replaces the destructive pass with an E-graph."
              prompt="How does the E-graph allow BOTH a * 4 and a << 2 to participate in later pattern matches without exponential memory copying?"
              options={[
                {
                  id: 'a',
                  label: 'It clones the entire function CFG for every rewrite rule and runs all permutations in parallel',
                  detail: 'Each rule receives a separate private AST copy.',
                },
                {
                  id: 'b',
                  label: 'It unions mul(c_a, c_4) and shl(c_a, c_2) into one shared E-class c3; parent shr(c3, c_2) points to c3, exposing both forms in O(1)',
                  detail: 'E-nodes store E-class IDs as children, so parent nodes implicitly cover every member of c3.',
                },
                {
                  id: 'c',
                  label: 'It deletes mul immediately and rewrites every rule pattern dynamically at compile time',
                  detail: 'E-graphs run destructive mutation while auto-translating rule LHS patterns.',
                },
                {
                  id: 'd',
                  label: 'It runs an SMT solver before a * 4 to guess which pass should execute first',
                  detail: 'Phase ordering is resolved by choosing one fixed pass permutation upfront.',
                },
              ]}
              correctId="b"
              explanation="In an E-graph, E-nodes reference E-class IDs instead of concrete child trees. Unioning mul(c_a, c_4) and shl(c_a, c_2) into c3 lets the single parent node shr(c3, c_2) match both (a * 4) >> 2 and (a << 2) >> 2 without duplicating parent subtrees."
            />
          ),
          notes: (
            <p>
              Option B captures the structural heart of E-graphs: child pointers target E-class IDs,
              so adding <code>shl(c_a, c_2)</code> into <code>c3</code> exposes both forms to{' '}
              <code>shr(c3, c_2)</code> in constant extra E-node space. Notice why the other choices
              fail: Option A explodes exponentially in memory (cloning CFGs per rule permutation);
              Option C is still destructive and cannot salvage arbitrary cross-rule interactions; and
              Option D does not fix the paradox because no single pass order wins across all
              subexpressions. Next, Section 9.1.2 shows how <code>egg</code> speeds up congruence
              repair with deferred <code>rebuild()</code>, why extraction becomes NP-hard when
              subexpressions are shared, and how superoptimizers discover rules automatically.
            </p>
          ),
        },
      ],
    },
    {
      id: 'egg-rebuild-extraction-and-superopt',
      number: '9.1.2',
      title: 'Equality Saturation (egg), Extraction NP-Hardness & Superoptimization',
      depth: 'mechanism',
      summary:
        'Trace egg three-phase loop (E-Matching -> Apply -> Amortized Rebuild), prove why optimal shared-DAG extraction is NP-hard, and contrast enumerative CEGIS superoptimization (Souper) with MCMC stochastic search (STOKE).',
      prerequisites: ['Section 9.1.1 (Phase-Ordering Paradox & Congruence Closure)'],
      terms: [
        'Equality Saturation (egg)',
        'E-Matching & Deferred Rebuild',
        'DAG Extraction NP-Hardness (ILP)',
        'Superoptimization (Souper & STOKE)',
      ],
      slides: [
        {
          id: 'egg-match-apply-rebuild',
          title: 'Inside egg: E-Matching, Deferred rebuild() & Amortized Congruence',
          subtitle:
            'Why maintaining congruence eagerly on every union() is slow—and how batching rebuild() gives 10–100x faster saturation',
          tag: 'Mechanism · egg Engine',
          fragments: 2,
          takeaway:
            'The egg loop separates read-only E-matching (Match), batched unioning (Apply), and amortized congruence repair (Rebuild)—deferring hashcons re-canonicalization to once per iteration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="The egg Equality Saturation Iteration & Congruence Invariant"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Read-Only E-Matching (Pattern Search Over E-Classes)',
                    tex: '\\text{Matches} = \\{(p, \\sigma) \\mid \\text{LHS}_p[\\sigma] \\in \\text{E-Graph}\\}',
                    note: 'E-matching searches the read-only E-graph for substitutions sigma matching each rule left-hand side (LHS), without mutating classes mid-pass.',
                  },
                  {
                    label: '2. Batch Apply (Add RHS + Union E-Classes)',
                    tex: '\\forall (p, \\sigma): \\; \\text{union}(\\sigma(\\text{root}), \\; \\text{add}(\\text{RHS}_p[\\sigma])), \\quad \\text{worklist} \\leftarrow \\text{dirty classes}',
                    note: 'Unions may temporarily break the hashcons invariant when two parent E-nodes become congruent.',
                  },
                  {
                    label: '3. Deferred Rebuild (Canonicalize + Propagate Parents)',
                    tex: '\\text{while dirty } \\neq \\emptyset: \\; \\text{canonicalize}(n), \\; \\text{if hashcons}[n] \\neq \\bot \\implies \\text{union}(c_1, c_2)',
                    note: 'Re-hashes only parents of merged classes upward until both hashcons and congruence invariants hold again.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. E-Matching &amp; Deferred rebuild()</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>E-matching</strong> generalizes tree pattern matching to E-graphs,
                      returning every variable binding that matches a rule inside any combination
                      of E-class members. If 10,000 matches fire in one round, repairing parent
                      hashcons tables eagerly on every <code>union()</code> re-hashes the same
                      parents over and over. <strong>egg</strong> pushes merged IDs into a
                      deduplicated dirty worklist and repairs them once per round in{' '}
                      <strong>deferred rebuild()</strong>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. E-Class Analyses (Lattice Metadata Inside E-Graphs)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>egg</strong> attaches an abstract-interpretation lattice value (for
                      example, known constant, known zero/one bits, or integer interval) directly to
                      each E-class. Whenever two classes union, their metadata combines via{' '}
                      <code>join(d1, d2)</code>—so constant folding and range analysis run
                      automatically inside the E-graph without a separate pass!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the three-phase derivation above one beat at a time. Notice the clean
                contract separating read from write: Phase 1 (<strong>E-matching</strong>) treats the
                E-graph as completely read-only and collects every matching pair{' '}
                <code>(rule, substitution)</code>. Because nothing mutates during search, matches
                cannot invalidate each other mid-scan, and rule order inside a round stops mattering.
                Phase 2 (<strong>Apply</strong>) inserts every right-hand side and executes all{' '}
                <code>union()</code> calls in a batch, deliberately letting the hashcons and
                congruence invariants stay temporarily broken while recording affected class IDs in a
                deduplicated dirty worklist.
              </p>
              <p>
                Phase 3 (<strong>deferred rebuild()</strong>) restores both invariants in one
                amortized sweep—re-canonicalizing only the parents of classes that actually merged,
                which yields 10x to 100x speedups over eager congruence closure (Willsey et al., POPL
                2021). Modern <code>egg</code> also upgrades Phase 1 with{' '}
                <em>relational E-matching</em>: instead of naive recursive backtracking, it compiles
                multi-variable patterns like <code>(a + b) * (a - b)</code> into worst-case optimal
                relational joins over the E-graph tables. Finally, note how E-class analyses fold
                constants seamlessly: if <code>c1</code> learns it equals <code>4</code> and{' '}
                <code>c2</code> learns it equals <code>2</code>, their parent E-class can immediately
                spawn the constant <code>6</code> via its lattice metadata.
              </p>
            </>
          ),
          references: [
            {
              label: 'egg: Fast and Extensible Equality Saturation',
              authors: 'Willsey, M. et al.',
              venue: 'ACM POPL, Article 23',
              year: 2021,
              note: 'Introduces amortized deferred rebuild(), e-class analyses, and fast extensible equality saturation.',
            },
          ],
          terms: ['Equality Saturation (egg)', 'E-Matching & Deferred Rebuild'],
        },
        {
          id: 'extraction-np-hardness',
          title: 'E-Graph Extraction & Why Optimal Shared-DAG Extraction is NP-Hard',
          subtitle:
            'Moving from a cyclic equivalence universe back to one concrete minimum-cost IR program',
          tag: 'Mechanism · Cost Extraction',
          fragments: 2,
          takeaway:
            'Tree extraction runs in O(|E|) bottom-up, ignoring common subexpression sharing; optimal DAG extraction with shared subexpressions reduces from Minimum Set Cover and is NP-hard.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EggExtractionDagSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Greedy Tree Extraction (O(|E| log |E|))</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Initialize <code>best_cost[c] = ∞</code> for every E-class and relax edges
                      bottom-up (like Dijkstra/Bellman-Ford): once all children of an E-node{' '}
                      <code>n</code> have finite cost, update{' '}
                      <code>best[c] = min(best[c], w(n) + Σ best[child])</code>. Fast, always
                      acyclic, and exact for pure tree size—but it assumes every parent pays for
                      each child separately!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Shared-DAG Extraction &amp; ILP (Integer Linear Programming)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Real SSA IR is a <strong>DAG</strong>: computing an expensive subexpression{' '}
                      <code>c1</code> once and reusing it twice costs <code>1 × cost(c1)</code>,
                      not <code>2 ×</code>. Choosing E-nodes to maximize overlap reduces from
                      Minimum Set Cover (<strong>NP-hard</strong>). Production extractors encode
                      choices as 0/1 <strong>ILP (Integer Linear Programming)</strong> variables with
                      cycle-breaking level constraints, or run fast greedy/annealing heuristics (
                      <code>extraction-gym</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="Saturation Blowup & Resource Caps">
                Associativity <code>(a + b) + c == a + (b + c)</code> and distributivity{' '}
                <code>a * (b + c) == a * b + a * c</code> generate <strong>Catalan-exponential</strong>{' '}
                numbers of E-nodes! Production E-graph optimizers enforce strict node and iteration
                caps (for example, 10,000 nodes or 30 iterations) or use acyclic E-graphs (Section
                9.2.2).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Once equality saturation stops, the E-graph contains thousands of equivalent programs
                all sitting inside the root E-class—including terrible bloated ones and cyclic
                self-loops like <code>x + 0</code>. <strong>Extraction</strong> chooses exactly one
                concrete, acyclic program from the root class minimizing a cost model (AST size,
                instruction latency, or code bytes). The left box in the SVG shows why{' '}
                <em>tree extraction</em> is fast: because it charges every parent independently for
                its children, the best choice for child class <code>c1</code> never depends on what
                other branches picked—classic optimal substructure that solves cleanly bottom-up.
              </p>
              <p>
                The right box exposes why real compilers cannot stop there. In Static Single
                Assignment (SSA) IR, a value computed once can be reused in ten places for free. If
                the root needs both <code>f(c1)</code> and <code>g(c1)</code>, paying for a shared{' '}
                <code>c1</code> once beats picking two superficially cheaper unshared alternatives.
                That global sharing interaction destroys optimal substructure and reduces directly
                from Minimum Set Cover (NP-hard). When solving extraction exactly with{' '}
                <strong>Integer Linear Programming (ILP)</strong>, how do you stop the solver from
                cheating with a zero-cost cycle like <code>c1 = add(c1, 0)</code>? You attach an
                integer level variable <code>L[c]</code> to each class and enforce{' '}
                <code>L[parent] &gt; L[child]</code> for every selected active edge, forcing a valid
                topological DAG!
              </p>
            </>
          ),
          terms: ['DAG Extraction NP-Hardness (ILP)'],
        },
        {
          id: 'superoptimization-souper-stoke',
          title: 'Enumerative & Stochastic Superoptimization (Souper & STOKE)',
          subtitle:
            'Discovering branchless bit-twiddling and LLVM peepholes automatically beyond human-authored rewrite rules',
          tag: 'Mechanism · Superoptimization',
          fragments: 0,
          takeaway:
            'Superoptimizers search short instruction sequences for faster semantically equivalent code: Souper uses enumerative CEGIS + Z3 SMT bitvectors over LLVM IR, while STOKE uses MCMC stochastic search over x86-64.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Classic Superoptimization Discovery: Branchless Bit-Twiddling & LLVM Peepholes"
                filename="superopt_examples.c"
                language="c"
                code={`// 1. Original branchy / multi-op sequence:
int32_t abs_branch(int32_t x) {
  return (x < 0) ? -x : x;       // Branch misprediction risk!
}

// 2. Superoptimizer (STOKE / Hacker's Delight) discovered sequence:
int32_t abs_branchless(int32_t x) {
  int32_t mask = x >> 31;        // Arithmetic shift: 0 or -1 (0xFFFFFFFF)
  return (x ^ mask) - mask;      // 3 ALU ops, 0 branches!
}

// 3. Souper LLVM IR discovery (synthesized + Z3 CEGIS verified):
//    (x & y) + (x | y)  ==>  x + y   (for all 2^64 pairs of 64-bit ints!)`}
                steps={[
                  {
                    title: 'Branchy Target Spec',
                    lines: [2, 3, 4],
                    tag: 'Spec S(x)',
                    explanation:
                      'Superoptimization takes an existing instruction sequence S(x) as the ground-truth semantic specification and searches for a strictly cheaper equivalent.',
                  },
                  {
                    title: 'STOKE MCMC Assembly Search',
                    lines: [7, 8, 9, 10],
                    tag: 'STOKE (MCMC)',
                    explanation:
                      'STOKE randomly mutates opcodes and registers via Markov Chain Monte Carlo (MCMC), scoring candidates by fast test-vector correctness plus latency, then invokes an SMT solver (Z3) to prove exact equivalence.',
                  },
                  {
                    title: 'Souper CEGIS Synthesis',
                    lines: [12, 13],
                    tag: 'Souper (CEGIS)',
                    explanation:
                      'Souper enumerates small LLVM dataflow DAGs using Counterexample-Guided Inductive Synthesis (CEGIS) backed by Z3 bitvector theory to harvest verified peephole rules for InstCombine.',
                  },
                ]}
              />
              <MetricChart
                title="Superoptimizer Search Regimes"
                defaultScale="log"
                items={[
                  {
                    label: 'Enumerative CEGIS (Souper / Rosette)',
                    sublabel: 'Complete up to ~4–6 instructions; synthesizes verified LLVM IR rules offline',
                    value: 5,
                    displayValue: '4–6 ops (complete)',
                    tone: 'accent',
                  },
                  {
                    label: 'Stochastic MCMC (STOKE)',
                    sublabel: 'Explores 10–30 x86-64 instructions using test cases + SMT equivalence check',
                    value: 25,
                    displayValue: '10–30 ops (probabilistic)',
                    tone: 'ok',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Equality saturation can only combine rewrite rules that a human already wrote down.{' '}
                <strong>Superoptimization</strong> asks a bolder question: given a short code
                sequence <code>S(x)</code>, can we search the space of machine instructions to{' '}
                <em>discover</em> a faster equivalent sequence automatically? Walk through the code
                listing: lines 2–4 compute absolute value with a conditional branch that risks a
                pipeline misprediction on unpredictable inputs. Lines 7–10 show the classic
                branchless trick—an arithmetic right shift builds an all-zeros or all-ones mask,
                then XOR and subtract negate <code>x</code> with zero branches. (Watch out in C: for{' '}
                <code>INT32_MIN</code>, signed negation overflows, so real superoptimizers verify
                exact two&apos;s-complement bitvector behavior!)
              </p>
              <p>
                The chart compares the two dominant search strategies. <strong>Souper</strong> uses{' '}
                <em>enumerative</em> Counterexample-Guided Inductive Synthesis (CEGIS): it tries
                candidates from smallest to largest, asks an <strong>SMT solver</strong> (Z3, using{' '}
                <em>bitvector theory</em> to model exact fixed-width wraparound and shifts) for a
                failing input, discards candidates that fail that input, and repeats until Z3 proves
                equivalence for all inputs. <strong>STOKE</strong> handles longer x86-64 blocks
                (10–30 instructions, far too large to enumerate) using <em>stochastic</em> Markov
                Chain Monte Carlo (MCMC) random mutations steered by concrete test vectors, calling
                Z3 only on winning candidates. Because SMT solving takes milliseconds to minutes,
                both tools usually run <strong>offline</strong> to mine verified peephole rules for
                LLVM&apos;s <code>InstCombine</code> rather than inside a developer&apos;s debug
                build.
              </p>
            </>
          ),
          references: [
            {
              label: 'Stochastic Superoptimization',
              authors: 'Schkufza, E., Sharma, R. & Aiken, A.',
              venue: 'ACM ASPLOS, pp. 305–316',
              year: 2013,
              note: 'Introduces STOKE MCMC stochastic search + SMT verification for x86-64 loops.',
            },
            {
              label: 'A Synthesizing Superoptimizer for LLVM (Souper)',
              authors: 'Sasnauskas, R. et al.',
              venue: 'arXiv:1711.04422',
              year: 2017,
              note: 'Uses CEGIS + Z3 bitvectors to mine verified LLVM IR peephole optimizations.',
            },
          ],
          terms: ['Superoptimization (Souper & STOKE)'],
        },
        {
          id: 'check-ch9-1-2',
          title: 'Diagnostic Check: egg Rebuild, Extraction NP-Hardness & Superoptimization',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'egg batches congruence closure in deferred rebuild() passes; tree extraction is O(|E|) whereas shared-DAG extraction is NP-hard.',
          visual: (
            <CheckQuestion
              scenario="An E-graph saturates an arithmetic kernel where an expensive subexpression sqrt(a*a + b*b) appears in two sibling branches of the root expression. A simple bottom-up tree extractor picks an alternative expansion instead of reusing sqrt(...)."
              prompt="Why did the tree extractor miss the shared reuse, and why can't a general O(|E|) DP solver guarantee optimal shared-DAG extraction?"
              options={[
                {
                  id: 'a',
                  label: 'Because egg deletes shared E-nodes during rebuild() to eliminate cycles',
                  detail: 'rebuild() removes any E-class referenced by more than one parent.',
                },
                {
                  id: 'b',
                  label: 'Because Souper CEGIS disables DAG sharing when bitvectors exceed 32 bits',
                  detail: 'Superoptimizers convert all DAGs into expanded AST trees.',
                },
                {
                  id: 'c',
                  label: 'Because tree extraction double-counts shared children instead of amortizing one evaluation; optimal shared-DAG extraction reduces from Set Cover and is NP-hard',
                  detail: 'Choosing E-nodes to maximize subexpression overlap across multiple parents is NP-hard, requiring ILP or heuristics.',
                },
                {
                  id: 'd',
                  label: 'Because E-matching cannot match expressions with common subexpressions',
                  detail: 'E-graphs forbid two parents from pointing to the same child E-class.',
                },
              ]}
              correctId="c"
              explanation="Bottom-up tree extractors score each E-node by summing its children costs independently—double-counting shared subexpressions. Optimal DAG extraction must track which E-classes are already paid for across the whole selected subgraph (reducing from Minimum Set Cover, which is NP-hard), so production tools use ILP or greedy/annealing DAG heuristics."
            />
          ),
          notes: (
            <p>
              Option C pinpoints the exact algorithmic break: tree cost models sum child costs
              separately, so <code>sqrt(a*a + b*b)</code> gets billed twice instead of once. Any
              exact solver that accounts for shared nodes across arbitrary branches must solve a
              global set-coverage problem (NP-hard), which is why production tools turn to ILP
              solvers or fast DAG heuristics. The other choices invert how E-graphs work: Option A
              is false because <code>rebuild()</code> preserves shared references (it only merges
              congruent classes); Option B confuses offline synthesis with extraction; and Option D
              is false because multiple parents sharing one E-class is the entire reason E-graphs
              stay compact. Topic 9.2 now tackles the next crucial question: how do we{' '}
              <em>prove</em> that a rewrite rule or compiler pass is actually semantically sound?
            </p>
          ),
        },
      ],
    },
  ],
};
