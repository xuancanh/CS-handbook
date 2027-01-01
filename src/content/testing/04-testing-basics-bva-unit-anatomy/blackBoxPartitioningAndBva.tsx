import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';

function VerificationVsValidationSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between Verification (building the system right against specification) and Validation (building the right system for real-world user intent)"
    >
      <defs>
        <marker id="vv-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="vv-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Verification */}
      <rect x="14" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Verification — &quot;Building the System Right&quot;
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Does implementation match the written specification and invariants?
      </text>

      <rect x="30" y="66" width="142" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="101" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Written Spec
      </text>
      <text x="101" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Contracts, bounds, rules
      </text>

      <line x1="172" y1="88" x2="218" y2="88" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#vv-arr-accent)" />

      <rect x="224" y="66" width="160" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="304" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Code &amp; Unit Suite
      </text>
      <text x="304" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
        Boundary &amp; rule checks
      </text>

      <rect x="30" y="126" width="354" height="68" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="44" y="146" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Blind Spot: Consistent Wrongness
      </text>
      <text x="44" y="164" fontSize="9.5" fill="var(--text-secondary)">
        100% passing verification proves conformance to the spec—even if the
      </text>
      <text x="44" y="180" fontSize="9.5" fill="var(--text-secondary)">
        spec itself assumed wrong units (lbf·s vs. N·s) or stale tax laws!
      </text>

      {/* Right: Validation */}
      <rect x="420" y="10" width="386" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Validation — &quot;Building the Right System&quot;
      </text>
      <text x="436" y="50" fontSize="10" fill="var(--text-muted)">
        Does the delivered system solve the actual real-world user need?
      </text>

      <rect x="436" y="66" width="142" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="507" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Real World Intent
      </text>
      <text x="507" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Users, hardware, SLAs
      </text>

      <line x1="578" y1="88" x2="624" y2="88" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#vv-arr-ok)" />

      <rect x="630" y="66" width="160" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="710" y="85" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Observed Behavior
      </text>
      <text x="710" y="101" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Live workflow &amp; units
      </text>

      <rect x="436" y="126" width="354" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="450" y="146" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        Dijkstra’s Bound (1970)
      </text>
      <text x="450" y="164" fontSize="9.5" fill="var(--text-secondary)">
        &quot;Testing shows the presence, not the absence of bugs.&quot;
      </text>
      <text x="450" y="180" fontSize="9.5" fill="var(--text-secondary)">
        Pair spec Verification with external Validation checks.
      </text>
    </svg>
  );
}

function RipModelSvg() {
  const stages = [
    {
      tag: 'Static Code',
      title: 'Fault',
      desc: 'Buggy source line',
      sub: 'e.g. if qty > 50',
      tone: 'danger',
      x: 18,
    },
    {
      tag: 'Step 1: R',
      title: 'Reachability',
      desc: 'Control flow hits line',
      sub: 'qty enters branch check',
      tone: 'accent',
      x: 218,
    },
    {
      tag: 'Step 2: I',
      title: 'Infection',
      desc: 'Program state diverges',
      sub: 'qty = 50 -> rate 10 != 20',
      tone: 'warn',
      x: 418,
    },
    {
      tag: 'Step 3: P',
      title: 'Propagation',
      desc: 'Divergence hits oracle',
      sub: 'assert res == 20 FAILS!',
      tone: 'ok',
      x: 618,
    },
  ] as const;

  const palette = {
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  };

  return (
    <svg
      viewBox="0 0 820 170"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Reachability, Infection, Propagation (RIP) model transforming a static Fault into an Error and an observable Failure"
    >
      <defs>
        <marker id="rip-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="154" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

      {stages.map((st, idx) => {
        const c = palette[st.tone];
        return (
          <g key={st.title}>
            <rect x={st.x} y="24" width="176" height="92" rx="8" fill={c.fill} stroke={c.stroke} strokeWidth="1.6" />
            <text x={st.x + 88} y="43" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill={c.text}>
              {st.tag}
            </text>
            <text x={st.x + 88} y="65" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
              {st.title}
            </text>
            <text x={st.x + 88} y="84" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
              {st.desc}
            </text>
            <text x={st.x + 88} y="102" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill={c.text}>
              {st.sub}
            </text>

            {idx < stages.length - 1 && (
              <line
                x1={st.x + 176}
                y1="70"
                x2={stages[idx + 1].x - 4}
                y2="70"
                stroke="var(--border-strong)"
                strokeWidth="2"
                markerEnd="url(#rip-arr)"
              />
            )}
          </g>
        );
      })}

      <text x="410" y="142" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Failure occurs iff R ∧ I ∧ P all hold — masked state or weak assertions break P and let faults slip silently!
      </text>
    </svg>
  );
}

function EquivalencePartitionSvg() {
  const classes = [
    { label: 'E0: Invalid Low', range: '(-inf, 0]', sample: 'w = 0, -5', out: 'ValueError', x: 18, w: 146, tone: 'danger' },
    { label: 'E1: Tier 1', range: '[1, 500]', sample: 'w = 250', out: '$5.00', x: 174, w: 148, tone: 'ok' },
    { label: 'E2: Tier 2', range: '[501, 2000]', sample: 'w = 1200', out: '$12.00', x: 332, w: 152, tone: 'accent' },
    { label: 'E3: Tier 3', range: '[2001, 10000]', sample: 'w = 5000', out: '$25.00', x: 494, w: 154, tone: 'teal' },
    { label: 'E4: Invalid High', range: '[10001, +inf)', sample: 'w = 15000', out: 'Overweight', x: 658, w: 144, tone: 'danger' },
  ] as const;

  const toneMap = {
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
  };

  return (
    <svg
      viewBox="0 0 820 182"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Equivalence Partitioning of package weight in grams into 3 valid tiers and 2 invalid classes"
    >
      <rect x="8" y="8" width="804" height="166" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Domain Partitioning: calculate_shipping_cents(weight_grams: int)
      </text>

      {classes.map((c) => {
        const p = toneMap[c.tone];
        return (
          <g key={c.label} transform={`translate(${c.x}, 44)`}>
            <rect x="0" y="0" width={c.w} height="92" rx="8" fill={p.fill} stroke={p.stroke} strokeWidth="1.6" />
            <text x={c.w / 2} y="20" textAnchor="middle" fontSize="10.2" fontWeight="700" fill={p.text}>
              {c.label}
            </text>
            <text x={c.w / 2} y="40" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.range}
            </text>
            <text x={c.w / 2} y="60" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {c.sample}
            </text>
            <text x={c.w / 2} y="79" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={p.text}>
              -&gt; {c.out}
            </text>
          </g>
        );
      })}

      <text x="410" y="158" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Partition Invariant: E0 ∪ E1 ∪ E2 ∪ E3 ∪ E4 = ℤ (complete) and Ei ∩ Ej = ∅ for i ≠ j (disjoint)
      </text>
    </svg>
  );
}

function BvaStencilSvg() {
  const points = [
    { val: '9', role: 'min - 1', zone: 'Invalid / Tier 0', tone: 'danger', x: 102 },
    { val: '10', role: 'min', zone: 'Left Edge (In)', tone: 'ok', x: 204 },
    { val: '11', role: 'min + 1', zone: 'Interior', tone: 'accent', x: 306 },
    { val: '48', role: 'max - 1', zone: 'Interior', tone: 'accent', x: 514 },
    { val: '49', role: 'max', zone: 'Right Edge (In)', tone: 'ok', x: 616 },
    { val: '50', role: 'max + 1', zone: 'Next Partition', tone: 'warn', x: 718 },
  ] as const;

  const toneStyle = {
    danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
    ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
    accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
    warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  };

  return (
    <svg
      viewBox="0 0 820 184"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="6-point Boundary Value Analysis stencil around integer interval [10, 49]: 9, 10, 11 and 48, 49, 50"
    >
      <rect x="8" y="8" width="804" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        3-Value Boundary Stencil for Valid Partition [min = 10, max = 49]
      </text>

      {/* Valid interval bracket */}
      <rect x="158" y="46" width="504" height="16" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="410" y="58" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Valid Partition [10 .. 49] (40 integers)
      </text>

      {/* Number line */}
      <line x1="40" y1="84" x2="780" y2="84" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="410" y="79" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        · · · interior [12..47] · · ·
      </text>

      {points.map((pt) => {
        const s = toneStyle[pt.tone];
        return (
          <g key={pt.val}>
            <circle cx={pt.x} cy="84" r="5" fill={s.stroke} />
            <rect x={pt.x - 44} y="96" width="88" height="54" rx="7" fill={s.fill} stroke={s.stroke} strokeWidth="1.5" />
            <text x={pt.x} y="114" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
              {pt.val}
            </text>
            <text x={pt.x} y="129" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={s.text}>
              {pt.role}
            </text>
            <text x={pt.x} y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
              {pt.zone}
            </text>
          </g>
        );
      })}

      <text x="410" y="167" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Changing (&gt;= 10) to (&gt; 10) flips ONLY x=10; changing (&lt;= 49) to (&lt; 49) flips ONLY x=49!
      </text>
    </svg>
  );
}

function DecisionTableSvg() {
  const cols = [
    { id: 'R1', c1: 'T', c2: '-', c3: '-', action: 'Free Ship', weight: '2^2 = 4', tone: 'ok' },
    { id: 'R2', c1: 'F', c2: 'F', c3: 'T', action: 'Free Ship', weight: '2^0 = 1', tone: 'ok' },
    { id: 'R3', c1: 'F', c2: 'F', c3: 'F', action: 'Charge $7', weight: '2^0 = 1', tone: 'accent' },
    { id: 'R4', c1: 'F', c2: 'T', c3: '-', action: 'Free Ship', weight: '2^1 = 2', tone: 'warn' },
  ] as const;

  return (
    <svg
      viewBox="0 0 820 186"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Collapsed Decision Table for 3 boolean shipping conditions summing rule weights 4 + 1 + 1 + 2 = 8 = 2^3"
    >
      <rect x="8" y="8" width="804" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Collapsed Decision Table: Free Shipping (n = 3 conditions =&gt; 2^3 = 8 combinations)
      </text>

      {/* Left stub labels */}
      {[
        { label: 'Rule Column', y: 44, h: 24, bold: true },
        { label: 'C1: VIP Member?', y: 70, h: 22, bold: false },
        { label: 'C2: Valid Coupon?', y: 94, h: 22, bold: false },
        { label: 'C3: Subtotal >= $50?', y: 118, h: 22, bold: false },
        { label: 'Action & Weight', y: 142, h: 26, bold: true },
      ].map((r) => (
        <g key={r.label}>
          <rect x="24" y={r.y} width="190" height={r.h} rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
          <text x="34" y={r.y + 15} fontSize="9.8" fontWeight={r.bold ? '700' : '600'} fontFamily="var(--font-mono)" fill="var(--text)">
            {r.label}
          </text>
        </g>
      ))}

      {cols.map((col, idx) => {
        const x = 224 + idx * 144;
        const borderCol = col.tone === 'ok' ? 'var(--ok)' : col.tone === 'warn' ? 'var(--warn)' : 'var(--accent)';
        const fillCol = col.tone === 'ok' ? 'var(--ok-soft)' : col.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)';
        return (
          <g key={col.id}>
            <rect x={x} y="44" width="134" height="24" rx="4" fill={fillCol} stroke={borderCol} />
            <text x={x + 67} y="60" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={borderCol}>
              {col.id}
            </text>

            {[col.c1, col.c2, col.c3].map((v, rIdx) => (
              <g key={`${col.id}-${rIdx}`}>
                <rect x={x} y={70 + rIdx * 24} width="134" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x={x + 67} y={85 + rIdx * 24} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {v}
                </text>
              </g>
            ))}

            <rect x={x} y="142" width="134" height="26" rx="4" fill={fillCol} stroke={borderCol} />
            <text x={x + 67} y="159" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {col.action} ({col.weight})
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FsmPaymentLifecycleSvg() {
  return (
    <svg
      viewBox="0 0 820 180"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Finite State Machine for payment lifecycle showing valid 0-switch transitions and an invalid negative transition"
    >
      <defs>
        <marker id="fsm-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fsm-arr-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="164" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="24" y="29" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Payment Finite State Machine (FSM): 0-Switch Edges, 1-Switch Pairs &amp; Invalid-Transition Guards
      </text>

      {/* States */}
      <rect x="28" y="54" width="126" height="42" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="91" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CREATED
      </text>

      <rect x="234" y="54" width="136" height="42" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="302" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        AUTHORIZED
      </text>

      <rect x="454" y="54" width="134" height="42" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="521" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        CAPTURED
      </text>

      <rect x="668" y="54" width="124" height="42" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="730" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        REFUNDED
      </text>

      {/* Valid transitions */}
      <line x1="154" y1="75" x2="228" y2="75" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fsm-arr-ok)" />
      <text x="191" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        auth()
      </text>

      <line x1="370" y1="75" x2="448" y2="75" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fsm-arr-ok)" />
      <text x="409" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        capture()
      </text>

      <line x1="588" y1="75" x2="662" y2="75" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fsm-arr-ok)" />
      <text x="625" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        refund()
      </text>

      {/* Invalid transition */}
      <path d="M 521 96 C 521 138, 302 138, 302 100" fill="none" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#fsm-arr-bad)" />
      <text x="411" y="142" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Negative Test: CAPTURED --auth()--&gt; InvalidStateError (reject double-auth!)
      </text>

      <text x="410" y="161" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        0-Switch = every valid arrow once · 1-Switch = every adjacent pair (e.g. auth() then capture(), capture() then refund())
      </text>
    </svg>
  );
}

export const blackBoxPartitioningAndBvaTopic: Topic = {
  id: 'black-box-partitioning-and-bva',
  number: '1.1',
  title: 'Verification vs. Validation, Equivalence Partitioning & Boundary Value Analysis',
  summary:
    'Start from software testing axioms and the Reachability–Infection–Propagation (RIP) fault chain, collapse infinite domains via Equivalence Partitioning (EP) and Pairwise Combinatorial Testing, catch off-by-one defects using Boundary Value Analysis (BVA), and cover complex logic with Decision Tables and Finite State Machines (FSMs).',
  status: 'ready',
  sections: [
    {
      id: 'verification-validation-rip',
      number: '1.1.1',
      title: 'Verification, Validation & the RIP Fault Model',
      depth: 'concept',
      summary:
        'Distinguish Verification ("building the system right") from Validation ("building the right system"), apply Dijkstra’s testing bound, and trace how a static Fault becomes an Error and an observable Failure via Reachability, Infection, and Propagation (RIP).',
      prerequisites: [],
      terms: [
        'Test Oracle',
        'Verification vs. Validation',
        'Fault–Error–Failure',
        'Reachability, Infection, Propagation (RIP)',
      ],
      slides: [
        {
          id: 'tiny-function-testing-onramp',
          title: 'Why Systematic Testing Exists: From a 5-Line Function to Test Oracles',
          subtitle: 'Building first-principles testing intuition on a tiny shipping calculator before scaling up',
          tag: 'Concept · Zero-Jargon On-Ramp',
          fragments: 2,
          takeaway:
            'Because even a 5-line function accepts billions of integers, systematic testing replaces random examples with explicit Specifications, exact Test Oracles, and boundary probes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="A Tiny Function With Hidden Boundary Traps"
                filename="shipping.py"
                language="python"
                code={`def shipping_fee_cents(weight_grams: int) -> int:
    if weight_grams <= 0:
        raise ValueError("weight must be positive")
    if weight_grams < 500:   # BUG: spec says "<= 500" costs $5.00 (500 cents)!
        return 500
    return 1200

# Smoke test (passes!): assert shipping_fee_cents(250) == 500
# Boundary test (fails!): assert shipping_fee_cents(500) == 500  -> got 1200!`}
                steps={[
                  {
                    title: '1. Guard for Invalid Inputs',
                    lines: [2, 3],
                    tag: 'Specification Rule 1',
                    explanation:
                      'Any non-positive package weight (0 or negative) violates the domain rule and must raise ValueError.',
                  },
                  {
                    title: '2. Off-by-One Threshold (< vs <=)',
                    lines: [4, 5, 6],
                    tag: 'Hidden Fault',
                    explanation:
                      'The spec states weights 1..500 g cost 500 cents ($5.00). Writing "< 500" instead of "<= 500" overcharges 500 g packages by $7.00.',
                  },
                  {
                    title: '3. Why Smoke Tests Miss It',
                    lines: [8, 9],
                    tag: 'Test Oracle',
                    explanation:
                      'Testing weight=250 returns 500 and passes! Only probing the exact boundary (500) with an exact oracle (== 500) catches the bug.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Core Vocabulary (Plain English)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Specification (Spec):</strong> The written rule stating what valid and invalid inputs must return.
                      </li>
                      <li>
                        <strong>Test Oracle:</strong> The check (e.g., <code>assert fee == 500</code>) deciding whether the actual output matches the spec.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why Not Test Every Input?
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Even a 64-bit integer has <MathFormula tex="2^{64} \approx 1.84 \times 10^{19}" /> values—at 10 million
                      calls/second, checking them all takes <strong>58,000+ years</strong>. Instead, we group inputs into
                      ranges that behave alike and test their boundaries!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 6-line function above step by step before reading any terminology. Notice how natural
                the problem is: <code>shipping_fee_cents</code> takes a single integer <code>weight_grams</code> and is
                supposed to charge 500 cents for packages up to and including 500 grams, or 1200 cents above 500 grams.
              </p>
              <p>
                If you write one casual smoke test—<code>shipping_fee_cents(250) == 500</code>—every line of code runs,
                and the test turns green! Yet a customer shipping an exact 500-gram parcel gets charged $12.00 instead
                of $5.00. Throughout Chapter 1, we turn that intuition into a repeatable engineering method: defining
                crisp <strong>Specifications</strong> and <strong>Test Oracles</strong>, partitioning input domains,
                probing boundaries (<code>499, 500, 501</code>), and structuring clean unit tests.
              </p>
            </>
          ),
          terms: ['Test Oracle'],
        },
        {
          id: 'verification-vs-validation',
          title: 'Verification vs. Validation & Why Testing Cannot Prove Zero Bugs',
          subtitle: 'Building the system right against its specification vs. building the right system for reality',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Verification checks conformance to a written specification; Validation checks fitness for real-world user intent—and testing only proves bug presence, never bug absence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VerificationVsValidationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Verification Failure vs. Validation Failure</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Unit tests verify internal equations against your written specification. In the 1999 Mars Climate
                      Orbiter loss, software computed impulse accurately in pound-force seconds (Verification passed),
                      yet failed end-to-end metric newton-seconds interface intent (Validation failed!).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Combinatorial Input Explosion
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even a pure 2-argument 64-bit integer adder has <MathFormula tex="2^{128} \approx 3.4 \times 10^{38}" />{' '}
                      inputs. Systematic black-box testing replaces random guessing with finite mathematical sampling of
                      equivalence regions and edge values.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the two panels in the diagram side by side:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Verification):</strong> Starts from your <em>Written Spec</em> (rules, bounds, error
                  codes) and checks whether your <em>Code &amp; Unit Suite</em> obeys it—answering{' '}
                  <em>&quot;Are we building the system right?&quot;</em> The orange blind-spot box warns that 100%
                  passing unit tests only prove consistency with the written spec: if the spec itself encoded the wrong
                  tax rate or physical unit (like pound-force seconds instead of newton-seconds on the Mars Climate
                  Orbiter), Verification stays green while the mission fails.
                </li>
                <li>
                  <strong>Right Panel (Validation):</strong> Starts from <em>Real World Intent</em> (actual user needs,
                  external APIs, physical hardware) and checks <em>Observed Behavior</em>—answering{' '}
                  <em>&quot;Are we building the right system?&quot;</em>
                </li>
              </ul>
              <Callout kind="invariant" title="Dijkstra’s Testing Axiom (1970)">
                Program testing can be used to show the <strong>presence</strong> of bugs, but never to show their{' '}
                <strong>absence</strong>. Your job as a test designer is not to write comforting happy-path checks that
                pass—it is to maximize the probability of falsifying broken assumptions per test CPU-second.
              </Callout>
            </>
          ),
          terms: ['Verification vs. Validation'],
          references: [
            {
              label: 'The Art of Software Testing (3rd ed.) — Ch. 1–2',
              authors: 'Myers, G. J., Sandler, C., & Badgett, T.',
              venue: 'John Wiley & Sons',
              year: 2011,
            },
            {
              label: 'Notes on Structured Programming (EWD249)',
              authors: 'Dijkstra, E. W.',
              venue: 'Eindhoven University of Technology',
              year: 1970,
            },
          ],
        },
        {
          id: 'fault-error-failure-rip',
          title: 'Fault–Error–Failure & Reachability–Infection–Propagation (RIP)',
          subtitle: 'Why executing a buggy line is necessary—but never sufficient—for a test to catch a defect',
          tag: 'Concept · Fault Model',
          fragments: 2,
          takeaway:
            'A static Fault triggers a test Failure if and only if an input Reaches it, Infects program state into an Error, and Propagates that error to an observed test oracle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RipModelSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Reachability Alone Lies</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <code>discount_pct(qty)</code> mistakenly writes <code>if qty &gt; 50:</code> instead of{' '}
                      <code>&gt;= 50</code>, calling <code>discount_pct(75)</code> achieves <strong>Reachability</strong>{' '}
                      (100% line coverage!) yet causes zero <strong>Infection</strong> because{' '}
                      <code>(75 &gt; 50) == (75 &gt;= 50)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Infection Without Propagation Fails Silently
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even when an input infects an internal variable, a subsequent <code>clamp(0, x)</code> or an overly
                      weak assertion (e.g., <code>assert result is not None</code>) breaks <strong>Propagation</strong>,
                      producing a silent green Continuous Integration (CI) run.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four boxes in the diagram from left to right. A <strong>Fault</strong> is the static typo sitting
                dormant in your source file (for example, <code>if qty &gt; 50</code> instead of <code>&gt;= 50</code>).
                For a test to actually catch that fault, three consecutive events must succeed:
              </p>
              <ol>
                <li>
                  <strong>Reachability (R):</strong> Control flow must actually execute the buggy line (passing{' '}
                  <code>qty = 75</code> reaches it).
                </li>
                <li>
                  <strong>Infection (I):</strong> Executing the buggy line must produce an internal state that differs from
                  the fixed program. Notice that <code>qty = 75</code> fails Step 2 because{' '}
                  <code>75 &gt; 50</code> and <code>75 &gt;= 50</code> both evaluate to <code>True</code>! Only{' '}
                  <code>qty = 50</code> creates an infected rate (<code>10</code> instead of <code>20</code>).
                </li>
                <li>
                  <strong>Propagation (P):</strong> That infected internal state must survive until the return value or
                  output, AND your test oracle must inspect it closely enough to fail (asserting{' '}
                  <code>result is not None</code> breaks P; asserting <code>result == 20</code> preserves P).
                </li>
              </ol>
              <Callout kind="pitfall" title="100% Coverage Only Guarantees R (Never I or P)">
                Line and Branch coverage only prove <strong>Reachability</strong>. Boundary Value Analysis targets{' '}
                <strong>Infection</strong> (choosing inputs where buggy vs. fixed logic diverge), and strong exact
                assertions enforce <strong>Propagation</strong>.
              </Callout>
            </>
          ),
          terms: ['Fault–Error–Failure', 'Reachability, Infection, Propagation (RIP)'],
          references: [
            {
              label: 'Introduction to Software Testing (2nd ed.) — Ch. 1–2 (RIPR Model)',
              authors: 'Ammann, P., & Offutt, J.',
              venue: 'Cambridge University Press',
              year: 2016,
            },
          ],
        },
        {
          id: 'rip-worked-walkthrough',
          title: 'Hand-Traceable RIP Walkthrough: Masked vs. Propagated Faults',
          subtitle: 'Tracing exact program variables step by step for an off-by-one loop defect',
          tag: 'Concept · Worked Trace',
          fragments: 0,
          takeaway:
            'Only inputs that break symmetry between the buggy and intended branches trigger Infection, and only exact assertions propagate that Error into a Failure.',
          visual: (
            <CodeWalkthrough
              title="Tracing Reachability, Infection & Propagation on an Off-by-One Bug"
              filename="slice_sum.py"
              language="python"
              code={`def sum_positive_prefix(nums: list[int], limit: int) -> int:
    total = 0
    # BUG: range(limit - 1) skips index (limit - 1)!
    for i in range(min(len(nums), limit - 1)):
        if nums[i] > 0:
            total += nums[i]
    return total

# Test A (Weak): sum_positive_prefix([4, -2, 9], limit=2) -> total=4 (passes!)
# Test B (Strong): sum_positive_prefix([4, 5, 9], limit=2) -> 4 != 9 (CAUGHT!)`}
              steps={[
                {
                  title: '1. Static Fault in Loop Upper Bound',
                  lines: [3, 4],
                  tag: 'Fault',
                  explanation:
                    'The spec says "sum positive integers in the first `limit` elements" (indices 0..limit-1). Writing `limit - 1` inside `range(...)` stops one element early.',
                },
                {
                  title: '2. Test A Reaches Fault With Zero Infection',
                  lines: [4, 5, 9],
                  tag: 'R=True, I=False',
                  explanation:
                    'With nums=[4, -2, 9] and limit=2, `range(2 - 1)` skips nums[1] = -2. Because -2 would have been ignored by `if nums[i] > 0` anyway, `total` stays 4—no state infection!',
                },
                {
                  title: '3. Test B Triggers Infection & Propagation',
                  lines: [4, 6, 7, 10],
                  tag: 'R ∧ I ∧ P',
                  explanation:
                    'With nums=[4, 5, 9] and limit=2, skipping nums[1] = 5 infects `total` (4 instead of 9), and `assert res == 9` propagates the error into a clear unit test failure.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through both calls on lines 9 and 10 of <code>slice_sum.py</code> by hand:
              </p>
              <ul>
                <li>
                  <strong>Test A (<code>[4, -2, 9]</code>, <code>limit=2</code>):</strong> Intended loop indices are{' '}
                  <code>0, 1</code>, but <code>range(limit - 1)</code> runs only <code>i = 0</code>. It adds{' '}
                  <code>nums[0] = 4</code> and skips <code>nums[1] = -2</code>. Because <code>-2</code> is negative and
                  would have been skipped by <code>if nums[i] &gt; 0</code> anyway, <code>total</code> equals{' '}
                  <code>4</code> in both the buggy and fixed versions! Reachability holds, yet <strong>Infection fails</strong>.
                </li>
                <li>
                  <strong>Test B (<code>[4, 5, 9]</code>, <code>limit=2</code>):</strong> Placing a positive value (
                  <code>5</code>) at the exact skipped index <code>limit - 1</code> forces <code>total</code> to diverge
                  (<code>4</code> vs. <code>9</code>), and asserting <code>res == 9</code> guarantees{' '}
                  <strong>Propagation</strong>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-vv-rip',
          title: 'Diagnostic Check: Verification, Validation & RIP',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'A bug escapes when an input fails Reachability, fails to Infect state differently from the spec, or fails to Propagate through a weak oracle.',
          visual: (
            <CheckQuestion
              scenario="A billing function has an off-by-one bug: `if cents > 1000: apply_fee()` instead of `>= 1000`. A unit test calls `bill(1500)` and asserts `assert res > 0`."
              prompt="Using the Reachability–Infection–Propagation (RIP) model, why does this test pass even though the buggy line executes?"
              options={[
                {
                  id: 'a',
                  label: 'Reachability failed because the `if` statement is never entered for `cents = 1500`',
                  detail: '1500 > 1000 is True, so the `if` branch is executed.',
                },
                {
                  id: 'b',
                  label: 'Infection failed (1500 > 1000 agrees with 1500 >= 1000) AND Propagation is weakened by `res > 0`',
                  detail: 'Both branches agree on 1500 (no state divergence), and `> 0` would mask fee errors too.',
                },
                {
                  id: 'c',
                  label: 'Validation failed because `cents` should be measured in dollars instead of cents',
                  detail: 'The defect here is an off-by-one relational operator against the existing spec.',
                },
                {
                  id: 'd',
                  label: 'Dijkstra’s theorem prevents any unit test from detecting relational operator faults',
                  detail: 'Tests cannot prove zero bugs, but they readily detect specific faults once RIP holds.',
                },
              ]}
              correctId="b"
              explanation="Input 1500 executes the faulty line (Reachability holds), but (1500 > 1000) and (1500 >= 1000) both evaluate to True, so internal state is never Infected. Even if state had been infected by a fee error, asserting only `res > 0` instead of the exact expected total breaks Propagation."
            />
          ),
          notes: (
            <p>
              To catch this fault reliably, pick the exact boundary value <code>cents = 1000</code> (forcing{' '}
              <strong>Infection</strong>) and assert the exact fee-adjusted cent total (enforcing{' '}
              <strong>Propagation</strong>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'equivalence-partitioning-bva',
      number: '1.1.2',
      title: 'Equivalence Partitioning (EP), Combinatorial Reduction & Boundary Value Analysis (BVA)',
      depth: 'mechanism',
      summary:
        'Partition infinite input spaces into disjoint valid/invalid Equivalence Classes, beat multi-parameter Cartesian explosion with Pairwise (t-wise) Covering Arrays, and apply the 6-point Boundary Value Analysis (BVA) stencil to catch off-by-one bugs.',
      prerequisites: ['Section 1.1.1 (RIP Fault Model)'],
      terms: [
        'Equivalence Partitioning (EP)',
        'Boundary Value Analysis (BVA)',
        'Pairwise / Combinatorial (t-wise) Testing',
      ],
      slides: [
        {
          id: 'equivalence-partitioning-formal',
          title: 'Equivalence Partitioning (EP): Collapsing Infinite Domains',
          subtitle: 'Partitioning input space D into finite disjoint classes E1..Ek with shared behavioral expectations',
          tag: 'Mechanism · Input Space',
          fragments: 2,
          takeaway:
            'Equivalence Partitioning covers every valid and invalid behavioral region with one representative per class—provided you verify both valid combinations and invalid rejections.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <EquivalencePartitionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Normal vs. Robust Equivalence Partitioning</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Normal EP</strong> samples only valid partitions (<code>E1, E2, E3</code>).{' '}
                      <strong>Robust EP</strong> explicitly includes invalid classes (<code>E0 &lt;= 0</code>,{' '}
                      <code>E4 &gt; 10000</code>, <code>null</code>, non-integer strings), catching missing guard
                      clauses.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Weak vs. Strong Multi-Parameter Partitioning
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If Parameter A has 3 classes and Parameter B has 4, <strong>Weak EP</strong> tests each class at
                      least once (<MathFormula tex="\max(3, 4) = 4" /> tests), whereas <strong>Strong EP</strong> takes
                      their Cartesian product (<MathFormula tex="3 \times 4 = 12" /> tests)—motivating{' '}
                      <code>t</code>-wise reduction!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the five boxes in <code>EquivalencePartitionSvg</code> from left to right. Every possible integer
                weight falls into exactly one of the five buckets: <code>E0</code> (invalid non-positive weights{' '}
                <code>&lt;= 0</code>), three valid pricing tiers (<code>E1: [1, 500]</code>, <code>E2: [501, 2000]</code>
                , <code>E3: [2001, 10000]</code>), and <code>E4</code> (invalid overweight <code>&gt;= 10001</code>).
                Because the union covers all integers without gaps (<strong>complete</strong>) and no two boxes overlap (
                <strong>disjoint</strong>), picking one representative per box collapses an infinite domain into 5 tests.
              </p>
              <p>
                Notice a subtle rule for <strong>invalid equivalence classes</strong>: always test invalid inputs{' '}
                <em>one at a time</em> against otherwise-valid parameters! If you pass{' '}
                <code>weight = -5</code> AND <code>country = &quot;INVALID&quot;</code> in the same test, an early
                validation failure on <code>country</code> masks whether <code>weight &lt;= 0</code> was ever checked.
              </p>
            </>
          ),
          terms: ['Equivalence Partitioning (EP)'],
          references: [
            {
              label: 'Introduction to Software Testing (2nd ed.) — Ch. 6 Input Space Partitioning',
              authors: 'Ammann, P., & Offutt, J.',
              venue: 'Cambridge University Press',
              year: 2016,
            },
          ],
        },
        {
          id: 'combinatorial-twise-reduction',
          title: 'Combinatorial (t-Wise) Testing: Beating Cartesian Explosion',
          subtitle: 'Why Pairwise (2-way) Covering Arrays detect most parameter interactions in O(v^2 log k) tests',
          tag: 'Mechanism · Combinatorics',
          fragments: 0,
          takeaway:
            'Kuhn, Wallace & Gallo (2004) showed software faults rarely require >2–4 simultaneous parameters; Pairwise Covering Arrays shrink 59,049 configurations down to ~15 tests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Derivation
                title="Combinatorial Explosion vs. Pairwise Covering Array Sizing (10 Flags x 3 Values)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Exhaustive Strong Equivalence Partitioning (k = 10, v = 3)',
                    tex: 'N_{\\text{exhaustive}} = v^k = 3^{10} = 59{,}049 \\text{ test cases}',
                    note: 'Testing every 10-way combination explodes exponentially as parameters k grow.',
                  },
                  {
                    label: 'Kuhn–Wallace–Gallo Empirical Interaction Law (NIST 2004)',
                    tex: '\\text{Most faults trigger at } t \\le 2 \\text{ (pairwise) to } t \\le 4\\text{; } t = 6 \\text{ reached } 100\\%',
                    note: 'Across medical devices, browsers, servers, and NASA software, 2-way interactions caught 70–97% of faults and 6-way caught 100%.',
                  },
                  {
                    label: 'Pairwise Covering Array CA(N; 2, k, v) Upper Bound',
                    tex: 'N_{\\text{pairwise}}(k, v) = O(v^2 \\log k) \\implies \\text{CA}(15;\\; 2,\\; 10,\\; 3) = 15 \\text{ tests!}',
                    note: 'Every pair of values across all C(10, 2) = 45 parameter pairs appears at least once—a 3,936x reduction!',
                  },
                ]}
              />
              <MetricChart
                title="Test Cases Required for 10 Parameters with 3 Equivalence Classes Each (3^10 Space)"
                defaultScale="log"
                items={[
                  {
                    label: 'Exhaustive (10-way)',
                    sublabel: '3^10 full Cartesian product',
                    value: 59049,
                    displayValue: '59,049 tests',
                    tone: 'danger',
                  },
                  {
                    label: '3-Way Covering Array',
                    sublabel: 'All triples of 3 parameters covered',
                    value: 59,
                    displayValue: '~59 tests',
                    tone: 'warn',
                  },
                  {
                    label: '2-Way Pairwise (In-Parameter-Order)',
                    sublabel: 'All C(10,2)=45 pairs covered (>= 1x)',
                    value: 15,
                    displayValue: '~15 tests',
                    tone: 'ok',
                  },
                ]}
                footnote="Covering Array sizes from In-Parameter-Order (IPO) / Pairwise Independent Combinatorial Testing (PICT) bounds for 10 ternary flags, following Kuhn, Wallace & Gallo (2004, National Institute of Standards and Technology (NIST))."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 3-step Derivation and logarithmic chart above: with 10 configuration flags that each have
                3 valid settings (say OS, browser, and compression), testing every combination requires{' '}
                <MathFormula tex="3^{10} = 59{,}049" /> runs—completely impractical in Continuous Integration (CI).
                Kuhn, Wallace, and Gallo (NIST, 2004) showed empirically across browsers, medical devices, and servers that
                almost all configuration defects are triggered by interactions between just 2 parameters at a time (and
                practically 100% by 4–6 parameters). A 2-way <strong>Covering Array</strong> packs all{' '}
                <MathFormula tex="\binom{10}{2} \times 3^2 = 405" /> parameter pairs into just <strong>15 test runs</strong>{' '}
                because each test row simultaneously exercises 45 pairs!
              </p>
              <Callout kind="research" title="NIST Interaction Rule of Thumb (Kuhn et al., 2004)">
                Start with <strong>2-way (Pairwise)</strong> testing for general feature flags and config matrices
                (~15–30 tests), and step up to <strong>3-way or 4-way</strong> Covering Arrays for safety-critical state
                or compiler option matrices.
              </Callout>
            </>
          ),
          terms: ['Pairwise / Combinatorial (t-wise) Testing'],
          references: [
            {
              label: 'Software Fault Interactions and Implications for Software Testing',
              authors: 'Kuhn, D. R., Wallace, D. R., & Gallo, A. M., Jr.',
              venue: 'IEEE Transactions on Software Engineering, 30(6), pp. 418–421',
              year: 2004,
            },
          ],
        },
        {
          id: 'boundary-value-analysis-stencil',
          title: 'Boundary Value Analysis (BVA): Why Bugs Cluster at Edges',
          subtitle: 'Formalizing the 3-value boundary stencil {min-1, min, min+1, max-1, max, max+1}',
          tag: 'Mechanism · Boundary Stencil',
          fragments: 2,
          takeaway:
            'Off-by-one defects (< vs <=, array index 0 vs 1, open vs closed intervals) agree across interior points and diverge ONLY right on the boundary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <BvaStencilSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. 2-Value vs. 3-Value BVA</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>2-Value BVA</strong> tests <code>&#123;min-1, min, max, max+1&#125;</code> (4 points per
                      closed interval). <strong>3-Value BVA</strong> adds <code>min+1</code> and <code>max-1</code> (6
                      points) to catch mutations in both directions (<code>&gt;=</code> vs <code>&gt;</code> AND{' '}
                      <code>==</code> vs <code>&gt;=</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Adjacent Partitions Share Boundaries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For contiguous tiers <code>[1..9]</code>, <code>[10..49]</code>, <code>[50..100]</code>, the{' '}
                      <code>min-1</code> of Tier 2 (<code>9</code>) IS the <code>max</code> of Tier 1! Deduplicating
                      shared boundaries tests <code>0, 1, 2, 9, 10, 11, 48, 49, 50, 51, 99, 100, 101</code> cleanly.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the number line in <code>BvaStencilSvg</code> around the valid partition <code>[10 .. 49]</code>.
                Interior values like <code>15</code> or <code>32</code> behave identically under <code>qty &gt;= 10</code>{' '}
                and <code>qty &gt; 10</code>—so interior points give zero Infection on off-by-one typos. Testing the
                three-point stencil at each edge puts the microscope right on the boundary:
              </p>
              <ul>
                <li>
                  <strong>Lower edge <code>{'{9, 10, 11}'}</code> (<code>min-1, min, min+1</code>):</strong> If the code
                  accidentally wrote <code>qty &gt; 10</code> instead of <code>qty &gt;= 10</code>, input{' '}
                  <code>10</code> flips from Valid to Invalid. If someone mistakenly wrote <code>qty == 10</code>,{' '}
                  <code>11</code> (<code>min+1</code>) catches the collapsed branch!
                </li>
                <li>
                  <strong>Upper edge <code>{'{48, 49, 50}'}</code> (<code>max-1, max, max+1</code>):</strong> Catches both{' '}
                  <code>qty &lt; 49</code> (fails at <code>49</code>) and <code>qty &lt;= 50</code> (fails at{' '}
                  <code>50</code>).
                </li>
              </ul>
            </>
          ),
          terms: ['Boundary Value Analysis (BVA)'],
          references: [
            {
              label: 'The Art of Software Testing (3rd ed.) — Ch. 4 Test-Case Design (BVA)',
              authors: 'Myers, G. J., Sandler, C., & Badgett, T.',
              venue: 'John Wiley & Sons',
              year: 2011,
            },
          ],
        },
        {
          id: 'bva-binary-search-walkthrough',
          title: 'Worked BVA Walkthrough: Classic Off-by-One in Binary Search',
          subtitle: 'Tracing hi = len(arr) - 1 vs hi = len(arr) and while lo < hi vs lo <= hi',
          tag: 'Mechanism · Worked Example',
          fragments: 0,
          takeaway:
            'Empty slices, single-element arrays, and first/last index hits (0 and n-1) expose loop-termination off-by-one bugs that mid-array searches miss.',
          visual: (
            <CodeWalkthrough
              title="Catching Binary Search Boundary Bugs via BVA Edges"
              filename="binary_search.py"
              language="python"
              code={`def binary_search(arr: list[int], target: int) -> int:
    lo, hi = 0, len(arr) - 1
    # BUG: lo < hi instead of lo <= hi fails when target is at final lo == hi!
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`}
              steps={[
                {
                  title: '1. Interior EP Sample Passes Falsely',
                  lines: [2, 4, 5, 6, 7],
                  tag: 'False Green',
                  explanation:
                    'Calling binary_search([10, 20, 30, 40, 50], 30) hits arr[mid] == 30 on iteration 1 (mid = 2) and returns 2; target = 10 hits mid = 0 on iteration 2 and returns 0—making casual smoke tests pass.',
                },
                {
                  title: '2. BVA Singleton Edge ([42], 42) Fails Immediately',
                  lines: [2, 4, 12],
                  tag: 'BVA Size = 1',
                  explanation:
                    'With arr = [42] and target = 42, lo = 0 and hi = 0. Because `0 < 0` is False, the loop never executes and returns -1!',
                },
                {
                  title: '3. BVA Index Endpoints (0 and n - 1) Expose Shrinking Window',
                  lines: [4, 8, 9, 10, 11, 12],
                  tag: 'BVA Endpoints',
                  explanation:
                    'With arr = [10, 20, 30, 40] and target = 40, search narrows to lo = 3, hi = 3, then `lo < hi` exits prematurely and returns -1. Testing size 0, size 1, index 0, and index n-1 kills every loop-bound bug.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace <code>binary_search([10, 20, 30, 40], 40)</code> step by step to see why the bug hides from casual
                tests:
              </p>
              <ol>
                <li>
                  Start: <code>lo = 0, hi = 3</code>. Since <code>0 &lt; 3</code>, compute <code>mid = 1</code> (
                  <code>arr[1] = 20 &lt; 40</code>), so <code>lo</code> advances to <code>mid + 1 = 2</code>.
                </li>
                <li>
                  Iteration 2: <code>lo = 2, hi = 3</code>. Since <code>2 &lt; 3</code>, compute <code>mid = 2</code> (
                  <code>arr[2] = 30 &lt; 40</code>), so <code>lo</code> advances to <code>3</code>.
                </li>
                <li>
                  Iteration 3: Now <code>lo = 3, hi = 3</code>. The correct loop condition <code>lo &lt;= hi</code> would
                  check <code>arr[3] == 40</code> and return <code>3</code>, but buggy <code>lo &lt; hi</code> exits
                  and falsely returns <code>-1</code>!
                </li>
              </ol>
              <p>
                Always test both <strong>collection cardinality</strong> boundaries (<code>len = 0, 1, 2</code>) and{' '}
                <strong>target position</strong> boundaries (before first, index <code>0</code>, interior, index{' '}
                <code>n - 1</code>, after last).
              </p>
            </>
          ),
        },
        {
          id: 'check-ep-bva',
          title: 'Diagnostic Check: Equivalence Partitioning & BVA',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            '3-value BVA exercises min-1, min, min+1, max-1, max, and max+1 per boundary, while Pairwise (2-way) testing hits every parameter-pair interaction without exponential growth.',
          visual: (
            <CheckQuestion
              scenario="An integer input `age` has two valid partitions: [0, 17] (Minor) and [18, 120] (Adult), plus invalid regions (< 0 and > 120)."
              prompt="Which minimal deduplicated test set applies 3-Value Boundary Value Analysis (BVA) across both valid partitions and both invalid boundaries?"
              options={[
                {
                  id: 'a',
                  label: '{-1, 0, 1, 16, 17, 18, 19, 119, 120, 121}',
                  detail: 'Probes min-1, min, min+1 and max-1, max, max+1 around 0, 17/18, and 120.',
                },
                {
                  id: 'b',
                  label: '{-10, 8, 50, 200}',
                  detail: 'Only samples one interior point per Equivalence Partition (misses all edges).',
                },
                {
                  id: 'c',
                  label: '{0, 17, 18, 120}',
                  detail: 'Omits invalid edge probes (-1, 121) and interior neighbor probes (1, 16, 19, 119).',
                },
                {
                  id: 'd',
                  label: '{-1, 0, 17, 18, 120, 121}',
                  detail: 'This is 2-Value BVA (missing min+1 and max-1 interior neighbors like 1, 16, 19, 119).',
                },
              ]}
              correctId="a"
              explanation="3-Value BVA covers {min-1, min, min+1, max-1, max, max+1} around every partition boundary: {-1, 0, 1} for lower edge 0; {16, 17, 18, 19} around the 17/18 split (where max=17 overlaps min-1=17 and max+1=18 overlaps min=18); and {119, 120, 121} around upper edge 120."
            />
          ),
          notes: (
            <p>
              Notice how Option D is 2-Value BVA (6 points) and Option B is pure interior Equivalence Partitioning (4
              points). Option A adds just 4 extra neighbor values (<code>1, 16, 19, 119</code>) to catch{' '}
              <code>==</code>-instead-of-range faults as well as <code>&lt;</code> vs <code>&lt;=</code> off-by-ones.
            </p>
          ),
        },
      ],
    },
    {
      id: 'systems-boundaries-decision-fsm',
      number: '1.1.3',
      title: 'Systems Edge Boundaries, Decision Tables & Finite State Machines (FSMs)',
      depth: 'internals',
      summary:
        'Guard against hardware two’s-complement INT_MIN negation Undefined Behavior (UB), UTF-8 vs. grapheme lengths, and Daylight Saving Time (DST) clock rollovers; verify business-rule completeness with Decision Tables; and test Finite State Machines (FSMs) with 0-switch, 1-switch, and negative arcs.',
      prerequisites: ['Section 1.1.2 (EP & BVA)'],
      terms: [
        'INT_MIN Negation Overflow',
        'Decision Table Completeness',
        'Finite State Machine (FSM) 0-Switch / 1-Switch',
      ],
      slides: [
        {
          id: 'systems-runtime-boundaries',
          title: 'Systems & Runtime Boundary Traps: Two’s-Complement, Unicode & Clocks',
          subtitle: 'Where simple intervals hit Minimum Signed Integer (INT_MIN) overflow, Unicode (UTF-8), and Daylight Saving Time (DST)',
          tag: 'Internals · Hostile Edges',
          fragments: 3,
          takeaway:
            'Real boundary bugs hide at asymmetric signed ranges (-INT_MIN), multi-byte UTF-8 vs. grapheme lengths, and non-monotonic Daylight Saving Time (DST) jumps.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    1. Asymmetric Signed Range (INT_MIN)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    32-bit two’s-complement spans <code>[-2,147,483,648, +2,147,483,647]</code>. Negating{' '}
                    <code>INT_MIN</code> has no positive 32-bit representation: it triggers{' '}
                    <strong>Undefined Behavior (UB)</strong> in C/C++, returns a <em>negative</em> value in Java{' '}
                    <code>Math.abs(Integer.MIN_VALUE)</code>, and panics in debug Rust!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Unicode (UTF-8) &amp; Buffer Capacities
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    String truncation at byte limit 10 can slice mid-codepoint and produce invalid{' '}
                    <strong>UTF-8</strong>! <code>&quot;café&quot;</code> is 5 bytes / 4 scalar code points;{' '}
                    <code>&quot;👍🏽&quot;</code> is 8 bytes / 2 code points / 1 grapheme. Also test empty (<code>0</code>
                    ), 1, exact page/chunk (<code>4096</code>), and <code>4097</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. Leap Years &amp; Daylight Saving Time (DST)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Midnight <code>23:59:59 -&gt; 00:00:00</code>, Feb 29 (<code>2024-02-29 + 1yr</code>), leap-year
                    century rule (<code>1900</code> false, <code>2000</code> true), and{' '}
                    <strong>Daylight Saving Time (DST)</strong> spring-forward (<code>02:30</code> does not exist!) or
                    fall-back (<code>01:30</code> occurs twice!).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Standard textbook BVA covers numeric intervals, but production outages disproportionately strike{' '}
                <strong>representation boundaries</strong> baked into hardware, text encodings, and calendars:
              </p>
              <ul>
                <li>
                  <strong>Two&apos;s-Complement Asymmetry (<code>INT_MIN</code>):</strong> Signed 32-bit integers store{' '}
                  <code>-2^31</code> down to <code>2^31 - 1</code> because zero takes one positive slot. Negating{' '}
                  <code>-2,147,483,648</code> overflows! In C/C++, signed overflow is <strong>Undefined Behavior (UB)</strong>—meaning
                  the compiler is legally allowed to assume <code>abs(x) &gt;= 0</code> and delete negative guards at{' '}
                  <code>-O2</code>.
                </li>
                <li>
                  <strong>UTF-8 vs. Grapheme Lengths:</strong> Unicode encodes emojis and accented characters across 1–4
                  bytes; slicing at raw byte count <code>10</code> can split a multi-byte character in half.
                </li>
                <li>
                  <strong>Non-Monotonic Clocks:</strong> Never assume every local day has 86,400 seconds or that{' '}
                  <code>now()</code> never jumps backward during Network Time Protocol (NTP) slews or fall-back DST
                  transitions.
                </li>
              </ul>
            </>
          ),
          terms: ['INT_MIN Negation Overflow'],
        },
        {
          id: 'int-min-ub-walkthrough',
          title: 'Internals Trace: Why -INT_MIN Breaks Naive C Guards',
          subtitle: 'Comparing UB-prone signed negation against unsigned bit-width-safe negation',
          tag: 'Internals · C Undefined Behavior',
          fragments: 0,
          takeaway:
            'Test INT_MIN, -1, 0, +1, and INT_MAX whenever arithmetic touches signed boundaries, and widen or cast to unsigned before negation.',
          visual: (
            <CodeWalkthrough
              title="Signed Negation UB on INT_MIN vs. Safe Unsigned Magnitude"
              filename="safe_abs.c"
              language="c"
              code={`#include <stdint.h>
#include <limits.h>

int32_t buggy_abs(int32_t x) {
    return (x < 0) ? -x : x;   // BVA hit at INT_MIN (-2^31): UB!
}

uint32_t safe_abs_u32(int32_t x) {
    if (x >= 0) return (uint32_t)x;
    // Cast BEFORE negating: -(uint32_t)INT_MIN wraps well-defined mod 2^32!
    return 0u - (uint32_t)x;
}`}
              steps={[
                {
                  title: '1. Interior Values Pass Without Triggering UB',
                  lines: [4, 5],
                  tag: 'EP Interior',
                  explanation:
                    'For x = -42 or x = 42, -x fits cleanly inside int32_t [-2^31, 2^31 - 1]. Standard random unit tests almost never sample -2,147,483,648.',
                },
                {
                  title: '2. BVA Edge INT_MIN Triggers Signed Overflow UB',
                  lines: [5],
                  tag: 'BVA INT_MIN',
                  explanation:
                    'At x = INT_MIN (-2147483648), +2147483648 exceeds INT_MAX (+2147483647). Under Undefined Behavior Sanitizer (-fsanitize=undefined), line 5 traps immediately; under -O2, the compiler may assume result >= 0 and miscompile callers!',
                },
                {
                  title: '3. Cast to Unsigned First for Exact 2^31 Magnitude',
                  lines: [8, 9, 10, 11],
                  tag: 'Safe Fix',
                  explanation:
                    'Unsigned arithmetic in C/C++ is well-defined modulo 2^32. Returning uint32_t and negating after `(uint32_t)x` yields exact 2147483648u with zero UB.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Follow the three steps in <code>safe_abs.c</code>: any interior negative integer such as{' '}
                <code>x = -42</code> negates cleanly to <code>+42</code>, hiding the defect from random smoke tests. At
                the exact 32-bit minimum <code>INT_MIN</code> (<code>-2,147,483,648</code>), <code>+2,147,483,648</code>{' '}
                does not fit in <code>int32_t</code> (whose maximum is <code>+2,147,483,647</code>). Casting to{' '}
                <code>uint32_t</code> <em>before</em> negating (<code>0u - (uint32_t)x</code>) uses well-defined
                unsigned wrap-around modulo <MathFormula tex="2^{32}" /> to return the exact magnitude{' '}
                <code>2,147,483,648u</code>. Always include language-type edge constants (<code>INT_MIN</code>,{' '}
                <code>INT_MAX</code>, <code>UINT64_MAX</code>, <code>NaN</code>, <code>-0.0</code>, <code>+Inf</code>)
                in boundary test checklists.
              </p>
            </>
          ),
        },
        {
          id: 'decision-tables-completeness',
          title: 'Decision Tables: Proving Multi-Condition Rule Completeness',
          subtitle: 'Collapsing 2^n truth rows with don’t-care (-) stubs and checking weight conservation',
          tag: 'Internals · Business Logic',
          fragments: 2,
          takeaway:
            'A Decision Table turns prose requirements into an explicit partition of 2^n condition combinations; summing rule weights (2^#dashes) proves zero missing or overlapping rules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DecisionTableSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Completeness Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every don&apos;t-care dash (<code>-</code>) doubles the number of primitive rows a column covers.
                      For <MathFormula tex="n = 3" /> boolean conditions, the rule weights must sum cleanly:{' '}
                      <MathFormula tex="2^2 + 2^0 + 2^0 + 2^1 = 4 + 1 + 1 + 2 = 8 = 2^3" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Catching Contradictions &amp; Dead Branches
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If two columns overlap (share a concrete truth assignment) with <strong>different actions</strong>,
                      the specification has a contradiction! If weights sum below <MathFormula tex="2^n" />, an
                      unspecified case exists (like Rule <code>R4</code> in billing/shipping bugs!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read <code>DecisionTableSvg</code> column by column. Three boolean conditions (<code>VIP?</code>,{' '}
                <code>Coupon?</code>, <code>Subtotal &gt;= $50?</code>) create <MathFormula tex="2^3 = 8" /> full
                truth-table combinations. A dash (<code>-</code>) means &quot;don&apos;t care&quot;: column{' '}
                <code>R1</code> fixes <code>C1 = T</code> and leaves two dashes, so it represents{' '}
                <MathFormula tex="2^2 = 4" /> concrete scenarios at once. Checking the column weights{' '}
                <code>4 + 1 + 1 + 2 = 8</code> proves two things immediately: no scenario was forgotten (sum ={' '}
                <MathFormula tex="2^3" />), and no two rules accidentally contradict each other. Decision Tables shine
                whenever prose requirements contain nested <em>&quot;unless&quot;</em> or{' '}
                <em>&quot;except when&quot;</em> clauses.
              </p>
            </>
          ),
          terms: ['Decision Table Completeness'],
          references: [
            {
              label: 'The Art of Software Testing (3rd ed.) — Ch. 4 Cause-Effect Graphing & Decision Tables',
              authors: 'Myers, G. J., Sandler, C., & Badgett, T.',
              venue: 'John Wiley & Sons',
              year: 2011,
            },
          ],
        },
        {
          id: 'fsm-state-transition-testing',
          title: 'Finite State Machine (FSM) & State-Transition Coverage',
          subtitle: 'Verifying valid 0-switch hops, sequential 1-switch pairs, and invalid-transition rejections',
          tag: 'Internals · Stateful Behavior',
          fragments: 0,
          takeaway:
            '0-switch coverage hits every single transition once; 1-switch coverage tests sequential pairs (catching corrupted state left by step 1); negative tests enforce disallowed transitions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FsmPaymentLifecycleSvg />
              <StateTrace
                title="Tracing a 1-Switch Sequence + Invalid-Transition Negative Test on Payment FSM"
                columns={['FSM Field', 'Current Value', 'Transition']}
                steps={[
                  {
                    label: 'Init (CREATED)',
                    summary: 'Order initialized in CREATED state with zero captured cents.',
                    status: 'normal',
                    state: { status: 'CREATED', authorized_cents: '0', captured_cents: '0' },
                  },
                  {
                    label: '0-Switch: auth(5000)',
                    summary: 'Valid transition CREATED -> AUTHORIZED reserves 5000 cents.',
                    status: 'normal',
                    state: { status: 'AUTHORIZED', authorized_cents: '5000', captured_cents: '0' },
                  },
                  {
                    label: '1-Switch: capture()',
                    summary: 'Adjacent pair (auth -> capture) settles 5000 cents into CAPTURED.',
                    status: 'ok',
                    state: { status: 'CAPTURED', authorized_cents: '5000', captured_cents: '5000' },
                  },
                  {
                    label: 'Negative: auth() in CAPTURED',
                    summary: 'Disallowed event raises InvalidStateError and preserves CAPTURED invariants (no double-charge!).',
                    status: 'fault',
                    state: { status: 'CAPTURED (unchanged)', authorized_cents: '5000', captured_cents: '5000' },
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>FsmPaymentLifecycleSvg</code> alongside the 4-step <code>StateTrace</code> table. Testing
                each green arrow individually (<strong>0-switch coverage</strong>: <code>auth()</code>,{' '}
                <code>capture()</code>, <code>refund()</code>) is necessary but not sufficient: suppose{' '}
                <code>capture()</code> forgets to clear a pending-hold flag, which only corrupts a subsequent{' '}
                <code>refund()</code>. Individual 0-switch tests pass, whereas <strong>1-switch coverage</strong>{' '}
                (exercising every adjacent valid pair <code>auth() -&gt; capture()</code> and{' '}
                <code>capture() -&gt; refund()</code>) exposes carried-over state corruption immediately. Finally, the
                dashed red arrow (<code>Negative Test</code>) ensures calling <code>auth()</code> on an already{' '}
                <code>CAPTURED</code> order raises <code>InvalidStateError</code> instead of double-charging the customer.
              </p>
            </>
          ),
          terms: ['Finite State Machine (FSM) 0-Switch / 1-Switch'],
          references: [
            {
              label: 'Testing Software Design Modeled by Finite-State Machines',
              authors: 'Chow, T. S.',
              venue: 'IEEE Transactions on Software Engineering, SE-4(3), pp. 178–187',
              year: 1978,
            },
          ],
        },
        {
          id: 'check-internals-decision-fsm',
          title: 'Diagnostic Check: Systems Boundaries, Decision Tables & FSMs',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.3',
          fragments: 0,
          takeaway:
            'Rule weights must sum to 2^n without overlap, INT_MIN negation causes signed overflow UB, and negative FSM arcs verify illegal state transitions are rejected.',
          visual: (
            <CheckQuestion
              scenario="A specification has 4 independent boolean conditions (n = 4). An engineer writes 4 collapsed Decision Table columns whose don't-care counts are 2, 1, 1, and 0 dashes respectively, and confirms no two columns overlap."
              prompt="Using Decision Table weight conservation, how many primitive truth-table combinations are still missing from this specification?"
              options={[
                {
                  id: 'a',
                  label: '0 missing combinations (table is 100% complete)',
                  detail: '2^2 + 2^1 + 2^1 + 2^0 = 4 + 2 + 2 + 1 = 9, which is less than 2^4 = 16.',
                },
                {
                  id: 'b',
                  label: '4 missing combinations',
                  detail: '16 - 9 = 7 missing combinations, not 4.',
                },
                {
                  id: 'c',
                  label: '12 missing combinations',
                  detail: '4 columns with dashes cover 9 combinations, leaving 16 - 9 = 7 uncovered.',
                },
                {
                  id: 'd',
                  label: '7 missing combinations (9 covered out of 2^4 = 16)',
                  detail: '4 + 2 + 2 + 1 = 9 covered; 16 - 9 = 7 combinations remain unaddressed.',
                },
              ]}
              correctId="d"
              explanation="With n = 4 boolean conditions there are 2^4 = 16 total combinations. The four disjoint columns cover 2^2 + 2^1 + 2^1 + 2^0 = 4 + 2 + 2 + 1 = 9 combinations, leaving 16 - 9 = 7 unspecified combinations where the system behavior is undefined or prone to silent fallthrough bugs."
            />
          ),
          notes: (
            <p>
              Weight accounting (<MathFormula tex="\sum 2^{\text{dashes}} = 2^n" />) is an instant sanity check in design
              reviews: if the sum falls short of <MathFormula tex="2^n" />, ask &quot;what should happen in the
              remaining 7 cases?&quot; before writing code.
            </p>
          ),
        },
      ],
    },
  ],
};
