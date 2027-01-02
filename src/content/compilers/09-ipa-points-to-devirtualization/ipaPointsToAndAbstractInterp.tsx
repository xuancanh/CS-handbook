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

export function IpaMentalModelMapSvg() {
  const pillars = [
    {
      title: '1. Call Graph',
      sub: 'Who can call whom?',
      detail: 'Direct calls + indirect/virtual targets',
      ladder: 'CHA → RTA → VTA',
      x: 24,
      y: 50,
      fill: 'var(--accent-soft)',
      stroke: 'var(--accent)',
    },
    {
      title: '2. Points-To & Aliasing',
      sub: 'Which memory can p touch?',
      detail: 'pts(p) sets answer No/May/MustAlias',
      ladder: 'Andersen ⊆  vs.  Steensgaard =',
      x: 428,
      y: 50,
      fill: 'var(--ok-soft)',
      stroke: 'var(--ok)',
    },
    {
      title: '3. Sensitivity Axes',
      sub: 'How fine is each bucket?',
      detail: 'Order (flow), caller (context), offset (field)',
      ladder: '0-CFA, k-CFA, Object, Field',
      x: 24,
      y: 162,
      fill: 'var(--warn-soft)',
      stroke: 'var(--warn)',
    },
    {
      title: '4. Abstract Interpretation',
      sub: 'Why is the summary safe?',
      detail: 'Finite lattice over-approximates all runs',
      ladder: 'Galois (α, γ) + Widening ∇',
      x: 428,
      y: 162,
      fill: 'var(--purple-soft)',
      stroke: 'var(--purple)',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-pillar mental model map introducing Call Graph, Points-To and Alias Analysis, Sensitivity Axes, and Abstract Interpretation before formal definitions"
    >
      <rect
        x="8"
        y="8"
        width="824"
        height="262"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="24" y="32" fontSize="11" fontWeight="700" fill="var(--text)">
        The Four Questions Every Interprocedural Analysis Must Answer
      </text>

      {pillars.map((p) => (
        <g key={p.title}>
          <rect
            x={p.x}
            y={p.y}
            width={388}
            height={98}
            rx={10}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1.5"
          />
          <text x={p.x + 18} y={p.y + 24} fontSize="10.2" fontWeight="700" fill="var(--text)">
            {p.title}
          </text>
          <text x={p.x + 370} y={p.y + 24} textAnchor="end" fontSize="8.6" fontWeight="700" fill={p.stroke}>
            {p.sub}
          </text>
          <text x={p.x + 18} y={p.y + 48} fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {p.detail}
          </text>
          <rect
            x={p.x + 18}
            y={p.y + 62}
            width={352}
            height={24}
            rx={6}
            fill="var(--bg-elevated)"
            stroke={p.stroke}
            strokeWidth="1"
          />
          <text
            x={p.x + 194}
            y={p.y + 77.5}
            textAnchor="middle"
            fontSize="8.2"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {p.ladder}
          </text>
        </g>
      ))}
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
      example: 'Prunes Triangle (0 new calls)',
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
          <rect x={t.x + 30} y={138} width={t.w - 60} height={22} rx={6} fill="var(--bg-elevated)" stroke={t.stroke} strokeWidth="1" />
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
        Points-To Constraint Graphs for: p = &amp;a; q = &amp;b; p = q;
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
      <text x="210" y="99" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">direct</text>
      <text x="206" y="152" textAnchor="middle" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--ok)">via p = q</text>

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
      <text x="621" y="131" textAnchor="middle" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">unify</text>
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
    'See why single-function SSA stalls across calls and heap pointers, map the four questions of whole-program analysis, build call graphs with CHA/RTA/VTA, compare Andersen O(N³) inclusion vs. Steensgaard O(N α(N)) unification points-to lattices, bridge compiler analyses via Cousot Abstract Interpretation (lattices, Galois connections, widening/narrowing), and reason about context/field sensitivity.',
  status: 'ready',
  sections: [
    {
      id: 'intraprocedural-walls-and-call-graphs',
      number: '6.1.1',
      title: 'Why Intraprocedural SSA Stalls & Call-Graph Construction (CHA, RTA, VTA)',
      depth: 'concept',
      summary:
        'Start with a concrete two-function example showing how opaque calls halt single-function SSA optimizations, map the four core IPA concepts in plain English, and trace Class Hierarchy Analysis (CHA), Rapid Type Analysis (RTA), and Variable Type Analysis (VTA) on a virtual dispatch example.',
      prerequisites: [
        'SSA IR (Static Single Assignment) & local dataflow passes (SCCP, GVN, DSE, LICM)',
        'Basic pointers, stack vs. heap memory, and virtual method dispatch (vtables)',
      ],
      terms: [
        'Interprocedural Analysis (IPA) & IPO',
        'Call Graph & Indirect Dispatch',
        'Points-To & Alias Analysis',
        'Class Hierarchy Analysis (CHA)',
        'Rapid Type Analysis (RTA)',
        'Variable Type Analysis (VTA)',
      ],
      slides: [
        {
          id: 'why-intraprocedural-stalls',
          title: 'Why Intraprocedural SSA Stalls Across Calls & Heap Pointers',
          subtitle:
            'A concrete two-function example showing why every unknown call acts as a memory barrier until Interprocedural Analysis (IPA) proves what the callee touches',
          tag: 'Concept · Whole-Program Scope',
          fragments: 2,
          takeaway:
            'Single-function SSA optimizations (SCCP, GVN, DSE, LICM) stall at unknown calls and heap aliases unless IPA summarizes callee Mod/Ref behavior and IPO exploits those summaries across functions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IntraproceduralWallSvg />
              <CodeWalkthrough
                title="Two-Function Motivating Example: Why Local SSA Gives Up"
                filename="call_barrier_demo.c"
                language="c"
                code={`void log_metric(const int *q) {
  emit_counter(*q); // only READS *q; never stores or saves q
}

int compute(int *p, int *q) {
  *p = 42;          // local SSA knows value 42 was stored to *p
  log_metric(q);    // opaque call boundary when compiled alone!
  return *p;        // can we fold to 42, or must we reload *p?
}`}
                steps={[
                  {
                    title: 'Callee Behavior (Hidden Alone)',
                    lines: [1, 2, 3],
                    tag: 'Mod/Ref',
                    explanation:
                      'Reading log_metric directly, we see it only reads *q (readonly) and never leaks q to a global (nocapture).',
                  },
                  {
                    title: 'The Optimization Cliff',
                    lines: [6, 7],
                    tag: 'Barrier',
                    explanation:
                      'If the compiler analyzes compute() in isolation, log_metric(q) is a black box: it might overwrite *p through q or a global pointer.',
                  },
                  {
                    title: 'Reload vs. Fold',
                    lines: [8],
                    tag: 'IPA + IPO',
                    explanation:
                      'With IPA proving ModRef(log_metric) = read-only (or disjoint points-to sets pts(p) ∩ pts(q) = ∅), IPO folds return *p straight to return 42!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. IPA vs. IPO Defined</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Interprocedural Analysis (IPA)</strong> gathers facts across function
                      boundaries (call targets, pointer targets, and <strong>Mod/Ref</strong>{' '}
                      summaries—which memory a callee modifies or reads).{' '}
                      <strong>Interprocedural Optimization (IPO)</strong> uses those facts to
                      transform code—folding constants, dropping dead stores, and inlining calls.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Attributes That Break the Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Two compact callee summary tags do most of the heavy lifting:{' '}
                      <code>readonly</code> (the callee never writes memory through this pointer)
                      and <code>nocapture</code> (the callee never copies the pointer into a global
                      or return value so it cannot outlive the call). Together they unlock{' '}
                      <strong>DSE</strong> (Dead Store Elimination), <strong>LICM</strong>{' '}
                      (Loop-Invariant Code Motion), and <strong>SCCP</strong> (constant propagation).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram from left to right alongside the two-function C snippet
                below it. On the red left half of the SVG, an{' '}
                <em>intraprocedural</em> optimizer can only see inside <code>compute()</code>. It
                knows line 6 wrote the constant <code>42</code> to <code>*p</code>, but the instant
                execution hits <code>log_metric(q)</code> on line 7, local SSA (Static Single
                Assignment) hits a brick wall. Because the callee could be compiled in another file,
                the compiler must assume the worst: maybe <code>q</code> points to the exact same
                address as <code>p</code>, or maybe <code>log_metric</code> writes to a global that
                aliases <code>p</code>.
              </p>
              <p>
                To stay sound (never produce wrong machine code), the compiler throws away its
                knowledge of <code>*p == 42</code> and emits a fresh memory load for{' '}
                <code>return *p</code>. Now look at the green right half of the SVG: once{' '}
                <strong>IPA</strong> inspects <code>log_metric</code> and computes two small facts—a{' '}
                <code>ModRef = read</code> summary (<code>readonly</code> / <code>nocapture</code>)
                or disjoint points-to sets (<code>pts(p) ∩ pts(q) = ∅</code>)—the optimizer knows
                nothing can overwrite <code>*p</code> during the call. <strong>IPO</strong> then
                collapses <code>return *p</code> straight into <code>return 42</code>, keeping the
                value in a register with zero memory traffic.
              </p>
              <Callout kind="invariant" title="Soundness Requires Conservative Fallbacks">
                Whenever call targets or pointer targets are unknown, a sound compiler must assume
                the worst case: every reachable function could be called, and every address-taken
                variable could be read or overwritten. Every pass in this chapter exists to shrink
                that conservative over-approximation safely.
              </Callout>
            </>
          ),
          terms: ['Interprocedural Analysis (IPA) & IPO', 'Call Graph & Indirect Dispatch'],
        },
        {
          id: 'ipa-vocabulary-map',
          title: 'Zero-Jargon Map: Call Graph, Points-To, Sensitivity & Abstract Interpretation',
          subtitle:
            'Defining all four pillars of whole-program analysis in plain English before introducing formal constraint rules or lattices',
          tag: 'Concept · Mental Model Map',
          fragments: 2,
          takeaway:
            'Every whole-program compiler analysis combines a Call Graph, Points-To/Alias sets, chosen Sensitivity Axes (flow/context/field), and an Abstract Interpretation lattice that guarantees safe termination.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <IpaMentalModelMapSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Call Graph &amp; Points-To / Alias Answers</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A <strong>Call Graph</strong> draws an edge from every call site to every
                      function it might invoke—trivial for direct calls like <code>foo()</code>,
                      hard for indirect function pointers or C++/Java virtual calls.{' '}
                      <strong>Points-To Analysis</strong> estimates the set <code>pts(p)</code> of
                      memory locations pointer <code>p</code> may hold, so{' '}
                      <strong>Alias Analysis</strong> can answer three queries:{' '}
                      <code>NoAlias</code> (guaranteed disjoint—safe to optimize!),{' '}
                      <code>MustAlias</code> (always identical address), or <code>MayAlias</code>{' '}
                      (might overlap—must be conservative).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Sensitivity Axes &amp; Abstract Interpretation
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Flow sensitivity</strong> tracks statement order (updates overwrite
                      older pointer values rather than unioning everything).{' '}
                      <strong>Context sensitivity</strong> separates different callers of a shared
                      helper like <code>id(x)</code>. <strong>Field sensitivity</strong> keeps{' '}
                      <code>s.a</code> separate from <code>s.b</code>. Finally,{' '}
                      <strong>Abstract Interpretation</strong> is the mathematical safety harness
                      behind all of them: instead of simulating infinitely many concrete runs, the
                      compiler runs on finite summary values (a <em>lattice</em>) that safely
                      over-approximate every possible execution.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before we touch a single Greek symbol or constraint rule, pause and anchor all four
                boxes in the diagram above. Think of them as four sliders that every real compiler
                (LLVM, GCC, HotSpot JVM, Go) must set. Top-left, the <strong>Call Graph</strong>{' '}
                maps control flow across functions: without knowing which callee a virtual call{' '}
                <code>s-&gt;area()</code> can reach, the compiler cannot propagate facts into or out
                of that call.
              </p>
              <p>
                Top-right, <strong>Points-To &amp; Alias Analysis</strong> map memory: given any
                pointer <code>p</code>, compute the set <code>pts(p)</code> of stack variables or
                heap allocation sites it could hold. When the optimizer asks whether two pointers{' '}
                <code>p</code> and <code>q</code> collide, it only needs <code>NoAlias</code> to
                unlock reordering, register promotion, and dead-store elimination;{' '}
                <code>MayAlias</code> forces a safe conservative fallback. Bottom-left, the three{' '}
                <strong>Sensitivity Axes</strong> control precision versus compile time—more
                sensitivity splits merged buckets apart so unrelated code stops polluting each
                other, at higher memory cost. Bottom-right, <strong>Abstract Interpretation</strong>{' '}
                explains why all these simplified summaries stay 100% sound and guaranteed to finish
                even on programs with loops. Next, we zoom into Pillar 1: building the Call Graph
                with CHA, RTA, and VTA.
              </p>
            </>
          ),
          terms: ['Call Graph & Indirect Dispatch', 'Points-To & Alias Analysis'],
        },
        {
          id: 'call-graph-cha-rta-vta',
          title: 'Call-Graph Construction: CHA, RTA & VTA Precision Ladder',
          subtitle:
            'Resolving virtual and indirect calls in stages—before full points-to solving—to break the call-graph vs. points-to cycle',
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
                    sublabel: 'Restricts CHA to types actually constructed with new or stack constructors',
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
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>CHA</strong> (Class Hierarchy Analysis) reads only the inheritance
                      tree: if <code>Triangle</code> inherits from <code>Shape</code>, CHA assumes{' '}
                      <code>s-&gt;area()</code> can call <code>Triangle::area</code> even if no{' '}
                      <code>Triangle</code> is ever created. <strong>RTA</strong> (Rapid Type
                      Analysis) scans reachable code to collect the single global set <code>I</code>{' '}
                      of actually instantiated types—immediately pruning dead subclasses like{' '}
                      <code>Triangle</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why VTA Beats RTA on Mixed Workloads
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If another module instantiates <code>Square</code>, RTA&apos;s global set
                      keeps <code>{'{Circle, Square}'}</code> alive at every <code>Shape*</code>{' '}
                      call site. <strong>VTA</strong> (Variable Type Analysis) builds a directed
                      type-propagation graph along variable assignments (<code>s = &amp;c</code>)
                      and collapses cycles (strongly connected components)—proving{' '}
                      <code>types(s) = {'{Circle}'}</code> and enabling a direct call!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the three-stage ladder SVG from left to right. Every stage strictly narrows
                the set of possible targets at a virtual call site <code>s-&gt;area()</code> while
                spending slightly more analysis time. On the left, <strong>CHA</strong> only walks
                the static class hierarchy diagram: if three subclasses override{' '}
                <code>Shape::area()</code>, it adds three outgoing call edges in{' '}
                <code>O(|Types|)</code> time. In the middle, <strong>RTA</strong> adds one smart
                filter—intersecting CHA&apos;s candidate list with the set <code>I</code> of types
                that are actually constructed via <code>new</code> or stack allocation somewhere in
                reachable code. As the bar chart shows, this simple filter often cuts spurious
                virtual edges roughly in half on real object-oriented codebases.
              </p>
              <p>
                RTA hits a wall as soon as two subclasses are both instantiated anywhere in the
                program: one <code>new Square()</code> inside a rare debug helper pollutes every{' '}
                <code>Shape*</code> call site in the hot loop. On the right, <strong>VTA</strong>{' '}
                fixes that by tracking which concrete types actually <em>flow</em> into each pointer
                variable along assignments (<code>s = &amp;c</code>), leaving roughly a fifth of the
                baseline edges and isolating singleton targets so they can be devirtualized and
                inlined. Notice also the fundamental chicken-and-egg cycle noted at the bottom of
                the SVG: accurate points-to sets need the call graph, while virtual call-graph edges
                need points-to/type flow! Real compilers break that cycle either in passes (
                <code>CHA → RTA → VTA</code>) or simultaneously via on-the-fly call-graph discovery
                inside Andersen&apos;s solver.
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
              scenario="A C++ binary defines Base::run() and three overrides: Fast::run(), Slow::run(), and Mock::run(). Mock is never instantiated anywhere in the program; Slow is instantiated in debug_dump(); and hot_loop() creates Fast f; Base *b = &f; b->run();."
              prompt="Which call-graph analysis is the FIRST (cheapest) tier that proves b->run() only targets Fast::run(), and why do the earlier tiers fail?"
              options={[
                {
                  id: 'a',
                  label: 'VTA proves {Fast} by tracking b <- &f; CHA includes all 3 overrides and RTA still includes {Fast, Slow}',
                  detail: 'RTA maintains one global instantiated set I, so Slow in debug_dump() pollutes hot_loop().',
                },
                {
                  id: 'b',
                  label: 'RTA proves {Fast} because Slow is instantiated in a different function than hot_loop()',
                  detail: 'RTA computes per-function instantiated sets rather than a whole-program set.',
                },
                {
                  id: 'c',
                  label: 'CHA proves {Fast} as soon as b is initialized on the same basic block as &f',
                  detail: 'CHA performs local dataflow propagation across pointer assignments.',
                },
                {
                  id: 'd',
                  label: 'None of CHA/RTA/VTA can prune Mock::run() without runtime profiling',
                  detail: 'Static type analyses ignore new and stack constructor call sites.',
                },
              ]}
              correctId="a"
              explanation="CHA inspects only the inheritance graph, returning {Fast, Slow, Mock}. RTA filters out uninstantiated classes globally, pruning Mock to leave {Fast, Slow}—still unable to devirtualize b->run() because Slow is constructed elsewhere. VTA propagates concrete types along assignment edges (b <- &f), proving types(b) = {Fast}."
            />
          ),
          notes: (
            <p>
              Test your mental model of the precision ladder by asking one question at each tier:
              what exact information does this pass record? Remember that CHA sees only class
              declarations, RTA adds a single global bucket of constructed types (never separated
              per function or per variable), and VTA is the first tier that tracks assignment edges
              from allocation sites into individual pointer variables. Once you can explain why
              Slow leaks into RTA&apos;s answer for b, move on to Section 6.1.2 where we generalize
              type flow into full pointer alias analysis and Abstract Interpretation.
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
        'Derive Andersen O(N³) subset inclusion vs. Steensgaard O(N α(N)) Union-Find unification, formalize Abstract Interpretation (complete lattices, Galois connections, widening/narrowing), and compare k-CFA call-string vs. object context sensitivity.',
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
            'Andersen models assignments as directional inclusions pts(q) ⊆ pts(p) in O(N³) worst-case time; Steensgaard unifies pts(p) = pts(q) symmetrically via Union-Find in O(N α(N)) time, where α(N) is the inverse Ackermann function.',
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
                        note: 'Andersen propagates one-way subsets; Steensgaard merges Equivalence Class Representatives (ECRs).',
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
                        There are <span className="mono">N</span> pointer nodes, each holding up to{' '}
                        <span className="mono">N</span> targets. Every complex constraint{' '}
                        <code>*p = q</code> can add <span className="mono">O(N)</span> subset edges
                        whenever <span className="mono">pts(p)</span> grows—yielding{' '}
                        <span className="mono">O(N³)</span> total updates in the worst case (often{' '}
                        <span className="mono">~O(N²·k)</span> in sparse code with wave propagation
                        and online cycle elimination!).
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                        2. Why Steensgaard Runs in O(N α(N))
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        By replacing one-way <span className="mono">⊆</span> with symmetric equality{' '}
                        <span className="mono">=</span>, each variable points to exactly ONE{' '}
                        <strong>ECR</strong> (Equivalence Class Representative—a merged bucket of
                        alias-equivalent nodes). Disjoint-set (Union-Find) merges buckets with path
                        compression in <span className="mono">O(N α(N))</span> time, where{' '}
                        <span className="mono">α(N)</span> (inverse Ackermann) is ≤ 5 for any
                        realistic program size!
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
                Compare the green left box and red right box in the SVG for the tiny three-line
                program <code>p = &amp;a; q = &amp;b; p = q;</code>. Notice what happens in real
                memory: copying <code>q</code> into <code>p</code> makes <code>p</code> point to{' '}
                <code>b</code> as well as <code>a</code>, while <code>q</code> never changes—it
                still points only to <code>b</code>. <strong>Andersen&apos;s inclusion analysis</strong>{' '}
                (left) preserves that one-way direction using subset constraints{' '}
                <code>pts(q) ⊆ pts(p)</code>. In the graph, <code>p</code> gains an extra edge to{' '}
                <code>loc(b)</code>, while <code>q</code> stays strictly pointing to{' '}
                <code>loc(b)</code>.
              </p>
              <p>
                Now step through the <code>Derivation</code> box below: notice how the third rule
                for loads (<code>p = *q</code>) and stores (<code>*p = q</code>) creates new edges
                dynamically as points-to sets grow—that dynamic feedback loop is what drives
                Andersen&apos;s <code>O(N³)</code> worst-case bound. <strong>Steensgaard&apos;s
                unification analysis</strong> (right) avoids that entire cubic cost by turning{' '}
                <code>⊆</code> into symmetric equality (<code>=</code>) inside a Union-Find
                structure. The moment it sees <code>p = q</code>, it merges <code>ECR(p)</code> and{' '}
                <code>ECR(q)</code> into one bucket whose target set is{' '}
                <code>{'{loc(a), loc(b)}'}</code>. That runs in near-linear{' '}
                <code>O(N α(N))</code> time, but now <code>*q</code> falsely appears to alias{' '}
                <code>a</code>! In giant C/C++ repos, one shared utility like <code>memcpy</code>{' '}
                can collapse huge portions of the heap inside Steensgaard, which is why precision
                tools like SVF prefer Andersen paired with online cycle elimination (collapsing
                only true pointer cycles without merging acyclic assignments).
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
            'The formal Cousot & Cousot foundation uniting points-to sets, constant propagation, intervals, and pointer nullability',
          tag: 'Mechanism · Formal Theory',
          fragments: 2,
          takeaway:
            'Abstract Interpretation guarantees soundness via Galois connections (α, γ) between the concrete domain C and an abstract lattice A; widening (∇) forces termination on infinite-height domains and narrowing (Δ) recovers precision.',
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
                        note: 'C is the concrete domain (sets of actual runtime states); A is the abstract domain (summaries). Every concrete set C is safely over-approximated by γ(α(C)).',
                      },
                      {
                        label: 'Local Soundness of Abstract Transformer f#',
                        tex: 'f(\\gamma(A)) \\subseteq \\gamma(f^\\#(A))',
                        note: 'Running the abstract transfer rule f# on summary A never misses any state produced by running the real program step f.',
                      },
                      {
                        label: 'Widening (∇) & Narrowing (Δ)',
                        tex: 'x \\sqsubseteq x \\nabla y \\;\\land\\; y \\sqsubseteq x \\nabla y, \\quad x_{k+1} = x_k \\nabla f^\\#(x_k) \\text{ stabilizes finitely}',
                        note: 'Widening guarantees finite-step convergence on infinite-height lattices (like intervals); narrowing Δ then tightens the result using loop guards.',
                      },
                    ]}
                  />
                </div>
                <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <Fragment index={1} focusMode="highlight">
                    <div className="panel-box">
                      <div className="panel-box-title" style={{ textTransform: 'none' }}>
                        1. Concrete Domain C vs. Abstract Domain A
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        The <strong>concrete domain</strong> <span className="mono">C</span> is the
                        set of all actual runtime states (e.g., <code>{'{0, 1, 2, ..., 9}'}</code>).
                        The <strong>abstract domain</strong> <span className="mono">A</span>{' '}
                        replaces that huge set with a compact summary—like constant propagation (
                        <code>⊤ → const → ⊥</code>), points-to powersets (<span className="mono">𝒫(Loc)</span>),
                        or intervals (<code>[0, 9]</code>). At every CFG join, <code>⊔</code> (least
                        upper bound) merges incoming summaries safely.
                      </p>
                    </div>
                  </Fragment>
                  <Fragment index={2} focusMode="highlight">
                    <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                      <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                        2. Why Finite-Height vs. Infinite-Height Matters
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Constant propagation has lattice height <code>2</code>, so naive Kleene
                        fixed-point iteration stops quickly on its own. Integer intervals{' '}
                        <code>[lo, hi]</code> allow infinite climbing chains{' '}
                        <code>[0,0] → [0,1] → [0,2] → …</code>—so bounds-check eliminators apply{' '}
                        <strong>widening</strong> <code>∇</code> (jumping an unstable bound to{' '}
                        <code>+∞</code>) and then <strong>narrowing</strong> <code>Δ</code> against
                        the loop guard <code>i &lt; 10</code>!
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
                Patrick and Radhia Cousot&apos;s 1977 framework answers a deep question: how do we
                prove that points-to analysis, SCCP constant propagation, nullability checks, and
                interval bounds analysis are all <em>provably sound</em> without writing a brand-new
                proof for every pass? Reveal the <code>Derivation</code> steps one by one. Step 1
                defines a <strong>Galois connection</strong> <code>(α, γ)</code> linking the{' '}
                <strong>concrete domain</strong> <code>C</code> (every real runtime state) to the{' '}
                <strong>abstract domain</strong> <code>A</code> (compact compiler summaries).{' '}
                <code>α</code> abstracts a set of concrete states into its tightest summary (for
                example, <code>α({'{2, 5, 7}'}) = [2, 7]</code>), and <code>γ</code> expands a
                summary back into every concrete value it represents (<code>γ([2, 7]) = {'{2..7}'}</code>).
                The law <code>C ⊆ γ(α(C))</code> simply guarantees our summary never drops a real
                value.
              </p>
              <p>
                Step 2 requires each statement&apos;s abstract transfer rule <code>f#</code> to be
                locally sound: abstracting after running a concrete step is always contained in
                running <code>f#</code> directly. Now look across the three boxes of the SVG to see
                why Step 3 matters for loops. On the left, naive Kleene iteration on integer
                intervals climbs <code>[0,0], [0,1], [0,2], ...</code> forever because the interval
                lattice has infinite height. In the middle, <strong>widening</strong> (<code>∇</code>)
                sees the upper bound growing and jumps straight to <code>+∞</code> in one step—safe
                and guaranteed to terminate, though overly loose. On the right,{' '}
                <strong>narrowing</strong> (<code>Δ</code>) intersects that loose fixpoint with the
                loop guard <code>i &lt; 10</code>, recovering the exact tight interval{' '}
                <code>[0, 10]</code> so array bounds checks can be eliminated!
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
            'Context-insensitive points-to merges all callers of helper functions; k-CFA tags contexts by the last k call sites while Object-Sensitivity tags by receiver allocation site—outperforming k-CFA on OOP heaps.',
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
                      'Without context sensitivity (0-CFA), calls id(&a) and id(&b) merge inside arg, so id() returns {&a, &b} to BOTH p and q.',
                  },
                  {
                    title: '1-CFA Call-String Fix',
                    lines: [6, 7],
                    tag: 'Call-Site Tag',
                    explanation:
                      '1-CFA (1-limited call-string Control-Flow Analysis) clones id per call site ([C1], [C2]): pts(p) = {&a} and pts(q) = {&b} stay disjoint.',
                  },
                  {
                    title: 'Field-Sensitive Offset Separation',
                    lines: [9, 10, 11],
                    tag: 'Field Offset',
                    explanation:
                      'Field-sensitive points-to tracks (alloc_site, byte_offset) so pair.first (+0) and pair.second (+8) never alias.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      1. k-CFA vs. Object-Sensitivity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>k-CFA</strong> (<em>k</em>-limited Control-Flow Analysis) labels each
                      function&apos;s context by the last <code>k</code> call sites on the call
                      stack. In OOP code (Java/C++), wrapper methods like <code>vec.get()</code>{' '}
                      funnel through one shared internal call site—defeating <code>1-CFA</code>!{' '}
                      <strong>Object-sensitivity</strong> instead tags contexts by the receiver
                      object&apos;s allocation site, cleanly separating <code>vec1.buf</code> from{' '}
                      <code>vec2.buf</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Exponential Blowup &amp; Field Arrays
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even <code>2-CFA</code> explodes exponentially on deep call graphs because
                      every caller pair spawns a separate clone. Production solvers apply{' '}
                      <strong>selective / demand-driven</strong> context sensitivity only to
                      value-flowing wrappers, track fixed struct offsets (<code>+0, +8, +16</code>)
                      with field sensitivity, and intentionally collapse dynamic array elements{' '}
                      <code>arr[i]</code> into one summary node.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 12-line snippet in the <code>CodeWalkthrough</code> above—it
                exposes the two most common ways a points-to analysis loses almost all its precision
                on real code. First, look at lines 3–7: the tiny identity helper{' '}
                <code>id(int *arg)</code> does literally nothing except return its argument. Yet a
                context-insensitive solver (<code>0-CFA</code>) merges every call into one shared{' '}
                <code>arg</code> node: <code>&amp;a</code> flows in from call site <code>C1</code>,{' '}
                <code>&amp;b</code> flows in from <code>C2</code>, and both callers receive{' '}
                <code>{'{&a, &b}'}</code> back! Tagging the analysis with the last{' '}
                <code>k = 1</code> call site (<code>1-CFA</code>) clones <code>id</code> virtually
                into <code>id[C1]</code> and <code>id[C2]</code>, restoring exact disjointness.
              </p>
              <p>
                Notice why object-oriented languages prefer <strong>object-sensitivity</strong> over
                call-string <code>k-CFA</code>: when two <code>Vector</code> instances both call{' '}
                <code>get()</code> which internally calls <code>storage.read()</code>, the last call
                site inside <code>read()</code> is identical for both vectors, so <code>1-CFA</code>{' '}
                collides again. Tagging by the receiver allocation site (<code>vec1</code> vs.{' '}
                <code>vec2</code>) keeps their backing buffers separated even across several helper
                hops! Finally, look at lines 9–11 for <strong>field sensitivity</strong>: a
                field-insensitive solver treats all of <code>pair</code> as one blob, whereas a{' '}
                <em>field-based</em> solver merges <code>first</code> across all <code>Pair</code>{' '}
                instances globally. Only <em>field-sensitive</em> tracking—keying by{' '}
                <code>(alloc_site, byte_offset)</code>—keeps <code>pair.first</code> (+0) and{' '}
                <code>pair.second</code> (+8) distinct while also handling C/C++ pointer arithmetic.
              </p>
            </>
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
              scenario="A static points-to solver processes four C statements: p = &a; q = &b; r = &c; p = q; and is queried for MayAlias(*q, a) and MayAlias(*r, a)."
              prompt="How do Andersen's inclusion analysis and Steensgaard's unification analysis answer MayAlias(*q, a)?"
              options={[
                {
                  id: 'a',
                  label: 'Both answer Yes (MayAlias) because p = q creates an undirected alias edge between p and q',
                  detail: 'Inclusion constraints propagate bidirectionally across assignment edges.',
                },
                {
                  id: 'b',
                  label: 'Andersen answers No (pts(q) = {b} only), whereas Steensgaard answers Yes (pts(p) = pts(q) = {a, b})',
                  detail: 'Andersen applies pts(q) ⊆ pts(p) one-way; Steensgaard merges ECR(p) and ECR(q) via Union-Find.',
                },
                {
                  id: 'c',
                  label: 'Steensgaard answers No because Union-Find tracks directional flow; Andersen answers Yes',
                  detail: 'Andersen is context-insensitive so it merges all pointers in the same function.',
                },
                {
                  id: 'd',
                  label: 'Both answer No because flow-insensitive analysis ignores p = q after initialization',
                  detail: 'Only flow-sensitive analysis tracks pointer assignments.',
                },
              ]}
              correctId="b"
              explanation="In p = q, Andersen enforces the directional subset constraint pts(q) ⊆ pts(p), updating pts(p) to {a, b} while leaving pts(q) = {b} intact—so *q never aliases a. Steensgaard replaces subset inclusion with symmetric equality ECR(p) = ECR(q), merging {a} and {b} into one equivalence class so *q falsely appears to alias a."
            />
          ),
          notes: (
            <p>
              Trace the single statement <code>p = q</code> carefully before picking: ask whether
              information flows strictly from right to left (<code>⊆</code>) or gets fused
              symmetrically into a single Equivalence Class Representative (<code>=</code>). Notice
              that <code>r = &amp;c</code> is untouched by both algorithms—a good sanity check for
              whether you are tracking actual edges rather than guessing globally. Next, Topic 6.2
              turns these analysis foundations into real whole-program optimizations: IPCP, inlining
              cost models, devirtualization, escape analysis, ThinLTO, and MLGO.
            </p>
          ),
        },
      ],
    },
  ],
};
