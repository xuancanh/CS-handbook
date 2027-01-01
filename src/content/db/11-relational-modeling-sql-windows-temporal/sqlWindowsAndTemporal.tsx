import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { SqlWindowsAndTemporalLab } from './labs/SqlWindowsAndTemporalLab';

function JoinAndNullTrapSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Semi-Join EXISTS, Anti-Join NOT EXISTS versus NOT IN NULL trap, and LATERAL Top-N correlated join"
    >
      {/* Panel 1: Semi & Anti Join */}
      <rect x="10" y="10" width="244" height="200" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="22" y="30" fontSize="11" fontWeight="700" fill="var(--accent)">
        Semi-Join (⋉) &amp; Anti-Join (▷)
      </text>
      <text x="22" y="47" fontSize="9.3" fill="var(--text-secondary)">
        Returns left rows only (never multiplies
      </text>
      <text x="22" y="60" fontSize="9.3" fill="var(--text-secondary)">
        left rows when right has N matches!)
      </text>

      <rect x="22" y="74" width="220" height="48" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="34" y="92" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        EXISTS (SELECT 1 FROM B ...)
      </text>
      <text x="34" y="110" fontSize="9" fill="var(--text-secondary)">
        Short-circuits at first match (Semi-Join)
      </text>

      <rect x="22" y="132" width="220" height="64" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="34" y="150" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        LEFT JOIN ... WHERE B.id IS NULL
      </text>
      <text x="34" y="167" fontSize="9" fill="var(--text-secondary)">
        or NOT EXISTS: safe 2-valued Anti-Join
      </text>
      <text x="34" y="182" fontSize="9" fill="var(--text-muted)">
        (Optimizer lowers to Hash/Merge Anti)
      </text>

      {/* Panel 2: NOT IN NULL Trap */}
      <rect x="268" y="10" width="244" height="200" rx="9" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="280" y="30" fontSize="11" fontWeight="700" fill="var(--danger)">
        The NOT IN (NULL) Silent Trap
      </text>
      <rect x="280" y="42" width="220" height="40" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="292" y="59" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        WHERE dept_id NOT IN (10, NULL)
      </text>
      <text x="292" y="74" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        Expands for dept_id = 20:
      </text>

      <rect x="280" y="90" width="220" height="58" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="292" y="108" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        (20 != 10) AND (20 != NULL)
      </text>
      <text x="292" y="125" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        = TRUE AND UNKNOWN = UNKNOWN!
      </text>
      <text x="292" y="140" fontSize="9" fontWeight="700" fill="var(--danger)">
        WHERE drops UNKNOWN → 0 ROWS!
      </text>

      <text x="280" y="170" fontSize="9.2" fill="var(--text-secondary)">
        One single NULL in the subquery
      </text>
      <text x="280" y="185" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        wipes out the entire result set!
      </text>

      {/* Panel 3: LATERAL Join */}
      <rect x="526" y="10" width="244" height="200" rx="9" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="538" y="30" fontSize="11" fontWeight="700" fill="var(--teal)">
        JOIN LATERAL (Correlated Loop)
      </text>
      <text x="538" y="47" fontSize="9.3" fill="var(--text-secondary)">
        Right subquery can reference columns
      </text>
      <text x="538" y="60" fontSize="9.3" fill="var(--text-secondary)">
        from left row u (Top-N per group!):
      </text>
      <rect x="538" y="72" width="220" height="78" rx="5" fill="var(--bg-code)" stroke="var(--border)" />
      <text x="550" y="89" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        FROM users u
      </text>
      <text x="550" y="104" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        LEFT JOIN LATERAL (
      </text>
      <text x="550" y="119" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}SELECT * FROM orders o
      </text>
      <text x="550" y="134" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        {'  '}WHERE o.uid = u.id LIMIT 3
      </text>
      <text x="550" y="145" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
        ) top3 ON true
      </text>
      <text x="538" y="171" fontSize="9.2" fill="var(--ok)">
        + Uses index (uid, created_at DESC)
      </text>
      <text x="538" y="186" fontSize="9.2" fill="var(--text-muted)">
        Stops after 3 index tuples per user!
      </text>
    </svg>
  );
}

function WindowFramesSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Visual comparison of ROWS, RANGE, and GROUPS window frames on rows with tied day=2 values"
    >
      {/* Shared mini dataset header */}
      <rect x="10" y="8" width="184" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="22" y="28" fontSize="10.5" fontWeight="700" fill="var(--text)">
        Sorted Partition (day)
      </text>
      {[
        { r: 'r0', d: 'day=1', a: '$10', bg: 'var(--bg-elevated)', col: 'var(--text-muted)' },
        { r: 'r1 ← CUR', d: 'day=2', a: '$30', bg: 'var(--accent-soft)', col: 'var(--accent)' },
        { r: 'r2 (peer)', d: 'day=2', a: '$20', bg: 'var(--purple-soft)', col: 'var(--purple)' },
        { r: 'r3 (peer)', d: 'day=4', a: '$50', bg: 'var(--bg-elevated)', col: 'var(--text-secondary)' },
        { r: 'r4 (peer)', d: 'day=4', a: '$40', bg: 'var(--bg-elevated)', col: 'var(--text-secondary)' },
      ].map((item, idx) => (
        <g key={item.r}>
          <rect x="20" y={40 + idx * 31} width="164" height="25" rx="4" fill={item.bg} stroke="var(--border)" />
          <text x="32" y={56 + idx * 31} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={item.col}>
            {item.r}
          </text>
          <text x="100" y={56 + idx * 31} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
            {item.d}
          </text>
          <text x="148" y={56 + idx * 31} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {item.a}
          </text>
        </g>
      ))}

      {/* 1. ROWS */}
      <rect x="204" y="8" width="182" height="194" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="295" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        ROWS (Physical Offset)
      </text>
      <text x="295" y="45" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 PRECEDING .. CURRENT
      </text>
      <rect x="214" y="58" width="162" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="295" y="79" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        &#123;r0, r1&#125; = $10 + $30
      </text>
      <text x="295" y="99" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SUM = $40
      </text>
      <text x="216" y="139" fontSize="9.2" fill="var(--text-secondary)">
        Counts exact physical row
      </text>
      <text x="216" y="154" fontSize="9.2" fill="var(--text-secondary)">
        positions. Ignores peer ties
      </text>
      <text x="216" y="169" fontSize="9.2" fill="var(--text-secondary)">
        (r2 on day=2 stays outside).
      </text>
      <text x="216" y="190" fontSize="9" fontWeight="700" fill="var(--ok)">
        Deterministic only if unique!
      </text>

      {/* 2. RANGE */}
      <rect x="396" y="8" width="192" height="194" rx="8" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="492" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        RANGE (Value Offset)
      </text>
      <text x="492" y="45" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        UNBOUNDED .. CURRENT (DEFAULT!)
      </text>
      <rect x="406" y="58" width="172" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="492" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        &#123;r0,r1,r2&#125; = $10+$30+$20
      </text>
      <text x="492" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SUM = $60 (with r2!)
      </text>
      <text x="408" y="139" fontSize="9.2" fill="var(--text-secondary)">
        Compares ORDER BY values:
      </text>
      <text x="408" y="154" fontSize="9.2" fill="var(--text-secondary)">
        CURRENT ROW means ALL
      </text>
      <text x="408" y="169" fontSize="9.2" fill="var(--text-secondary)">
        peers with day &lt;= 2!
      </text>
      <text x="408" y="190" fontSize="9" fontWeight="700" fill="var(--warn)">
        Default when ORDER BY set!
      </text>

      {/* 3. GROUPS */}
      <rect x="598" y="8" width="172" height="194" rx="8" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="684" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        GROUPS (Peer-Group)
      </text>
      <text x="684" y="45" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1 PRECEDING .. CURRENT
      </text>
      <rect x="608" y="58" width="152" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="684" y="79" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Grps &#123;d=1&#125; + &#123;d=2&#125;
      </text>
      <text x="684" y="99" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        SUM = $60 (SQL:2011)
      </text>
      <text x="610" y="139" fontSize="9.2" fill="var(--text-secondary)">
        Counts distinct peer groups
      </text>
      <text x="610" y="154" fontSize="9.2" fill="var(--text-secondary)">
        regardless of numeric gap
      </text>
      <text x="610" y="169" fontSize="9.2" fill="var(--text-secondary)">
        (day 4 → 1 back = day 2).
      </text>
      <text x="610" y="190" fontSize="9" fontWeight="700" fill="var(--purple)">
        Ideal for &quot;last N active days&quot;
      </text>
    </svg>
  );
}

function BitemporalArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="SQL:2011 Bitemporal table combining Application/Valid Time (valid_at) with System/Transaction Time (sys_period) and PostgreSQL 18 WITHOUT OVERLAPS constraint"
    >
      {/* Left: Valid Time */}
      <rect x="12" y="10" width="244" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="24" y="30" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Application Time (Valid)
      </text>
      <text x="24" y="47" fontSize="9.3" fill="var(--text-secondary)">
        When a fact is true in the real world
      </text>
      <text x="24" y="61" fontSize="9.3" fill="var(--text-secondary)">
        (e.g., contract rates, promo windows).
      </text>
      <rect x="24" y="74" width="220" height="44" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="36" y="92" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        valid_at daterange NOT NULL
      </text>
      <text x="36" y="108" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [2026-02-01, 2026-06-01)
      </text>
      <text x="24" y="138" fontSize="9.2" fill="var(--text-secondary)">
        • User-editable (retroactive fixes)
      </text>
      <text x="24" y="155" fontSize="9.2" fill="var(--text-secondary)">
        • PG 18: PRIMARY KEY (id, valid_at
      </text>
      <text x="24" y="170" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        {'  '}WITHOUT OVERLAPS) via GiST!
      </text>

      {/* Middle: System Time */}
      <rect x="268" y="10" width="244" height="178" rx="9" fill="var(--bg-elevated)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="280" y="30" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. System Time (Transaction)
      </text>
      <text x="280" y="47" fontSize="9.3" fill="var(--text-secondary)">
        When the DBMS itself knew the row
      </text>
      <text x="280" y="61" fontSize="9.3" fill="var(--text-secondary)">
        (immutable audit log / time travel).
      </text>
      <rect x="280" y="74" width="220" height="44" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="292" y="92" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        sys_period tstzrange GENERATED
      </text>
      <text x="292" y="108" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        [2026-03-01 09:00Z, infinity)
      </text>
      <text x="280" y="138" fontSize="9.2" fill="var(--text-secondary)">
        • Engine-managed (append-only)
      </text>
      <text x="280" y="155" fontSize="9.2" fill="var(--text-secondary)">
        • UPDATE splits/closes old sys_period
      </text>
      <text x="280" y="170" fontSize="9.2" fontWeight="700" fill="var(--purple)">
        • AS OF SYSTEM TIME &apos;2026-02-15&apos;
      </text>

      {/* Right: Bitemporal Combine */}
      <rect x="524" y="10" width="244" height="178" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="536" y="30" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Bitemporal = Both Axes
      </text>
      <text x="536" y="48" fontSize="9.3" fill="var(--text-secondary)">
        Answers audit questions like:
      </text>
      <rect x="536" y="60" width="220" height="60" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="548" y="77" fontSize="8.9" fontStyle="italic" fill="var(--text)">
        &quot;On Feb 15 (System), what did we
      </text>
      <text x="548" y="92" fontSize="8.9" fontStyle="italic" fill="var(--text)">
        believe Alice&apos;s salary was for
      </text>
      <text x="548" y="107" fontSize="8.9" fontStyle="italic" fill="var(--text)">
        Feb 15 (Valid)?&quot; → $100k!
      </text>
      <text x="536" y="140" fontSize="9.2" fill="var(--text-secondary)">
        • Prevents silent history tampering
      </text>
      <text x="536" y="156" fontSize="9.2" fill="var(--text-secondary)">
        • Separates &quot;when effective&quot; from
      </text>
      <text x="536" y="171" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        {'  '}&quot;when recorded&quot; (finance/health)
      </text>
    </svg>
  );
}

const GIST_AND_TRIGGER_SQL = `CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 1. Declarative Interval Non-Overlap via GiST Index (Atomic!)
CREATE TABLE room_bookings (
  booking_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id    INT NOT NULL,
  during     TSTZRANGE NOT NULL,
  EXCLUDE USING gist (room_id WITH =, during WITH &&)
);

-- 2. Statement-Level Trigger with Transition Tables (Fast Batch Audit)
CREATE OR REPLACE FUNCTION audit_salary_bulk() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO salary_audit(emp_id, old_sal, new_sal, changed_at)
  SELECT n.emp_id, o.salary, n.salary, clock_timestamp()
  FROM new_rows n JOIN old_rows o USING (emp_id)
  WHERE n.salary IS DISTINCT FROM o.salary;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_salary_audit
AFTER UPDATE ON employees
REFERENCING OLD TABLE AS old_rows NEW TABLE AS new_rows
FOR EACH STATEMENT EXECUTE FUNCTION audit_salary_bulk();`;

const WITH_RECURSIVE_SQL = `WITH RECURSIVE org_reach(emp_id, root_id, depth, path) AS (
  -- 1. Anchor (Non-Recursive Term) -> initializes Working Table ΔW₀
  SELECT emp_id, emp_id, 0, ARRAY[emp_id]
  FROM employees WHERE manager_id IS NULL
  UNION ALL
  -- 2. Recursive Step -> joins ONLY ΔW_i (Semi-Naive Fixpoint!)
  SELECT e.emp_id, r.root_id, r.depth + 1, r.path || e.emp_id
  FROM employees e
  JOIN org_reach r ON e.manager_id = r.emp_id
  WHERE NOT (e.emp_id = ANY(r.path)) -- 3. Explicit cycle guard!
)
SELECT * FROM org_reach;`;

const SARGABILITY_AND_CTE_SQL = `-- BAD: Non-SARGable + Implicit Cast + OFFSET + N+1
SELECT id, created_at, total_cents FROM orders
WHERE EXTRACT(YEAR FROM created_at) = 2026   -- kills B-Tree range scan!
  AND customer_code = 10421                  -- int literal vs VARCHAR col = cast on col!
ORDER BY created_at DESC, id DESC
OFFSET 500000 LIMIT 20;                      -- scans & discards 500k rows!

-- GOOD: SARGable Half-Open Range + Keyset Seek + Explicit CTE Control
WITH hot_customers AS MATERIALIZED (
  SELECT id FROM customers WHERE tier = 'enterprise' AND active
)
SELECT o.id, o.created_at, o.total_cents
FROM orders o
JOIN hot_customers c ON c.id = o.customer_id
WHERE o.created_at >= '2026-01-01'::timestamptz
  AND o.created_at <  '2027-01-01'::timestamptz
  AND (o.created_at, o.id) < ($1, $2)        -- Keyset tuple seek O(log N + 20)
ORDER BY o.created_at DESC, o.id DESC
LIMIT 20;`;

export const sqlWindowsAndTemporalTopic: Topic = {
  id: 'sql-windows-and-temporal',
  number: '2.2',
  title: 'SQL Joins, Analytical Windows, Recursion & Temporal Schemas',
  summary:
    'Master relational joins and NULL traps, multi-dimensional GROUPING SETS, Incremental View Maintenance, GiST exclusion constraints and triggers, Window Functions and WindowAgg segment-tree internals, WITH RECURSIVE semi-naive fixpoint evaluation, SQL:2011 bitemporal schemas (PG 18 WITHOUT OVERLAPS), SQL:2023 PGQ/JSON_TABLE/ASOF JOIN, MERGE concurrency races, and Staff production SQL patterns.',
  status: 'ready',
  sections: [
    {
      id: 'joins-grouping-views-constraints',
      number: '2.2.1',
      title: 'Joins, NULL Traps, Grouping Sets, Views & Exclusion Constraints',
      depth: 'mechanism',
      summary:
        'Distinguish Inner/Outer/Semi/Anti/LATERAL joins, avoid the NOT IN NULL trap, compute multi-level cubes in one scan, compare virtual vs. materialized vs. incremental views, and enforce interval invariants with EXCLUDE USING gist.',
      prerequisites: [
        'Topic 2.1 (ER/EER schemas, TRC/DRC, 4NF/5NF)',
        'Chapter 1 (Kleene 3-Valued Logic K₃, Bag Algebra)',
      ],
      terms: [
        'Semi-Join (EXISTS / IN)',
        'Anti-Join (NOT EXISTS)',
        'NOT IN NULL Trap',
        'LATERAL Join',
        'GROUPING SETS',
        'ROLLUP / CUBE',
        'Incremental View Maintenance (IVM)',
        'EXCLUDE USING gist',
        'Statement-Level Trigger',
      ],
      slides: [
        {
          id: 'join-taxonomy-and-null-traps',
          title: 'Join Taxonomy, Semi/Anti-Joins & The NOT IN (NULL) Trap',
          subtitle:
            'Why EXISTS/NOT EXISTS avoid cardinality explosion and NULL annihilation, and how LATERAL unlocks indexed Top-N per group.',
          tag: 'Join Semantics',
          fragments: 2,
          takeaway:
            'Never use NOT IN on a nullable subquery (one NULL returns 0 rows under K₃ logic); prefer NOT EXISTS for safe Anti-Joins and LATERAL + LIMIT for correlated Top-N per parent.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.72rem', borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                  <strong>What &amp; Why:</strong> A standard <code>INNER JOIN</code> duplicates a left row for every
                  matching right row (if User <code>u1</code> has 2 orders, <code>u1</code> appears twice). A{' '}
                  <strong>Semi-Join</strong> (<code>EXISTS</code>) tests whether a match exists without duplicating left
                  rows; an <strong>Anti-Join</strong> (<code>NOT EXISTS</code>) keeps left rows with zero matches; and a{' '}
                  <strong>LATERAL Join</strong> lets a correlated subquery reference columns from each left row to fetch
                  Top-N matches via an index.{' '}
                  <strong>Tiny Trap Example:</strong> Checking <code>20 NOT IN (10, NULL)</code> fails silently because{' '}
                  <code>20 != NULL</code> is <code>UNKNOWN</code>!
                </div>
              </div>
              <JoinAndNullTrapSvg />
              <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.77rem', marginBottom: '0.15rem' }}>
                      INNER / OUTER vs. SEMI-JOIN Cardinality
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      <code>INNER JOIN</code> duplicates a user row once per order (requiring brittle{' '}
                      <code>DISTINCT</code>). A <strong>Semi-Join</strong> (<code>EXISTS</code>) emits each matching
                      user <em>at most once</em>!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', fontSize: '0.77rem', marginBottom: '0.15rem' }}>
                      Why LATERAL Beats Full-Table Window Sorts
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      For 50 active users over 100M orders, <code>LEFT JOIN LATERAL (... LIMIT 3)</code> runs 50 tiny
                      3-row index seeks instead of sorting all 100M rows with <code>ROW_NUMBER()</code>!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Semi-Join (EXISTS / IN)', 'Anti-Join (NOT EXISTS)', 'NOT IN NULL Trap', 'LATERAL Join'],
          notes: (
            <>
              <p>
                Under Kleene three-valued logic (<MathFormula tex="K_3" />, introduced in Ch 1),{' '}
                <code>x NOT IN (SELECT y FROM t)</code> is logically defined as{' '}
                <MathFormula tex="\forall y \in t:\; (x \neq y)" />. If even <strong>one</strong> row in{' '}
                <code>t</code> has <code>y IS NULL</code>, then <code>x != NULL</code> evaluates to{' '}
                <code>UNKNOWN</code>, so the conjunction evaluates to <code>FALSE</code> or <code>UNKNOWN</code> for{' '}
                <em>every</em> row — and <code>WHERE</code> discards <code>UNKNOWN</code>!
              </p>
              <Callout kind="invariant" title="How Optimizers Handle Anti-Joins">
                PostgreSQL and DuckDB readily rewrite <code>NOT EXISTS (SELECT 1 FROM t WHERE t.k = s.k)</code> into a
                fast physical <strong>Hash Anti-Join</strong> or <strong>Merge Anti-Join</strong> (Ch 8). By contrast,
                they <em>cannot</em> rewrite <code>NOT IN</code> into a standard anti-join unless{' '}
                <code>t.k</code> is proven <code>NOT NULL</code> in the system catalog, often forcing a slow{' '}
                <code>SubPlan</code> loop!
              </Callout>
            </>
          ),
        },
        {
          id: 'grouping-sets-rollup-cube',
          title: 'Multi-Dimensional Rollups: GROUPING SETS, ROLLUP & CUBE',
          subtitle:
            'Compute grand totals, hierarchical subtotals, and all 2ᵏ cross-tabulations in a single table pass — without confusing NULL data with subtotal placeholders.',
          tag: 'Analytical Aggregation',
          fragments: 1,
          takeaway:
            'GROUPING SETS / ROLLUP / CUBE compute multiple aggregation granularities in one scan; always inspect GROUPING(col) bitmasks so real NULL keys never collide with super-aggregate NULLs.',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.6rem', alignItems: 'stretch' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem' }}>
                    One Scan Replaces 2ᵏ UNION ALL Queries
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', background: 'var(--bg-code)', padding: '0.45rem', borderRadius: 5, marginBottom: '0.45rem' }}>
                    SELECT region, channel, SUM(rev),
                    <br />
                    {'  '}GROUPING(region, channel) AS grp_mask
                    <br />
                    FROM sales
                    <br />
                    GROUP BY CUBE (region, channel);
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem' }}>
                      <li>
                        <code>ROLLUP(a, b, c)</code> → <strong>k+1 = 4 sets:</strong>{' '}
                        <code>(a,b,c), (a,b), (a), ()</code> (hierarchies: year/month/day).
                      </li>
                      <li>
                        <code>CUBE(a, b)</code> → <strong>2ᵏ = 4 sets:</strong>{' '}
                        <code>(a,b), (a), (b), ()</code> (all subset combinations).
                      </li>
                      <li>
                        <code>GROUPING SETS((a,b), (c))</code> → explicit custom union.
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', padding: '0.55rem 0.72rem' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem' }}>
                    Disambiguating NULLs via GROUPING() Bitmask
                  </div>
                  <table className="state-trace-table" style={{ fontSize: '0.72rem' }}>
                    <thead>
                      <tr>
                        <th>region</th>
                        <th>channel</th>
                        <th>SUM</th>
                        <th>grp_mask</th>
                        <th>Meaning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="mono">US</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>NULL</td>
                        <td className="mono">120</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>0 (00₂)</td>
                        <td>Genuine NULL channel</td>
                      </tr>
                      <tr>
                        <td className="mono">US</td>
                        <td className="mono" style={{ color: 'var(--purple)' }}>NULL</td>
                        <td className="mono">540</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>1 (01₂)</td>
                        <td>All channels in US</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--purple)' }}>NULL</td>
                        <td className="mono">web</td>
                        <td className="mono">800</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>2 (10₂)</td>
                        <td>All regions for web</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ color: 'var(--accent)' }}>NULL</td>
                        <td className="mono" style={{ color: 'var(--accent)' }}>NULL</td>
                        <td className="mono">920</td>
                        <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>3 (11₂)</td>
                        <td>Grand Total ()</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['GROUPING SETS', 'ROLLUP / CUBE'],
          notes: (
            <>
              <p>
                Walk through the four rows of the <code>GROUPING(region, channel)</code> bitmask table on the right.
                In <code>GROUPING(region, channel)</code>, the leftmost column (<code>region</code>) maps to bit{' '}
                <code>2¹ = 2</code> and the rightmost column (<code>channel</code>) maps to bit <code>2⁰ = 1</code>,
                where a <code>1</code> bit means &quot;this column was collapsed into a subtotal&quot;:
              </p>
              <ul>
                <li>
                  <strong><code>0 (00₂)</code>:</strong> Neither column was rolled up — so <code>(US, NULL)</code>{' '}
                  represents sales rows whose actual <code>channel</code> column in the table was <code>NULL</code>.
                </li>
                <li>
                  <strong><code>1 (01₂)</code>:</strong> Bit <code>1</code> is set, meaning <code>channel</code> was
                  aggregated out — so <code>(US, NULL)</code> with sum <code>540</code> is the subtotal across all
                  channels in the US!
                </li>
                <li>
                  <strong><code>2 (10₂)</code> and <code>3 (11₂)</code>:</strong> Bit <code>2</code> rolls up{' '}
                  <code>region</code> (all regions for <code>web</code>), and <code>3</code> rolls up both columns into
                  the grand total <code>()</code>. Under the hood, PostgreSQL&apos;s <code>MixedAggregate</code> node
                  computes these sets in a single table scan instead of running 4 separate <code>UNION ALL</code> passes.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'views-matviews-and-ivm',
          title: 'Views, Materialized Views & Incremental View Maintenance (IVM)',
          subtitle:
            'Compare query-time macro expansion against precomputed snapshots and algebraic delta propagation.',
          tag: 'Views & IVM',
          fragments: 1,
          takeaway:
            'Standard views inline into the caller’s AST (beware SECURITY DEFINER RLS bypass); Materialized Views cache results via batch REFRESH CONCURRENTLY diffs; IVM maintains views incrementally on ΔR.',
          visual: (
            <div className="lab-grid-3" style={{ gap: '0.55rem', alignItems: 'stretch' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', padding: '0.55rem 0.65rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem' }}>
                    1. Virtual View (Query Macro)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Stores zero rows; the rewriter substitutes the view&apos;s parsed query tree (<strong>AST</strong>{' '}
                    — Abstract Syntax Tree) into the caller&apos;s query before optimization.
                  </p>
                  <div style={{ fontSize: '0.72rem', color: 'var(--danger)' }}>
                    <strong>Trap:</strong> In Postgres &lt;15 views ran as the view <em>owner</em>, bypassing
                    Row-Level Security (<strong>RLS</strong>)! Always set <code>WITH (security_invoker = true)</code>.
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--warn)', padding: '0.55rem 0.65rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)', fontSize: '0.79rem' }}>
                    2. Materialized View
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Stores physical heap pages + indexes on disk. Reads are instant, but data goes stale until{' '}
                    <code>REFRESH</code>.
                  </p>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    <code>REFRESH ... CONCURRENTLY</code> avoids read locks by building a temp snapshot and diffing via
                    a required <code>UNIQUE</code> index — still recomputes 100% of the query!
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', padding: '0.55rem 0.65rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem' }}>
                    3. Incremental View Maintenance (IVM)
                  </div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    Updates stored view rows by propagating only the changed delta rows <MathFormula tex="\Delta R" /> in{' '}
                    <MathFormula tex="O(|\Delta R|)" /> instead of re-scanning <MathFormula tex="O(|R|)" />:
                  </p>
                  <div style={{ fontSize: '0.7rem' }}>
                    <MathFormula tex="\Delta(R \bowtie S) = (\Delta R \bowtie S) \cup (R \bowtie \Delta S) \cup (\Delta R \bowtie \Delta S)" />
                  </div>
                  <div style={{ fontSize: '0.71rem', color: 'var(--ok)', marginTop: '0.35rem' }}>
                    Used by <code>pg_ivm</code>, Materialize (Differential Dataflow), and RisingWave.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Incremental View Maintenance (IVM)'],
          notes: (
            <>
              <p>
                Compare the three columns from left to right along the freshness-vs-read-cost spectrum:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 — Virtual View:</strong> Because a standard view stores no data on disk, every{' '}
                  <code>SELECT</code> from the view expands its Abstract Syntax Tree (AST) directly into the outer
                  query. That guarantees fresh data and lets outer <code>WHERE</code> predicates push down into base
                  indexes, but heavy joins/aggregations still run on every read — and prior to PostgreSQL 15, views
                  checked permissions as the view creator rather than the caller, silently bypassing Row-Level Security
                  (RLS) policies unless <code>security_invoker = true</code> is set.
                </li>
                <li>
                  <strong>Panel 2 — Materialized View:</strong> Trades freshness for fast reads by persisting the query
                  result as a physical table. Even with <code>REFRESH MATERIALIZED VIEW CONCURRENTLY</code> (which lets
                  readers keep querying the old snapshot while diffing the new one via a required <code>UNIQUE</code>{' '}
                  index), the engine still re-executes the entire query from scratch over all base rows.
                </li>
                <li>
                  <strong>Panel 3 — Incremental View Maintenance (IVM):</strong> Eliminates full recomputation by tracking
                  signed row-multiplicity deltas (Z-sets: <code>+1</code> for insert, <code>-1</code> for delete).
                  Notice the join delta identity <MathFormula tex="\Delta(R \bowtie S)" />: when 10 rows change in{' '}
                  <MathFormula tex="R" />, IVM only joins those 10 <MathFormula tex="\Delta R" /> rows against{' '}
                  <MathFormula tex="S" />. Distributive aggregates (<code>SUM</code>, <code>COUNT</code>) update in{' '}
                  <MathFormula tex="O(1)" /> per delta, whereas holistic aggregates like <code>MIN</code>/<code>MAX</code>{' '}
                  under deletions require keeping an auxiliary ordered multiset (or re-scanning the group when the
                  current extremum is deleted).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'gist-exclusion-and-triggers',
          title: 'Preventing Overlaps & Writing Safe Triggers',
          subtitle:
            'Why CHECK/UNIQUE cannot stop double-booked time intervals — and how GiST exclusion constraints + statement transition tables solve both atomically.',
          tag: 'Constraints & Triggers',
          takeaway:
            'Use PostgreSQL EXCLUDE USING gist (key WITH =, range WITH &&) for race-free interval non-overlap, and AFTER ... REFERENCING transition tables for bulk-safe triggers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--ok)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                  <strong>Define-Before-Use:</strong> A standard <code>UNIQUE</code> index only checks exact equality (
                  <code>=</code>), so it allows <code>[10:00, 11:00)</code> and <code>[10:30, 11:30)</code> to
                  double-book the same room, and a single-row <code>CHECK</code> constraint cannot inspect other rows.
                  PostgreSQL&apos;s <strong>GiST (Generalized Search Tree)</strong> is an extensible index tree that
                  supports geometric and interval overlap operators (<code>&amp;&amp;</code>), allowing declarative{' '}
                  <code>EXCLUDE USING gist</code> constraints to reject overlapping bookings atomically.
                </div>
              </div>
              <CodeWalkthrough
                title="GiST Exclusion Constraints & Transition-Table Statement Triggers"
                filename="exclusion_and_triggers.sql"
                language="sql"
                code={GIST_AND_TRIGGER_SQL}
                steps={[
                  {
                    title: 'btree_gist Extension',
                    lines: [1],
                    tag: 'Setup',
                    explanation:
                      'Allows combining scalar equality (= on INT/UUID) with range overlap (&& on TSTZRANGE) inside one GiST index tree.',
                  },
                  {
                    title: 'Atomic Overlap Exclusion',
                    lines: [4, 5, 6, 7, 8, 9],
                    tag: 'GiST',
                    explanation:
                      'EXCLUDE USING gist checks every incoming row against the GiST index atomically (even across concurrent transactions!). Two bookings for the same room_id whose during ranges intersect (&&) raise SQLSTATE 23P01.',
                  },
                  {
                    title: 'Bulk-Safe Transition Tables',
                    lines: [12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'Transition Join',
                    explanation:
                      'Instead of firing a PL/pgSQL function 10,000 times for a 10,000-row UPDATE, join the ephemeral old_rows and new_rows transition tables in one set-based INSERT!',
                  },
                  {
                    title: 'FOR EACH STATEMENT Binding',
                    lines: [21, 22, 23, 24],
                    tag: 'Statement Trigger',
                    explanation:
                      'AFTER UPDATE ... FOR EACH STATEMENT fires once per SQL statement, avoiding row-by-row context switches and mutating-table visibility hazards.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['EXCLUDE USING gist', 'Statement-Level Trigger'],
          notes: (
            <>
              <Callout kind="pitfall" title="Why BEFORE INSERT Triggers Fail for Double-Booking Prevention">
                Many developers write a <code>BEFORE INSERT</code> trigger running{' '}
                <code>SELECT EXISTS (... WHERE during &amp;&amp; NEW.during)</code>. Under default{' '}
                <code>READ COMMITTED</code> or <code>REPEATABLE READ</code> (Snapshot Isolation), two concurrent
                sessions booking overlapping slots both see <em>no existing conflict</em> in their snapshot and both
                commit — classic <strong>Write Skew</strong> (covered in Ch 6)! Only an index-level{' '}
                <code>EXCLUDE USING gist</code> constraint (or <code>SERIALIZABLE</code> / explicit row locking)
                prevents concurrent overlaps.
              </Callout>
            </>
          ),
        },
        {
          id: 'sql-joins-constraints-check',
          title: 'Retrieval Check: Anti-Joins, LATERAL & Interval Non-Overlap',
          subtitle: 'Diagnose two subtle production bugs in SQL filtering and concurrent scheduling.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A clinic scheduling service stores appointments(id, doctor_id, slot_range TSTZRANGE) in PostgreSQL under default READ COMMITTED isolation. Meanwhile, a reporting query runs: SELECT d.id FROM doctors d WHERE d.id NOT IN (SELECT a.doctor_id FROM appointments a WHERE a.status = 'cancelled'), and returns 0 doctors even though 40 doctors have zero cancelled appointments."
              prompt="Which diagnosis and fix solves BOTH the empty report AND concurrent overlapping appointments?"
              options={[
                {
                  id: 'a',
                  label: 'Use LEFT JOIN appointments + CHECK (slot_range IS NOT NULL) inside a BEFORE INSERT trigger',
                  detail: 'A BEFORE INSERT trigger snapshot check still suffers Write Skew under READ COMMITTED',
                },
                {
                  id: 'b',
                  label: 'Wrap the NOT IN query in COALESCE(..., 0) and add a UNIQUE index on (doctor_id, slot_range)',
                  detail: 'UNIQUE(doctor_id, slot_range) only rejects identical ranges, allowing [10:00, 11:00) and [10:30, 11:30) to overlap!',
                },
                {
                  id: 'c',
                  label: 'Switch the report to IN (SELECT ...) and enforce non-overlap with a DEFERRABLE CHECK constraint',
                  detail: 'CHECK constraints only evaluate a single row and cannot compare ranges across rows',
                },
                {
                  id: 'd',
                  label: 'Rewrite NOT IN to NOT EXISTS (avoiding the nullable doctor_id K₃ UNKNOWN trap) and add EXCLUDE USING gist (doctor_id WITH =, slot_range WITH &&)',
                  detail: 'NOT EXISTS uses safe 2-valued existential checks; GiST exclusion enforces atomic overlap prevention across concurrent writers',
                },
              ]}
              correctId="d"
              explanation="If even one cancelled appointment has a NULL doctor_id (e.g., unassigned slot), NOT IN evaluates to TRUE AND UNKNOWN = UNKNOWN for every doctor, returning 0 rows; NOT EXISTS is immune to NULLs. For concurrent interval non-overlap, UNIQUE only checks equality (=) and BEFORE triggers suffer Write Skew under READ COMMITTED — whereas EXCLUDE USING gist checks && atomically inside the index."
            />
          ),
          terms: ['NOT IN NULL Trap', 'Anti-Join (NOT EXISTS)', 'EXCLUDE USING gist'],
          notes: (
            <>
              <p>
                Walk through why both failures in this clinic scenario require index-backed and two-valued invariants
                rather than surface patches:
              </p>
              <ol>
                <li>
                  <strong>Why the report returns 0 doctors:</strong> Even one cancelled slot with a <code>NULL</code>{' '}
                  <code>doctor_id</code> causes <code>d.id NOT IN (..., NULL)</code> to expand into{' '}
                  <code>(d.id != 10) AND (d.id != NULL)</code>. Under Kleene three-valued logic (<MathFormula tex="K_3" />
                  ), comparing anything to <code>NULL</code> yields <code>UNKNOWN</code>, so the entire{' '}
                  <code>AND</code> chain cannot be <code>TRUE</code> — and <code>WHERE</code> discards every row!
                  Rewriting to <code>NOT EXISTS (SELECT 1 FROM appointments a WHERE a.doctor_id = d.id AND ...)</code>{' '}
                  evaluates a clean 2-valued existence test and ignores unrelated <code>NULL</code> rows.
                </li>
                <li>
                  <strong>Why concurrent appointments overlap:</strong> A <code>UNIQUE</code> index only checks exact
                  equality (<code>=</code>), and a <code>BEFORE INSERT</code> trigger reads a transaction snapshot under{' '}
                  <code>READ COMMITTED</code> — allowing two concurrent writers to pass the check simultaneously and
                  double-book the doctor (Write Skew). Declaring{' '}
                  <code>EXCLUDE USING gist (doctor_id WITH =, slot_range WITH &amp;&amp;)</code> serializes overlapping
                  writes inside the GiST index itself (see also PostgreSQL 18 <code>WITHOUT OVERLAPS</code> in Section
                  2.2.3).
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'window-functions-internals-and-recursion',
      number: '2.2.2',
      title: 'Window Functions, WindowAgg Internals & Recursive Datalog',
      depth: 'internals',
      summary:
        'Master OVER (PARTITION BY ... ORDER BY ... ROWS/RANGE/GROUPS ... EXCLUDE ...), trace WindowAgg ring buffers and Segment-Tree O(N log N) internals vs. quadratic O(N²) RANGE traps, evaluate WITH RECURSIVE semi-naive fixpoint queries, and experiment in the live Window/Temporal Lab.',
      prerequisites: [
        'Section 2.2.1 (Joins, GROUPING SETS)',
        'Section 2.1.2 (Aho–Ullman FO limit motivating recursion)',
      ],
      terms: [
        'Window Function (OVER)',
        'ROWS / RANGE / GROUPS Frame',
        'EXCLUDE Clause',
        'WindowAgg Tuplestore',
        'Segment Tree Windowing',
        'WITH RECURSIVE',
        'Semi-Naive Evaluation',
        'Stratified Datalog',
      ],
      slides: [
        {
          id: 'window-functions-mental-model',
          title: 'Window Functions (OVER): Aggregate Without Collapsing Rows',
          subtitle:
            'Unlike GROUP BY, a window specification computes metrics across a sliding neighborhood of rows while keeping every input tuple intact.',
          tag: 'Analytical SQL',
          fragments: 1,
          takeaway:
            'Window functions execute logically AFTER FROM/WHERE/GROUP BY/HAVING and BEFORE SELECT DISTINCT/ORDER BY/LIMIT — preserving row granularity while ranking or running aggregates per partition.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--ok)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                      <strong>What &amp; Why:</strong> Plain <code>GROUP BY</code> collapses all rows of a department
                      into a single summary row, hiding individual employees. A <strong>Window Function</strong> (
                      <code>OVER (...)</code>) evaluates an aggregate or ranking across a sliding neighborhood of rows
                      (the <em>window frame</em>) while keeping every input row intact.{' '}
                      <strong>Worked Example:</strong> In the 4-row <code>Eng</code> partition sorted by{' '}
                      <code>salary DESC</code> below, rows 2 and 3 tie at <code>160k</code> — watch how{' '}
                      <code>ROW_NUMBER</code>, <code>RANK</code>, <code>DENSE_RANK</code>, and <code>LAG</code> behave!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.5rem 0.7rem', borderLeft: '4px solid var(--accent)' }}>
                    <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '0.25rem' }}>
                      SELECT id, dept, salary, ROW_NUMBER() OVER w, RANK() OVER w, DENSE_RANK() OVER w, LAG(salary) OVER w FROM emp WINDOW w AS (PARTITION BY dept ORDER BY salary DESC);
                    </div>
                    <table className="state-trace-table" style={{ fontSize: '0.73rem' }}>
                      <thead>
                        <tr>
                          <th>dept</th>
                          <th>salary</th>
                          <th>ROW_NUMBER</th>
                          <th>RANK</th>
                          <th>DENSE_RANK</th>
                          <th>LAG(salary)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { dept: 'Eng', sal: '180k', rn: '1', rk: '1', dr: '1', lag: 'NULL' },
                          { dept: 'Eng', sal: '160k (tie)', rn: '2', rk: '2', dr: '2', lag: '180k' },
                          { dept: 'Eng', sal: '160k (tie)', rn: '3', rk: '2', dr: '2', lag: '160k' },
                          { dept: 'Eng', sal: '140k', rn: '4', rk: '4 (gap!)', dr: '3 (no gap)', lag: '160k' },
                        ].map((r, i) => (
                          <tr key={i}>
                            <td className="mono">{r.dept}</td>
                            <td className="mono">{r.sal}</td>
                            <td className="mono">{r.rn}</td>
                            <td className="mono" style={{ color: 'var(--warn)', fontWeight: 700 }}>{r.rk}</td>
                            <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>{r.dr}</td>
                            <td className="mono">{r.lag}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight">
                <div className="lab-grid-2" style={{ gap: '0.55rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.77rem', marginBottom: '0.15rem' }}>
                      SQL Evaluation Order &amp; QUALIFY
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Because windows run <em>after</em> <code>WHERE</code>, you cannot write{' '}
                      <code>WHERE ROW_NUMBER() OVER (...) = 1</code> — wrap in a{' '}
                      <strong>Common Table Expression (CTE)</strong> (<code>WITH ... AS</code>) or use DuckDB/Snowflake{' '}
                      <code>QUALIFY</code>!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem', borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.77rem', marginBottom: '0.15rem' }}>
                      Sharing Sort Work via Named WINDOW
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                      Functions sharing identical <code>(PARTITION BY, ORDER BY)</code> reuse one{' '}
                      <code>Sort</code> + <code>WindowAgg</code> pipeline instead of re-sorting the table.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Window Function (OVER)'],
          notes: (
            <>
              <p>
                Trace the 4-row <code>Eng</code> department table row by row to see how the four window functions differ:
              </p>
              <ul>
                <li>
                  <strong><code>ROW_NUMBER()</code>:</strong> Assigns a strictly sequential integer (<code>1, 2, 3, 4</code>)
                  even when salaries tie at <code>160k</code>. Because tied rows have no deterministic order unless you
                  add a unique tiebreaker (e.g., <code>ORDER BY salary DESC, id ASC</code>), either <code>160k</code>{' '}
                  row could receive <code>2</code> or <code>3</code>.
                </li>
                <li>
                  <strong><code>RANK()</code> vs. <code>DENSE_RANK()</code>:</strong> Both give the two tied{' '}
                  <code>160k</code> rows rank <code>2</code>. On the next row (<code>140k</code>), <code>RANK()</code>{' '}
                  jumps to <code>4</code> (leaving a gap for the two rows ranked 2, just like Olympic medals), whereas{' '}
                  <code>DENSE_RANK()</code> increments without gaps to <code>3</code>.
                </li>
                <li>
                  <strong><code>LAG(salary)</code>:</strong> Looks back 1 physical row inside the same{' '}
                  <code>PARTITION BY dept</code> — returning <code>NULL</code> on the first row (<code>180k</code>) and
                  the prior employee&apos;s salary on every subsequent row (never leaking across departments!).
                </li>
              </ul>
              <p>
                <strong>Logical Evaluation Sequence in SQL:</strong> <code>FROM/JOIN</code> → <code>WHERE</code> →{' '}
                <code>GROUP BY</code> → <code>HAVING</code> → <strong>Window Functions (<code>OVER</code>)</strong> →{' '}
                <code>QUALIFY</code> (DuckDB/Snowflake/BigQuery) → <code>SELECT</code> → <code>DISTINCT</code> →{' '}
                <code>ORDER BY</code> → <code>LIMIT/OFFSET</code>. Because <code>OVER</code> executes <em>after</em>{' '}
                <code>WHERE</code> and <code>GROUP BY</code>, you can compute window aggregates over grouped totals (e.g.,{' '}
                <code>SUM(SUM(rev)) OVER (...)</code>), and to filter on a window result in PostgreSQL/MySQL you wrap
                the query in a Common Table Expression (<code>WITH ranked AS (...)</code>) before filtering in the outer{' '}
                <code>WHERE</code>. Defining a named <code>WINDOW w AS (...)</code> lets the planner share one{' '}
                <code>Sort</code> + <code>WindowAgg</code> pass across all four functions.
              </p>
            </>
          ),
        },
        {
          id: 'rows-range-groups-frames',
          title: 'Frame Semantics: ROWS vs. RANGE vs. GROUPS & EXCLUDE',
          subtitle:
            'The #1 source of silent analytical bugs in SQL: when ORDER BY is present without a frame clause, SQL defaults to RANGE — absorbing peer ties!',
          tag: 'Frame Semantics',
          takeaway:
            'Specify ROWS explicitly for physical sliding windows (and UNBOUNDED FOLLOWING when using LAST_VALUE), RANGE for value intervals like 7 DAYS PRECEDING, and GROUPS for distinct peer-bucket counts.',
          visual: <WindowFramesSvg />,
          terms: ['ROWS / RANGE / GROUPS Frame', 'EXCLUDE Clause'],
          notes: (
            <>
              <Callout kind="pitfall" title="Two Famous Frame Traps in Production SQL">
                <ol style={{ margin: '0.2rem 0 0', paddingLeft: '1.15rem' }}>
                  <li>
                    <strong>The Default <code>RANGE</code> Peer-Jump Bug:</strong> Writing{' '}
                    <code>SUM(amt) OVER (ORDER BY day)</code> implicitly expands to{' '}
                    <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>. Any rows sharing the same{' '}
                    <code>day</code> are peers and receive the <em>same</em> cumulative sum! Always add{' '}
                    <code>ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code> (and a unique tiebreaker like{' '}
                    <code>ORDER BY day, id</code>) for deterministic running totals.
                  </li>
                  <li>
                    <strong>The <code>LAST_VALUE</code> Trap:</strong> With the default frame ending at{' '}
                    <code>CURRENT ROW</code>, <code>LAST_VALUE(x) OVER (PARTITION BY p ORDER BY t)</code> returns{' '}
                    <code>x</code> of the <em>current row</em> (not the partition&apos;s end!). Fix it with{' '}
                    <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> (or use{' '}
                    <code>FIRST_VALUE(x) OVER (... ORDER BY t DESC)</code>).
                  </li>
                </ol>
              </Callout>
              <p>
                <strong><code>EXCLUDE</code> Clauses (SQL:2011):</strong> Append <code>EXCLUDE CURRENT ROW</code> (e.g.,
                leave-one-out peer average), <code>EXCLUDE TIES</code> (keep self, drop ties), or{' '}
                <code>EXCLUDE GROUP</code> (drop self and all ties) right after the frame bounds.
              </p>
            </>
          ),
        },
        {
          id: 'windowagg-internals-and-segment-trees',
          title: 'Inside WindowAgg: Ring Buffers, O(N²) Traps & Segment Trees O(N log N)',
          subtitle:
            'How PostgreSQL’s Tuplestore vs. DuckDB/Umbra’s Segment Tree evaluate sliding frames — and why non-invertible aggregates on wide RANGE frames go quadratic.',
          tag: 'Engine Internals',
          takeaway:
            'Invertible ops (SUM, COUNT) slide in O(N) via two pointers; non-invertible associative ops (MAX, MIN) drop from O(N·W) naive Tuplestore re-scans to O(N log N) using a Segment Tree (Leis et al., VLDB 2015).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <StateTrace
                title="Comparing WindowAgg Evaluation Algorithms Over a Partition of N = 1,000,000 Rows"
                columns={['Aggregate & Frame Case', 'Algorithm / Structure', 'Complexity & Bottleneck']}
                steps={[
                  {
                    label: 'Invertible (SUM/COUNT) + ROWS',
                    status: 'ok',
                    summary: 'Add incoming tail tuple, subtract outgoing head tuple in O(1) via moving-aggregate support.',
                    state: {
                      'Data Structure': 'Tuplestore / Ring Buffer (holds only frame window W)',
                      'State Transition': 'acc = acc + enter_val - leave_val (PostgreSQL mfinal/minvtrans)',
                      'Total Runtime': 'O(N) · ~18 ms for 1M rows (CPU-bound, zero re-scans)',
                    },
                  },
                  {
                    label: 'Non-Invertible (MAX/STRING_AGG) Naive',
                    status: 'fault',
                    summary: 'PostgreSQL without custom inverse must discard state and re-scan all W tuples in frame when head exits!',
                    state: {
                      'Data Structure': 'Tuplestore spooling entire partition on disk if > work_mem',
                      'State Transition': 'Head leaves frame → reset state → loop i = frame_start..frame_end',
                      'Total Runtime': 'O(N · W) → O(N²) for RANGE/UNBOUNDED PRECEDING! (Minutes for 1M rows)',
                    },
                  },
                  {
                    label: 'Segment Tree (DuckDB / HyPer / Umbra)',
                    status: 'ok',
                    summary: 'Build a flat binary Segment Tree over the partition chunk; answer ANY [L, R] associative range query in O(log N)!',
                    state: {
                      'Data Structure': 'Array-backed Binary Segment Tree (fanout 2 or 64-way cache-blocked)',
                      'State Transition': 'Query associative combine(tree[L..R]) in ≤ 2·log₂(N) node merges',
                      'Total Runtime': 'O(N log N) worst-case (even for arbitrary RANGE/GROUPS/EXCLUDE!)',
                    },
                  },
                ]}
              />
              <div className="panel-box" style={{ padding: '0.45rem 0.7rem', fontSize: '0.75rem' }}>
                <strong>Segment Tree Bound:</strong>{' '}
                <MathFormula tex="T_{\text{seg}}(N) = O(N) \text{ build} + N \cdot O(\log N) \text{ range queries} = O(N \log N)" />{' '}
                even when <MathFormula tex="W = \Theta(N)" /> (e.g., <code>MAX(price) OVER (ORDER BY ts RANGE BETWEEN &apos;30 days&apos; PRECEDING AND CURRENT ROW)</code>)!
              </div>
            </div>
          ),
          terms: ['WindowAgg Tuplestore', 'Segment Tree Windowing'],
          notes: (
            <>
              <p>
                In PostgreSQL&apos;s executor (<code>nodeWindowAgg.c</code>), custom aggregates can register{' '}
                <em>moving-aggregate</em> functions (<code>msfunc</code> + <code>minvfunc</code>). <code>SUM</code>,{' '}
                <code>COUNT</code>, and <code>AVG</code> support <code>minvfunc</code> (except floating-point{' '}
                <code>float8</code> where catastrophic cancellation prevents exact subtraction!). <code>MIN</code>,{' '}
                <code>MAX</code>, and <code>STRING_AGG</code> lack an inverse: whenever the departing row equals the
                current window maximum or the frame shrinks, Postgres re-aggregates the entire frame from the{' '}
                <code>Tuplestore</code>.
              </p>
              <Callout kind="research" title="Efficient Processing of Window Functions (Leis et al., VLDB 2015)">
                Viktor Leis et al. (HyPer / Umbra, adopted in DuckDB) showed that caching partial associative aggregates
                inside a bottom-up <strong>Segment Tree</strong> (with high-fanout leaves sized to L1 cache lines)
                evaluates arbitrary <code>ROWS</code>, <code>RANGE</code>, and <code>GROUPS</code> frames in guaranteed{' '}
                <MathFormula tex="O(N \log N)" /> worst-case time — completely eliminating the <MathFormula tex="O(N^2)" />{' '}
                cliff on sliding <code>MIN</code>/<code>MAX</code>!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Efficient Processing of Window Functions in Analytical SQL Queries',
              authors: 'Viktor Leis, Kan Kundhikanjana, Alfons Kemper, Thomas Neumann',
              venue: 'Proceedings of the VLDB Endowment (PVLDB), Vol. 8, No. 10',
              year: 2015,
            },
          ],
        },
        {
          id: 'with-recursive-and-datalog',
          title: 'WITH RECURSIVE & Datalog: Semi-Naive Fixpoint Evaluation',
          subtitle:
            'Overcoming Codd/Aho–Ullman’s first-order limit to compute org charts, bills of materials, and graph reachability cleanly in SQL.',
          tag: 'Recursion & Datalog',
          takeaway:
            'SQL WITH RECURSIVE evaluates a least fixpoint via semi-naive delta iteration (joining only newly discovered rows ΔW_i, never the whole accumulated table) — always add cycle guards on cyclic graphs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                  <strong>Define-Before-Use &amp; Tiny Trace:</strong> A <strong>Recursive Common Table Expression (CTE)</strong>{' '}
                  (<code>WITH RECURSIVE</code>) lets a query reference its own output iteratively until no new rows
                  appear (a <em>fixpoint</em>). Using <strong>semi-naive evaluation</strong>, each round joins only the
                  newly discovered delta rows <span className="mono">ΔW_i</span> rather than re-scanning everything
                  already found. For tree <code>CEO(1) → VP(2) → Eng(3)</code>: <span className="mono">ΔW₀ = &#123;1&#125;</span>{' '}
                  → <span className="mono">ΔW₁ = &#123;2&#125;</span> → <span className="mono">ΔW₂ = &#123;3&#125;</span>{' '}
                  → <span className="mono">ΔW₃ = ∅</span> (stop).
                </div>
              </div>
              <CodeWalkthrough
                title="Semi-Naive Fixpoint Loop & Cycle Guard in WITH RECURSIVE"
                filename="recursive_fixpoint.sql"
                language="sql"
                code={WITH_RECURSIVE_SQL}
                steps={[
                  {
                    title: '1. Anchor Term → Working Table ΔW₀',
                    lines: [1, 2, 3],
                    tag: 'Seed',
                    explanation:
                      'Evaluated once to populate both the result output and the initial Working Table ΔW₀ (root CEOs with depth = 0).',
                  },
                  {
                    title: '2. Semi-Naive Step (Join ONLY ΔW_i)',
                    lines: [4, 5, 6, 7],
                    tag: 'Delta Loop',
                    explanation:
                      'At iteration i, the engine evaluates the recursive term reading ONLY ΔW_i (not all previously found rows!), writes new matches into ΔW_{i+1}, appends to output, and stops when ΔW_{i+1} = ∅.',
                  },
                  {
                    title: '3. Cycle Protection (or SQL:2011 CYCLE)',
                    lines: [8, 9, 10],
                    tag: 'Termination',
                    explanation:
                      'If employees contains a corrupted A → B → A manager loop, UNION ALL loops forever until statement_timeout/OOM! Track path arrays (or PG 14+ CYCLE emp_id SET is_cycle USING path) or use UNION to deduplicate.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['WITH RECURSIVE', 'Semi-Naive Evaluation', 'Stratified Datalog'],
          notes: (
            <>
              <p>
                <strong>Connection to Datalog &amp; Stratification:</strong> In Datalog, a recursive rule{' '}
                <code>Reach(x, y) :- Edge(x, z), Reach(z, y)</code> must be <em>monotone</em> (positive recursion) so
                the least fixpoint <MathFormula tex="T^\infty(\emptyset)" /> is guaranteed to exist and converge cleanly
                via <strong>semi-naive evaluation</strong>. If a query combines negation (<code>NOT IN</code> /{' '}
                <code>NOT EXISTS</code>) with recursion, it is valid only when <strong>stratified</strong> — meaning all
                lower-stratum recursive predicates finish computing their fixpoint before any higher stratum applies
                negation to them (which is why SQL forbids referencing the recursive CTE inside a <code>NOT EXISTS</code>{' '}
                or <code>EXCEPT</code> right-hand side!).
              </p>
            </>
          ),
        },
        {
          id: 'sql-windows-temporal-lab',
          title: 'Interactive Lab: Window Frames, WindowAgg & Bitemporal Validity',
          subtitle:
            'Experiment live with ROWS vs. RANGE vs. GROUPS, EXCLUDE clauses, WindowAgg complexity, and 2D bitemporal time-travel queries.',
          tag: 'Interactive Lab',
          takeaway:
            'Watching how peer ties shift RANGE vs. ROWS and how AS OF SYSTEM TIME slices 2D bitemporal rectangles makes windowing and temporal invariants concrete.',
          visual: <SqlWindowsAndTemporalLab />,
          terms: ['ROWS / RANGE / GROUPS Frame', 'EXCLUDE Clause', 'WindowAgg Tuplestore'],
          notes: (
            <p>
              Try these three quick experiments in the lab above: (1) Keep <code>SUM(amt)</code> + <code>RANGE</code> +{' '}
              <code>UNBOUNDED .. CURRENT</code> and click rows <code>102</code> and <code>103</code> — notice both get{' '}
              <code>60</code> because <code>day = 2</code> is tied! (2) Switch to <code>MAX(amt)</code> +{' '}
              <code>1 PRECEDING .. CURRENT</code> to see the <code>Segment Tree O(N log N)</code> vs. naive{' '}
              <code>Tuplestore O(N·W)</code> transition. (3) Open Tab 2 to inspect how retroactive salary raises split
              bitemporal rectangles and trigger PostgreSQL 18 <code>WITHOUT OVERLAPS</code> collisions.
            </p>
          ),
        },
        {
          id: 'window-internals-check',
          title: 'Retrieval Check: Window Frame Bugs & WindowAgg Scaling',
          subtitle: 'Diagnose why an analytical sliding-max query runs quadratically and returns unexpected peer totals.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer runs on a 2M-row financial tick table in PostgreSQL: SELECT ts, price, MAX(price) OVER (ORDER BY ts), LAST_VALUE(price) OVER (ORDER BY ts) FROM ticks WHERE symbol = 'ACME'. The query takes 45 minutes and LAST_VALUE returns the current row's price."
              prompt="What explains BOTH the 45-minute quadratic slowdown AND the broken LAST_VALUE output?"
              options={[
                {
                  id: 'a',
                  label: 'Default ORDER BY ts implies RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW: LAST_VALUE ends at current row/peer, and MAX lacks an inverse so naive Tuplestore re-scans O(N²) across growing frames',
                  detail: 'Use FIRST_VALUE(price) OVER (... ORDER BY ts DESC) or UNBOUNDED FOLLOWING for partition end, and a segment-tree engine or running cumulative MAX',
                },
                {
                  id: 'b',
                  label: 'Window functions execute BEFORE WHERE in SQL, so Postgres scans the entire multi-billion-row table before filtering symbol = ACME',
                  detail: 'WHERE runs strictly BEFORE window functions; only symbol = ACME rows enter WindowAgg',
                },
                {
                  id: 'c',
                  label: 'MAX() is an invertible moving aggregate in PostgreSQL, so the slowdown must be caused by missing a GIN index on price',
                  detail: 'MAX is NOT invertible (removing a departing row does not tell you the next maximum without a segment tree or heap), and GIN indexes do not accelerate WindowAgg',
                },
                {
                  id: 'd',
                  label: 'Switching from RANGE to GROUPS eliminates the O(N²) re-scan inside PostgreSQL WindowAgg automatically',
                  detail: 'Changing frame mode from RANGE to GROUPS does not give MAX an inverse function',
                },
              ]}
              correctId="a"
              explanation="When ORDER BY is specified without an explicit frame, SQL defaults to RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. That terminates LAST_VALUE at the current row (or last peer) instead of the partition end. Worse, when peers or bounded frames shift without moving-aggregate inverse support, naive Tuplestore re-aggregation executes O(N²) work (though note: an unbounded-preceding monotonic MAX can be optimized by engines that recognize cumulative prefixes, bounded sliding MAX/MIN in naive Tuplestore triggers O(N·W) re-scans solved in O(N log N) by DuckDB/Umbra segment trees!)."
            />
          ),
          terms: ['ROWS / RANGE / GROUPS Frame', 'WindowAgg Tuplestore', 'Segment Tree Windowing'],
          notes: (
            <>
              <p>
                Walk through why option <strong>A</strong> explains both symptoms at the same time:
              </p>
              <ol>
                <li>
                  <strong>Implicit <code>RANGE</code> Frame Breaks <code>LAST_VALUE</code>:</strong> Writing{' '}
                  <code>OVER (ORDER BY ts)</code> without an explicit frame clause silently expands to{' '}
                  <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>. Because the frame ends at the current
                  row (plus any tied <code>ts</code> peers), <code>LAST_VALUE(price)</code> merely reads the current
                  row&apos;s own price (or the last tied peer), never the partition&apos;s final row. Fix it with{' '}
                  <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> (or{' '}
                  <code>FIRST_VALUE(price) OVER (... ORDER BY ts DESC)</code>).
                </li>
                <li>
                  <strong>Why Non-Invertible <code>MAX</code> Scales Quadratically:</strong> Unlike <code>SUM</code> or{' '}
                  <code>COUNT</code>, <code>MAX</code> has no moving-aggregate inverse function (<code>minvfunc</code>):
                  if a window slides or peer boundaries shift, dropping the old maximum forces a naive{' '}
                  <code>Tuplestore</code> executor to re-scan the active frame in <MathFormula tex="O(N \cdot W)" />{' '}
                  (or <MathFormula tex="O(N^2)" /> when <MathFormula tex="W = \Theta(N)" />). Analytical engines like
                  DuckDB and Umbra eliminate this cliff with an <MathFormula tex="O(N \log N)" /> Segment Tree.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
    {
      id: 'temporal-sota-and-production-sql',
      number: '2.2.3',
      title: 'Bitemporal Schemas, SQL:2023 (PGQ/ASOF) & Staff Production SQL',
      depth: 'sota',
      summary:
        'Design SQL:2011 bitemporal schemas and PostgreSQL 18 WITHOUT OVERLAPS temporal keys, adopt SQL:2023 SQL/PGQ, JSON_TABLE, and DuckDB/Snowflake ASOF JOIN, diagnose MERGE INTO concurrency races under READ COMMITTED, and apply Staff production patterns (double-entry ledgers, keyset pagination, sargability, and CTE fences).',
      prerequisites: [
        'Sections 2.2.1–2.2.2 (Exclusion constraints, WindowAgg, WITH RECURSIVE)',
      ],
      terms: [
        'Bitemporal Schema',
        'WITHOUT OVERLAPS (PG 18)',
        'SQL/PGQ (SQL:2023)',
        'JSON_TABLE',
        'ASOF JOIN',
        'MERGE INTO Race',
        'Double-Entry Ledger',
        'Keyset Pagination',
        'SARGable Predicate',
        'CTE Optimization Fence',
      ],
      slides: [
        {
          id: 'sql2011-bitemporal-and-pg18',
          title: 'SQL:2011 Bitemporal Schemas & PostgreSQL 18 Temporal Keys',
          subtitle:
            'Separating Valid Time (business truth) from System Time (audit history) — now enforced natively by PostgreSQL 18 WITHOUT OVERLAPS & PERIOD.',
          tag: '2025 SOTA · Temporal',
          fragments: 1,
          takeaway:
            'Bitemporal tables track both valid_at and sys_period for lossless audits; PostgreSQL 18 replaces ad-hoc triggers with native PRIMARY KEY (id, valid_at WITHOUT OVERLAPS) and PERIOD Foreign Keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <BitemporalArchitectureSvg />
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.48rem 0.7rem', borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.78rem', marginBottom: '0.2rem' }}>
                    PostgreSQL 18 Native Temporal DDL (Requires <code>btree_gist</code>)
                  </div>
                  <div className="mono" style={{ fontSize: '0.71rem', color: 'var(--text)' }}>
                    CREATE TABLE prices (sku INT, valid_at DATERANGE NOT NULL, price_cents BIGINT,{' '}
                    <strong style={{ color: 'var(--ok)' }}>PRIMARY KEY (sku, valid_at WITHOUT OVERLAPS)</strong>);
                    <br />
                    CREATE TABLE promos (id INT, sku INT, valid_at DATERANGE NOT NULL,{' '}
                    <strong style={{ color: 'var(--purple)' }}>FOREIGN KEY (sku, PERIOD valid_at) REFERENCES prices (sku, PERIOD valid_at)</strong>);
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Bitemporal Schema', 'WITHOUT OVERLAPS (PG 18)'],
          notes: (
            <>
              <p>
                Standardized in <strong>SQL:2011</strong> (and implemented in MariaDB, IBM Db2, Oracle, SQL Server
                Temporal Tables for <code>SYSTEM_TIME</code>, and PostgreSQL 18 for <code>WITHOUT OVERLAPS</code>{' '}
                application-time keys):
              </p>
              <ul>
                <li>
                  <strong>Temporal Primary Key (<code>WITHOUT OVERLAPS</code>):</strong> Uses a GiST index internally to
                  reject empty ranges and overlapping intervals for the same entity key (<code>sku</code>) while
                  allowing contiguous half-open intervals <code>[Jan 1, Feb 1)</code> and <code>[Feb 1, Mar 1)</code>.
                </li>
                <li>
                  <strong>Temporal Foreign Key (<code>PERIOD valid_at</code>):</strong> Guarantees that the child
                  row&apos;s entire validity span is <em>contained within</em> the union of matching historical parent
                  ranges — even if the parent changed price mid-promotion! (Supports <code>NO ACTION</code> /{' '}
                  <code>RESTRICT</code>; <code>CASCADE</code> is prohibited on temporal FKs in PG 18).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Temporal Data in SQL:2011',
              authors: 'Krishna Kulkarni & Jan-Eike Michels',
              venue: 'ACM SIGMOD Record, Vol. 41, No. 3',
              year: 2012,
            },
          ],
        },
        {
          id: 'sql2023-pgq-json-table-asof',
          title: '2024–2026 Analytical SQL: SQL/PGQ, JSON_TABLE & ASOF JOIN',
          subtitle:
            'Modern SQL unifies graph pattern matching, nested JSON shredding, and nanosecond time-series alignment inside one relational optimizer.',
          tag: '2024–2026 SOTA',
          fragments: 2,
          takeaway:
            'SQL:2023 adds GRAPH_TABLE/MATCH (SQL/PGQ) and strengthens JSON_TABLE; modern engines (DuckDB, ClickHouse, Snowflake) add O((N+M) log M) ASOF JOIN for streaming/tick alignment.',
          visual: (
            <div className="lab-grid-3" style={{ gap: '0.55rem', alignItems: 'stretch' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)', padding: '0.52rem 0.62rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', fontSize: '0.79rem' }}>
                    SQL:2023 Property Graph Queries (SQL/PGQ)
                  </div>
                  <div className="mono" style={{ fontSize: '0.67rem', background: 'var(--bg-code)', padding: '0.38rem', borderRadius: 4, marginBottom: '0.38rem' }}>
                    SELECT * FROM GRAPH_TABLE(
                    <br />
                    {'  '}pay_graph
                    <br />
                    {'  '}MATCH (a)-[:XFER]-&gt;&#123;1,4&#125;(b)
                    <br />
                    {'  '}COLUMNS (a.id, b.id)
                    <br />
                    );
                  </div>
                  <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    ISO/IEC 9075-16:2023 <strong>Property Graph Queries (PGQ)</strong> project existing tables as
                    property graphs with regex path quantifiers (Oracle 23ai, DuckDB <code>duckpgq</code>).
                  </p>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', padding: '0.52rem 0.62rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem' }}>
                    SQL/JSON · JSON_TABLE
                  </div>
                  <div className="mono" style={{ fontSize: '0.67rem', background: 'var(--bg-code)', padding: '0.38rem', borderRadius: 4, marginBottom: '0.38rem' }}>
                    FROM events, JSON_TABLE(
                    <br />
                    {'  '}payload, &apos;$.items[*]&apos;
                    <br />
                    {'  '}COLUMNS(sku TEXT PATH &apos;$.id&apos;,
                    <br />
                    {'    '}qty INT PATH &apos;$.q&apos;)
                    <br />)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    Native in <strong>PostgreSQL 17/18</strong>, MySQL 8+, Oracle: shreds nested JSON arrays into typed
                    relational rows with <code>NESTED PATH</code>.
                  </p>
                </div>
              </Fragment>

              <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', padding: '0.52rem 0.62rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem' }}>
                    ASOF JOIN (Time-Series)
                  </div>
                  <div className="mono" style={{ fontSize: '0.67rem', background: 'var(--bg-code)', padding: '0.38rem', borderRadius: 4, marginBottom: '0.38rem' }}>
                    SELECT t.*, q.bid
                    <br />
                    FROM trades t ASOF JOIN quotes q
                    <br />
                    {'  '}ON t.sym = q.sym
                    <br />
                    {'  '}AND t.ts &gt;= q.ts;
                  </div>
                  <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                    DuckDB, ClickHouse, Snowflake: matches latest prior quote via sorted two-pointer merge in{' '}
                    <MathFormula tex="O(N + M)" /> instead of <MathFormula tex="O(N \cdot M)" />!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['SQL/PGQ (SQL:2023)', 'JSON_TABLE', 'ASOF JOIN'],
          notes: (
            <>
              <p>
                Each of these three modern SQL operators eliminates brittle multi-hop workarounds inside the same
                relational optimizer:
              </p>
              <ul>
                <li>
                  <strong>SQL/PGQ (Property Graph Queries):</strong> Instead of exporting tables to a separate graph
                  database or writing verbose multi-join <code>WITH RECURSIVE</code> blocks, <code>GRAPH_TABLE</code>{' '}
                  lets you declare vertex/edge views over existing relational tables and match bounded-hop patterns like{' '}
                  <code>-[:XFER]-&gt;&#123;1,4&#125;</code> directly inside SQL.
                </li>
                <li>
                  <strong><code>JSON_TABLE</code>:</strong> Replaces chain-of-<code>jsonb_array_elements</code> calls
                  with one declarative schema mapping that extracts typed columns, handles defaults on missing keys, and
                  flattens hierarchical arrays via <code>NESTED PATH</code>.
                </li>
                <li>
                  <strong><code>ASOF JOIN</code>:</strong> In quantitative finance and IoT telemetry, finding the most
                  recent quote before each trade in standard SQL requires either a slow correlated{' '}
                  <code>LATERAL (... WHERE q.ts &lt;= t.ts ORDER BY q.ts DESC LIMIT 1)</code> or an inequality range
                  join + window rank. DuckDB&apos;s <code>ASOF JOIN</code> partitions by equality keys (<code>sym</code>)
                  and sweeps both sorted timestamp streams with a single monotonic cursor!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'merge-into-concurrency-trap',
          title: 'Concurrency Trap: MERGE INTO Races Under READ COMMITTED',
          subtitle:
            'SQL’s MERGE INTO looks like an atomic upsert — yet under READ COMMITTED, two concurrent MERGEs on a missing key race and crash.',
          tag: 'Concurrency Trap',
          takeaway:
            'Unlike PostgreSQL INSERT ... ON CONFLICT (which takes a speculative index-slot lock), standard MERGE INTO performs an unlocked snapshot probe first and throws 23505 unique_violation under concurrent READ COMMITTED.',
          visual: (
            <SequenceDiagram
              title="Why Concurrent MERGE INTO Crashes Under Default READ COMMITTED"
              actors={[
                { id: 't1', label: 'Session T1', sublabel: 'READ COMMITTED' },
                { id: 'idx', label: 'B+Tree Index', sublabel: 'PK (id = 99)' },
                { id: 't2', label: 'Session T2', sublabel: 'READ COMMITTED' },
              ]}
              steps={[
                {
                  from: 't1',
                  to: 'idx',
                  label: 'MERGE probe id=99 → NOT MATCHED',
                  cost: 'Snapshot S1',
                  detail:
                    'T1 scans target LEFT JOIN source using snapshot S1. Key 99 does not exist yet, so T1 enters the WHEN NOT MATCHED branch.',
                },
                {
                  from: 't2',
                  to: 'idx',
                  label: 'MERGE probe id=99 → NOT MATCHED',
                  cost: 'Snapshot S2',
                  detail:
                    'Before T1 commits, T2 probes key 99 using snapshot S2. T1’s insert is uncommitted, so T2 ALSO enters WHEN NOT MATCHED!',
                },
                {
                  from: 't1',
                  to: 'idx',
                  label: 'INSERT id=99 & COMMIT OK',
                  cost: 'Success',
                  detail: 'T1 inserts (99, val_A) into the heap & unique B+Tree index and commits cleanly.',
                },
                {
                  from: 't2',
                  to: 'idx',
                  label: 'INSERT id=99 → ERROR 23505!',
                  cost: 'Crash!',
                  kind: 'return',
                  detail:
                    'T2 tries to insert (99, val_B). The unique index blocks until T1 commits, sees a live duplicate key, and aborts T2 with duplicate key value violates unique constraint (whereas INSERT ... ON CONFLICT DO UPDATE switches cleanly to UPDATE!).',
                },
              ]}
            />
          ),
          terms: ['MERGE INTO Race'],
          notes: (
            <>
              <Callout kind="production" title="How to Upsert Safely in Production">
                <ul>
                  <li>
                    <strong>PostgreSQL (15+ added <code>MERGE</code>, 9.5+ has <code>ON CONFLICT</code>):</strong>{' '}
                    For single-key idempotent upserts under concurrency, always prefer{' '}
                    <code>INSERT INTO t ... ON CONFLICT (id) DO UPDATE SET ...</code> — Postgres uses{' '}
                    <em>speculative insertion tokens</em> (Ch 4 &amp; Ch 6) so the losing concurrent writer automatically
                    waits and updates the winner&apos;s committed row instead of failing with <code>23505</code>!
                  </li>
                  <li>
                    <strong>When using <code>MERGE INTO</code>:</strong> Either run at <code>SERIALIZABLE</code> (with
                    client retry on <code>40001</code>), lock the parent key first (<code>SELECT ... FOR UPDATE</code>),
                    or retry <code>23505</code> idempotently in application code. (SQL Server <code>MERGE</code>{' '}
                    similarly requires an explicit <code>WITH (HOLDLOCK)</code> serializable range hint to avoid the
                    same race!)
                  </li>
                </ul>
              </Callout>
            </>
          ),
        },
        {
          id: 'staff-ledger-and-keyset-pagination',
          title: 'Staff Production Patterns: Double-Entry Ledger & Keyset Pagination',
          subtitle:
            'Design tamper-proof financial schemas and replace O(N) OFFSET pagination with O(log N) B+Tree keyset seeks.',
          tag: 'Staff Production',
          fragments: 1,
          takeaway:
            'Model money with append-only double-entry postings (SUM = 0 per journal, idempotency_key, integer minor units, compensating reversals) and paginate large feeds via (created_at, id) tuple seeks.',
          visual: (
            <div className="lab-grid-2" style={{ gap: '0.6rem', alignItems: 'stretch' }}>
              <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)', padding: '0.55rem 0.7rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.79rem' }}>
                    1. Immutable Double-Entry Ledger Schema
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', background: 'var(--bg-code)', padding: '0.42rem', borderRadius: 5, marginBottom: '0.42rem' }}>
                    journal_entries(id PK, idempotency_key UNIQUE, reverses_id FK)
                    <br />
                    postings(id PK, journal_id FK, acct_id FK, amount_cents BIGINT CHECK (amount_cents != 0))
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <li>
                      <strong>Zero-Sum Invariant:</strong> <code>DEFERRABLE</code> constraint trigger checks{' '}
                      <code>SUM(amount_cents) = 0</code> per <code>journal_id</code> at <code>COMMIT</code>.
                    </li>
                    <li>
                      <strong>Idempotency &amp; Immutability:</strong> Unique <code>idempotency_key</code> stops double
                      charges on retries; mistakes append a negative compensating entry (never <code>UPDATE</code>/<code>DELETE</code>).
                    </li>
                    <li>
                      <strong>Hot-Account Contention:</strong> Lock accounts in deterministic <code>acct_id</code> order
                      to avoid deadlocks, and shard high-traffic platform accounts!
                    </li>
                  </ul>
                </div>
              </Fragment>

              <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)', padding: '0.55rem 0.7rem', height: '100%' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.79rem' }}>
                    2. Keyset (Seek) vs. OFFSET Pagination Math
                  </div>
                  <div className="mono" style={{ fontSize: '0.69rem', background: 'var(--bg-code)', padding: '0.42rem', borderRadius: 5, marginBottom: '0.42rem' }}>
                    -- Index: (created_at DESC, id DESC)
                    <br />
                    WHERE (created_at, id) &lt; ($last_ts, $last_id)
                    <br />
                    ORDER BY created_at DESC, id DESC LIMIT 20;
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <div>
                      <strong style={{ color: 'var(--danger)' }}>OFFSET 1,000,000 LIMIT 20:</strong> Reads &amp;
                      discards <span className="mono">1,000,020</span> tuples (<MathFormula tex="O(N)" /> work; page
                      50,000 takes ~400 ms+) AND shows <strong>duplicate/skipped items</strong> if new rows arrive
                      between requests!
                    </div>
                    <div style={{ marginTop: '0.32rem' }}>
                      <strong style={{ color: 'var(--ok)' }}>Keyset Tuple Seek:</strong> Jumps straight to{' '}
                      <code>($last_ts, $last_id)</code> in the B+Tree (<MathFormula tex="O(\log N + 20)" /> ≈{' '}
                      <span className="mono">0.2 ms</span> constant at page 1 or page 5,000,000!).
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Double-Entry Ledger', 'Keyset Pagination'],
          notes: (
            <>
              <p>
                Examine both panels side by side — together they connect Chapter 2&apos;s schema invariants to real
                high-throughput OLTP engineering:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Double-Entry Ledger):</strong> Storing money as integer minor units (
                  <code>amount_cents BIGINT</code>) avoids IEEE-754 floating-point rounding drift, while a{' '}
                  <code>DEFERRABLE</code> constraint trigger enforces that every transfer&apos;s debits and credits sum
                  to <code>0</code> atomically at <code>COMMIT</code>. Never mutate or delete committed postings — append
                  a compensating journal entry pointing <code>reverses_id</code> at the mistake so financial audits stay
                  lossless.
                </li>
                <li>
                  <strong>Panel 2 (Keyset Tuple Seek):</strong> The SQL row-value comparison{' '}
                  <code>(created_at, id) &lt; ($1, $2)</code> is shorthand for{' '}
                  <code>(created_at &lt; $1) OR (created_at = $1 AND id &lt; $2)</code>. Both columns <em>must</em>{' '}
                  share matching sort directions (both <code>DESC</code> or both <code>ASC</code>) in the composite
                  index for the planner to execute a clean single B+Tree Index Scan; mixing{' '}
                  <code>created_at DESC, id ASC</code> prevents a single contiguous tuple-seek scan.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'sargability-and-cte-fences',
          title: 'Production Index Killers: N+1, Non-SARGable Predicates & CTE Fences',
          subtitle:
            'Why wrapping indexed columns in functions or implicit casts forces full table scans — and how PostgreSQL 12+ changed CTE optimization fences.',
          tag: 'Query Hygiene',
          takeaway:
            'Keep indexed columns bare on one side of comparisons (SARGable) with exact matching types, eliminate N+1 loops with joins/ANY($1), and know when Postgres inlines vs. MATERIALIZED-fences CTEs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box" style={{ padding: '0.48rem 0.72rem', borderLeft: '4px solid var(--warn)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.46 }}>
                  <strong>Define-Before-Use:</strong> A predicate is <strong>SARGable</strong> (<em>Search ARGument-able</em>)
                  when the indexed column stands bare on one side of a comparison with a matching data type so a B+Tree
                  index can seek directly (e.g., <code>created_at &gt;= &apos;2026-01-01&apos;</code> instead of{' '}
                  <code>EXTRACT(YEAR FROM created_at) = 2026</code>). A <strong>CTE (Common Table Expression)</strong>{' '}
                  (<code>WITH ... AS</code>) names a subquery; in PostgreSQL 12+, single-use non-recursive CTEs inline
                  automatically unless marked <code>AS MATERIALIZED</code> as an optimization fence.
                </div>
              </div>
              <CodeWalkthrough
                title="Fixing Non-SARGable Predicates, Implicit Casts & CTE Materialization"
                filename="sargable_and_cte.sql"
                language="sql"
                code={SARGABILITY_AND_CTE_SQL}
                steps={[
                  {
                    title: 'Function on Column = Full Scan',
                    lines: [2, 3],
                    tag: 'Non-SARGable',
                    explanation:
                      'EXTRACT(YEAR FROM created_at) = 2026 prevents the B+Tree on created_at from seeking [2026-01-01, 2027-01-01), forcing a sequential scan over every row unless a matching expression index exists.',
                  },
                  {
                    title: 'Implicit Type Cast Killer',
                    lines: [4],
                    tag: 'Cast Trap',
                    explanation:
                      'Comparing VARCHAR customer_code = 10421 (an integer) forces the engine to cast customer_code::int on EVERY row (because multiple strings like "010421" and "10421" map to 10421!), silently disabling the B+Tree!',
                  },
                  {
                    title: 'CTE Optimization Fence (PG 12+)',
                    lines: [9, 10, 11],
                    tag: 'MATERIALIZED',
                    explanation:
                      'Before Postgres 12, every WITH cte AS (...) was materialized in a temp Tuplestore (blocking predicate pushdown!). Since PG 12, single-use non-recursive CTEs inline automatically unless you opt into AS MATERIALIZED (e.g., to avoid re-evaluating a volatile/expensive subquery).',
                  },
                  {
                    title: 'SARGable Half-Open Range + Keyset',
                    lines: [12, 13, 14, 15, 16, 17, 18, 19],
                    tag: 'SARGable',
                    explanation:
                      'Bare indexed columns against half-open >= / < bounds and row-value keyset seeks let the optimizer use an exact B+Tree range scan with zero wasted work.',
                  },
                ]}
              />
            </div>
          ),
          terms: ['SARGable Predicate', 'CTE Optimization Fence', 'Keyset Pagination'],
          notes: (
            <>
              <p>
                Walk through the four steps in the SQL diff above to see how each trap defeats the B+Tree planner and
                how the rewritten query restores logarithmic index seeks:
              </p>
              <ol>
                <li>
                  <strong>Function Wrapping (Lines 2–3):</strong> A B+Tree on <code>created_at</code> stores raw
                  timestamps in sorted order, not extracted years. Calling <code>EXTRACT(YEAR FROM created_at)</code>{' '}
                  forces the engine to compute the function on every row unless you rewrite it as the half-open range{' '}
                  <code>&gt;= &apos;2026-01-01&apos; AND &lt; &apos;2027-01-01&apos;</code> (or build a matching
                  expression index).
                </li>
                <li>
                  <strong>Implicit Casts (Line 4):</strong> When a <code>VARCHAR</code> column is compared to an integer
                  literal <code>10421</code>, SQL type precedence casts the <em>column</em> (<code>customer_code::int</code>)
                  rather than the literal — disabling the string-ordered B+Tree because <code>&apos;010421&apos;</code>{' '}
                  and <code>&apos;10421&apos;</code> both cast to <code>10421</code>. Always pass a string literal{' '}
                  <code>&apos;10421&apos;</code> matching the column type.
                </li>
                <li>
                  <strong>CTE Materialization Control (Lines 9–11):</strong> PostgreSQL 12+ inlines single-use
                  non-recursive CTEs so outer filters push down into base tables, while <code>AS MATERIALIZED</code> lets
                  you deliberately erect an optimization fence when you want a small filtered set computed once.
                </li>
              </ol>
              <Callout kind="production" title="The N+1 Query Multiplier">
                Fetching 100 orders in 1 query and then looping in application code to run{' '}
                <code>SELECT * FROM items WHERE order_id = ?</code> 100 times pays <strong>100 network RTTs</strong>{' '}
                (100 × 0.5 ms = 50 ms on a local VPC, or 100× worse cross-AZ) plus 100 parse/plan/snapshot setups! Fix
                with a single <code>JOIN</code>, <code>WHERE order_id = ANY($1::bigint[])</code>, or batched DataLoader
                lookups.
              </Callout>
            </>
          ),
        },
        {
          id: 'chapter-2-capstone-check',
          title: 'Chapter 2 Capstone Check: Production SQL Incident Triage',
          subtitle:
            'Synthesize keyset pagination, sargability, MERGE concurrency, and bitemporal modeling on a real checkout/analytics incident.',
          tag: 'Capstone Check',
          visual: (
            <CheckQuestion
              scenario="A high-throughput payment API suffers three simultaneous production failures: (1) Page 10,000 of the transaction feed times out after 12 seconds; (2) Concurrent webhook retries running MERGE INTO balances fail with 23505 unique_violation under READ COMMITTED; (3) Queries filtering WHERE lower(email) = $1 scan 40M rows sequentially despite an index on (email)."
              prompt="Which remediation bundle fixes all three failures cleanly at their root cause?"
              options={[
                {
                  id: 'a',
                  label: '(1) Add WITH (MATERIALIZED) to the OFFSET query; (2) Move MERGE inside a BEFORE INSERT trigger; (3) Cast $1::citext in the WHERE clause',
                  detail: 'OFFSET still scans linearly, triggers still race on snapshots, and casting $1 does not match a plain B+Tree on email',
                },
                {
                  id: 'b',
                  label: '(1) Switch OFFSET to ROW_NUMBER() OVER (ORDER BY created_at); (2) Add DEFERRABLE INITIALLY DEFERRED to PK; (3) Use NOT IN instead of =',
                  detail: 'ROW_NUMBER() still scans/sorts the prefix; DEFERRABLE PK cannot even be used with ON CONFLICT and still rejects duplicates at COMMIT',
                },
                {
                  id: 'c',
                  label: '(1) Replace OFFSET with Keyset (created_at, id) < ($1, $2) on a composite index; (2) Replace MERGE with INSERT ... ON CONFLICT DO UPDATE (or SERIALIZABLE retry); (3) Create an expression index ON users (lower(email))',
                  detail: 'O(log N) keyset seek + speculative-insert lock upsert + SARGable expression-index match',
                },
                {
                  id: 'd',
                  label: '(1) Add ASOF JOIN for pagination; (2) Use EXCLUDE USING gist on email; (3) Wrap lower(email) in a NOT MATERIALIZED CTE',
                  detail: 'ASOF JOIN is for time-series alignment, and wrapping lower(email) in a CTE does not make it match a plain index on email',
                },
              ]}
              correctId="c"
              explanation="Each failure stems from a core Chapter 2 invariant: (1) OFFSET N scans and discards N tuples linearly — keyset tuple comparisons seek the composite B+Tree in O(log N + k); (2) MERGE probes an unlocked READ COMMITTED snapshot before inserting — INSERT ... ON CONFLICT uses speculative insertion locking to serialize cleanly into an update; (3) lower(email) is non-SARGable against a plain B+Tree on email — creating an index directly on (lower(email)) (or using citext/case-insensitive collation) restores O(log N) seeks."
            />
          ),
          terms: ['Keyset Pagination', 'MERGE INTO Race', 'SARGable Predicate'],
          notes: (
            <>
              <p>
                Review how each fix in option <strong>C</strong> targets a distinct Chapter 2 root cause rather than a
                surface symptom:
              </p>
              <ol>
                <li>
                  <strong>Deep-Page Timeouts:</strong> High <code>OFFSET</code> still forces the executor to scan and
                  discard all preceding tuples linearly (<MathFormula tex="O(N)" />). Switching to a composite B+Tree
                  keyset seek <code>(created_at, id) &lt; ($1, $2)</code> jumps directly to the cursor in{' '}
                  <MathFormula tex="O(\log N + k)" /> time regardless of page depth.
                </li>
                <li>
                  <strong>Webhook <code>23505</code> Crashes:</strong> Under <code>READ COMMITTED</code>,{' '}
                  <code>MERGE INTO</code> probes an unlocked snapshot first, so two concurrent webhooks for a missing
                  key both enter <code>WHEN NOT MATCHED</code> and collide on insert. Switching to{' '}
                  <code>INSERT ... ON CONFLICT DO UPDATE</code> acquires a speculative insertion token so the second
                  writer waits and updates cleanly.
                </li>
                <li>
                  <strong>Sequential Scans on <code>lower(email)</code>:</strong> Wrapping an indexed column in{' '}
                  <code>lower(...)</code> makes the predicate non-SARGable against a plain B+Tree on <code>email</code>;
                  creating an expression index on <code>(lower(email))</code> restores fast index seeks.
                </li>
              </ol>
              <p>
                With relational modeling, TRC/DRC, normal forms (1NF–5NF), joins, analytical windows, recursion,
                bitemporal constraints, and SQL query hygiene mastered, we are ready to descend below the SQL surface
                into <strong>Chapter 3: Disk Pages, Slotted Layouts &amp; Buffer Pool Management</strong> — where these
                tables and tuples actually live as bytes on NVMe SSD and RAM!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
