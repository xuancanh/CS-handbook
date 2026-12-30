import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';

export function IntraproceduralWallSvg() {
  return (
    <svg
      viewBox="0 0 840 248"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing intraprocedural SSA optimization stalling at an opaque call barrier while interprocedural points-to and ModRef summaries propagate constants across functions"
    >
      <defs>
        <marker
          id="comp09-wall-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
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
        Why Intraprocedural SSA Stalls at Call Sites &amp; Heap Pointers
      </text>

      {/* Left: Intraprocedural Barrier */}
      <rect
        x="24"
        y="46"
        width="382"
        height="176"
        rx="10"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="1.5"
      />
      <text x="40" y="68" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Intraprocedural Only (Per-Function Tunnel Vision)
      </text>

      <rect x="40" y="82" width="154" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="117" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        x = 42; *p = x;
      </text>
      <text x="117" y="122" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Local SSA knows x=42
      </text>

      <rect x="228" y="82" width="162" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="309" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        log_metric(q);
      </text>
      <text x="309" y="122" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Opaque call barrier!
      </text>

      <line x1="194" y1="109" x2="224" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-wall-arr)" />

      <rect x="40" y="152" width="350" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="215" y="174" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        return *p;  // MUST RELOAD FROM MEMORY!
      </text>
      <text x="215" y="192" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Could q alias p? Could callee write *p? SCCP &amp; LICM stall!
      </text>

      {/* Right: Interprocedural + Points-To */}
      <rect
        x="434"
        y="46"
        width="382"
        height="176"
        rx="10"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="1.5"
      />
      <text x="450" y="68" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Whole-Program IPA + Points-To Summary
      </text>

      <rect x="450" y="82" width="160" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="530" y="104" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        pts(p) ∩ pts(q) = ∅
      </text>
      <text x="530" y="122" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Disjoint heap sets
      </text>

      <rect x="638" y="82" width="162" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="719" y="104" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ModRef(log) = read
      </text>
      <text x="719" y="122" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Callee readonly/nocap
      </text>

      <line x1="610" y1="109" x2="634" y2="109" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-wall-arr)" />

      <rect x="450" y="152" width="350" height="54" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="625" y="174" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        return 42;  // Folded across call &amp; heap!
      </text>
      <text x="625" y="192" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unlocks Constant Prop, Dead Store Elim, LICM &amp; Devirt
      </text>
    </svg>
  );
}

export function ChaRtaVtaSvg() {
  const tiers = [
    {
      name: '1. CHA (Class Hierarchy)',
      scope: 'Inheritance DAG only',
      example: 'Targets = {Circle, Square, Triangle}',
      cost: 'O(|Types|)',
      x: 24,
      w: 246,
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
    },
    {
      name: '2. RTA (Rapid Type)',
      scope: 'CHA ∩ Instantiated Types',
      example: 'Prunes Triangle (0 `new` calls)',
      cost: 'O(|Types| + |New|)',
      x: 296,
      w: 248,
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
    },
    {
      name: '3. VTA (Variable Type)',
      scope: 'Type Flow Along Assignments',
      example: 's = &c => {Circle} ONLY!',
      cost: 'O(|Vars| + |Edges|)',
      x: 570,
      w: 246,
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Call graph construction hierarchy from CHA to RTA to VTA showing progressively tighter virtual call target sets"
    >
      <defs>
        <marker
          id="comp09-cg-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="210"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Call-Graph Precision Ladder: CHA → RTA → VTA
      </text>

      {tiers.map((t, i) => (
        <g key={t.name}>
          <rect
            x={t.x}
            y={48}
            width={t.w}
            height={122}
            rx={9}
            fill={t.fill}
            stroke={t.stroke}
            strokeWidth="1.6"
          />
          <text x={t.x + t.w / 2} y={72} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
            {t.name}
          </text>
          <text x={t.x + t.w / 2} y={96} textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill={t.stroke}>
            {t.scope}
          </text>
          <text x={t.x + t.w / 2} y={122} textAnchor="middle" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {t.example}
          </text>
          <rect x={t.x + 48} y={138} width={t.w - 96} height={22} rx={6} fill="var(--bg-elevated)" stroke={t.stroke} strokeWidth="1" />
          <text x={t.x + t.w / 2} y={152.5} textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Cost: {t.cost}
          </text>
          {i < tiers.length - 1 && (
            <line
              x1={t.x + t.w}
              y1={109}
              x2={tiers[i + 1].x - 2}
              y2={109}
              stroke="var(--text-muted)"
              strokeWidth="1.8"
              markerEnd="url(#comp09-cg-arr)"
            />
          )}
        </g>
      ))}

      <text x="420" y="198" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Virtual call edges depend on points-to types, while points-to precision depends on call edges (mutual recursion!).
      </text>
    </svg>
  );
}

export function AndersenVsSteensgaardSvg() {
  return (
    <svg
      viewBox="0 0 840 244"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of Andersen directional subset inclusion O(N cubed) versus Steensgaard symmetric Union-Find unification O(N alpha(N))"
    >
      <defs>
        <marker id="comp09-as-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="comp09-as-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="228"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Points-To Constraint Graphs for: `p = &amp;a; q = &amp;b; p = q;`
      </text>

      {/* Andersen Left */}
      <rect x="24" y="44" width="386" height="176" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="40" y="65" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Andersen Inclusion: pts(q) ⊆ pts(p)  [O(N³)]
      </text>

      <rect x="44" y="84" width="110" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="99" y="104" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">p</text>
      <text x="99" y="120" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">{'pts={a, b}'}</text>

      <rect x="44" y="152" width="110" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="99" y="172" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">q</text>
      <text x="99" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--ok)">{'pts={b} ONLY'}</text>

      <rect x="268" y="84" width="118" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="327" y="110" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">loc(a)</text>

      <rect x="268" y="152" width="118" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="327" y="178" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">loc(b)</text>

      <line x1="154" y1="106" x2="264" y2="106" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp09-as-ok)" />
      <line x1="154" y1="112" x2="264" y2="168" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp09-as-ok)" />
      <line x1="154" y1="174" x2="264" y2="174" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#comp09-as-ok)" />

      {/* Steensgaard Right */}
      <rect x="430" y="44" width="386" height="176" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="446" y="65" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Steensgaard Unification: pts(p) = pts(q)  [O(N α(N))]
      </text>

      <rect x="450" y="106" width="136" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="518" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        ECR(p) ≡ ECR(q)
      </text>
      <text x="518" y="152" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        Union-Find Merged!
      </text>

      <rect x="660" y="106" width="136" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="728" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{loc(a), loc(b)}'}
      </text>
      <text x="728" y="152" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--danger)">
        *q falsely aliases a!
      </text>

      <line x1="586" y1="140" x2="656" y2="140" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#comp09-as-warn)" />
    </svg>
  );
}

export function AbstractInterpWideningSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Abstract interpretation Galois connection between concrete power set and abstract interval lattice, showing widening jumping to infinity and narrowing recovering tight loop bounds"
    >
      <defs>
        <marker id="comp09-ai-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="824"
        height="220"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--text)">
        Abstract Interpretation: Galois Connection (α, γ), Widening (∇) &amp; Narrowing (Δ)
      </text>

      {/* Left: Infinite ascending chain */}
      <rect x="24" y="48" width="236" height="162" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="142" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--danger)">
        Naive Kleene Iteration
      </text>
      <text x="142" y="92" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        i=0: [0, 0]
      </text>
      <text x="142" y="114" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        i=1: [0, 1] ⊔ [0, 0]
      </text>
      <text x="142" y="136" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        i=2: [0, 2] ...
      </text>
      <text x="142" y="162" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Height = ∞ (Diverges!)
      </text>
      <text x="142" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Without finite-height lattice
      </text>

      {/* Middle: Widening */}
      <rect x="294" y="48" width="250" height="162" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="419" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--warn)">
        1. Widening Operator (∇)
      </text>
      <text x="419" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'[0, 0] ∇ [0, 1] = [0, +∞]'}
      </text>
      <text x="419" y="120" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Unstable upper bound jumps
      </text>
      <text x="419" y="138" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        straight to +∞ in 1 step!
      </text>
      <text x="419" y="166" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Sound post-fixpoint (fast!)
      </text>
      <text x="419" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Guaranteed termination
      </text>

      {/* Right: Narrowing */}
      <rect x="578" y="48" width="238" height="162" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="697" y="69" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        2. Narrowing Operator (Δ)
      </text>
      <text x="697" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'Assume guard (i < 10)'}
      </text>
      <text x="697" y="120" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        {'[0, +∞] Δ [0, 10] = [0, 10]'}
      </text>
      <text x="697" y="144" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Recovers exact loop bound!
      </text>
      <text x="697" y="168" textAnchor="middle" fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Bounds checks eliminated!
      </text>
      <text x="697" y="188" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Descending chain refinement
      </text>

      <line x1="260" y1="128" x2="290" y2="128" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-ai-arr)" />
      <line x1="544" y1="128" x2="574" y2="128" stroke="var(--text-muted)" strokeWidth="1.8" markerEnd="url(#comp09-ai-arr)" />
    </svg>
  );
}

export const ipaPointsToAndAbstractInterpTopic: Topic = {
  id: 'ipa-points-to-abstract-interp',
  number: '6.1',
  title: 'Interprocedural Analysis, Points-To Aliasing & Abstract Interpretation',
  summary:
    'See why single-function SSA stalls across calls and heap pointers, build call graphs with CHA/RTA/VTA, compare Andersen O(N^3) inclusion vs. Steensgaard O(N alpha(N)) unification points-to lattices, bridge compiler analyses via Cousot Abstract Interpretation (lattices, Galois connections, widening/narrowing), and reason about context/field sensitivity.',
  status: 'ready',
  sections: [
    {
      id: 'intraprocedural-walls-and-call-graphs',
      number: '6.1.1',
      title: 'Why Intraprocedural SSA Stalls & Call-Graph Construction (CHA, RTA, VTA)',
      depth: 'concept',
      summary:
        'Diagnose how opaque function calls and indirect pointers halt intraprocedural SSA optimizations, then trace Class Hierarchy Analysis (CHA), Rapid Type Analysis (RTA), and Variable Type Analysis (VTA) on a concrete virtual dispatch example.',
      prerequisites: [
        'Chapter 4 (comp-02-ssa-opt: SSA IR, SCCP, GVN & MemorySSA)',
        'Chapter 5 (comp-08-loop-polyhedral: Alias Guards & Loop Dependence)',
      ],
      terms: [
        'Interprocedural Analysis (IPA)',
        'Call Graph & Indirect Dispatch',
        'Class Hierarchy Analysis (CHA)',
        'Rapid Type Analysis (RTA)',
        'Variable Type Analysis (VTA)',
      ],
      slides: [
        {
          id: 'why-intraprocedural-stalls',
          title: 'Why Intraprocedural SSA Stalls Across Calls & Heap Pointers',
          subtitle:
            'Every unknown call or pointer store acts as a dataflow barrier until Interprocedural Analysis (IPA) summarizes callees and proves alias disjointness',
          tag: 'Concept · Whole-Program Scope',
          fragments: 2,
          takeaway:
            'Single-function SSA optimizations (SCCP, GVN, DSE, LICM) stall at unknown calls and heap aliases unless IPA proves what callees read/modify (ModRef) and which pointers are disjoint.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IntraproceduralWallSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Call-Site Optimization Cliff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Chapter 4, SSA tracked scalars inside one Control-Flow Graph. The instant a
                      loop calls an external function <code>log_metric(q)</code>, local SSA must
                      assume the callee might mutate any escaped pointer or global—killing Dead
                      Store Elimination (DSE), LICM hoisting, and constant folding across the call.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. What IPA Unlocks Together
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      By analyzing the whole program&apos;s <strong>Call Graph</strong> alongside{' '}
                      <strong>Points-To Sets</strong> and callee <strong>Mod/Ref</strong> summaries
                      (<code>readonly</code>, <code>nocapture</code>), the optimizer proves{' '}
                      <code>pts(p) ∩ pts(q) = ∅</code>, keeps <code>*p</code> in a register, and
                      folds constants across translation-unit boundaries!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Consider a tiny 4-line example: <code>*p = 42; log_metric(q); return *p;</code>.
                Even if <code>log_metric</code> only reads <code>q-&gt;id</code>, an
                intraprocedural optimizer compiling the caller in isolation cannot know whether{' '}
                <code>q</code> aliases <code>p</code> or whether <code>log_metric</code> writes to
                global memory.
              </p>
              <Callout kind="invariant" title="Soundness Requires Conservative Fallbacks">
                When call targets or points-to sets are unknown, a sound compiler MUST assume the
                worst case: every reachable function could be called, and every address-taken
                variable could be read or overwritten. IPA shrinks that conservative over-approximation!
              </Callout>
            </>
          ),
          terms: ['Interprocedural Analysis (IPA)', 'Call Graph & Indirect Dispatch'],
        },
        {
          id: 'call-graph-cha-rta-vta',
          title: 'Call-Graph Construction: CHA, RTA & VTA Precision Ladder',
          subtitle:
            'Resolving virtual and indirect calls before full points-to solving—without falling into the chicken-and-egg cycle',
          tag: 'Concept · Call Graph Resolution',
          fragments: 2,
          takeaway:
            'CHA scans static class hierarchies, RTA intersects with globally instantiated classes, and VTA propagates concrete types along variable assignments to isolate singleton devirtualization targets.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <ChaRtaVtaSvg />
              <MetricChart
                title="Typical Call-Graph Edges Remaining on a 100-Class OOP Benchmark"
                defaultScale="linear"
                items={[
                  {
                    label: 'CHA (Class Hierarchy Analysis)',
                    sublabel: 'All static overrides in linked classes (includes uninstantiated dead types)',
                    value: 100,
                    displayValue: '100% edges (baseline)',
                    tone: 'warn',
                  },
                  {
                    label: 'RTA (Rapid Type Analysis)',
                    sublabel: 'Restricts CHA to types actually constructed with `new` / stack ctor',
                    value: 48,
                    displayValue: '~48% edges',
                    tone: 'accent',
                  },
                  {
                    label: 'VTA (Variable Type Analysis)',
                    sublabel: 'Tracks type-flow per pointer variable; resolves singletons',
                    value: 19,
                    displayValue: '~19% edges',
                    tone: 'ok',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. From CHA to RTA</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>CHA</strong> builds edges solely from declared types: if{' '}
                      <code>Triangle</code> inherits from <code>Shape</code>, CHA assumes{' '}
                      <code>s-&gt;area()</code> can call <code>Triangle::area</code>.{' '}
                      <strong>RTA</strong> walks reachable code and collects the global set{' '}
                      <code>I</code> of allocated types—pruning uninstantiated classes like{' '}
                      <code>Triangle</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why VTA Beats RTA on Mixed Workloads
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If another module instantiates <code>Square</code>, RTA keeps{' '}
                      <code>{'{Circle, Square}'}</code> at every <code>Shape*</code> call site.{' '}
                      <strong>VTA</strong> builds a directed type-propagation graph along variable
                      assignments (<code>s = &amp;c</code>) and merges strongly connected
                      components—proving <code>types(s) = {'{Circle}'}</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the fundamental chicken-and-egg problem in IPA: to compute accurate
                points-to sets across calls, you need the call graph; yet to resolve function
                pointers and virtual calls into a call graph, you need points-to / type flow!
                Compilers break this cycle either in stages (<code>CHA → RTA → VTA</code>) or
                simultaneously via <strong>on-the-fly call-graph construction</strong> inside
                Andersen&apos;s solver.
              </p>
            </>
          ),
          references: [
            {
              label: 'Fast Static Analysis of C++ Virtual Function Calls',
              authors: 'Bacon, D. F. & Sweeney, P. F.',
              venue: 'ACM OOPSLA, pp. 324–341',
              year: 1996,
              note: 'Defines RTA and benchmarks CHA vs. RTA virtual call pruning.',
            },
            {
              label: 'Practical Virtual Method Call Resolution for Java',
              authors: 'Sundaresan, V. et al.',
              venue: 'ACM OOPSLA, pp. 264–280',
              year: 2000,
              note: 'Introduces Variable Type Analysis (VTA) on assignment type-flow graphs.',
            },
          ],
          terms: [
            'Class Hierarchy Analysis (CHA)',
            'Rapid Type Analysis (RTA)',
            'Variable Type Analysis (VTA)',
          ],
        },
        {
          id: 'check-ch6-1-1',
          title: 'Diagnostic Check: CHA vs. RTA vs. VTA Virtual Call Resolution',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'CHA considers all linked subclasses; RTA eliminates classes never instantiated anywhere; VTA isolates per-variable type flow.',
          visual: (
            <CheckQuestion
              scenario="A C++ binary defines `Base::run()` and three overrides: `Fast::run()`, `Slow::run()`, and `Mock::run()`. `Mock` is never instantiated anywhere in the program; `Slow` is instantiated in `debug_dump()`; and `hot_loop()` creates `Fast f; Base *b = &f; b->run();`."
              prompt="Which call-graph analysis is the FIRST (cheapest) tier that proves `b->run()` only targets `Fast::run()`, and why do the earlier tiers fail?"
              options={[
                {
                  id: 'a',
                  label: 'VTA proves `{Fast}` by tracking `b <- &f`; CHA includes all 3 overrides and RTA still includes `{Fast, Slow}`',
                  detail: 'RTA maintains one global instantiated set I, so `Slow` in `debug_dump()` pollutes `hot_loop()`.',
                },
                {
                  id: 'b',
                  label: 'RTA proves `{Fast}` because `Slow` is instantiated in a different function than `hot_loop()`',
                  detail: 'RTA computes per-function instantiated sets rather than a whole-program set.',
                },
                {
                  id: 'c',
                  label: 'CHA proves `{Fast}` as soon as `b` is initialized on the same basic block as `&f`',
                  detail: 'CHA performs local dataflow propagation across pointer assignments.',
                },
                {
                  id: 'd',
                  label: 'None of CHA/RTA/VTA can prune `Mock::run()` without runtime profiling',
                  detail: 'Static type analyses ignore `new` / stack constructor call sites.',
                },
              ]}
              correctId="a"
              explanation="CHA inspects only the inheritance graph, returning {Fast, Slow, Mock}. RTA filters out uninstantiated classes globally, pruning `Mock` to leave {Fast, Slow}—still unable to devirtualize `b->run()` because `Slow` is constructed elsewhere. VTA propagates concrete types along assignment edges (`b <- &f`), proving `types(b) = {Fast}`."
            />
          ),
          notes: (
            <p>
              With call-graph pruning clear, Section 6.1.2 turns to general pointer aliasing
              (Andersen vs. Steensgaard) and the formal Abstract Interpretation lattice framework
              underlying all static analyses.
            </p>
          ),
        },
      ],
    },
    {
      id: 'andersen-steensgaard-and-abstract-interp',
      number: '6.1.2',
      title: 'Andersen vs. Steensgaard Points-To, Abstract Interpretation & Context Sensitivity',
      depth: 'mechanism',
      summary:
        'Derive Andersen O(N^3) subset inclusion vs. Steensgaard O(N alpha(N)) Union-Find unification, formalize Abstract Interpretation (complete lattices, Galois connections, widening/narrowing), and compare k-CFA call-string vs. object context sensitivity.',
      prerequisites: ['Section 6.1.1 (Call-Graph Construction CHA/RTA/VTA)'],
      terms: [
        "Andersen's Inclusion Analysis",
        "Steensgaard's Unification Analysis",
        'Abstract Interpretation & Widening',
        'k-CFA vs. Object Sensitivity',
        'Field Sensitivity',
      ],
      slides: [
        {
          id: 'andersen-vs-steensgaard',
          title: 'Andersen Inclusion O(N³) vs. Steensgaard Unification O(N α(N))',
          subtitle:
            'Trading directional subset precision for near-linear Union-Find scalability on million-node pointer graphs',
          tag: 'Mechanism · Points-To Algorithms',
          fragments: 2,
          takeaway:
            'Andersen models assignments as directional inclusions pts(q) ⊆ pts(p) in O(N³) worst-case time; Steensgaard unifies pts(p) = pts(q) symmetrically via Union-Find in O(N α(N)) time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AndersenVsSteensgaardSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="Andersen vs. Steensgaard Constraint Rules"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Address-Of (Base)',
                        tex: 'p = \\&a \\implies \\{a\\} \\subseteq \\text{pts}(p)',
                        note: 'Seeds initial heap/stack allocation locations into pts(p).',
                      },
                      {
                        label: 'Copy (Inclusion vs Unification)',
                        tex: 'p = q \\implies \\text{pts}(q) \\subseteq \\text{pts}(p) \\quad \\text{vs.} \\quad \\text{ECR}(p) \\equiv \\text{ECR}(q)',
                        note: 'Andersen propagates one-way subsets; Steensgaard merges Equivalence Class Representatives.',
                      },
                      {
                        label: 'Load & Store (Complex Edges)',
                        tex: 'p = *q \\; (\\forall x \\in \\text{pts}(q): \\text{pts}(x) \\subseteq \\text{pts}(p)), \\quad *p = q \\; (\\forall x \\in \\text{pts}(p): \\text{pts}(q) \\subseteq \\text{pts}(x))',
                        note: 'Dynamic dereferences add new subset edges iteratively until fixed point.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title" style={{ textTransform: 'none' }}>
                        1. Why Andersen Takes O(N³) Worst-Case Time
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        There are <span className="mono">N</span> nodes, each holding up to{' '}
                        <span className="mono">N</span> points-to targets. Each complex edge{' '}
                        <code>*p = q</code> can add <span className="mono">O(N)</span> subset edges
                        whenever <span className="mono">pts(p)</span> grows—yielding{' '}
                        <span className="mono">O(N³)</span> total edge updates (actually{' '}
                        <span className="mono">~O(N²·k)</span> in sparse programs using wave
                        propagation and cycle elimination!).
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                        2. Why Steensgaard Runs in O(N α(N))
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        By replacing <span className="mono">⊆</span> with symmetric equality{' '}
                        <span className="mono">=</span>, each variable has at most ONE outgoing
                        points-to edge to an Equivalence Class Representative (ECR). Disjoint-set{' '}
                        <code>union</code> + path compression merges classes in near-linear{' '}
                        <span className="mono">O(N α(N))</span> time—scaling to 10M+ LOC kernels!
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the subtle trade-off: in real C/C++ codebases, a single global utility like{' '}
                <code>memcpy(dst, src, n)</code> or a polymorphic list container can cause
                Steensgaard&apos;s symmetric Union-Find to collapse huge fractions of the heap into
                one giant equivalence class! Production frameworks like SVF (Static Value-Flow) use
                Andersen with online cycle elimination (<code>HCD</code> / <code>LCD</code>) to
                collapse pointer cycles without collapsing acyclic directional assignments.
              </p>
            </>
          ),
          references: [
            {
              label: 'Program Analysis and Specialization for the C Programming Language',
              authors: 'Andersen, L. O.',
              venue: 'PhD Thesis, DIKU, University of Copenhagen',
              year: 1994,
              note: 'Formulates flow-insensitive inclusion-based points-to constraints.',
            },
            {
              label: 'Points-to Analysis in Almost Linear Time',
              authors: 'Steensgaard, B.',
              venue: 'ACM POPL, pp. 32–41',
              year: 1996,
              note: 'Introduces type-inference unification points-to via Union-Find in O(N α(N)).',
            },
          ],
          terms: ["Andersen's Inclusion Analysis", "Steensgaard's Unification Analysis"],
        },
        {
          id: 'abstract-interpretation-lattices',
          title: 'Abstract Interpretation Bridge: Lattices, Galois Connections & Widening',
          subtitle:
            'The formal Cousot & Cousot foundation uniting points-to sets, SCCP constants, intervals, and pointer nullability',
          tag: 'Mechanism · Formal Theory',
          fragments: 2,
          takeaway:
            'Abstract Interpretation guarantees soundness via Galois connections (α, γ) between concrete states and an abstract lattice; widening (∇) forces finite-step termination on infinite-height domains.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <AbstractInterpWideningSvg />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <Derivation
                    title="Galois Connection, Soundness & Widening Laws"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Galois Connection (Abstraction α & Concretization γ)',
                        tex: '\\alpha(C) \\sqsubseteq A \\iff C \\subseteq \\gamma(A), \\quad C \\subseteq \\gamma(\\alpha(C))',
                        note: 'Every concrete execution set C is safely over-approximated by γ(α(C)).',
                      },
                      {
                        label: 'Local Soundness of Abstract Transformer f#',
                        tex: 'f(\\gamma(A)) \\subseteq \\gamma(f^\\#(A))',
                        note: 'Running the abstract transfer function f# never misses any concrete runtime state.',
                      },
                      {
                        label: 'Widening (∇) & Narrowing (Δ)',
                        tex: 'x \\sqsubseteq x \\nabla y \\;\\land\\; y \\sqsubseteq x \\nabla y, \\quad \\text{chains } x_{k+1} = x_k \\nabla f^\\#(x_k) \\text{ stabilize finitely}',
                        note: 'Widening guarantees termination on infinite lattices (e.g., intervals); narrowing refines bounds afterward.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title">1. Unifying Every Compiler Lattice</div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Notice how Chapter 4&apos;s dataflow lattices (<span className="mono">SCCP</span>{' '}
                        <code>⊤ → const → ⊥</code>), points-to powersets (<span className="mono">𝒫(Loc)</span>),
                        and interval bounds (<code>[lo, hi]</code>) are all instances of{' '}
                        <strong>Abstract Interpretation</strong>. Whenever two CFG paths merge,{' '}
                        <code>⊔</code> (join) computes their least upper bound in the abstract
                        domain!
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                        2. Why Finite-Height vs. Infinite-Height Matters
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Constant propagation has lattice height <code>2</code> (terminates without
                        widening). Integer intervals <code>[lo, hi]</code> have infinite ascending
                        chains—so bounds-check eliminators MUST apply widening <code>∇</code> after{' '}
                        <code>k</code> iterations (jumping to <code>+∞</code>) followed by{' '}
                        <strong>narrowing</strong> <code>Δ</code> against the loop condition{' '}
                        <code>i &lt; N</code>.
                      </p>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Patrick and Radhia Cousot (1977) proved that you do not need to re-prove soundness
                for each optimization from scratch: if your abstract domain forms a Galois
                connection <code>(α, γ)</code> with the concrete semantics and every transfer
                function is locally sound (<code>f(γ(A)) ⊆ γ(f#(A))</code>), then any fixed point
                reached by Kleene iteration + widening is guaranteed to safely over-approximate ALL
                possible runtime executions.
              </p>
            </>
          ),
          references: [
            {
              label: 'Abstract Interpretation: A Unified Lattice Model for Static Analysis of Programs by Construction or Approximation of Fixpoints',
              authors: 'Cousot, P. & Cousot, R.',
              venue: 'ACM POPL, pp. 238–252',
              year: 1977,
              note: 'Foundational paper establishing Galois connections, soundness, and widening/narrowing.',
            },
          ],
          terms: ['Abstract Interpretation & Widening'],
        },
        {
          id: 'context-and-field-sensitivity',
          title: 'Context Sensitivity (k-CFA vs. Object-Sensitivity) & Field Sensitivity',
          subtitle:
            'Preventing shared helper wrappers and struct fields from polluting unrelated callers across the heap',
          tag: 'Mechanism · Precision Axes',
          fragments: 2,
          takeaway:
            'Context-insensitive points-to merges all callers of helper functions; k-CFA tags contexts by call sites while Object-Sensitivity tags by receiver allocation site—outperforming k-CFA on OOP heaps.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="Why Context-Insensitive & Field-Insensitive Analyses Collide"
                filename="context_field_trap.cpp"
                language="c"
                code={`struct Pair { int *first; int *second; };

int* id(int *arg) { return arg; }   // Shared wrapper!

void run(int a, int b) {
  int *p = id(&a);  // Call site C1: context-insensitive merges &a, &b!
  int *q = id(&b);  // Call site C2: now pts(p) = {&a, &b} = pts(q)!

  Pair pair;
  pair.first  = &a; // Field-insensitive merges pair.first & pair.second
  pair.second = &b; // -> thinks *pair.first may alias b!
}`}
                steps={[
                  {
                    title: 'Call-Site Context Pollution',
                    lines: [3, 6, 7],
                    tag: '0-CFA Collapse',
                    explanation:
                      'Without context sensitivity, `id(&a)` and `id(&b)` merge inside `arg`, causing `id()` to return `{&a, &b}` to BOTH `p` and `q`.',
                  },
                  {
                    title: '1-CFA Call-String Fix',
                    lines: [6, 7],
                    tag: 'Call-Site Tag',
                    explanation:
                      '1-CFA clones `id` per call site (`[C1]`, `[C2]`): `pts(p) = {&a}` and `pts(q) = {&b}` stay cleanly separated.',
                  },
                  {
                    title: 'Field-Sensitive Offset Separation',
                    lines: [9, 10, 11],
                    tag: 'Field Offset',
                    explanation:
                      'Field-sensitive points-to tracks `(alloc_site, byte_offset)` so `pair.first` (+0) and `pair.second` (+8) never alias.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. k-CFA vs. Object-Sensitivity</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>k-CFA</strong> distinguishes calls by the last <code>k</code> call
                      sites on the stack. In OOP languages (Java/C++), factory wrappers like{' '}
                      <code>vec.get()</code> share one call-site to an internal buffer—so{' '}
                      <code>1-CFA</code> fails! <strong>Object-sensitivity</strong> (Milanova et
                      al.) tags contexts by the receiver object&apos;s allocation site, separating{' '}
                      <code>vec1.buf</code> from <code>vec2.buf</code> cleanly.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Exponential Blowup &amp; Field Arrays
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even <code>2-CFA</code> explodes exponentially on deep call graphs. Production
                      solvers bound context depth selectively (e.g., <strong>zipper</strong> /{' '}
                      <strong>demand-driven</strong> context sensitivity) and collapse array elements{' '}
                      <code>arr[i]</code> into one field-insensitive summary node while tracking
                      fixed struct offsets <code>+0, +8, +16</code> separately.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Field-based vs. field-sensitive: field-based merges <code>first</code> across all{' '}
              <code>Pair</code> instances globally; field-sensitive tracks{' '}
              <code>(Pair_alloc_site, offset)</code> per allocation site! For C/C++ with pointer
              arithmetic (<code>(char*)p + 8</code>), LLVM&apos;s alias analysis models byte
              offsets directly rather than only high-level struct field names.
            </p>
          ),
          terms: ['k-CFA vs. Object Sensitivity', 'Field Sensitivity'],
        },
        {
          id: 'check-ch6-1-2',
          title: 'Diagnostic Check: Andersen Inclusion vs. Steensgaard Unification',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Andersen preserves directional subsets pts(q) ⊆ pts(p) in O(N³), whereas Steensgaard unifies pts(p) = pts(q) in O(N α(N)), introducing symmetric false aliases.',
          visual: (
            <CheckQuestion
              scenario="A static points-to solver processes four C statements: `p = &a; q = &b; r = &c; p = q;` and is queried for `MayAlias(*q, a)` and `MayAlias(*r, a)`."
              prompt="How do Andersen's inclusion analysis and Steensgaard's unification analysis answer `MayAlias(*q, a)`?"
              options={[
                {
                  id: 'a',
                  label: 'Both answer Yes (`MayAlias`) because `p = q` creates an undirected alias edge between `p` and `q`',
                  detail: 'Inclusion constraints propagate bidirectionally across assignment edges.',
                },
                {
                  id: 'b',
                  label: 'Andersen answers No (`pts(q) = {b}` only), whereas Steensgaard answers Yes (`pts(p) = pts(q) = {a, b}`)',
                  detail: 'Andersen applies pts(q) ⊆ pts(p) one-way; Steensgaard merges ECR(p) and ECR(q) via Union-Find.',
                },
                {
                  id: 'c',
                  label: 'Steensgaard answers No because Union-Find tracks directional flow; Andersen answers Yes',
                  detail: 'Andersen is context-insensitive so it merges all pointers in the same function.',
                },
                {
                  id: 'd',
                  label: 'Both answer No because flow-insensitive analysis ignores `p = q` after initialization',
                  detail: 'Only flow-sensitive analysis tracks pointer assignments.',
                },
              ]}
              correctId="b"
              explanation="In `p = q`, Andersen enforces the directional subset constraint `pts(q) ⊆ pts(p)`, updating `pts(p)` to `{a, b}` while leaving `pts(q) = {b}` intact—so `*q` never aliases `a`. Steensgaard replaces subset inclusion with symmetric equality `ECR(p) = ECR(q)`, merging `{a}` and `{b}` into one equivalence class so `*q` falsely appears to alias `a`."
            />
          ),
          notes: (
            <p>
              Topic 6.2 now moves from analysis theory into whole-program transformations (IPCP,
              inlining cost models, whole-program devirtualization, escape analysis), ThinLTO
              summary limits, and 2024–2026 MLGO/FatLTO SOTA.
            </p>
          ),
        },
      ],
    },
  ],
};
