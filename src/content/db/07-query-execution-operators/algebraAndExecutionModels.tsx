import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

/* ============================================================
   Section 8.1.1 SVGs: Relational Algebra & Operator Trees
   ============================================================ */

function SqlCompilationPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="How a declarative SQL query is compiled into a Logical Relational Algebra Tree and then into Physical Operators running over storage pages"
    >
      <defs>
        <marker
          id="raArrAcc"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="raArrOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="10"
        y="10"
        width="800"
        height="198"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text
        x="410"
        y="31"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="700"
        fill="var(--text)"
      >
        From Declarative SQL (&quot;What&quot;) to Executable Physical Plan (&quot;How&quot;)
      </text>

      {/* Stage 1: SQL */}
      <rect
        x="26"
        y="48"
        width="172"
        height="112"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text x="112" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Declarative SQL
      </text>
      <text x="36" y="87" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        SELECT c.name, SUM(o.amt)
      </text>
      <text x="36" y="102" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FROM Customers c
      </text>
      <text x="36" y="117" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        JOIN Orders o ON ...
      </text>
      <text x="36" y="132" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        WHERE c.tier = &apos;PRO&apos;
      </text>
      <text x="112" y="151" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Says WHAT, not HOW
      </text>

      <path d="M 198 104 L 222 104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#raArrAcc)" />

      {/* Stage 2: Logical Algebra */}
      <rect
        x="226"
        y="48"
        width="174"
        height="112"
        rx="7"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="313" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Logical Plan (Algebra)
      </text>
      <text x="313" y="88" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        γ name, SUM(amt)
      </text>
      <text x="313" y="104" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ▲  ⋈ (cid = cid)
      </text>
      <text x="313" y="120" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        σ tier=&apos;PRO&apos;(Cust)  Orders
      </text>
      <text x="313" y="143" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Closed algebra tree
      </text>
      <text x="313" y="154" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        (Relation in → Relation out)
      </text>

      <path d="M 400 104 L 424 104" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#raArrAcc)" />

      {/* Stage 3: Physical Execution Plan */}
      <rect
        x="428"
        y="48"
        width="174"
        height="112"
        rx="7"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="515" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. Physical Plan (Ch. 8)
      </text>
      <text x="515" y="88" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        HashAggregate
      </text>
      <text x="515" y="104" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        ▲  HashJoin (Build: Cust)
      </text>
      <text x="515" y="120" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        IndexScan    SeqScan
      </text>
      <text x="515" y="143" textAnchor="middle" fontSize="8.3" fill="var(--ok)">
        Concrete algorithms +
      </text>
      <text x="515" y="154" textAnchor="middle" fontSize="8.3" fill="var(--ok)">
        Buffer Pool memory B
      </text>

      <path d="M 602 104 L 626 104" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#raArrOk)" />

      {/* Stage 4: Storage Engine */}
      <rect
        x="630"
        y="48"
        width="164"
        height="112"
        rx="7"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.4"
      />
      <text x="712" y="67" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        4. Storage (Ch. 3–7)
      </text>
      <text x="712" y="90" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Buffer Pool (B frames)
      </text>
      <text x="712" y="107" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Slotted Pages / Parquet
      </text>
      <text x="712" y="124" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        B+Trees · LSMs · MVCC
      </text>
      <text x="712" y="148" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Returns visible tuples
      </text>

      {/* Bottom Scope Bar */}
      <rect x="26" y="172" width="768" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="188" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--accent)">Chapter 8 Focus:</tspan> How physical operators execute Relational Algebra (RA) over fast on-chip CPU caches &amp; RAM Buffer Pool B (Optimizer plan search follows in Chapter 9).
      </text>
    </svg>
  );
}

function WorkedOperatorTreeSvg() {
  return (
    <svg
      viewBox="0 0 820 302"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked operator tree example joining Customers and Orders with selection, join, hash aggregation, and sorting showing concrete intermediate rows at every edge"
    >
      <defs>
        <marker
          id="wtArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="8"
        y="8"
        width="804"
        height="286"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />

      {/* Top Output Node: Sort */}
      <rect x="255" y="20" width="210" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="360" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        τ  ORDER BY total DESC
      </text>
      <text x="360" y="50" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Sort Operator (Blocking)
      </text>

      {/* Final Result Callout Box */}
      <rect x="505" y="18" width="292" height="50" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="518" y="35" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Final Output (2 rows, DESC):
      </text>
      <text x="518" y="52" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        (Cara, $250), (Alice, $200)
      </text>
      <path d="M 465 38 L 501 38" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#wtArr)" />

      {/* Arrow Agg -> Sort */}
      <path d="M 360 80 L 360 60" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wtArr)" />

      {/* Node: Group & Aggregate */}
      <rect x="235" y="82" width="250" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="360" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        γ  GROUP BY name; SUM(amt) AS total
      </text>
      <text x="360" y="114" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Aggregates (Alice, $120+$80) and (Cara, $250)
      </text>

      {/* Arrow Join -> Agg */}
      <path d="M 360 146 L 360 124" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wtArr)" />

      {/* Intermediate Join Result Box */}
      <rect x="505" y="122" width="292" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="518" y="138" fontSize="9" fontWeight="700" fill="var(--accent)">
        Join Output (3 matching rows):
      </text>
      <text x="518" y="153" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (cid=1, Alice, oid=10, $120)
      </text>
      <text x="518" y="166" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (cid=1, Alice, oid=12, $80)
      </text>
      <text x="518" y="179" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        (cid=3, Cara,  oid=13, $250)
      </text>
      <path d="M 465 162 L 501 153" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 2" />

      {/* Node: Join */}
      <rect x="255" y="148" width="210" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="360" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        ⋈  Customers.cid = Orders.cid
      </text>
      <text x="360" y="179" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Equi-Join (Bob oid=11 dropped!)
      </text>

      {/* Left Branch: Selection on Customers */}
      <path d="M 195 206 L 305 186" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wtArr)" />
      <rect x="24" y="194" width="198" height="34" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="123" y="209" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        σ  tier = &apos;PRO&apos;
      </text>
      <text x="123" y="223" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Keeps Alice (1), Cara (3); drops Bob
      </text>

      <path d="M 123 246 L 123 231" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wtArr)" />

      {/* Leaf 1: Customers Table */}
      <rect x="24" y="248" width="276" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="34" y="263" fontSize="9" fontWeight="700" fill="var(--text)">
        Customers (3 rows):
      </text>
      <text x="34" y="279" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (1,Alice,PRO) (2,Bob,FREE) (3,Cara,PRO)
      </text>

      {/* Right Branch: Orders directly into Join */}
      <path d="M 505 246 L 415 187" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#wtArr)" />

      {/* Leaf 2: Orders Table */}
      <rect x="330" y="248" width="468" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="342" y="263" fontSize="9" fontWeight="700" fill="var(--text)">
        Orders (4 rows):
      </text>
      <text x="342" y="279" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (10,cid=1,$120) (11,cid=2,$45) (12,cid=1,$80) (13,cid=3,$250)
      </text>
    </svg>
  );
}

function LogicalVsPhysicalSvg() {
  return (
    <svg
      viewBox="0 0 820 248"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Mapping each single Logical Operator such as Scan, Join, and Aggregate to multiple concrete Physical Operator implementations"
    >
      <defs>
        <marker
          id="lpArr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="232" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="158" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Logical Operator (WHAT)
      </text>
      <text x="560" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Physical Operator Choices (HOW)
      </text>

      {[
        {
          y: 44,
          logical: 'Scan(Orders)',
          sub: 'Read base relation',
          options: [
            { name: 'SeqScan (Heap)', note: 'Full table scan' },
            { name: 'B+Tree IndexScan', note: 'Selective lookup' },
            { name: 'Parquet Scan', note: 'Columnar + zone maps' },
          ],
          tone: 'var(--accent)',
          bg: 'var(--accent-soft)',
        },
        {
          y: 110,
          logical: 'R ⋈ S (Equi-Join)',
          sub: 'Match on R.cid = S.cid',
          options: [
            { name: 'Block Nested Loop', note: 'Tiny outer / non-equi' },
            { name: 'Grace Hash Join', note: 'Fastest unsorted equi-join' },
            { name: 'Sort-Merge Join', note: 'Pre-sorted / ORDER BY' },
          ],
          tone: 'var(--purple)',
          bg: 'var(--purple-soft)',
        },
        {
          y: 176,
          logical: 'γ GROUP BY name',
          sub: 'Aggregate groups',
          options: [
            { name: 'Hash Aggregate', note: 'Groups fit in RAM' },
            { name: 'Stream (Sort) Agg', note: 'Input already sorted' },
            { name: 'External Hash Agg', note: 'Spills partitions to disk' },
          ],
          tone: 'var(--ok)',
          bg: 'var(--ok-soft)',
        },
      ].map((row) => (
        <g key={row.logical}>
          <rect x="24" y={row.y} width="268" height="52" rx="6" fill={row.bg} stroke={row.tone} strokeWidth="1.4" />
          <text x="158" y={row.y + 23} textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={row.tone}>
            {row.logical}
          </text>
          <text x="158" y={row.y + 40} textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
            {row.sub}
          </text>

          <path d={`M 294 ${row.y + 26} L 328 ${row.y + 26}`} stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lpArr)" />

          {row.options.map((opt, idx) => {
            const ox = 336 + idx * 156;
            return (
              <g key={opt.name}>
                <rect x={ox} y={row.y} width="146" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x={ox + 73} y={row.y + 23} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
                  {opt.name}
                </text>
                <text x={ox + 73} y={row.y + 40} textAnchor="middle" fontSize="8.1" fill="var(--text-muted)">
                  {opt.note}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function PipelinesAndBreakersSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Breaking a physical query plan into three streaming pipelines separated by blocking pipeline-breaker operators: Hash Build, Hash Aggregate, and Sort"
    >
      <defs>
        <marker
          id="pbArrOk"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker
          id="pbArrWarn"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      <rect x="8" y="8" width="804" height="212" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--text)">
        Streaming Pipelines vs. Blocking Pipeline Breakers (Full Input Materialization)
      </text>

      {/* Pipeline 1 */}
      <rect x="24" y="44" width="236" height="118" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeDasharray="5 3" />
      <text x="142" y="61" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)">
        Pipeline 1 (O(1) stream → Build)
      </text>
      <rect x="42" y="70" width="200" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="142" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Scan(Cust) → Filter(PRO)
      </text>
      <path d="M 142 94 L 142 112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pbArrOk)" />
      <rect x="42" y="116" width="200" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="142" y="131" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        BREAKER 1: Hash Join Build
      </text>
      <text x="142" y="145" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Must consume ALL Cust first
      </text>

      {/* Barrier Arrow 1 -> 2 */}
      <path d="M 262 133 L 288 133" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#pbArrWarn)" />

      {/* Pipeline 2 */}
      <rect x="292" y="44" width="240" height="118" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeDasharray="5 3" />
      <text x="412" y="61" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Pipeline 2 (Stream Probe → Agg)
      </text>
      <rect x="310" y="70" width="204" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="412" y="86" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Scan(Orders) → HashProbe
      </text>
      <path d="M 412 94 L 412 112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pbArrOk)" />
      <rect x="310" y="116" width="204" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="412" y="131" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        BREAKER 2: Hash Aggregate
      </text>
      <text x="412" y="145" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Needs last order to emit SUM
      </text>

      {/* Barrier Arrow 2 -> 3 */}
      <path d="M 534 133 L 560 133" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#pbArrWarn)" />

      {/* Pipeline 3 */}
      <rect x="564" y="44" width="232" height="118" rx="7" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeDasharray="5 3" />
      <text x="680" y="61" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--purple)">
        Pipeline 3 (Sort → Emit)
      </text>
      <rect x="580" y="70" width="200" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="680" y="85" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        BREAKER 3: Sort (ORDER BY)
      </text>
      <text x="680" y="99" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Must see all rows before sort
      </text>
      <path d="M 680 104 L 680 124" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#pbArrOk)" />
      <rect x="580" y="127" width="200" height="23" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="680" y="142" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Stream Result Rows to Client
      </text>

      {/* Legend Bar */}
      <rect x="24" y="176" width="772" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="410" y="195" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        <tspan fontWeight="700" fill="var(--ok)">Streaming (Non-Blocking):</tspan> Filter σ, Project π, Hash Probe → O(1) RAM, instant first row ·{' '}
        <tspan fontWeight="700" fill="var(--danger)">Pipeline Breaker:</tspan> Sort τ, Hash Build, Hash Agg → O(N) RAM (or disk spill!)
      </text>
    </svg>
  );
}

/* ============================================================
   Section 8.1.2 SVGs: Execution Engine Models
   ============================================================ */

function VolcanoVsMaterializationSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Volcano Tuple-at-a-Time Pull Model suffering virtual call overhead versus Materialization Column-at-a-Time suffering DRAM bandwidth overhead"
    >
      {/* Left: Volcano */}
      <rect x="10" y="10" width="392" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="206" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Volcano Pull Model (1 Tuple / Call)
      </text>
      <text x="206" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        PostgreSQL, MySQL, SQLite, Oracle · Low RAM, High CPU Overhead
      </text>

      {[
        { label: 'Project::next()', y: 60 },
        { label: 'HashJoin::next()', y: 102 },
        { label: 'Filter::next()', y: 144 },
      ].map((op, idx) => (
        <g key={op.label}>
          <rect x="34" y={op.y} width="160" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
          <text x="114" y={op.y + 18} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {op.label}
          </text>
          {idx < 2 && (
            <text x="210" y={op.y + 34} fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
              ↕ 100M vtable calls!
            </text>
          )}
        </g>
      ))}

      <rect x="24" y="182" width="364" height="46" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="36" y="200" fontSize="9" fontWeight="700" fill="var(--danger)">
        CPU Bottleneck on 100M-row OLAP (Analytical) Scans:
      </text>
      <text x="36" y="217" fontSize="8.8" fill="var(--text-secondary)">
        Virtual calls block inlining, thrash L1i (32 KiB code cache) &amp; BTB, block SIMD.
      </text>

      {/* Right: Materialization */}
      <rect x="418" y="10" width="392" height="230" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="614" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        Materialization Model (Full Table / Call)
      </text>
      <text x="614" y="47" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Early MonetDB · Tight Loops, Huge DRAM Bandwidth Traffic
      </text>

      <rect x="440" y="60" width="166" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="523" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Filter(all 100M rows)
      </text>

      <rect x="626" y="60" width="166" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="709" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        RAM Buffer: 800 MB!
      </text>
      <text x="709" y="89" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Spills L1/L2/L3 caches → DRAM
      </text>

      <rect x="440" y="114" width="166" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="523" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Join(all matching)
      </text>

      <rect x="626" y="114" width="166" height="34" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="709" y="129" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        RAM Buffer: 1.6 GB!
      </text>
      <text x="709" y="143" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Extra DRAM write + read
      </text>

      <rect x="432" y="182" width="364" height="46" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="444" y="200" fontSize="9" fontWeight="700" fill="var(--warn)">
        Memory Bandwidth Trap:
      </text>
      <text x="444" y="217" fontSize="8.8" fill="var(--text-secondary)">
        Zero virtual calls, but intermediates spill out of CPU cache &amp; break LIMIT.
      </text>
    </svg>
  );
}

function VectorizedDataChunkSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Vectorized Execution DataChunk passing 1024 to 2048 columnar values per next call with a Selection Vector fitting inside L1 CPU cache for SIMD execution"
    >
      <rect x="8" y="8" width="804" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="29" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Vectorized Execution (MonetDB/X100, DuckDB, Meta Velox) — One DataChunk per next() Call
      </text>

      {/* DataChunk Box */}
      <rect x="24" y="44" width="468" height="160" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="40" y="64" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        DataChunk (N = 1,024 rows · Columnar Arrays in L1/L2 Cache)
      </text>

      {/* Column Arrays */}
      {[
        { name: 'cid[1024]', bytes: '4 KiB (int32)', vals: ['1', '2', '1', '3', '...', '7'], y: 76, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { name: 'amt[1024]', bytes: '8 KiB (double)', vals: ['120', '45', '80', '200', '...', '95'], y: 112, tone: 'var(--purple)', bg: 'var(--purple-soft)' },
        { name: 'sel[k=3]', bytes: 'Selection Vector', vals: ['0', '2', '3', '—', '—', '—'], y: 152, tone: 'var(--ok)', bg: 'var(--ok-soft)' },
      ].map((col) => (
        <g key={col.name}>
          <text x="34" y={col.y + 13} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={col.tone}>
            {col.name}
          </text>
          <text x="34" y={col.y + 26} fontSize="8.8" fill="var(--text-muted)">
            {col.bytes}
          </text>
          {col.vals.map((v, idx) => (
            <g key={`${col.name}-${idx}`}>
              <rect
                x={148 + idx * 54}
                y={col.y}
                width="48"
                height="26"
                rx="4"
                fill={col.bg}
                stroke={col.tone}
                strokeWidth="1"
              />
              <text
                x={172 + idx * 54}
                y={col.y + 16}
                textAnchor="middle"
                fontSize="8.8"
                fontFamily="var(--font-mono)"
                fontWeight="600"
                fill="var(--text)"
              >
                {v}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Right: Why 1,024–2,048 is the sweet spot */}
      <rect x="506" y="44" width="290" height="160" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="520" y="64" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Why 1,024–2,048 Rows Is the Sweet Spot
      </text>

      <rect x="518" y="76" width="266" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="528" y="91" fontSize="8.9" fontWeight="700" fill="var(--ok)">
        1. Fits in 32–48 KiB L1 Data Cache
      </text>
      <text x="528" y="105" fontSize="8.8" fill="var(--text-secondary)">
        1,024 × 8 B = 8 KiB → zero DRAM spills!
      </text>

      <rect x="518" y="118" width="266" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="528" y="133" fontSize="8.9" fontWeight="700" fill="var(--accent)">
        2. 1,000× Fewer Virtual Calls + SIMD
      </text>
      <text x="528" y="147" fontSize="8.8" fill="var(--text-secondary)">
        Tight SIMD loops (x86 AVX2 / ARM NEON).
      </text>

      <rect x="518" y="160" width="266" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="528" y="175" fontSize="8.9" fontWeight="700" fill="var(--purple)">
        3. Zero-Copy Selection Vector
      </text>
      <text x="528" y="189" fontSize="8.8" fill="var(--text-secondary)">
        Filters emit indices sel[], not copied rows.
      </text>
    </svg>
  );
}

function VectorizedVsJitSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison of Vectorized Pull Execution passing L1-resident column vectors versus Data-Centric Push Compilation via LLVM JIT fusing operators into CPU registers"
    >
      {/* Left: Vectorized Execution */}
      <rect x="10" y="10" width="392" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Vectorized Kernels (MonetDB/X100, DuckDB, Velox)
      </text>
      <text x="206" y="46" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Precompiled SIMD C++ kernels · 0 ms compile latency (pull or push)
      </text>

      <rect x="26" y="60" width="360" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="206" y="78" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Scan(1024) → L1 Vector → Filter(SIMD) → L1 Vector
      </text>

      <rect x="26" y="98" width="360" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="206" y="116" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        → HashProbe(SIMD gather) → HashAgg(1024)
      </text>

      <rect x="26" y="138" width="360" height="64" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="38" y="156" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        ✓ Strengths: Instant startup, easy debugging, great SIMD.
      </text>
      <text x="38" y="173" fontSize="8.8" fill="var(--text-secondary)">
        • Vectors stay in L1; SIMD gather loads scattered hash slots.
      </text>
      <text x="38" y="190" fontSize="8.8" fill="var(--text-secondary)">
        • DuckDB (2021+) &amp; Velox pair vectors with push pipelines.
      </text>

      {/* Right: Data-Centric Push JIT */}
      <rect x="418" y="10" width="392" height="206" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Data-Centric Push JIT (HyPer, Umbra, ClickHouse JIT)
      </text>
      <text x="614" y="46" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Neumann (PVLDB 2011) · Compiles pipeline via LLVM JIT (machine code)
      </text>

      <rect x="434" y="60" width="360" height="66" rx="6" fill="var(--bg-code)" stroke="var(--purple)" />
      <text x="444" y="77" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        // Single fused LLVM-compiled loop (registers only!)
      </text>
      <text x="444" y="92" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        for (i = 0; i &lt; N; i++) {'{'} if (amt[i] &gt; 50)
      </text>
      <text x="444" y="106" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
          if (ht_probe(cid[i], &amp;c)) agg_add(c.name, amt[i]); {'}'}
      </text>
      <text x="444" y="120" fontSize="8.8" fill="var(--text-muted)">
        Tuple stays in CPU registers until pipeline breaker!
      </text>

      <rect x="434" y="138" width="360" height="64" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="444" y="156" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        ✓ Strengths: Zero materialization — pure CPU registers!
      </text>
      <text x="444" y="173" fontSize="8.8" fill="var(--text-secondary)">
        • LLVM JIT compile takes 10–100 ms (needs cost gating).
      </text>
      <text x="444" y="190" fontSize="8.8" fill="var(--text-secondary)">
        • Umbra uses fast custom IR (&quot;Flying Start&quot;) before LLVM.
      </text>
    </svg>
  );
}

function WorkedExecutionTraceSvg() {
  return (
    <svg
      viewBox="0 0 820 250"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Worked 4-row trace of SELECT SUM(amt) FROM Orders WHERE amt greater than 50 across Volcano Pull, Vectorized Branchless Selection, and Push JIT produce/consume"
    >
      <rect x="8" y="8" width="804" height="234" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="28" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Worked 4-Row Trace: SELECT SUM(amt) FROM Orders WHERE amt &gt; 50   |   amt = [120, 45, 80, 30]
      </text>

      {/* Column 1: Volcano */}
      <rect x="20" y="42" width="248" height="188" rx="7" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="144" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        1. Volcano Pull (1 row/call)
      </text>
      <text x="32" y="80" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        i=0: Agg→Filter→Scan(120) ✓
      </text>
      <text x="32" y="96" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        i=1: Filter→Scan(45) ✗ (loop)
      </text>
      <text x="32" y="112" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        i=2: Agg→Filter→Scan(80) ✓
      </text>
      <text x="32" y="128" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        i=3: Filter→Scan(30) ✗ (EOF)
      </text>
      <rect x="30" y="142" width="228" height="76" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="40" y="160" fontSize="8.8" fontWeight="700" fill="var(--warn)">
        12 virtual calls for 4 rows!
      </text>
      <text x="40" y="177" fontSize="8.8" fill="var(--text-secondary)">
        50% selectivity causes CPU
      </text>
      <text x="40" y="192" fontSize="8.8" fill="var(--text-secondary)">
        branch mispredicts on if(amt&gt;50).
      </text>
      <text x="40" y="209" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Result: sum = 120 + 80 = 200
      </text>

      {/* Column 2: Vectorized Branchless */}
      <rect x="284" y="42" width="252" height="188" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="410" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        2. Vectorized + Branchless
      </text>
      <text x="296" y="80" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        amt[4] = [120, 45, 80, 30]
      </text>
      <text x="296" y="97" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        sel[k] = i; k += (amt[i]&gt;50);
      </text>
      <text x="296" y="114" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        → sel = [0, 2]  (k = 2)
      </text>
      <text x="296" y="130" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        sum += amt[sel[j]]  // 200
      </text>
      <rect x="294" y="142" width="232" height="76" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="304" y="160" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Zero branch mispredictions!
      </text>
      <text x="304" y="177" fontSize="8.8" fill="var(--text-secondary)">
        Boolean (amt[i]&gt;50) compiles to
      </text>
      <text x="304" y="192" fontSize="8.8" fill="var(--text-secondary)">
        1/0 add (predicated, no if-jump).
      </text>
      <text x="304" y="209" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Only 2 batch calls across tree!
      </text>

      {/* Column 3: Push JIT produce/consume */}
      <rect x="552" y="42" width="248" height="188" rx="7" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="676" y="61" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--purple)">
        3. Push JIT (produce/consume)
      </text>
      <text x="564" y="80" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--purple)">
        ↓ produce(): Agg→Filter→Scan
      </text>
      <text x="564" y="96" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        ↑ consume(): emits fused code:
      </text>
      <rect x="562" y="104" width="228" height="44" rx="4" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="570" y="120" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        for(i=0..3) if(amt[i]&gt;50)
      </text>
      <text x="570" y="136" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        {'  '}reg_sum += amt[i];
      </text>
      <rect x="562" y="156" width="228" height="62" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="572" y="174" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        Pure CPU register pipeline!
      </text>
      <text x="572" y="191" fontSize="8.8" fill="var(--text-secondary)">
        No DataChunk, no next() calls:
      </text>
      <text x="572" y="207" fontSize="8.8" fill="var(--text-secondary)">
        reg_sum hits 200 in 1 tight loop.
      </text>
    </svg>
  );
}

/* ============================================================
   Volcano C Code Snippet for CodeWalkthrough
   ============================================================ */

const VOLCANO_ITERATOR_CODE = `typedef struct Operator {
  void (*open)(struct Operator *self);
  bool (*next)(struct Operator *self, Tuple *out);
  void (*close)(struct Operator *self);
} Operator;

typedef struct FilterOp {
  Operator base;          // virtual function table (open/next/close)
  Operator *child;        // upstream operator (e.g., SeqScan)
  bool (*pred)(const Tuple *t);
} FilterOp;

bool filter_next(Operator *self, Tuple *out) {
  FilterOp *f = (FilterOp *)self;
  while (f->child->next(f->child, out)) { // <-- indirect virtual call!
    if (f->pred(out)) {                   // <-- evaluate predicate per row
      return true;                        // <-- emit 1 tuple upward
    }
  }
  return false;                           // <-- EOF: child exhausted
}`;

/* ============================================================
   Topic 8.1 Export
   ============================================================ */

export const algebraAndExecutionModelsTopic: Topic = {
  id: 'algebra-and-execution-models',
  number: '8.1',
  title: 'Relational Algebra & Query Execution Models',
  summary:
    'How declarative SQL compiles into relational algebra operator trees, streaming vs. blocking pipeline breakers, and the evolution from Volcano tuple-at-a-time iterators to vectorized SIMD engines and LLVM JIT code generation.',
  status: 'ready',
  sections: [
    /* ----------------------------------------------------------
       Section 8.1.1 — Concept
       ---------------------------------------------------------- */
    {
      id: 'relational-algebra-pipelines',
      number: '8.1.1',
      title: 'Relational Algebra, Operator Trees & Pipeline Breakers',
      depth: 'concept',
      summary:
        'Build the mathematical and architectural bridge from declarative SQL to executable operator trees: the five core relational operators, a worked two-table trace, logical vs. physical plans, and streaming vs. blocking pipeline breakers.',
      prerequisites: [
        'Chapters 1–7 (Tables, tuples, SQL windows/joins, pages, buffer pool budget B, B+Trees, LSM-Trees, columnar storage, MVCC, WAL)',
      ],
      terms: [
        'declarative query',
        'relational algebra',
        'selection',
        'projection',
        'join',
        'equi-join',
        'aggregation',
        'sorting',
        'operator tree',
        'logical operator',
        'physical operator',
        'streaming operator',
        'pipeline',
        'pipeline breaker',
        'blocking operator',
      ],
      slides: [
        {
          id: 'declarative-sql-to-algebra',
          title: 'From Declarative SQL to Relational Algebra',
          subtitle:
            'SQL (Structured Query Language) specifies WHAT result you want without specifying algorithms — the DBMS (Database Management System) bridges that gap using Relational Algebra (RA).',
          tag: 'First Principles',
          fragments: 3,
          takeaway:
            'Relational Algebra (RA) is a closed mathematical language (relations in, relations out) that lets a DBMS compose queries into rewritable operator trees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SqlCompilationPipelineSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Declarative vs. Procedural
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      SQL never says &quot;use a B+Tree&quot; or &quot;build a hash table.&quot; That{' '}
                      <strong>physical data independence</strong> lets the engine switch plans as data grows.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Closure Property
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Every <strong>Relational Algebra (RA)</strong> operator consumes 1 or 2 relations and outputs a
                      relation — so operators compose cleanly into arbitrary trees.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.62rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Bag (Multiset) Semantics
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Codd&apos;s 1970 theory used duplicate-free <em>sets</em>; real SQL engines use{' '}
                      <strong>bags</strong> (allowing duplicates) unless <code>DISTINCT</code> is requested.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['declarative query', 'relational algebra', 'operator tree'],
          notes: (
            <>
              <p>
                In Chapters 1–7 we built the SQL layer and the entire lower half of a database management system: fixed-size pages,
                buffer pool frames (<MathFormula tex="B" /> frames in RAM), B+Tree and LSM indexes, columnar layouts,
                MVCC transactions, and crash-safe WAL recovery. Now we cross into the <strong>Query Processing</strong>{' '}
                layer: how does a SQL string become fast machine operations over those pages?
              </p>
              <p>
                SQL is a <strong>declarative language</strong>: the application describes the logical properties of
                the answer (&quot;total order amount per PRO customer, highest first&quot;) without specifying loops,
                indexes, or join algorithms. To execute it, the DBMS parser first translates SQL into an internal{' '}
                <strong>Relational Algebra</strong> tree (first formalized by E. F. Codd in 1970).
              </p>
              <p>
                Because relational algebra is <strong>closed</strong> — every operator takes relations as input and
                emits a relation as output — the output of a filter can feed directly into a join, whose output feeds
                directly into an aggregation. Real SQL engines extend Codd&apos;s pure set algebra to{' '}
                <strong>bag (multiset) algebra</strong>: deduplicating every intermediate step would require an
                expensive sort or hash table even when the user never asked for <code>DISTINCT</code>.
              </p>
              <Callout kind="invariant" title="Separation of Semantics from Execution">
                Two algebraic plans that are mathematically equivalent always return the exact same rows, yet one can
                be 10,000× faster than the other depending on indexes, data distribution, and available buffer pool
                memory <MathFormula tex="B" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'A Relational Model of Data for Large Shared Data Banks',
              authors: 'E. F. Codd',
              venue: 'Communications of the ACM (CACM)',
              year: 1970,
            },
          ],
        },
        {
          id: 'core-relational-operators',
          title: 'The Five Core Relational Algebra Operators',
          subtitle:
            'Every SQL SELECT query compiles down to a tree of just five foundational algebraic operators.',
          tag: 'Core Vocabulary',
          fragments: 3,
          takeaway:
            'Selection (σ) filters rows, Projection (π) trims/computes columns, Join (⋈) combines relations, Aggregation (γ) collapses groups, and Sort (τ) establishes order.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Selection · Filter Rows
                    </div>
                    <MathFormula tex="\sigma_{p}(R)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      SQL: <code>WHERE tier = &apos;PRO&apos;</code>
                      <br />
                      Keeps only tuples satisfying boolean predicate <MathFormula tex="p" />. Reduces row count; schema
                      unchanged.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Projection · Pick Columns
                    </div>
                    <MathFormula tex="\pi_{a_1, \dots, a_k}(R)" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      SQL: <code>SELECT name, amt * 1.1</code>
                      <br />
                      Keeps only specified attributes (or computes expressions), shrinking tuple width in RAM.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.8rem', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Join · Combine Two Tables
                    </div>
                    <MathFormula tex="R \bowtie_{\theta} S" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      SQL: <code>R JOIN S ON R.cid = S.cid</code>
                      <br />
                      Pairs tuples from <MathFormula tex="R" /> and <MathFormula tex="S" /> satisfying{' '}
                      <MathFormula tex="\theta" /> (an <strong>equi-join</strong> when <MathFormula tex="\theta" /> is{' '}
                      <code>=</code>).
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-grid-2">
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Grouping &amp; Aggregation · Collapse Groups
                    </div>
                    <MathFormula tex="\gamma_{G;\; \mathrm{agg}(A)}(R)" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      SQL: <code>GROUP BY name</code> with <code>SUM(amt)</code>, <code>COUNT(*)</code>,{' '}
                      <code>MIN/MAX</code>. Partitions tuples by group keys <MathFormula tex="G" /> and emits one
                      summary row per distinct group.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.68rem 0.85rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Sorting · Order Tuples
                    </div>
                    <MathFormula tex="\tau_{A\;\mathrm{DESC}}(R)" display />
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      SQL: <code>ORDER BY total DESC</code>. Converts an unordered bag into an ordered sequence by key{' '}
                      <MathFormula tex="A" /> — also required internally by Sort-Merge Joins and Merge Aggregates.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['selection', 'projection', 'join', 'equi-join', 'aggregation', 'sorting'],
          notes: (
            <>
              <p>
                Every analytical or transactional SQL query is lowered into combinations of these five core operators
                (plus set operations like <code>UNION</code> / <code>INTERSECT</code> / <code>EXCEPT</code> and join
                variants):
              </p>
              <ul>
                <li>
                  <strong>Selection (<MathFormula tex="\sigma_p(R)" />):</strong> Horizontal slice — discards rows that
                  fail predicate <MathFormula tex="p" />. Applying <MathFormula tex="\sigma" /> as early as possible
                  shrinks every downstream operator&apos;s workload (<em>predicate pushdown</em>, covered in Chapter 9).
                </li>
                <li>
                  <strong>Projection (<MathFormula tex="\pi_{a_1,\dots,a_k}(R)" />):</strong> Vertical slice — drops
                  unused columns early so fewer bytes copy into hash tables or sort buffers (and on columnar engines
                  like Parquet/DuckDB, unprojected columns are never even read from disk!).
                </li>
                <li>
                  <strong>Join (<MathFormula tex="R \bowtie_\theta S" />):</strong> Formally equivalent to a Cartesian
                  product followed by selection, <MathFormula tex="\sigma_\theta(R \times S)" />, though engines never
                  materialize <MathFormula tex="R \times S" /> when <MathFormula tex="\theta" /> is an equality
                  predicate (<strong>equi-join</strong>). Engines also use <strong>Semi-Join</strong> (
                  <MathFormula tex="R \ltimes S" />, used for <code>EXISTS</code>/<code>IN</code> — returns{' '}
                  <MathFormula tex="R" /> rows that have at least one match in <MathFormula tex="S" /> without
                  duplicating them) and <strong>Anti-Join</strong> (<code>NOT EXISTS</code>).
                </li>
                <li>
                  <strong>Aggregation (<MathFormula tex="\gamma" />) &amp; Sorting (<MathFormula tex="\tau" />):</strong>{' '}
                  Extended relational algebra operators added specifically for SQL&apos;s <code>GROUP BY</code> and{' '}
                  <code>ORDER BY</code> clauses.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'worked-operator-tree-example',
          title: 'Worked Example: Orders ⋈ Customers as an Operator Tree',
          subtitle:
            'Trace concrete tuples flowing bottom-up from two base tables through Selection, Join, Grouping, and Sort.',
          tag: 'Worked Example',
          fragments: 3,
          takeaway:
            'Data flows upward from base table leaves to the root; filtering Customers early shrinks the join input before any pairing occurs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.62rem' }}>
              <WorkedOperatorTreeSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Step 1 · Scan &amp; Filter Leaf
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>σ(tier=&apos;PRO&apos;)</code> filters <code>Customers</code> immediately, eliminating{' '}
                      <code>Bob (cid=2)</code> before the join ever sees him.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Step 2 · Equi-Join on cid
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>Orders</code> probes against surviving PRO customers: 3 orders match (<code>oid=11</code>{' '}
                      for Bob finds no match and is discarded).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Step 3 · Aggregate &amp; Sort
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>γ</code> collapses Alice&apos;s two orders (<code>$120+$80 = $200</code>), then{' '}
                      <code>τ</code> orders Cara (<code>$250</code>) ahead of Alice (<code>$200</code>).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['operator tree', 'selection', 'equi-join', 'aggregation', 'sorting'],
          notes: (
            <>
              <p>
                Notice how reading an operator tree is always <strong>bottom-up for data flow</strong>: base relations
                (<code>Customers</code> and <code>Orders</code>) sit at the leaves, and each edge carries an
                intermediate relation upward to its parent operator until the root emits the query result.
              </p>
              <p>
                The exact SQL query represented by this tree is:
              </p>
              <pre
                className="mono"
                style={{
                  fontSize: '0.8rem',
                  padding: '0.65rem 0.85rem',
                  background: 'var(--bg-code)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  overflowX: 'auto',
                }}
              >
                {'SELECT c.name, SUM(o.amt) AS total\nFROM Customers c\nJOIN Orders o ON c.cid = o.cid\nWHERE c.tier = \'PRO\'\nGROUP BY c.name\nORDER BY total DESC;'}
              </pre>
              <p>
                In this tiny 7-row example, filtering <code>Customers</code> before the join saves only 1 row. On a
                real warehouse where <code>Customers</code> has 10M rows (5% PRO) and <code>Orders</code> has 1B rows,
                pushing <MathFormula tex="\sigma_{\text{tier}=\text{'PRO'}}" /> below <MathFormula tex="\bowtie" />{' '}
                shrinks the join&apos;s build hash table by <strong>20×</strong> — often the difference between
                fitting inside RAM vs. spilling gigabytes to disk!
              </p>
            </>
          ),
        },
        {
          id: 'logical-vs-physical-operators',
          title: 'Logical Plans vs. Physical Operators',
          subtitle:
            'A single logical operator tree maps onto dozens of distinct physical execution plans with wildly different I/O and CPU costs.',
          tag: 'Architecture',
          fragments: 2,
          takeaway:
            'Logical operators define algebraic equivalence (WHAT); Physical operators choose concrete access paths and algorithms (HOW).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <LogicalVsPhysicalSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      One Logical Join → Three Physical Algorithms
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>R ⋈ S</code> has no notion of memory budget <MathFormula tex="B" /> or indexes. The engine
                      picks <strong>Nested Loop</strong> (tiny/indexed), <strong>Hash Join</strong> (large unsorted),
                      or <strong>Sort-Merge</strong> (already ordered).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Physical Properties Matter (&quot;Interesting Orders&quot;)
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If an <code>IndexScan</code> already outputs rows sorted by <code>cid</code>, a downstream{' '}
                      <strong>Sort-Merge Join</strong> or <strong>Stream Aggregate</strong> skips sorting entirely!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['logical operator', 'physical operator'],
          notes: (
            <>
              <p>
                A frequent source of confusion when reading <code>EXPLAIN</code> output is conflating the{' '}
                <strong>Logical Plan</strong> with the <strong>Physical Plan</strong>:
              </p>
              <ul>
                <li>
                  <strong>Logical Operators</strong> (e.g., <code>Scan</code>, <code>Filter</code>, <code>Join</code>,{' '}
                  <code>Aggregate</code>) describe <em>what</em> relational transformation is computed. Two logical
                  plans can be transformed into each other using algebraic laws (e.g., join commutativity{' '}
                  <MathFormula tex="R \bowtie S \equiv S \bowtie R" /> and associativity{' '}
                  <MathFormula tex="(R \bowtie S) \bowtie T \equiv R \bowtie (S \bowtie T)" />).
                </li>
                <li>
                  <strong>Physical Operators</strong> (e.g., <code>SeqScan</code>, <code>IndexOnlyScan</code>,{' '}
                  <code>HashJoin</code>, <code>MergeJoin</code>, <code>HashAggregate</code>, <code>GroupAggregate</code>)
                  specify the exact data structures, buffer pool usage, and sort-order guarantees at runtime.
                </li>
              </ul>
              <Callout kind="production" title="Interesting Orders in Real Engines">
                Even if a <code>HashJoin</code> is slightly cheaper than a <code>MergeJoin</code> in isolation, the
                physical <code>MergeJoin</code> emits tuples already sorted on the join key. If the parent operator is
                an <code>ORDER BY</code> or <code>GROUP BY</code> on that same key, choosing <code>MergeJoin</code>{' '}
                eliminates an entire blocking <code>Sort</code> operator upstream!
              </Callout>
            </>
          ),
        },
        {
          id: 'streaming-vs-blocking-operators',
          title: 'Streaming Operators vs. Pipeline Breakers (Blocking)',
          subtitle:
            'Why some queries stream their first row in 100 µs with O(1) RAM while others stall for seconds and spill gigabytes to disk.',
          tag: 'Memory & Latency',
          fragments: 3,
          takeaway:
            'A Streaming operator emits tuples in O(1) RAM as they arrive; a Pipeline Breaker (Sort, Hash Build, Hash Agg) must materialize its entire input first.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <PipelinesAndBreakersSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Streaming (Non-Blocking)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>Filter (σ)</code>, <code>Project (π)</code>, and the <strong>Probe side</strong> of a Hash
                      Join examine one row/batch and immediately forward it using <MathFormula tex="O(1)" /> working
                      memory.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Pipeline Breaker (Blocking)
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>Sort (τ)</code>, <strong>Hash Build</strong>, and <code>Hash Aggregate (γ)</code> cannot
                      emit even <em>one</em> row until their last input row arrives (the last row could be the smallest
                      or match the first key!).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.6rem 0.78rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Why Pipelines Matter
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      A <strong>Pipeline</strong> is a maximal chain of streaming operators ending at a breaker.
                      Breakers determine peak RAM usage, disk spills, and parallel synchronization barriers.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['streaming operator', 'pipeline', 'pipeline breaker', 'blocking operator'],
          notes: (
            <>
              <p>
                Every physical query plan naturally decomposes into a DAG of <strong>Pipelines</strong> separated by{' '}
                <strong>Pipeline Breakers</strong> (also called <em>blocking operators</em>):
              </p>
              <ul>
                <li>
                  <strong>Streaming operators</strong> maintain constant state and forward rows on the fly. If a query
                  is purely streaming (e.g., <code>SELECT * FROM Orders WHERE amt &gt; 500 LIMIT 20</code>), the engine
                  stops scanning the instant 20 matching rows are emitted — whether the table has 1,000 rows or 1
                  billion rows!
                </li>
                <li>
                  <strong>Pipeline breakers</strong> must ingest 100% of an input stream into a memory structure (a
                  hash table or sort buffer) before emitting a single output tuple. Notice a crucial asymmetry in{' '}
                  <strong>Hash Join</strong>: its <em>Build</em> input is a <strong>pipeline breaker</strong> (you must
                  finish building the hash table before probing), whereas its <em>Probe</em> input is{' '}
                  <strong>streaming</strong> (each incoming probe row is matched and emitted immediately!).
                </li>
              </ul>
              <Callout kind="pitfall" title="Time-to-First-Row vs. Time-to-Last-Row">
                Adding an unindexed <code>ORDER BY</code> to a paginated UI query (<code>LIMIT 20</code>) converts a
                streaming plan into a blocking plan. Even with a bounded top-<MathFormula tex="K" /> heap sort (which
                avoids spilling all rows to disk), the engine still has to scan 100% of the input rows before returning
                row #1.
              </Callout>
            </>
          ),
        },
        {
          id: 'algebra-pipelines-check',
          title: 'Retrieval Check: Streaming vs. Pipeline Breakers',
          subtitle: 'Predict how adding one SQL clause flips execution time from 0.4 ms to 14 seconds.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Table Orders has 500M rows (80 GB) in a heap file with NO index on created_at.
Query A: SELECT oid, amt FROM Orders WHERE amt > 100 LIMIT 10;                  --> 0.4 ms
Query B: SELECT oid, amt FROM Orders WHERE amt > 100 ORDER BY created_at DESC LIMIT 10; --> 14.2 s"
              prompt="Why does adding ORDER BY created_at DESC make Query B 35,000× slower even though it still asks for only 10 rows?"
              options={[
                {
                  id: 'a',
                  label: 'ORDER BY forces relational algebra to switch from bag semantics to set deduplication',
                  detail: 'Deduplicating 500M rows causes the slowdown.',
                },
                {
                  id: 'b',
                  label: 'Sort (τ) is a blocking pipeline breaker, preventing LIMIT 10 from short-circuiting the scan',
                  detail: 'The engine cannot know the 10 newest rows until it inspects every matching row in the 80 GB table.',
                },
                {
                  id: 'c',
                  label: 'Projection (π) cannot run in parallel with Selection (σ) once ORDER BY is present',
                  detail: 'Disabling parallelism explains the entire 35,000× gap.',
                },
                {
                  id: 'd',
                  label: 'LIMIT 10 is ignored by the storage engine whenever a WHERE clause is included',
                  detail: 'All WHERE queries must always perform full table scans.',
                },
              ]}
              correctId="b"
              explanation="Query A is a pure streaming pipeline (SeqScan → Filter → Limit): after finding 10 matching rows on the very first few pages, Limit closes the pipeline immediately (0.4 ms). In Query B, without an index on created_at, Sort (τ) is a pipeline breaker — the newest order might sit on the very last page of the 80 GB heap file, so the engine must scan all 500M rows (using a Top-10 min-heap to keep RAM bounded) before emitting row #1."
            />
          ),
          notes: (
            <>
              <p>
                Walk through the two operator pipelines in the scenario: in Query A (<code>SeqScan → Filter → Limit 10</code>),
                every operator is <strong>streaming</strong>. As soon as 10 rows satisfying <code>amt &gt; 100</code>{' '}
                surface from the first few heap pages, <code>Limit</code> closes its child iterator and halts the scan in
                0.4 ms. In Query B, inserting an unindexed <code>ORDER BY created_at DESC</code> introduces a{' '}
                <strong>Sort (<MathFormula tex="\tau" />) pipeline breaker</strong>: the single newest matching row could
                sit on the very last page of the 80 GB heap file, so the engine must read all 500M rows (using a
                bounded Top-10 min-heap in RAM) before emitting row #1.
              </p>
              <p>
                Notice why the other distractors fail: sorting never switches bag semantics to set deduplication (that
                requires <code>DISTINCT</code>), <code>WHERE</code> filters remain fully parallel and compatible with{' '}
                <code>LIMIT</code>, and if a B+Tree index existed on <code>created_at</code>, the engine could walk
                index leaves backward to eliminate the Sort breaker and restore sub-millisecond streaming execution!
              </p>
            </>
          ),
        },
      ],
    },

    /* ----------------------------------------------------------
       Section 8.1.2 — Mechanism
       ---------------------------------------------------------- */
    {
      id: 'query-execution-models',
      number: '8.1.2',
      title: 'Execution Models: Volcano, Materialization, Vectorization & JIT',
      depth: 'mechanism',
      summary:
        'How a query engine actually moves data between physical operators on modern CPUs: the classic Volcano pull iterator, full materialization, cache-resident SIMD vectorization (MonetDB/X100, DuckDB, Velox), and data-centric LLVM JIT compilation (HyPer, Umbra).',
      prerequisites: [
        'Section 8.1.1 (Relational algebra, operator trees, streaming vs. blocking pipeline breakers)',
      ],
      terms: [
        'Volcano model',
        'iterator model',
        'pull-based execution',
        'virtual dispatch overhead',
        'materialization model',
        'vectorized execution',
        'DataChunk',
        'selection vector',
        'SIMD',
        'data-centric compilation',
        'push-based execution',
        'LLVM JIT',
        'operator fusion',
      ],
      slides: [
        {
          id: 'volcano-iterator-model',
          title: 'The Volcano / Iterator Pull Model (Graefe, 1994)',
          subtitle:
            'Every physical operator exposes the exact same 3-method interface — open(), next(), close() — pulling one tuple at a time from its child.',
          tag: 'Classic Model',
          takeaway:
            'Volcano makes operators infinitely composable with O(1) pipeline memory, but pays an indirect virtual function call on EVERY single tuple.',
          visual: (
            <CodeWalkthrough
              title="Volcano Pull-Based Iterator Interface (C Function-Pointer Vtable)"
              filename="volcano_filter.c"
              language="c"
              code={VOLCANO_ITERATOR_CODE}
              steps={[
                {
                  title: 'Uniform Operator Interface',
                  lines: [1, 2, 3, 4, 5],
                  tag: 'Polymorphism',
                  explanation:
                    'Every physical operator (SeqScan, Filter, HashJoin, Sort) implements the same 3 function pointers: open() allocates state, next() yields 1 tuple, close() frees buffers.',
                },
                {
                  title: 'Operator Composition Tree',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Modularity',
                  explanation:
                    'FilterOp holds a generic Operator* pointer to its child. It has zero knowledge of whether child is a SeqScan, B+Tree IndexScan, or a nested HashJoin.',
                },
                {
                  title: 'Per-Tuple Indirect Virtual Call',
                  lines: [13, 14, 15],
                  tag: 'CPU Hot Path',
                  explanation:
                    'Control flows top-down: root->next() invokes child->next() via a vtable (virtual method table: a struct of function pointers for runtime polymorphism), forcing an indirect CPU jump for EVERY tuple—preventing compiler inlining and forcing the CPU to guess jump targets.',
                },
                {
                  title: 'Predicate Check, Emit 1 Tuple, or End-of-Stream (EOF)',
                  lines: [16, 17, 18, 19, 20, 21],
                  tag: 'Streaming',
                  explanation:
                    'As soon as one tuple passes pred(out), Filter returns true upward (O(1) memory, trivial LIMIT short-circuiting). Returning false propagates EOF (End of File / end-of-stream) up the tree.',
                },
              ]}
            />
          ),
          terms: ['Volcano model', 'iterator model', 'pull-based execution', 'virtual dispatch overhead'],
          notes: (
            <>
              <p>
                Goetz Graefe formalized the <strong>Volcano (Iterator) Execution Model</strong> in 1994 (building on
                earlier System R / Ingres iterators), and for 30 years it served as the workhorse of PostgreSQL
                (<code>ExecProcNode</code>), MySQL, SQLite, and Oracle.
              </p>
              <p>
                Why did Volcano dominate for decades?
              </p>
              <ul>
                <li>
                  <strong>Clean Decoupling:</strong> Any operator can plug beneath any other operator with zero
                  cross-operator coupling.
                </li>
                <li>
                  <strong>Minimal Memory Footprint:</strong> Streaming pipelines hold only a single tuple slot per
                  operator in RAM.
                </li>
                <li>
                  <strong>Trivial Control Flow:</strong> Operators like <code>LIMIT 10</code> simply call{' '}
                  <code>child-&gt;next()</code> 10 times and then call <code>child-&gt;close()</code> — stopping all
                  upstream disk I/O immediately.
                </li>
              </ul>
              <Callout kind="production" title="Why Volcano Worked Great on 1990s Spinning Disks">
                When every 8 KiB disk seek took 10,000,000 nanoseconds (10 ms), spending 25 nanoseconds on a virtual
                function call per tuple was completely invisible (0.0002% of runtime). Once datasets began fitting in
                DRAM and multi-GB/s NVMe SSDs arrived, CPU execution efficiency — not disk seeks — became the primary
                bottleneck!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Volcano—An Extensible and Parallel Query Evaluation System',
              authors: 'Goetz Graefe',
              venue: 'IEEE Transactions on Knowledge and Data Engineering (TKDE)',
              year: 1994,
            },
          ],
        },
        {
          id: 'volcano-bottleneck-and-materialization',
          title: 'The Volcano CPU Wall & The Materialization Trap',
          subtitle:
            'Tuple-at-a-time execution wastes >50% of CPU cycles on dispatch overhead — yet naive full-table materialization hits the DRAM bandwidth wall.',
          tag: 'Hardware Reality',
          fragments: 2,
          takeaway:
            'Volcano is too fine-grained (1 row/call drops CPU IPC — Instructions Per Cycle, or raises CPI — Cycles Per Instruction), while Materialization is too coarse-grained (full columns overflow L1/L2/L3 CPU caches into main DRAM).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <VolcanoVsMaterializationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Volcano Burns CPU Cycles
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      On 4 operators × 100M rows, Volcano executes <strong>400M indirect calls</strong> — blocking
                      compiler inlining, evicting hot loop code from the tiny <strong>L1i</strong> (Level-1 instruction
                      cache, ~32 KiB), and overflowing the <strong>BTB</strong> (Branch Target Buffer, which caches
                      indirect jump targets, causing ~15-cycle pipeline flushes) while scalar per-row loops defeat{' '}
                      <strong>SIMD</strong> (Single Instruction, Multiple Data: 4–16 values per vector instruction).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.62rem 0.82rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why Full Materialization Fails at Scale
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Early <strong>MonetDB</strong> ran each operator to completion in one tight C loop over an entire
                      column. Dispatch dropped to zero, <em>but</em> gigabyte-sized intermediate arrays spilled out of
                      the on-chip <strong>L1/L2/L3 CPU caches</strong> into slower main <strong>DRAM</strong> (Dynamic
                      RAM, 10–50× lower bandwidth than L1!).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['virtual dispatch overhead', 'materialization model'],
          notes: (
            <>
              <p>
                Modern <strong>superscalar out-of-order CPUs</strong> (cores that execute multiple independent
                instructions in parallel every clock cycle) can retire 4–6 instructions per cycle and process 4 to 16
                integers simultaneously per <strong>SIMD</strong> (Single Instruction, Multiple Data — e.g., 256-bit x86
                AVX2 or 128-bit ARM NEON vector registers) instruction. Profiling Volcano engines like PostgreSQL on
                analytical scans (such as <strong>TPC-H Q1</strong>, a standard scan-and-aggregate benchmark) reveals a
                stark breakdown: often <strong>less than 15% of CPU instructions</strong> perform actual query work
                (comparing predicates or adding sums)! The rest is spent on:
              </p>
              <ul>
                <li>
                  Indirect function calls through operator vtables (function-pointer tables) and expression trees, which
                  overflow the CPU&apos;s <strong>Branch Target Buffer (BTB)</strong> (hardware cache predicting
                  indirect jump destinations).
                </li>
                <li>Repeated tuple slot unpacking, NULL-bitmap checks, and data-type switches per row.</li>
                <li>
                  <strong>L1 instruction-cache (L1i)</strong> pressure jumping across large operator implementations on
                  every single row.
                </li>
              </ul>
              <p>
                The opposite extreme — the <strong>Materialization Model</strong> pioneered in early MonetDB — passes an
                entire column array from child to parent in a single call. That achieves dazzling{' '}
                <strong>IPC (Instructions Per Cycle)</strong> inside each loop, but creates a fatal flaw on large
                analytical tables: every operator boundary writes gigabytes of intermediate results to main DRAM and
                reads them right back, saturating memory bandwidth and destroying streaming / <code>LIMIT</code> queries.
              </p>
              <Callout kind="invariant" title="The Goldilocks Principle of Execution Granularity">
                1 tuple per call is too small (CPU control overhead dominates). 100 million tuples per call is too large
                (DRAM bandwidth dominates). The optimal batch size is whatever fills the CPU&apos;s fast L1/L2 cache!
              </Callout>
            </>
          ),
        },
        {
          id: 'vectorized-execution-x100',
          title: 'Vectorized Execution: Cache-Resident Batches & SIMD',
          subtitle:
            'Boncz et al. (MonetDB/X100, CIDR 2005) kept Volcano’s pull interface — but passed 1,024-tuple column vectors that fit inside L1 CPU cache.',
          tag: 'Vectorized Engine',
          fragments: 1,
          takeaway:
            'Vectorized execution amortizes virtual dispatch by ~1,000×, keeps column vectors in L1 cache, and uses branchless SIMD loops (predicated selection without CPU branch mispredictions).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
              <VectorizedDataChunkSvg />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Illustrative Virtual next() Calls & CPU Efficiency (100M Rows × 4 Operators)"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Volcano (1 tuple / call)',
                      sublabel: 'Per-row vtable dispatch, scalar',
                      value: 400_000_000,
                      displayValue: '400M calls',
                      tone: 'danger',
                    },
                    {
                      label: 'Vectorized (1,024 / call)',
                      sublabel: 'MonetDB/X100 · L1 cache + SIMD',
                      value: 390_625,
                      displayValue: '391K calls (1,024× less)',
                      tone: 'ok',
                    },
                    {
                      label: 'Vectorized (2,048 / call)',
                      sublabel: 'DuckDB STANDARD_VECTOR_SIZE',
                      value: 195_313,
                      displayValue: '195K calls (2,048× less)',
                      tone: 'teal',
                    },
                  ]}
                  footnote="Virtual call count scales inversely with vector size; actual speedup on OLAP scans is typically 10×–50× due to SIMD + L1 locality + zero-copy selection vectors."
                />
              </Fragment>
            </div>
          ),
          terms: ['vectorized execution', 'DataChunk', 'selection vector', 'SIMD'],
          notes: (
            <>
              <p>
                In 2005, Peter Boncz, Marcin Zukowski, and Niels Nes published the landmark{' '}
                <strong>MonetDB/X100</strong> paper (later commercialized as Vectorwise / Actian Vector), introducing{' '}
                <strong>Vectorized Execution</strong>. Today, this is the dominant architecture powering{' '}
                <strong>DuckDB</strong>, <strong>ClickHouse</strong>, <strong>Meta Velox</strong>,{' '}
                <strong>Apache DataFusion</strong>, <strong>Snowflake</strong>, and <strong>Databricks Photon</strong>.
              </p>
              <p>
                Instead of returning one row, every <code>next()</code> call returns a <strong>DataChunk</strong> (or
                vector batch) containing <code>1,024</code> to <code>2,048</code> tuples laid out{' '}
                <strong>columnarly in memory</strong> (one contiguous typed array per column):
              </p>
              <ul>
                <li>
                  <strong>Cache-Sized Working Set:</strong> A vector of <code>1,024</code> 8-byte values occupies just{' '}
                  <code>8 KiB</code>. Three or four active column vectors fit simultaneously inside a single CPU
                  core&apos;s <code>32–48 KiB</code> L1 data cache — avoiding the DRAM bandwidth trap of full
                  materialization.
                </li>
                <li>
                  <strong>Tight Precompiled Primitives:</strong> Inside <code>Filter::next()</code>, the engine invokes
                  a single tight C++ kernel (e.g., <code>gt_int64_col_const(amt, 50, sel_out)</code>) that the
                  compiler auto-vectorizes into <strong>AVX2 / AVX-512 / NEON</strong> (256/512-bit x86 and 128-bit ARM
                  vector registers) <strong>SIMD</strong> instructions comparing 4–8 values per clock cycle — using{' '}
                  <strong>branchless</strong> predicated comparisons instead of unpredictable <code>if</code> jumps.
                </li>
                <li>
                  <strong>Selection Vectors (Late Copy):</strong> Rather than physically copying surviving tuples out
                  of the chunk after a filter, the operator writes only the surviving indices (e.g.,{' '}
                  <code>sel = [0, 2, 3]</code>) into a tiny array. Downstream operators iterate over{' '}
                  <code>sel</code> directly, skipping dead rows without moving bytes!
                </li>
              </ul>
              <Callout kind="production" title="DuckDB Vector Architecture (Pull → Push Evolution)">
                DuckDB (Raasveldt &amp; Mühleisen, SIGMOD 2019) uses <code>STANDARD_VECTOR_SIZE = 2048</code> and
                compressed vector formats (Constant, Dictionary, Sequence) to evaluate filters without decompressing.
                Note: DuckDB originally used pull-based vectorization in 2019, then evolved in 2021+ to{' '}
                <strong>push-based vectorized pipelines</strong> for Morsel-Driven Parallelism (Section 8.2.3). Meanwhile
                Apache Spark&apos;s Whole-Stage Codegen generates JVM bytecode (Janino), whereas Databricks Photon is a
                C++ vectorized engine.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'MonetDB/X100: Hyper-Pipelining Query Execution',
              authors: 'Peter Boncz, Marcin Zukowski, Niels Nes',
              venue: 'CIDR',
              year: 2005,
            },
            {
              label: 'DuckDB: an Embeddable Analytical Database',
              authors: 'Mark Raasveldt, Hannes Mühleisen',
              venue: 'ACM SIGMOD',
              year: 2019,
            },
            {
              label: 'Velox: Meta’s Unified Execution Engine',
              authors: 'Pedro Pedreira et al.',
              venue: 'PVLDB',
              year: 2022,
            },
          ],
        },
        {
          id: 'data-centric-jit-compilation',
          title: 'Data-Centric Push Compilation & LLVM JIT (HyPer & Umbra)',
          subtitle:
            'Instead of pulling vectors across operators, compile an entire streaming pipeline into one fused machine-code loop keeping tuples in CPU registers.',
          tag: 'JIT Codegen',
          fragments: 2,
          takeaway:
            'Data-centric push compilation (Just-In-Time machine-code generation via LLVM) fuses streaming operators into native register-only loops until a pipeline breaker.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <VectorizedVsJitSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Invert Control: Pull → Push + Operator Fusion
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      In Neumann&apos;s <strong>HyPer</strong> model (PVLDB 2011), each operator implements{' '}
                      <code>produce()</code> (walk down tree) and <code>consume()</code> (emit fused native code upward
                      into one loop). A tuple never leaves CPU registers until a <strong>pipeline breaker</strong>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ padding: '0.6rem 0.8rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Production Reality: JIT Compile Time vs. Execution
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <strong>LLVM JIT</strong> (LLVM compiler backend doing Just-In-Time native machine-code
                      compilation from its Intermediate Representation, <strong>IR</strong>) takes{' '}
                      <strong>10–100 ms</strong> — fatal for 0.5 ms <strong>OLTP</strong> (Online Transaction Processing:
                      fast point lookups/writes)! Engines gate it via cost thresholds (<code>jit_above_cost</code>) or
                      fast custom IR (<strong>Umbra Flying Start</strong>, compiling a lightweight IR in &lt;1 ms).
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['data-centric compilation', 'push-based execution', 'LLVM JIT', 'operator fusion'],
          notes: (
            <>
              <p>
                In 2011, Thomas Neumann introduced <strong>Data-Centric Query Compilation</strong> in{' '}
                <strong>HyPer</strong> (PVLDB 2011). His key insight flipped the decades-old assumption that code
                boundaries should match operator boundaries:
              </p>
              <ul>
                <li>
                  <strong>Operator-centric (Volcano/Vectorized):</strong> Code is organized around operators; data is
                  pushed or pulled across operator boundaries (into tuple slots or L1 vectors, using{' '}
                  <strong>SIMD gather</strong> instructions to load scattered hash-table slots).
                </li>
                <li>
                  <strong>Data-centric (HyPer/Umbra):</strong> Code is organized around <em>data pipelines</em>. The
                  compiler fuses <code>Scan → Filter → HashProbe → HashAgg</code> into a single native loop via{' '}
                  <strong>LLVM JIT</strong> (the LLVM compiler backend generating Just-In-Time native machine code from
                  its Intermediate Representation, <strong>IR</strong>) where every attribute of the current tuple lives
                  strictly in x86-64/ARM64 CPU registers — not even L1 cache!
                </li>
              </ul>
              <p>
                Which wins in practice: <strong>Vectorized Execution</strong> or <strong>JIT Compilation</strong>?
                Kersten et al. (VLDB 2018, <em>&quot;Everything You Always Wanted to Know About Compiled and Vectorized
                Queries But Were Afraid to Ask&quot;</em>) demonstrated that both paradigms achieve nearly identical
                performance on modern hardware:
              </p>
              <ul>
                <li>
                  <strong>JIT Compilation</strong> edges ahead on CPU-heavy expression trees and complex joins with
                  many register-resident columns.
                </li>
                <li>
                  <strong>Vectorized Execution</strong> matches or beats JIT on memory-bound scans and hash probes
                  (because tight SIMD batch loops expose more <strong>memory-level parallelism</strong> — keeping
                  multiple concurrent DRAM cache misses/prefetches in flight simultaneously), while incurring{' '}
                  <strong>0 ms compilation latency</strong> and far simpler engineering/debugging.
                </li>
              </ul>
              <Callout kind="pitfall" title="Production War Story: PostgreSQL jit_above_cost on Partitioned Tables">
                PostgreSQL enables JIT by default whenever estimated plan cost exceeds <code>jit_above_cost = 100000</code>.
                On heavily partitioned OLTP tables (e.g., 200+ daily partitions), summing per-partition scan estimates
                often crosses <code>100,000</code> even when runtime pruning leaves only a handful of rows. PostgreSQL
                then burns <strong>50–200 ms</strong> running LLVM IR optimization passes for a query that executes in
                2 ms! Many production PostgreSQL teams set <code>jit = off</code> globally and enable{' '}
                <code>SET LOCAL jit = on</code> only for heavy analytical reporting sessions.
              </Callout>
              <Callout kind="research" title="Umbra’s Adaptive Execution (Flying Start)">
                Umbra (Neumann &amp; Freitag, CIDR 2020) eliminates LLVM&apos;s compilation pause by generating a
                custom lightweight IR (Intermediate Representation) that compiles directly to unoptimized x86-64 machine
                code in <strong>&lt;1 millisecond</strong>, and only upgrades long-running queries to optimizing LLVM
                in the background!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficiently Compiling Efficient Query Plans for Modern Hardware',
              authors: 'Thomas Neumann',
              venue: 'PVLDB',
              year: 2011,
            },
            {
              label: 'Umbra: A Disk-Based System with In-Memory Performance',
              authors: 'Thomas Neumann, Michael Freitag',
              venue: 'CIDR',
              year: 2020,
            },
          ],
        },
        {
          id: 'worked-execution-models-trace',
          title: 'Worked Trace: 4 Rows Through Volcano, Vectorized & Push JIT',
          subtitle:
            'Follow the exact same 4-row aggregation query through all three execution models — seeing branchless selection and produce()/consume() in action.',
          tag: 'Worked Trace',
          fragments: 3,
          takeaway:
            'Volcano makes 12 indirect calls with branch mispredictions; Vectorized runs branchless selection over L1 vectors; Push JIT fuses produce()/consume() into 1 register loop.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <WorkedExecutionTraceSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Volcano: Control Bounces Per Row
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>Agg</code> pulls 1 row at a time from <code>Filter</code>, which loops over{' '}
                      <code>Scan</code>. At ~50% random selectivity, the CPU&apos;s branch predictor guesses wrong half
                      the time on <code>if (amt &gt; 50)</code>, flushing ~15 cycles of speculative pipeline work per
                      mispredict.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Vectorized: Branchless Selection
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      <code>sel[k] = i; k += (amt[i] &gt; 50);</code> always writes and increments by <code>0</code> or{' '}
                      <code>1</code> with <strong>zero conditional branches</strong> — turning erratic 50% filters
                      into steady, predictable L1 throughput!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.58rem 0.75rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      JIT: produce() Down, consume() Up
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Compile-time <code>produce()</code> descends to the scan; <code>consume()</code> emits each
                      operator&apos;s C/LLVM snippet into the inner loop body — keeping <code>amt[i]</code> and{' '}
                      <code>reg_sum</code> strictly in CPU registers.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Volcano model', 'selection vector', 'data-centric compilation', 'operator fusion'],
          notes: (
            <>
              <p>
                Why does <strong>branchless selection</strong> matter so much on modern CPUs? Deeply pipelined CPUs
                speculatively execute ~15–20 cycles of instructions ahead of an <code>if</code> branch. If a filter
                passes 99% or 1% of rows, the hardware branch predictor guesses right almost every time. At{' '}
                <strong>50% selectivity</strong> on random data, the predictor guesses wrong half the time — flushing the
                entire CPU instruction pipeline! Writing <code>sel[k] = i; k += (amt[i] &gt; 50);</code> uses a
                predicated comparison (<code>0</code> or <code>1</code>) so the CPU executes zero conditional jumps.
              </p>
              <p>
                In Neumann&apos;s <code>produce()</code> / <code>consume()</code> compilation protocol, code generation is
                a single recursive pass:
              </p>
              <ol>
                <li>
                  Root calls <code>Agg.produce()</code> → calls <code>Filter.produce()</code> → calls{' '}
                  <code>Scan.produce()</code>.
                </li>
                <li>
                  <code>Scan.produce()</code> emits the <code>for (i = 0..N)</code> loop header and calls{' '}
                  <code>Filter.consume(tuple_regs)</code>.
                </li>
                <li>
                  <code>Filter.consume()</code> emits <code>if (amt[i] &gt; 50)</code> and calls{' '}
                  <code>Agg.consume(tuple_regs)</code>, which emits <code>reg_sum += amt[i]</code> directly inside the
                  same loop!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'execution-models-check',
          title: 'Retrieval Check: Vectorized vs. Volcano & Materialization',
          subtitle: 'Diagnose why a 200M-row analytical aggregation runs 18× faster in DuckDB than Volcano-mode PostgreSQL.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Query: SELECT SUM(amount) FROM events WHERE region = 'EU' AND amount > 50;  (200M rows in RAM)
- PostgreSQL (Volcano, jit=off): 62% of CPU cycles spent inside ExecProcNode & expression dispatch.
- Early MonetDB (Full Materialization): Fast inner loops, but spikes DRAM bandwidth writing 200M-row intermediates.
- DuckDB (Vectorized, 2,048-row DataChunks): 18× faster than Volcano and minimal DRAM traffic."
              prompt="Which combination of architectural properties explains why Vectorized Execution beats BOTH Volcano and Full Materialization here?"
              options={[
                {
                  id: 'a',
                  label: 'Vectorization compiles the query via LLVM into a single register-only loop with zero function calls',
                  detail: 'That describes HyPer/Umbra push-based JIT compilation, not DuckDB’s precompiled vector kernels.',
                },
                {
                  id: 'b',
                  label: 'Passing 2,048-row column vectors amortizes next() dispatch ~2,000×, enables SIMD loops, and stays inside L1/L2 CPU cache',
                  detail: 'Selection vectors avoid copying filtered rows, while small batch sizes prevent spilling intermediates to DRAM.',
                },
                {
                  id: 'c',
                  label: 'Vectorized engines automatically build B+Tree indexes on region and amount before scanning',
                  detail: 'Indexing is a storage-layer structure, not an execution model property.',
                },
                {
                  id: 'd',
                  label: 'Vectorized execution eliminates all pipeline breakers so aggregations stream in O(1) memory',
                  detail: 'Pipeline breakers are a property of relational operators, not batch size.',
                },
              ]}
              correctId="b"
              explanation="Vectorized execution hits the hardware sweet spot: batching 2,048 columnar values per next() call slashes virtual dispatch by 2,048× and exposes contiguous typed arrays for branchless SIMD loops (predicated comparisons that avoid unpredictable if-branch pipeline flushes on ~50%-selective filters, beating Volcano), while keeping active column vectors (~16 KiB each) strictly inside L1/L2 CPU cache so intermediates never bounce through slow DRAM (beating Full Materialization)."
            />
          ),
          notes: (
            <>
              <p>
                Walk through why DuckDB&apos;s 2,048-row <code>DataChunk</code> architecture wins against both extremes on
                this 200M-row analytical scan: (1) versus PostgreSQL&apos;s Volcano iterator, batching 2,048 values per{' '}
                <code>next()</code> call cuts indirect virtual-call overhead by ~2,048× and replaces unpredictable
                per-row <code>if</code> branches with branchless SIMD loops over contiguous column arrays; (2) versus
                early MonetDB&apos;s full-column materialization, each 2,048-element array (~16 KiB for 8-byte values)
                stays inside L1/L2 CPU cache rather than spilling 200M-row intermediates (~1.6 GB) to DRAM.
              </p>
              <p>
                Note why the distractors fail: option (a) describes HyPer/Umbra push-based LLVM JIT compilation rather
                than DuckDB&apos;s precompiled vector kernels; option (c) confuses storage-layer B+Tree indexing with
                execution granularity; and option (d) confuses operator semantics (<code>HashAggregate</code> is still a
                pipeline breaker) with batch size. PostgreSQL 11+ also added optional LLVM JIT expression compilation to
                reclaim part of Volcano&apos;s dispatch overhead on heavy OLAP queries.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
