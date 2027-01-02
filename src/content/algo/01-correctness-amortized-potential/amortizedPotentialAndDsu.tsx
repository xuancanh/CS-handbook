import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { AmortizedPotentialLab } from './labs/AmortizedPotentialLab';

function FourPushCoinBankSvg() {
  const pushes = [
    { op: 'push(A)', cap: 'cap 0->1', actual: 1, fee: 3, bank: 2, tone: 'accent' as const, detail: 'alloc+A' },
    { op: 'push(B)', cap: 'cap 1->2', actual: 2, fee: 3, bank: 3, tone: 'warn' as const, detail: 'copy A+B' },
    { op: 'push(C)', cap: 'cap 2->4', actual: 3, fee: 3, bank: 3, tone: 'warn' as const, detail: 'copy 2+C' },
    { op: 'push(D)', cap: 'cap 4', actual: 1, fee: 3, bank: 5, tone: 'ok' as const, detail: 'fits slot' },
  ];

  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four dynamic array pushes paying a steady amortized fee of 3 coins each, comparing actual costs 1, 2, 3, 1 against a rising piggy-bank balance 2, 3, 3, 5"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Prepaid Fee Analogy: Charge c_hat = 3 Coins Per push() to Absorb Rare Copy Spikes
      </text>

      {pushes.map((p, idx) => {
        const x = 24 + idx * 201;
        const color = `var(--${p.tone})`;
        const soft = `var(--${p.tone}-soft)`;
        const border = `var(--${p.tone}-border)`;
        return (
          <g key={p.op}>
            <rect x={x} y={48} width="189" height="114" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x={x + 14} y={69} fontSize="11.2" fontWeight="700" fill={color}>
              {p.op}
            </text>
            <text x={x + 14} y={84} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {p.cap} · {p.detail}
            </text>
            <text x={x + 14} y={103} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              actual c_i = {p.actual} write{p.actual === 1 ? '' : 's'}
            </text>
            <text x={x + 14} y={120} fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              fee c_hat  = {p.fee} coins
            </text>
            <rect x={x + 12} y={131} width="165" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x={x + 94} y={146} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              bank balance = {p.bank}
            </text>
          </g>
        );
      })}

      <text x="420" y="185" textAnchor="middle" fontSize="10.2" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Total actual = 1+2+3+1 = 7 writes  |  Total charged = 4 x 3 = 12 coins  |  Leftover credit = 5 (&gt;= 0 always!)
      </text>
    </svg>
  );
}

function ThreeAmortizedMethodsSvg() {
  const cols = [
    {
      title: '1. Aggregate Method',
      formula: 'c_hat = (1/m) * Sum(c_i)',
      tone: 'accent' as const,
      line1: 'Bound total cost T(m) of',
      line2: 'any m-op sequence directly,',
      line3: 'then divide equally by m.',
    },
    {
      title: '2. Accounting (Banker)',
      formula: 'Sum(c_hat_i) >= Sum(c_i)',
      tone: 'purple' as const,
      line1: 'Overcharge cheap ops to',
      line2: 'store prepaid credits on',
      line3: 'items; credit never < 0.',
    },
    {
      title: '3. Potential Method (Phi)',
      formula: 'c_hat_i = c_i + Phi_i - Phi_{i-1}',
      tone: 'ok' as const,
      line1: 'Attach potential Phi(D_i) to',
      line2: 'entire state; telescoping',
      line3: 'cancels internal terms!',
    },
  ];

  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Aggregate, Accounting, and Potential methods proving sum of actual costs is bounded by sum of amortized costs"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Three Equivalent Lenses on Amortized Complexity (Tarjan, 1985)
      </text>

      {cols.map((col, idx) => {
        const x = 24 + idx * 268;
        const color = `var(--${col.tone})`;
        const soft = `var(--${col.tone}-soft)`;
        const border = `var(--${col.tone}-border)`;
        return (
          <g key={col.title} transform={`translate(${x}, 46)`}>
            <rect x="0" y="0" width="254" height="114" rx="8" fill={soft} stroke={border} strokeWidth="1.5" />
            <text x="14" y="22" fontSize="11.5" fontWeight="700" fill={color}>
              {col.title}
            </text>
            <rect x="12" y="31" width="230" height="22" rx="4" fill="var(--bg-elevated)" stroke={border} />
            <text x="127" y="46" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={color}>
              {col.formula}
            </text>
            <text x="14" y="72" fontSize="10" fill="var(--text-secondary)">
              {col.line1}
            </text>
            <text x="14" y="88" fontSize="10" fill="var(--text-secondary)">
              {col.line2}
            </text>
            <text x="14" y="104" fontSize="10" fill="var(--text-secondary)">
              {col.line3}
            </text>
          </g>
        );
      })}

      <text x="420" y="185" textAnchor="middle" fontSize="10.4" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Telescoping Invariant: Sum(c_hat_i) = Sum(c_i) + Phi_m - Phi_0  =&gt;  Phi_m &gt;= Phi_0 guarantees Sum(c_i) &lt;= Sum(c_hat_i)
      </text>
    </svg>
  );
}

function DsuFourNodePrimerSvg() {
  return (
    <svg
      viewBox="0 0 840 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four-node Disjoint-Set Union walkthrough showing union(0,1) and union(2,3), merging into one tree with parent [0,0,0,2], and find(3) compressing node 3 directly to root 0"
    >
      <defs>
        <marker id="algo01-pr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="algo01-pr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="8"
        width="820"
        height="192"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        4-Node Example: Are Two Servers in the Same Connected Group?
      </text>

      {/* Panel 1: Two separate pairs */}
      <rect x="24" y="46" width="250" height="136" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="38" y="66" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. union(0,1) &amp; union(2,3)
      </text>
      <circle cx="88" cy="96" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="88" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">0</text>
      <line x1="88" y1="127" x2="88" y2="112" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo01-pr-arr)" />
      <circle cx="88" cy="142" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="88" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">1</text>

      <circle cx="204" cy="96" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="204" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">2</text>
      <line x1="204" y1="127" x2="204" y2="112" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#algo01-pr-arr)" />
      <circle cx="204" cy="142" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="204" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">3</text>
      <text x="149" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        parent = [0, 0, 2, 2]
      </text>

      {/* Panel 2: Merge roots */}
      <rect x="295" y="46" width="250" height="136" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="309" y="66" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. union(1,2): attach root 2 to 0
      </text>
      <circle cx="420" cy="86" r="13" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="420" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">0</text>
      <line x1="375" y1="112" x2="407" y2="93" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#algo01-pr-arr)" />
      <circle cx="364" cy="118" r="12" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="364" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">1</text>
      <line x1="465" y1="112" x2="433" y2="93" stroke="var(--purple)" strokeWidth="1.6" markerEnd="url(#algo01-pr-arr)" />
      <circle cx="476" cy="118" r="12" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="476" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">2</text>
      <line x1="476" y1="142" x2="476" y2="132" stroke="var(--purple)" strokeWidth="1.5" markerEnd="url(#algo01-pr-arr)" />
      <circle cx="476" cy="154" r="11" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="476" y="158" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">3</text>
      <text x="420" y="177" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        parent = [0, 0, 0, 2]
      </text>

      {/* Panel 3: Path compress on find(3) */}
      <rect x="566" y="46" width="250" height="136" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="580" y="66" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        3. find(3): flatten 3 -&gt; root 0
      </text>
      <circle cx="691" cy="94" r="15" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="691" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">0</text>
      {[626, 691, 756].map((cx, i) => (
        <g key={`flat-p-${i}`}>
          <line x1={cx} y1="128" x2={691 + (i - 1) * 10} y2="109" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#algo01-pr-ok)" />
          <circle cx={cx} cy="142" r="14" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
          <text x={cx} y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {i + 1}
          </text>
        </g>
      ))}
      <text x="691" y="174" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        parent = [0, 0, 0, 0]
      </text>
    </svg>
  );
}

function UnionFindForestSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive Disjoint-Set Union forming a linear chain of depth n versus Union-by-Rank plus Path Compression flattening trees to near-constant depth"
    >
      <defs>
        <marker id="algo01-uf-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="algo01-uf-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Disjoint-Set Union (DSU): Naive Chain vs. Union-by-Rank + Path Compression
      </text>

      {/* Left: Naive Union Chain */}
      <rect x="24" y="46" width="380" height="148" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        A. Naive Union (Arbitrary Root Attachment) -&gt; O(n) Find
      </text>
      {[0, 1, 2, 3].map((id, i) => {
        const cx = 74 + i * 92;
        const cy = 122;
        return (
          <g key={`bad-${id}`}>
            {i > 0 && (
              <line
                x1={cx - 26}
                y1={cy}
                x2={cx - 66}
                y2={cy}
                stroke="var(--danger)"
                strokeWidth="1.8"
                markerEnd="url(#algo01-uf-bad)"
              />
            )}
            <rect x={cx - 26} y={cy - 20} width="52" height="40" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
            <text x={cx} y={cy + 5} textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {id}
            </text>
          </g>
        );
      })}
      <text x="214" y="176" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Adversarial union(0,1), union(1,2)... builds height n - 1
      </text>

      {/* Right: Union-by-Rank + Path Compression */}
      <rect x="424" y="46" width="392" height="148" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="440" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. Union-by-Rank + Path Compression -&gt; O(alpha(n))
      </text>

      {/* Root at top */}
      <rect x="578" y="82" width="84" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="620" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        root 0
      </text>

      {/* 3 flattened children */}
      {[1, 2, 3].map((child, idx) => {
        const cx = 492 + idx * 128;
        const cy = 148;
        return (
          <g key={`good-${child}`}>
            <line
              x1={cx}
              y1={cy - 16}
              x2={620 + (idx - 1) * 18}
              y2={114}
              stroke="var(--ok)"
              strokeWidth="1.8"
              markerEnd="url(#algo01-uf-ok)"
            />
            <rect x={cx - 42} y={cy - 16} width="84" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
            <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              node {child}
            </text>
          </g>
        );
      })}
      <text x="620" y="185" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        find(3) rewires all visited nodes straight to root 0
      </text>
    </svg>
  );
}

function TailLatencyVsDeamortizedSvg() {
  return (
    <svg
      viewBox="0 0 840 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of stop-the-world amortized resizing causing a p99 tail latency spike versus incremental dual-table de-amortization keeping every operation O(1) worst-case"
    >
      <rect x="10" y="8" width="820" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="31" fontSize="12" fontWeight="700" fill="var(--text)">
        Amortized O(1) vs. Worst-Case O(1): Eliminating 99th-Percentile (p99) Tail Spikes
      </text>

      {/* Left: Stop-the-world spike */}
      <rect x="24" y="46" width="386" height="144" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        A. Standard Amortized O(1) (Stop-the-World Rehash)
      </text>
      <line x1="48" y1="158" x2="390" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      {[12, 12, 12, 12, 74, 12, 12, 12].map((h, i) => (
        <rect
          key={`spk-${i}`}
          x={58 + i * 40}
          y={158 - h}
          width="24"
          height={h}
          rx="3"
          fill={h > 20 ? 'var(--danger)' : 'var(--accent)'}
        />
      ))}
      <text x="230" y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        O(n) pause stalls 1 lucky request!
      </text>
      <text x="217" y="178" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Low mean, but p99/p99.9 spikes break SLOs
      </text>

      {/* Right: Incremental De-amortization */}
      <rect x="430" y="46" width="386" height="144" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="446" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        B. De-Amortized Worst-Case O(1) (Redis Dual-Dict)
      </text>
      <line x1="454" y1="158" x2="796" y2="158" stroke="var(--border-strong)" strokeWidth="1.3" />
      {[18, 18, 18, 18, 18, 18, 18, 18].map((h, i) => (
        <rect
          key={`flat-${i}`}
          x={464 + i * 40}
          y={158 - h}
          width="24"
          height={h}
          rx="3"
          fill="var(--ok)"
        />
      ))}
      <text x="623" y="114" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Migrate k = 1..2 buckets per lookup/insert
      </text>
      <text x="623" y="178" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Old + New table coexist until empty =&gt; bounded O(1)
      </text>
    </svg>
  );
}

export const amortizedPotentialAndDsuTopic: Topic = {
  id: 'amortized-potential-and-dsu',
  number: '2.2',
  title: 'Amortized Analysis, Potential Functions & Disjoint-Set Union',
  summary:
    'Master Aggregate, Accounting, and Potential (Phi) proofs for dynamic array resizing and Disjoint-Set Union, then bridge amortized theory to production tail-latency engineering.',
  status: 'ready',
  sections: [
    {
      id: 'amortized-methods-and-resizing',
      number: '2.2.1',
      title: 'The Three Amortized Methods & Dynamic Array Resizing',
      depth: 'mechanism',
      summary:
        'Prove O(1) amortized bounds with Aggregate, Accounting, and Potential (Phi) functions, trace dynamic array resizing and shrink thrashing, and derive the golden-ratio reuse bound.',
      prerequisites: ['Section 2.1.1 (Amortized Cost Models)'],
      terms: [
        'Aggregate Method',
        'Accounting Method',
        'Potential Method',
        'Shrink Thrashing',
        'Golden Ratio Growth',
      ],
      slides: [
        {
          id: 'amortized-intuition-primer',
          title: 'Plain-English Primer: Paying in Advance Like a Prepaid Card',
          subtitle: 'Actual cost c_i, amortized cost c_hat_i, and stored potential Phi using 4 array pushes',
          tag: 'Mechanism · Vocabulary On-Ramp',
          fragments: 3,
          takeaway:
            'Overcharging every cheap operation by a tiny fixed amount fills a virtual savings account that pays for rare expensive resizes without ever going negative.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FourPushCoinBankSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Actual Cost (c_i)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      What operation <MathFormula tex="i" /> truly does on the CPU—here, writing <code>1</code> slot on
                      a normal push, or copying old elements plus writing the new one during a resize (
                      <code>1, 2, 3, 1</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Amortized Cost (c_hat_i)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The steady &ldquo;billing price&rdquo; <MathFormula tex="\hat{c}_i" /> we charge each operation
                      in our proof (here, <code>3</code> coins). It smooths jagged spikes into one predictable ceiling.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Potential / Credit Balance (Phi)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Leftover prepaid coins sitting in the bank, written <MathFormula tex="\Phi_i" /> (pronounced{' '}
                      <em>&ldquo;phi&rdquo;</em>). As long as the bank balance never dips below its starting value,
                      total real work never exceeds total billed fees.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine buying a prepaid coffee card that charges a flat $3 per cup even if every fifth visit requires
                buying a reusable mug. Amortized analysis works the exact same way on a dynamic array (a growable list
                that doubles its backing memory whenever it runs out of room). Most appends are cheap, while a few copy
                existing items to a bigger buffer.
              </p>
              <p>
                Follow the four cards above from left to right. The real CPU work—the <strong>actual cost</strong>{' '}
                <MathFormula tex="c_i" />—bounces between <code>1</code>, <code>2</code>, <code>3</code>, and{' '}
                <code>1</code>, totaling <code>7</code> writes. Suppose we instead bill every push a steady{' '}
                <strong>amortized cost</strong> of <MathFormula tex="\hat{c}_i = 3" /> coins. On <code>push(A)</code>,
                one coin pays for writing <code>A</code> and two go into our savings jar. On <code>push(B)</code> and{' '}
                <code>push(C)</code>, the resizes stay completely paid for without borrowing. On <code>push(D)</code>,
                the balance jumps up to <code>5</code> coins—ready to cover the big <code>4 → 8</code> doubling next!
              </p>
              <p>
                That savings jar is what theorists call the <strong>potential</strong> <MathFormula tex="\Phi_i" />. Next,
                let us formalize this intuition into the three equivalent methods introduced by Robert Tarjan (1985).
              </p>
            </>
          ),
          terms: ['Aggregate Method', 'Accounting Method', 'Potential Method'],
        },
        {
          id: 'three-amortized-methods',
          title: 'Aggregate, Accounting & Potential Methods (Phi_i)',
          subtitle: 'Three equivalent proof strategies showing sum(c_i) <= sum(c_hat_i) for every valid sequence',
          tag: 'Mechanism · Amortized Proofs',
          fragments: 3,
          takeaway:
            'Whenever a state potential satisfies Phi(D_i) >= Phi(D_0), the telescoping identity guarantees total actual work never exceeds total amortized charges.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ThreeAmortizedMethodsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Aggregate Method</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Sum the cost of all <MathFormula tex="m" /> operations globally and divide by <MathFormula tex="m" />.
                      Great when every operation has the same amortized bound (e.g., binary counter increments costing{' '}
                      <MathFormula tex="\le 2m" /> bit flips).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Accounting (Banker’s) Method
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Assign different amortized fees <MathFormula tex="\hat{c}_i" /> per op type and store surplus{' '}
                      <MathFormula tex="\hat{c}_i - c_i" /> on specific elements as prepaid credit that never goes
                      negative.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Potential Method (<MathFormula tex="\Phi_i" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Define potential <MathFormula tex="\Phi(D_i) \ge \Phi(D_0)" /> over the whole structure. Expensive
                      operations release stored energy (<MathFormula tex="\Delta\Phi &lt; 0" />) so{' '}
                      <MathFormula tex="\hat{c}_i = c_i + \Phi_i - \Phi_{i-1}" /> stays <MathFormula tex="O(1)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                All three columns above prove the exact same inequality—total real work never exceeds total amortized
                charges—they just organize the bookkeeping differently. <strong>Aggregate</strong> adds everything up at
                once and divides by <MathFormula tex="m" />, which is effortless for uniform workloads like a binary
                counter. <strong>Accounting</strong> attaches prepaid coins directly to individual array slots or items,
                making the intuition visible on simple structures.
              </p>
              <p>
                Why did Robert Tarjan (1985) formalize the <strong>Potential Method</strong>? On complex trees and
                graphs (such as Disjoint-Set Union in Section 2.2.2), tracking coins on individual objects gets messy
                whenever pointers rewire globally. Assigning one single number <MathFormula tex="\Phi(D_i)" /> to the
                entire data-structure state <MathFormula tex="D_i" /> lets adjacent terms cancel in a{' '}
                <em>telescoping sum</em>—every <MathFormula tex="+\Phi_i" /> cancels with the next step&rsquo;s{' '}
                <MathFormula tex="-\Phi_i" />, leaving only the final minus initial potential:
              </p>
              <MathFormula
                tex="\sum_{i=1}^{m} \hat{c}_i = \sum_{i=1}^{m} \bigl(c_i + \Phi_i - \Phi_{i-1}\bigr) = \Bigl(\sum_{i=1}^{m} c_i\Bigr) + \Phi_m - \Phi_0."
                display
              />
              <p>
                As long as <MathFormula tex="\Phi_m \ge \Phi_0" /> always holds, dropping{' '}
                <MathFormula tex="\Phi_m - \Phi_0" /> proves <MathFormula tex="\sum c_i \le \sum \hat{c}_i" />. Let us
                watch this formula in action on a dynamic array that both grows and shrinks.
              </p>
            </>
          ),
          terms: ['Aggregate Method', 'Accounting Method', 'Potential Method'],
          references: [
            {
              label: 'Amortized Computational Complexity',
              authors: 'Tarjan, R. E.',
              venue: 'SIAM Journal on Algebraic and Discrete Methods, 6(2), pp. 306–318',
              year: 1985,
            },
          ],
        },
        {
          id: 'dynamic-array-potential-trace',
          title: 'Dynamic Array Doubling & Shrinking: Tracing Potential Phi_i',
          subtitle: 'Watch Phi_i = |2*size - cap| absorb O(n) resizes and prevent pop() thrashing',
          tag: 'Mechanism · State Trace',
          takeaway:
            'Setting Phi_i = |2s_i - c_i| with 2x grow at s = c and 1/2 shrink at s = c/4 keeps every push and pop at c_hat <= 3.',
          visual: (
            <StateTrace
              title="Dynamic Array Trace Under Phi = |2s - c| (Grow 2x at s=c, Shrink 1/2 at s=c/4)"
              columns={['Operation / Metric', 'State & Cost', 'Potential Balance']}
              steps={[
                {
                  label: 'Init -> push(A)',
                  summary: 'Empty buffer (s=0, c=0) allocates 1 slot and writes A.',
                  state: {
                    'size s / cap c': 's = 1, c = 1',
                    'actual cost c_i': '1 (alloc + write A)',
                    'Phi_before -> Phi_after': '0 -> |2(1)-1| = 1',
                    'amortized c_hat': '1 + (1 - 0) = 2',
                  },
                },
                {
                  label: 'push(B) [1->2]',
                  summary: 'Full at s=1, c=1: doubles capacity to 2, copies A, writes B.',
                  state: {
                    'size s / cap c': 's = 2, c = 2',
                    'actual cost c_i': '2 (copy A + write B)',
                    'Phi_before -> Phi_after': '1 -> |2(2)-2| = 2',
                    'amortized c_hat': '2 + (2 - 1) = 3',
                  },
                },
                {
                  label: 'push(C) [2->4]',
                  summary: 'Full at s=2, c=2: doubles capacity to 4, copies A,B, writes C.',
                  state: {
                    'size s / cap c': 's = 3, c = 4',
                    'actual cost c_i': '3 (copy 2 + write C)',
                    'Phi_before -> Phi_after': '2 -> |2(3)-4| = 2',
                    'amortized c_hat': '3 + (2 - 2) = 3',
                  },
                },
                {
                  label: 'push(D) [3->4]',
                  summary: 'Fits in free slot 3! Actual cost is 1, Phi rises from 2 to 4.',
                  status: 'ok',
                  state: {
                    'size s / cap c': 's = 4, c = 4',
                    'actual cost c_i': '1 (write D)',
                    'Phi_before -> Phi_after': '2 -> |2(4)-4| = 4',
                    'amortized c_hat': '1 + (4 - 2) = 3',
                  },
                },
                {
                  label: 'push(E) [4->8]',
                  summary: 'Doubles 4 -> 8 (cost 5), while Phi drops 4 -> |10-8| = 2 (Delta = -2)!',
                  status: 'ok',
                  state: {
                    'size s / cap c': 's = 5, c = 8',
                    'actual cost c_i': '5 (copy 4 + write E)',
                    'Phi_before -> Phi_after': '4 -> 2 (releases 2)',
                    'amortized c_hat': '5 + (2 - 4) = 3',
                  },
                },
                {
                  label: 'pop() at c/2 vs c/4',
                  summary: 'At s=4, c=8 (half full), c/4 rule does NOT shrink! Wait until s=2, c=8 so Phi = |4-8| = 4 pays the 2-item shrink copy.',
                  status: 'fault',
                  state: {
                    'size s / cap c': 's = 4, c = 8 (stay!)',
                    'actual cost c_i': '1 (pop E) [vs 5 if naive c/2 shrink]',
                    'Phi_before -> Phi_after': '2 -> |2(4)-8| = 0',
                    'amortized c_hat': '1 + (0 - 2) = -1 <= 3',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Real dynamic arrays also support <code>pop()</code> so memory can shrink after a burst of deletions. The
                potential <MathFormula tex="\Phi_i = |2s_i - c_i|" /> handles both directions symmetrically using a
                V-shape centered at half capacity (<MathFormula tex="s_i = c_i / 2" />), where potential equals zero.
                Because of the absolute value bars, <MathFormula tex="\Phi_i \ge 0 = \Phi_0" /> always holds.
              </p>
              <p>
                Walk through the trace steps. Above half capacity, every push lifts <MathFormula tex="\Phi" /> toward{' '}
                <MathFormula tex="c_i" /> so it peaks right before doubling—look at <code>push(E)</code>, where{' '}
                <MathFormula tex="\Phi" /> falls from <code>4</code> to <code>2</code> to pay down the <code>5</code>{' '}
                writes so <MathFormula tex="\hat{c} = 5 + (2 - 4) = 3" />. Below half capacity, every pop raises{' '}
                <MathFormula tex="\Phi = c_i - 2s_i" /> instead. Waiting until <MathFormula tex="s_i = c_i / 4" /> lets{' '}
                <MathFormula tex="\Phi" /> recharge to <MathFormula tex="c_i / 2" />, paying for copying all remaining
                items into the halved buffer and resetting <MathFormula tex="\Phi" /> cleanly back to zero.
              </p>
              <p>
                Notice a practical engineering follow-up: we doubled capacity by <MathFormula tex="2\times" />, but C++
                libraries disagree on whether to grow by <MathFormula tex="2\times" /> or <MathFormula tex="1.5\times" />.
                Let us derive why the golden ratio sits right between them.
              </p>
            </>
          ),
          terms: ['Shrink Thrashing'],
        },
        {
          id: 'growth-factor-golden-ratio',
          title: 'Derivation: Why Growth Factors r < phi (~1.618) Enable Memory Reuse',
          subtitle: 'Comparing 2x growth (libstdc++ std::vector) vs. 1.5x growth (folly::fbvector) allocator fragmentation',
          tag: 'Mechanism · Growth Factor Derivation',
          takeaway:
            'With 2x growth, every new block exceeds the sum of ALL prior freed blocks combined; choosing 1 < r < phi = (1 + sqrt(5))/2 lets the allocator coalesce prior buffers.',
          visual: (
            <Derivation
              title="Allocator Coalescing Condition for Geometric Growth Factor r"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Allocation History Under Growth Factor r > 1',
                  tex: 'C_0 = 1,\\; C_1 = r,\\; C_2 = r^2,\\; \\dots,\\; C_k = r^k',
                  note: 'Suppose every prior contiguous allocation C_0 .. C_{k-1} is freed adjacent to each other as the array grows.',
                },
                {
                  label: 'Why r = 2 Never Reuses Prior Freed Blocks',
                  tex: '\\sum_{j=0}^{k-1} 2^j = 2^k - 1 < 2^k = C_k',
                  note: 'Even if the memory allocator coalesces ALL k previous blocks into one contiguous hole, 2^k - 1 is always at least 1 unit too small for 2^k!',
                },
                {
                  label: 'Reuse Inequality: Sum of Last (k) Blocks >= Next Block',
                  tex: '\\sum_{j=0}^{k-1} r^j = \\frac{r^k - 1}{r - 1} \\ge r^k \\quad (\\text{for } k \\ge 2 \\text{ asymptotically: } r^2 - r - 1 \\le 0)',
                  note: 'Taking k -> infinity (or requiring C_{k-2} + C_{k-1} >= C_k for immediate 2-block reuse): 1 + r >= r^2.',
                },
                {
                  label: 'Golden Ratio Upper Bound phi = (1 + sqrt(5)) / 2',
                  tex: 'r^2 - r - 1 < 0 \\implies 1 < r < \\varphi \\approx 1.618',
                  note: 'Choosing r = 1.5 (e.g., Facebook folly::fbvector, MSVC vector) satisfies 1.5^2 = 2.25 < 1 + 1.5 = 2.5, letting the allocator reuse freed memory holes!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Every constant growth factor <MathFormula tex="r &gt; 1" /> keeps amortized <code>push()</code> at{' '}
                <MathFormula tex="O(1)" />, so choosing between <MathFormula tex="2\times" /> and{' '}
                <MathFormula tex="1.5\times" /> comes down to how real memory allocators (<code>jemalloc</code>,{' '}
                <code>tcmalloc</code>, <code>glibc ptmalloc</code>) recycle freed chunks. When an array moves to a
                bigger buffer, its old chunks sit next to each other and can be <em>coalesced</em> (merged) back into a
                single larger free hole.
              </p>
              <p>
                Recall the finite geometric series identity{' '}
                <MathFormula tex="\sum_{j=0}^{k-1} r^j = (r^k - 1)/(r - 1)" />. For <MathFormula tex="r = 2" />, Step 2
                shows that even merging <em>every</em> earlier chunk produces <MathFormula tex="2^k - 1" />, always one
                byte short of the next request <MathFormula tex="2^k" />! Stepping down below the golden ratio{' '}
                <MathFormula tex="\varphi \approx 1.618" />—solving <MathFormula tex="r^2 - r - 1 &lt; 0" />—reverses
                the inequality so prior freed holes eventually fit the next growth step.
              </p>
              <Callout kind="production" title="2x vs. 1.5x Engineering Trade-Off">
                <MathFormula tex="2\times" /> (GCC <code>libstdc++</code>, Rust <code>Vec</code>) minimizes total
                element copies (<MathFormula tex="\approx 2n" /> vs. <MathFormula tex="\approx 3n" /> for{' '}
                <MathFormula tex="1.5\times" />) and aligns nicely to powers of two. <MathFormula tex="1.5\times" />{' '}
                (<code>folly::fbvector</code>, MSVC <code>std::vector</code>) caps wasted slack at 33% instead of 50%
                and allows coalesced buffer reuse below <MathFormula tex="\varphi \approx 1.618" />.
              </Callout>
            </>
          ),
          terms: ['Golden Ratio Growth'],
        },
        {
          id: 'check-potential-and-shrinking',
          title: 'Diagnostic Check: Potential Functions & Shrink Thresholds',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.1',
          takeaway:
            'A potential function must cover expensive rebuild costs via negative Delta Phi, which fails if shrink triggers at s = c/2 with zero buffered credits.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements a dynamic array that doubles capacity (c -> 2c) when s == c, and halves capacity (c -> c/2) whenever s <= c/2. Starting from s = 8, c = 8, an adversary performs alternating push() and pop() calls."
              prompt="Why does the amortized O(1) guarantee collapse—and what change restores O(1) amortized push/pop?"
              options={[
                {
                  id: 'a',
                  label: 'Shrink triggers with Phi = 0 at s = c/2; wait until s <= c/4',
                  detail: 'Shrinking at c/4 accumulates c/2 potential credits to pay copies.',
                },
                {
                  id: 'b',
                  label: 'Doubling copies too many items; switch growth to factor 1.5x',
                  detail: 'Growth below the golden ratio eliminates all pop copy overhead.',
                },
                {
                  id: 'c',
                  label: 'Potential Phi = 2s - c becomes negative; start Phi_0 at n',
                  detail: 'Initializing potential at capacity n bounds every shrink to O(1).',
                },
                {
                  id: 'd',
                  label: 'Amortized analysis assumes random ops; adversarial ops break it',
                  detail: 'Dynamic arrays only achieve O(1) expected time on random inputs.',
                },
              ]}
              correctId="a"
              explanation="At s = c, push() doubles capacity to 2c, leaving the array half full (s = c_new / 2) where Phi = |2s - c_new| = 0. If pop() immediately shrinks at s <= c/2, there is zero potential credit stored to pay the c/2 copy, causing Theta(n) thrashing on alternating push/pop. Deferring shrink until s <= c/4 allows Phi = |2s - c| to climb back to c/2 before shrinking."
            />
          ),
          notes: (
            <p>
              Trace the very first pair of operations starting from <code>s = 8, c = 8</code>: after one{' '}
              <code>push()</code>, what are <code>s</code>, <code>c</code>, and <MathFormula tex="\Phi = |2s - c|" />?
              Now perform one <code>pop()</code> right away and ask whether any stored credit is available to pay for
              copying all remaining elements.
            </p>
          ),
        },
      ],
    },
    {
      id: 'disjoint-set-union-and-inverse-ackermann',
      number: '2.2.2',
      title: 'Disjoint-Set Union (Union–Find): Rank, Path Compression & alpha(n)',
      depth: 'internals',
      summary:
        'Bound forest height with Union-by-Rank, flatten lookup paths with iterative Path Compression, inspect cache-compact C internals, and grasp the inverse Ackermann alpha(n) bound.',
      prerequisites: ['Section 2.2.1 (Potential Method)'],
      terms: [
        'Disjoint-Set Union (DSU)',
        'Union-by-Rank',
        'Path Compression',
        'Inverse Ackermann Function',
      ],
      slides: [
        {
          id: 'dsu-vocabulary-primer',
          title: 'Plain-English Primer: Disjoint-Set Union in 4 Nodes',
          subtitle: 'Tracking connected groups with parent pointers, roots, rank, and path compression',
          tag: 'Internals · Vocabulary On-Ramp',
          fragments: 3,
          takeaway:
            'Disjoint-Set Union represents each group as a small upside-down tree pointing toward one leader node called the root, answering “same group?” in near-constant time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DsuFourNodePrimerSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Parent Pointer &amp; Root</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every node stores one array slot <code>parent[x]</code> pointing toward its group leader. A node
                      pointing to itself (<code>parent[r] == r</code>) is the <strong>root</strong> (representative).
                      Two items share a group iff <code>find(a) == find(b)</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Rank (Height Upper Bound)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When merging two groups, we hang the shorter tree under the taller root. <strong>Rank</strong> is
                      an upper bound on tree height (bumped by 1 only when two equal-rank trees merge)—keeping trees
                      wide and shallow rather than tall chains.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Path Compression &amp; alpha(n)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Whenever <code>find(x)</code> walks up to root <code>r</code>, it rewires every visited node to
                      point straight to <code>r</code>. Combined with rank, average cost shrinks to{' '}
                      <MathFormula tex="O(\alpha(n))" />—the <strong>inverse Ackermann</strong> function, which stays{' '}
                      <MathFormula tex="\le 4" /> for all real-world datasets!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Suppose servers keep joining a cluster and you constantly ask two questions: <em>merge server A&rsquo;s
                group with server B&rsquo;s group</em> (<code>union</code>), and <em>are A and B already in the same
                group?</em> (<code>find</code>). A <strong>Disjoint-Set Union</strong> (often called Union–Find) solves
                both using nothing more than an integer array <code>parent[]</code>.
              </p>
              <p>
                Walk through the three panels for four servers <code>0, 1, 2, 3</code>. In Panel 1, <code>0</code> leads
                <code>{`{0, 1}`}</code> and <code>2</code> leads <code>{`{2, 3}`}</code>, so{' '}
                <code>parent = [0, 0, 2, 2]</code>. In Panel 2, <code>union(1, 2)</code> finds both roots and attaches
                root <code>2</code> underneath root <code>0</code>. Notice node <code>3</code> now sits two hops away
                from root <code>0</code>. In Panel 3, calling <code>find(3)</code> discovers root <code>0</code> and
                rewires <code>parent[3] = 0</code> on the way out—<strong>path compression</strong>—so future queries jump
                straight to the root in one hop.
              </p>
              <p>
                Next, let us see why pairing path compression with <strong>union-by-rank</strong> crushes naive linked
                chains down to <MathFormula tex="O(\alpha(n))" /> amortized time.
              </p>
            </>
          ),
          terms: ['Disjoint-Set Union (DSU)', 'Union-by-Rank', 'Path Compression'],
        },
        {
          id: 'dsu-rank-and-path-compression',
          title: 'Disjoint-Set Union (DSU): Union-by-Rank & Path Compression',
          subtitle: 'Turning O(n) skewed pointer chains into near-constant O(alpha(n)) inverse Ackermann lookups',
          tag: 'Internals · Disjoint-Set Union',
          fragments: 2,
          takeaway:
            'Union-by-Rank caps tree height at floor(log2 n), while Path Compression rewires every visited node straight to its root so future finds run in O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UnionFindForestSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Union-by-Rank Invariant (<MathFormula tex="\le \lfloor \log_2 n \rfloor" />)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Always attach the smaller-rank root under the larger-rank root; increment rank by 1{' '}
                      <em>only on a tie</em>. By induction, any root of rank <MathFormula tex="r" /> has at least{' '}
                      <MathFormula tex="2^r" /> nodes, forcing <MathFormula tex="r \le \lfloor \log_2 n \rfloor" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Path Compression (Self-Flattening)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      During <code>find(x)</code>, once root <MathFormula tex="R" /> is found, set{' '}
                      <code>parent[v] = R</code> for every node <MathFormula tex="v" /> along the path. Note:{' '}
                      <code>rank[R]</code> becomes an <em>upper bound</em> on height (never decremented).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Disjoint-Set Union is a silent workhorse behind Kruskal&rsquo;s Minimum Spanning Tree, dynamic connected
                components, Hindley–Milner type unification in functional compilers, and alias analysis in optimizers.
                Compare Panel A and Panel B above to see why heuristic choice matters enormously. If you attach roots
                arbitrarily, an adversarial sequence like <code>union(0,1), union(1,2), ...</code> stretches the tree into
                a linked list of depth <MathFormula tex="n - 1" />, turning every <code>find()</code> into an{' '}
                <MathFormula tex="O(n)" /> scan.
              </p>
              <p>
                Why keep <em>both</em> heuristics instead of just one? With Union-by-Rank alone, tree height never
                exceeds <MathFormula tex="\lfloor \log_2 n \rfloor" /> (because doubling requires merging two trees of
                equal size, giving at least <MathFormula tex="2^r" /> nodes at rank <MathFormula tex="r" />), yet
                repeated queries on a deep leaf still walk <MathFormula tex="\Theta(\log n)" /> hops every single time.
                With Path Compression alone, clever unions can still force{' '}
                <MathFormula tex="\Theta(m \log_{1+m/n} n)" /> total work. Putting both together flattens trees faster
                than unions can deepen them, dropping amortized cost to <MathFormula tex="O(\alpha(n))" />.
              </p>
              <p>
                Let us inspect how production C code writes both heuristics cleanly with zero recursion and tiny memory
                footprint.
              </p>
            </>
          ),
          terms: ['Disjoint-Set Union (DSU)', 'Union-by-Rank', 'Path Compression'],
          references: [
            {
              label: 'Efficiency of a Good But Not Linear Set Union Algorithm',
              authors: 'Tarjan, R. E.',
              venue: 'Journal of the ACM (JACM), 22(2), pp. 215–225',
              year: 1975,
            },
          ],
        },
        {
          id: 'dsu-c-internals-walkthrough',
          title: 'Production DSU Internals: Iterative Two-Pass Find & Rank Arrays',
          subtitle: 'Avoiding call-stack overflow on deep graphs while preserving full path compression',
          tag: 'Internals · C Implementation',
          takeaway:
            'Iterative two-pass find() (or single-pass path halving) avoids O(n) call-stack frames and keeps parent/rank lookups cache-friendly.',
          visual: (
            <CodeWalkthrough
              title="Iterative Disjoint-Set Union with Union-by-Rank & Full Path Compression"
              filename="dsu.c"
              language="c"
              code={`typedef struct { int *parent; uint8_t *rank; } Dsu;

int dsu_find(Dsu *d, int x) {
    int root = x;
    while (d->parent[root] != root)   // Pass 1: locate root
        root = d->parent[root];
    while (d->parent[x] != root) {    // Pass 2: compress path
        int next = d->parent[x];
        d->parent[x] = root;
        x = next;
    }
    return root;
}

bool dsu_union(Dsu *d, int a, int b) {
    int ra = dsu_find(d, a), rb = dsu_find(d, b);
    if (ra == rb) return false;
    if (d->rank[ra] < d->rank[rb]) { int tmp = ra; ra = rb; rb = tmp; }
    d->parent[rb] = ra;
    if (d->rank[ra] == d->rank[rb]) d->rank[ra]++;
    return true;
}`}
              steps={[
                {
                  title: '1. Pass 1: Iterative Root Discovery (Zero Stack Risk)',
                  lines: [4, 5, 6],
                  tag: 'Safety',
                  explanation:
                    'Recursive find() uses O(height) stack frames. Even with height <= log2(n), iterative traversal eliminates recursion overhead and compiles to a tight pointer-chasing loop.',
                },
                {
                  title: '2. Pass 2: Full Path Compression',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Amortized Speedup',
                  explanation:
                    'Re-walks from x to root, rewiring every intermediate parent[x] = root. Single-pass Path Halving (parent[x] = parent[parent[x]]) achieves the exact same O(alpha(n)) bound in one loop with half the branches!',
                },
                {
                  title: '3. Union-by-Rank Using Only 1 Byte (uint8_t)',
                  lines: [1, 18, 19, 20],
                  tag: 'Memory Packing',
                  explanation:
                    'Since rank <= log2(n) <= 64 even for 2^64 elements, rank fits in uint8_t (1 byte). Alternatively, encoding negative size/rank inside parent[root] < 0 cuts memory to one 4-byte int array.',
                },
                {
                  title: '4. Tie-Only Rank Increment',
                  lines: [16, 17, 20],
                  tag: 'Rank Invariant',
                  explanation:
                    'Rank only increases when two equal-rank roots merge. Merging a smaller rank into a larger rank leaves rank[ra] unchanged, preserving size(ra) >= 2^(rank[ra]).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Textbook DSU snippets usually write <code>find()</code> recursively in two lines, which is easy to read
                but wastes function-call overhead on tight inner loops. The iterative version above splits lookup into two
                flat <code>while</code> loops: Pass 1 climbs to the root, and Pass 2 rewrites every visited{' '}
                <code>parent[x]</code> straight to that root. Because <code>rank</code> can never exceed{' '}
                <MathFormula tex="\lfloor \log_2 n \rfloor \le 64" /> even on a 64-bit address space, a single unsigned
                byte (<code>uint8_t</code>) per node is vastly more than enough.
              </p>
              <p>
                In cache-sensitive Rust or C++ graph engines, two small refinements shave even more cycles. First, you
                can eliminate the separate <code>rank</code> array altogether by storing a negative subtree size inside
                each root (<code>parent[root] = -size</code>) while non-roots stay non-negative; that cuts memory reads
                in half so more nodes fit inside each CPU <em>cache line</em> (the 64-byte chunk fetched from RAM at
                once). Second, <strong>path halving</strong>—pointing each node to its grandparent via{' '}
                <code>p[x] = p[p[x]]; x = p[x];</code>—finishes in one pass yet Tarjan and van Leeuwen (1984) proved it
                retains the exact same <MathFormula tex="O(\alpha(n))" /> amortized bound.
              </p>
              <p>
                Next, let us demystify where that astonishing <MathFormula tex="\alpha(n)" /> function actually comes
                from.
              </p>
            </>
          ),
        },
        {
          id: 'derivation-inverse-ackermann',
          title: 'Derivation: Why Rank + Path Compression Hits O(alpha(n))',
          subtitle: 'Ackermann growth towers A_k(j) and why alpha(n) <= 4 for every conceivable dataset',
          tag: 'Internals · Inverse Ackermann Proof',
          takeaway:
            'Because rank strictly increases along every parent pointer, path compression pushes nodes across Ackermann rank tiers A_k(j) at most O(alpha(n)) times total.',
          visual: (
            <Derivation
              title="Intuition Behind Tarjan (1975) & Seidel–Sharir (2005) O(alpha(n)) Bound"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Ackermann Function A_k(j) Tower',
                  tex: 'A_0(j) = j + 1, \\quad A_{k}(j) = A_{k-1}^{(j+1)}(j) \\implies A_1(j)=2j+1,\\; A_2(j)=2^{j+1}(j+1)-1',
                  note: 'Each level k applies level k-1 repeatedly (j+1 times): A_1(1)=3, A_2(1)=7, A_3(1)=A_2(7)=2047, and A_4(1)=A_3(2047) >> 10^80!',
                },
                {
                  label: 'Inverse Ackermann Function alpha(n)',
                  tex: '\\alpha(n) = \\min\\{k \\ge 1 : A_k(1) \\ge n\\} \\implies \\alpha(n) \\le 4 \\text{ for all } n \\le A_4(1)',
                  note: 'Because A_4(1) dwarfs the number of atoms in the observable universe (~10^80), alpha(n) never exceeds 4 on any physical machine.',
                },
                {
                  label: 'Level Potential: Tiering Nodes by Rank Jump',
                  tex: '\\text{level}(x) = \\max\\{k : \\text{rank}(p[x]) \\ge A_k(\\text{rank}(x))\\}',
                  note: 'Every non-root edge strictly satisfies rank(p[x]) > rank(x). Define Phi(x) based on how many times rank(x) must pass through A_k tiers before hitting parent rank.',
                },
                {
                  label: 'Charging Compressed Hops to Rank-Tier Upgrades',
                  tex: '\\sum \\text{cost} = \\Theta\\bigl(m \\cdot \\alpha(m, n)\\bigr) \\quad (\\text{tight! } \\Omega(m\\alpha(m,n)) \\text{ lower bound exists})',
                  note: 'Along a find() path, at most alpha(n) nodes can fail to climb a tier-gap; every other compressed node advances its level/index credit permanently. Note: NOT O(1)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Do not let the notation intimidate you—the <strong>Ackermann function</strong>{' '}
                <MathFormula tex="A_k(j)" /> is simply a ladder of faster-and-faster growth rules. Level 0 adds one; level
                1 repeatedly adds one to double (<MathFormula tex="A_1(1) = 3" />); level 2 repeatedly doubles (
                <MathFormula tex="A_2(1) = 7" />, <MathFormula tex="A_2(7) = 2047" />); level 3 repeatedly applies level
                2 (<MathFormula tex="A_3(1) = 2047" />); and level 4 jumps past <MathFormula tex="A_3(2047)" />, a
                number so astronomically huge that even writing it in scientific notation is hopeless.
              </p>
              <p>
                The <strong>inverse Ackermann</strong> function <MathFormula tex="\alpha(n)" /> flips that question
                around: <em>how many rungs up the ladder do you have to climb to pass <MathFormula tex="n" />?</em> For
                every dataset smaller than the observable universe, four rungs are plenty. During a <code>find()</code>{' '}
                walk, Step 3 groups nodes by how huge the rank gap is between a node and its parent. Most hops along a
                long path permanently upgrade a node into a strictly steeper gap tier when compressed—so only a handful
                of nodes per query (at most <MathFormula tex="O(\alpha(n))" />) fail to pay for themselves via potential.
              </p>
              <p>
                One delightful theoretical footnote: Union–Find is famously <em>not</em> strictly{' '}
                <MathFormula tex="O(1)" /> amortized! Tarjan proved a matching lower bound of{' '}
                <MathFormula tex="\Omega(m \cdot \alpha(m, n))" />. Practically, of course, <MathFormula tex="\le 4" />{' '}
                feels indistinguishable from constant time.
              </p>
            </>
          ),
          terms: ['Inverse Ackermann Function'],
          references: [
            {
              label: 'Top-Down Analysis of Path Compression',
              authors: 'Seidel, R., & Sharir, M.',
              venue: 'SIAM Journal on Computing, 34(3), pp. 515–525',
              year: 2005,
            },
            {
              label: 'Worst-Case Analysis of Set Union Algorithms',
              authors: 'Tarjan, R. E., & van Leeuwen, J.',
              venue: 'Journal of the ACM (JACM), 31(2), pp. 245–281',
              year: 1984,
            },
          ],
        },
        {
          id: 'check-dsu-rank-compression',
          title: 'Diagnostic Check: DSU Rank Invariant & Path Compression',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.2',
          takeaway:
            'Path compression flattens child pointers without decrementing root rank, keeping rank[r] a valid upper bound and delivering O(alpha(n)) amortized cost.',
          visual: (
            <CheckQuestion
              scenario="A Disjoint-Set Union structure tracks 1,000,000 elements using Union-by-Rank and iterative Path Compression. After many unions, node u sits at depth 4 below root r (rank[r] = 12), and find(u) executes."
              prompt="What happens to parent pointers and rank values after find(u)—and why is rank[r] still valid?"
              options={[
                {
                  id: 'a',
                  label: 'All nodes on u..r point to r; rank[r] drops to 1 to match height',
                  detail: 'Maintaining exact tree height avoids wasted comparisons in union.',
                },
                {
                  id: 'b',
                  label: 'Only u points to r; intermediate nodes wait until queried directly',
                  detail: 'Rewiring intermediates would violate the rank >= log2(size) bound.',
                },
                {
                  id: 'c',
                  label: 'All nodes on u..r point to r; rank[r] bounds exact O(1) depth',
                  detail: 'Path compression guarantees worst-case O(1) cost per find call.',
                },
                {
                  id: 'd',
                  label: 'All nodes on u..r point to r; rank[r] stays 12 as an upper bound',
                  detail: 'Size >= 2^rank still holds, keeping O(alpha(n)) amortized time.',
                },
              ]}
              correctId="d"
              explanation="Full path compression rewires every visited node along the path from u up to r so parent[v] = r. Recomputing exact height after compression would take O(n) work, so rank[r] is intentionally left at 12 as an upper bound on height. The subtree-size invariant size(r) >= 2^rank[r] remains intact, yielding O(alpha(n)) amortized complexity."
            />
          ),
          notes: (
            <p>
              Think carefully about cost before answering: if <code>r</code> has thousands of other sibling branches
              that <code>find(u)</code> never visited, how expensive would it be to know the tree&rsquo;s exact new
              height? Remember also whether <code>rank</code> represents exact height or an upper bound.
            </p>
          ),
        },
      ],
    },
    {
      id: 'production-amortized-and-lab',
      number: '2.2.3',
      title: 'Production Tail Latency, Interactive Potential Lab & SOTA Frontier',
      depth: 'sota',
      summary:
        'Connect amortized bounds to 99th-percentile (p99) tail-latency spikes and incremental de-amortization, explore the Step-0 POE Potential & DSU Lab, and synthesize the chapter.',
      prerequisites: [
        'Section 2.2.1 (Potential Method & Dynamic Arrays)',
        'Section 2.2.2 (Disjoint-Set Union)',
      ],
      terms: ['De-Amortization', 'Incremental Rehashing'],
      slides: [
        {
          id: 'tail-latency-and-deamortization',
          title: 'Production Reality: Amortized O(1) Cliffs & Incremental De-Amortization',
          subtitle: 'Why O(1) amortized structures still stall 99th-percentile (p99) latency—and how production engines fix them',
          tag: 'SOTA · De-Amortization',
          fragments: 2,
          takeaway:
            'Amortized O(1) allows occasional O(n) pauses; incremental dual-structure migration (Overmars global rebuilding, Redis dict) converts amortized O(1) into strict worst-case O(1).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TailLatencyVsDeamortizedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Incremental Rehashing &amp; Global Rebuilding</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of freezing the event loop to rehash 10M keys at once, Overmars’s{' '}
                      <strong>de-amortization</strong> technique keeps old and new tables live simultaneously: each
                      lookup/insert migrates <MathFormula tex="k" /> buckets from old to new, bounding every single
                      request to strict <MathFormula tex="O(1)" /> worst-case latency (e.g., Redis incremental{' '}
                      <code>dict</code> rehashing).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Pre-Allocation &amp; Read-Copy-Update (RCU)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In tight hot paths, engineers avoid dynamic resizing via upfront capacity reservation (
                      <code>Vec::with_capacity</code>, arena allocators) or offload resizing to background threads
                      using <strong>Read-Copy-Update (RCU)</strong> in the Linux kernel so readers never observe a
                      rehash stall.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the sharp contrast between average speed and user experience in Panel A above.{' '}
                <strong>Tail latency</strong>—metrics like <code>p99</code> or <code>p99.9</code>—measures the slowest 1%
                or 0.1% of requests. When an amortized <MathFormula tex="O(1)" /> hash table hits capacity and stops
                everything to rehash millions of entries in one shot, average latency barely budges, yet the unlucky
                request that triggered the resize stalls for hundreds of milliseconds and breaks your service-level
                objective (SLO).
              </p>
              <p>
                Panel B shows the classic fix called <strong>de-amortization</strong>, pioneered formally by Mark
                Overmars (1983) and used in production inside Redis&rsquo;s <code>dict</code> table. Keep both the old and
                new tables alive side by side, and migrate a tiny constant slice (say, one or two buckets) on every
                normal lookup or insert until the old table drains dry. Alternatively, reserve capacity upfront or use{' '}
                <strong>Read-Copy-Update (RCU)</strong>—a lock-free technique where a background writer builds the new
                table off to the side and swaps a single pointer once ready so readers never pause.
              </p>
              <p>
                With that production bridge in place, test your intuition directly inside our interactive Potential &amp;
                DSU Lab next.
              </p>
            </>
          ),
          terms: ['De-Amortization', 'Incremental Rehashing'],
          references: [
            {
              label: 'The Design of Dynamic Data Structures (Global Rebuilding)',
              authors: 'Overmars, M. H.',
              venue: 'Lecture Notes in Computer Science (LNCS 156), Springer',
              year: 1983,
            },
          ],
        },
        {
          id: 'amortized-potential-lab-slide',
          title: 'Interactive Lab: Amortized Potential & Disjoint-Set Union Analyzer',
          subtitle: 'Predict the bound at Step 0, then trace potential Phi_i, shrink thrashing, and DSU path compression',
          tag: 'Interactive Lab · Potential & DSU',
          takeaway:
            'Stored potential Phi absorbs O(n) resizes and deep DSU path walks only when structural invariants (s <= c/4 shrink, union-by-rank + compression) hold.',
          visual: <AmortizedPotentialLab />,
          notes: (
            <p>
              Work through all four presets from Step 0—pick a prediction <em>before</em> advancing:
              (1) in <strong>Array 2x Doubling</strong>, watch <MathFormula tex="\Phi" /> drop from <code>4 → 2</code>{' '}
              during the <code>4 → 8</code> copy so <MathFormula tex="\hat{c} = 3" />;
              (2) in <strong>Shrink-at-1/2</strong>, observe why popping at <code>c/2</code> thrashes;
              (3) in <strong>DSU Rank Only</strong>, watch every repeated <code>find(3)</code> replay all 3 hops;
              (4) enable <strong>Path Compression</strong> to see <code>find(3)</code> collapse future queries to 1 hop.
            </p>
          ),
        },
        {
          id: 'check-sota-amortized-deamortization',
          title: 'Diagnostic Check: Amortized Bounds vs. Real-Time Tail Latency',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 2.2.3',
          takeaway:
            'Amortized O(1) bounds aggregate work over m operations but permits O(n) pauses; incremental migration bounds every individual request to worst-case O(1).',
          visual: (
            <CheckQuestion
              scenario="A single-threaded in-memory key-value server stores 8 million keys in an open-addressed hash table with amortized O(1) insert. Suddenly, p99.9 latency spikes from 40 microseconds to 180 milliseconds during normal writes."
              prompt="What caused the latency spike under an amortized O(1) structure—and how does de-amortization fix it?"
              options={[
                {
                  id: 'a',
                  label: 'Amortized O(1) ignores collisions; switch to balanced trees',
                  detail: 'Tree buckets guarantee logarithmic worst-case cost per lookup.',
                },
                {
                  id: 'b',
                  label: 'Union-by-rank exceeded log2(n); trigger full path compression',
                  detail: 'Flattening bucket chains eliminates pointer hops on every write.',
                },
                {
                  id: 'c',
                  label: 'An O(n) resize stalled one write; migrate buckets incrementally',
                  detail: 'Dual-table incremental rehashing ensures worst-case O(1) writes.',
                },
                {
                  id: 'd',
                  label: 'Shrink thrashing triggered at c/4; disable all table shrinking',
                  detail: 'Keeping old table capacity constant prevents any rehash pauses.',
                },
              ]}
              correctId="c"
              explanation="An amortized O(1) hash table only bounds the average over a sequence—individual resize events still perform O(n) work in one synchronous pause, spiking tail latency (p99.9). Keeping both old and new tables live and migrating k buckets per operation (incremental rehashing / Overmars de-amortization) bounds every single operation to strict worst-case O(1)."
            />
          ),
          notes: (
            <p>
              Ask yourself what happens to one individual write when a single-threaded table hits capacity and must
              re-insert all 8 million keys before replying. Once you finish, you hold Chapter 2&rsquo;s full proof
              toolkit—invariants, recurrences, potential functions, and de-amortization—for the rest of the book.
            </p>
          ),
        },
      ],
    },
  ],
};
