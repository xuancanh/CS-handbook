import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { QueryOptimizerLab } from './labs/QueryOptimizerLab';

/* =========================
   Inline SVG Diagrams (8.1)
   ========================= */

function OptimizerPipelineSvg() {
  return (
    <svg
      viewBox="0 0 800 132"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Query optimizer pipeline transforming declarative SQL through logical rewrites, catalog statistics and cardinality estimation, and cost-based plan enumeration into an executable physical plan"
    >
      {/* Box 1: SQL */}
      <rect x="8" y="24" width="136" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="76" y="47" textAnchor="middle" fontSize="11" fontWeight="750" fill="var(--text)">
        Declarative SQL
      </text>
      <text x="76" y="64" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)" className="mono">
        WHAT to fetch
      </text>
      <text x="76" y="79" textAnchor="middle" fontSize="7.6" fill="var(--text-faint)">
        AST (Syntax) → Algebra
      </text>

      {/* Arrow 1 */}
      <line x1="144" y1="58" x2="164" y2="58" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="166,58 159,54 159,62" fill="var(--accent)" />

      {/* Box 2: Logical Rewrites */}
      <rect x="168" y="18" width="166" height="80" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="251" y="39" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        1. Logical Rewriter
      </text>
      <text x="251" y="55" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Heuristic algebra rules
      </text>
      <text x="251" y="70" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">
        Pushdown · Decorrelate
      </text>
      <text x="251" y="85" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
        (Always-win simplifications)
      </text>

      {/* Arrow 2 */}
      <line x1="334" y1="58" x2="354" y2="58" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="356,58 349,54 349,62" fill="var(--accent)" />

      {/* Box 3: Cost-Based Enumerator */}
      <rect x="358" y="10" width="256" height="96" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="486" y="31" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--purple)">
        2. Cost-Based Plan Search
      </text>
      <text x="486" y="47" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Enumerates join orders &amp; operators
      </text>
      <rect x="370" y="56" width="112" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="426" y="72" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
        Cardinality Est.
      </text>
      <text x="426" y="86" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" className="mono">
        Histograms / Stats
      </text>
      <rect x="490" y="56" width="112" height="38" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="546" y="72" textAnchor="middle" fontSize="8.1" fontWeight="700" fill="var(--text)">
        Cost Model
      </text>
      <text x="546" y="86" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)" className="mono">
        I/O + CPU units
      </text>

      {/* Arrow 3 */}
      <line x1="614" y1="58" x2="634" y2="58" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="636,58 629,54 629,62" fill="var(--ok)" />

      {/* Box 4: Physical Plan */}
      <rect x="638" y="18" width="154" height="80" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="715" y="40" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        3. Physical Plan
      </text>
      <text x="715" y="56" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        HOW to execute (Ch. 8)
      </text>
      <text x="715" y="71" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)" className="mono">
        HashJoin / IndexScan
      </text>
      <text x="715" y="86" textAnchor="middle" fontSize="8.2" fill="var(--ok)" fontWeight="650">
        2 ms vs. 2 hours!
      </text>

      <text x="400" y="124" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
        ANALYZE samples table pages into Catalog Statistics — if cardinality estimates lie, the smartest enumerator picks a catastrophic plan.
      </text>
    </svg>
  );
}

function ThreeTableJoinOrderSvg() {
  return (
    <svg
      viewBox="0 0 800 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Side-by-side comparison of bad join order producing 10 million intermediate rows versus good join order producing only 100 intermediate rows"
    >
      {/* Left Panel: Bad Join Order */}
      <rect x="10" y="8" width="380" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="200" y="29" textAnchor="middle" fontSize="11.8" fontWeight="750" fill="var(--danger)">
        Bad Order: (orders ⋈ lineitems) ⋈ vip_promo
      </text>
      <text x="200" y="44" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Joins two 10M-row tables (1:1 for clarity) BEFORE 100-row promo
      </text>

      {/* Top Join */}
      <rect x="124" y="56" width="152" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="200" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)" className="mono">
        ⋈ (out: 100 rows)
      </text>

      {/* Edges top to mid */}
      <line x1="168" y1="84" x2="122" y2="112" stroke="var(--danger)" strokeWidth="2.4" />
      <line x1="232" y1="84" x2="310" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Huge Intermediate Badge */}
      <rect x="38" y="90" width="170" height="19" rx="9" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="123" y="103" textAnchor="middle" fontSize="8.5" fontWeight="750" fill="var(--danger)" className="mono">
        10M rows! (~800 MB)
      </text>

      {/* Mid Join */}
      <rect x="38" y="114" width="168" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="122" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)" className="mono">
        ⋈ Hash Join (Spill!)
      </text>

      {/* Right leaf vip_promo */}
      <rect x="252" y="114" width="126" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="315" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)" className="mono">
        vip_promo (100)
      </text>

      {/* Bottom leaves */}
      <line x1="94" y1="142" x2="74" y2="164" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="150" y1="142" x2="192" y2="164" stroke="var(--danger)" strokeWidth="1.6" />

      <rect x="22" y="164" width="108" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="76" y="181" textAnchor="middle" fontSize="8.8" fill="var(--text)" className="mono">orders (10M)</text>

      <rect x="138" y="164" width="118" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="197" y="181" textAnchor="middle" fontSize="8.8" fill="var(--text)" className="mono">lineitems (10M)</text>

      <text x="200" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Intermediate rows: 10,000,000 (disk spill, ~18 s)
      </text>

      {/* Right Panel: Good Join Order */}
      <rect x="410" y="8" width="380" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="600" y="29" textAnchor="middle" fontSize="11.8" fontWeight="750" fill="var(--ok)">
        Good Order: (vip_promo ⋈ orders) ⋈ lineitems
      </text>
      <text x="600" y="44" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Start with tiny selective table → intermediate stays 100 rows!
      </text>

      {/* Top Join */}
      <rect x="524" y="56" width="152" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="600" y="74" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--ok)" className="mono">
        ⋈ (out: 100 rows)
      </text>

      {/* Edges top to mid */}
      <line x1="568" y1="84" x2="522" y2="112" stroke="var(--ok)" strokeWidth="2" />
      <line x1="632" y1="84" x2="710" y2="112" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Tiny Intermediate Badge */}
      <rect x="442" y="90" width="160" height="19" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="522" y="103" textAnchor="middle" fontSize="8.4" fontWeight="750" fill="var(--ok)" className="mono">
        100 rows! (~8 KB L1)
      </text>

      {/* Mid Join */}
      <rect x="442" y="114" width="160" height="28" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="522" y="132" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)" className="mono">
        ⋈ Index Nested Loop
      </text>

      {/* Right leaf lineitems */}
      <rect x="646" y="114" width="134" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="713" y="132" textAnchor="middle" fontSize="8.7" fill="var(--text)" className="mono">
        lineitems (10M idx)
      </text>

      {/* Bottom leaves */}
      <line x1="494" y1="142" x2="476" y2="164" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="550" y1="142" x2="586" y2="164" stroke="var(--accent)" strokeWidth="1.6" />

      <rect x="420" y="164" width="116" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="478" y="181" textAnchor="middle" fontSize="8.7" fontWeight="700" fill="var(--ok)" className="mono">vip_promo (100)</text>

      <rect x="544" y="164" width="124" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="606" y="181" textAnchor="middle" fontSize="8.7" fill="var(--text)" className="mono">orders (10M idx)</text>

      <text x="600" y="208" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Intermediate rows: 100 (100,000× less data, ~1.8 ms!)
      </text>
    </svg>
  );
}

function SubqueryDecorrelationSvg() {
  return (
    <svg
      viewBox="0 0 800 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Correlated subquery executing O(N squared) nested inner scans versus decorrelated semi-join or hash-aggregate join executing in O(N) linear time"
    >
      {/* Left: Correlated O(N^2) */}
      <rect x="10" y="8" width="376" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="198" y="29" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">
        Naive Correlated Execution — O(N²)
      </text>
      <text x="198" y="45" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)" className="mono">
        WHERE sal &gt; (SELECT AVG(sal) FROM emp d WHERE d.dept = e.dept)
      </text>

      <rect x="28" y="58" width="136" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="96" y="77" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--text)">
        Outer: emp e
      </text>
      <text x="96" y="93" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)" className="mono">
        100,000 rows
      </text>

      {/* Loop arrow */}
      <path d="M 164 76 L 204 76" stroke="var(--danger)" strokeWidth="2" />
      <polygon points="206,76 199,72 199,80" fill="var(--danger)" />
      <text x="185" y="69" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)" className="mono">
        ×100k
      </text>

      <rect x="208" y="58" width="164" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="290" y="76" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        SubPlan (PG loop node)
      </text>
      <text x="290" y="93" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)" className="mono">
        Re-scans emp d EACH row!
      </text>

      <rect x="24" y="120" width="348" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="198" y="139" textAnchor="middle" fontSize="8.9" fontWeight="700" fill="var(--danger)">
        100k outer × 100k inner = 10¹⁰ row comparisons!
      </text>
      <text x="198" y="155" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">
        Inner query uses outer e.dept → cannot run once
      </text>
      <text x="198" y="169" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        Same trap hits correlated EXISTS / IN if not unnested
      </text>

      {/* Center arrow */}
      <text x="400" y="106" textAnchor="middle" fontSize="18" fontWeight="750" fill="var(--accent)">
        ⇒
      </text>

      {/* Right: Decorrelated O(N) */}
      <rect x="414" y="8" width="376" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="602" y="29" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--ok)">
        Decorrelated (Unnested) Plan — O(N)
      </text>
      <text x="602" y="45" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" className="mono">
        Rewrite as Group-By + Hash Join (or Semi-Join ⋉)
      </text>

      <rect x="512" y="56" width="180" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="602" y="75" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)" className="mono">
        Hash Join (e.sal &gt; avg)
      </text>

      <line x1="562" y1="86" x2="508" y2="112" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="642" y1="86" x2="694" y2="112" stroke="var(--teal)" strokeWidth="1.6" />

      <rect x="434" y="112" width="144" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="506" y="129" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--text)">
        Seq Scan: emp e
      </text>
      <text x="506" y="143" textAnchor="middle" fontSize="8.1" fill="var(--text-muted)" className="mono">
        1 single pass (100k)
      </text>

      <rect x="614" y="112" width="160" height="38" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="694" y="129" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--teal)">
        HashAgg(dept → AVG)
      </text>
      <text x="694" y="143" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)" className="mono">
        1 pass → 50 dept buckets!
      </text>

      <text x="602" y="171" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        2 passes + 50-entry hash = 200k ops (50,000× faster!)
      </text>
      <text x="602" y="185" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">
        EXISTS/IN → Semi-Join (⋉): stops at first match, zero duplicates
      </text>
    </svg>
  );
}

function HistogramsComparisonSvg() {
  return (
    <svg
      viewBox="0 0 800 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Equi-Width histogram losing resolution on skewed data versus Equi-Depth histogram plus Most Common Values list preserving accuracy"
    >
      {/* Left: Equi-Width */}
      <rect x="10" y="8" width="380" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="200" y="29" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--warn)">
        Equi-Width Histogram (Fixed Value Ranges)
      </text>
      <text x="200" y="44" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Equal key ranges: [0..25), [25..50), [50..75), [75..100]
      </text>

      {/* Bars */}
      <line x1="36" y1="146" x2="364" y2="146" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Bucket 1: huge spike */}
      <rect x="46" y="60" width="72" height="86" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="82" y="82" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--danger)" className="mono">85%</text>
      <text x="82" y="96" textAnchor="middle" fontSize="7.6" fill="var(--danger)">Blind spot!</text>
      <text x="82" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)" className="mono">[0..25)</text>

      {/* Bucket 2 */}
      <rect x="126" y="128" width="72" height="18" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="162" y="140" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)" className="mono">9%</text>
      <text x="162" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)" className="mono">[25..50)</text>

      {/* Bucket 3 */}
      <rect x="206" y="138" width="72" height="8" rx="2" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="242" y="133" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">4%</text>
      <text x="242" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)" className="mono">[50..75)</text>

      {/* Bucket 4 */}
      <rect x="286" y="141" width="72" height="5" rx="2" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="322" y="135" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)" className="mono">2%</text>
      <text x="322" y="160" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)" className="mono">[75..100]</text>

      <text x="200" y="184" textAnchor="middle" fontSize="8.8" fill="var(--danger)" fontWeight="650">
        85% of rows crammed into 1 coarse bucket → huge range errors!
      </text>

      {/* Right: Equi-Depth + MCV */}
      <rect x="410" y="8" width="380" height="190" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="600" y="29" textAnchor="middle" fontSize="11.2" fontWeight="750" fill="var(--ok)">
        Equi-Depth Histogram + Most Common Values (MCV)
      </text>
      <text x="600" y="44" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Pull top-k MCVs first; split rest into equal-row buckets
      </text>

      {/* MCV Pill */}
      <rect x="424" y="56" width="352" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="600" y="72" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--purple)" className="mono">
        MCV List: val=0 (38.2%), val=1 (14.5%) → exact lookup!
      </text>

      {/* Equal-depth buckets of remaining rows */}
      <line x1="432" y1="146" x2="770" y2="146" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Narrow dense bucket 1 */}
      <rect x="438" y="96" width="44" height="50" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="460" y="124" textAnchor="middle" fontSize="7.6" fontWeight="700" fill="var(--ok)" className="mono">25%</text>
      <text x="460" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">[2..6)</text>

      {/* Narrow dense bucket 2 */}
      <rect x="488" y="96" width="54" height="50" rx="3" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="515" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)" className="mono">25%</text>
      <text x="515" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">[6..14)</text>

      {/* Medium bucket 3 */}
      <rect x="548" y="96" width="84" height="50" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="590" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--teal)" className="mono">25%</text>
      <text x="590" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">[14..38)</text>

      {/* Wide sparse bucket 4 */}
      <rect x="638" y="96" width="126" height="50" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="701" y="124" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--accent)" className="mono">25%</text>
      <text x="701" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-muted)" className="mono">[38..100]</text>

      <text x="600" y="184" textAnchor="middle" fontSize="8.8" fill="var(--ok)" fontWeight="650">
        Dense resolution + HyperLogLog tracks NDV (Distinct Values)!
      </text>
    </svg>
  );
}

function CascadesMemoSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Cascades top-down Memo table showing equivalence groups storing logical expressions, physical operators, and branch-and-bound cost upper bounds"
    >
      {/* Background container */}
      <rect x="8" y="8" width="784" height="204" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="400" y="29" textAnchor="middle" fontSize="12" fontWeight="750" fill="var(--text)">
        Cascades Memo Structure (Top-Down Rule-Based Optimization — Graefe 1995)
      </text>
      <text x="400" y="44" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Each Equivalence Group caches semantically identical plans so shared subproblems are never re-optimized
      </text>

      {/* Group 5 (Root: A ⋈ B ⋈ C) */}
      <rect x="26" y="54" width="356" height="56" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="38" y="70" fontSize="9.6" fontWeight="750" fill="var(--purple)" className="mono">
        Group G5: {'{A, B, C}'}  —  Upper Bound = 142
      </text>
      <text x="38" y="85" fontSize="8.5" fill="var(--text)" className="mono">
        Logical:  (G4 ⋈ G3) | (G1 ⋈ G6)   [Transforms]
      </text>
      <text x="38" y="100" fontSize="8.3" fontWeight="650" fill="var(--ok)" className="mono">
        Physical: HashJoin(G4, G3)=142 ★ | NestedLoop=980 ✗
      </text>

      {/* Group 4 (A ⋈ B) and Group 6 (B ⋈ C) */}
      <rect x="26" y="116" width="174" height="50" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="38" y="131" fontSize="8.8" fontWeight="750" fill="var(--accent)" className="mono">
        G4: {'{A, B}'} (Best=48)
      </text>
      <text x="38" y="145" fontSize="8" fill="var(--text)" className="mono">
        (G1 ⋈ G2) | (G2 ⋈ G1)
      </text>
      <text x="38" y="158" fontSize="8" fill="var(--text-secondary)" className="mono">
        Phys: HashJoin = 48
      </text>

      <rect x="208" y="116" width="174" height="50" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="220" y="131" fontSize="8.8" fontWeight="750" fill="var(--teal)" className="mono">
        G6: {'{B, C}'} (Best=64)
      </text>
      <text x="220" y="145" fontSize="8" fill="var(--text)" className="mono">
        (G2 ⋈ G3) | (G3 ⋈ G2)
      </text>
      <text x="220" y="158" fontSize="8" fill="var(--text-secondary)" className="mono">
        Phys: HashJoin = 64
      </text>

      {/* Group 1, 2, 3 */}
      <rect x="26" y="172" width="356" height="30" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="204" y="191" textAnchor="middle" fontSize="8.4" fontWeight="650" fill="var(--text-muted)" className="mono">
        Base: G1: Scan(A) · G2: Scan(B) · G3: Scan(C)
      </text>

      {/* Right Column: How Cascades Searches */}
      <rect x="398" y="56" width="378" height="142" rx="7" fill="var(--bg-elevated)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="412" y="75" fontSize="10.2" fontWeight="750" fill="var(--teal)">
        4 Core Cascades Mechanisms
      </text>

      <text x="412" y="96" fontSize="8.6" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--accent)">1. Transformation Rules:</tspan> Logical → Logical (A ⋈ B → B ⋈ A).
      </text>
      <text x="412" y="116" fontSize="8.6" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--purple)">2. Implementation Rules:</tspan> Logical → Physical (Join → Hash/SortMerge).
      </text>
      <text x="412" y="136" fontSize="8.6" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--warn)">3. Physical Enforcers:</tspan> Inject Sort / Exchange for required order.
      </text>
      <text x="412" y="156" fontSize="8.6" fill="var(--text)">
        <tspan fontWeight="700" fill="var(--ok)">4. Branch-and-Bound:</tspan> Prune subtree once partial cost ≥ best!
      </text>
      <text x="412" y="182" fontSize="8.2" fill="var(--text-muted)" className="mono">
        SQL Server · CockroachDB · Greenplum Orca · Apache Calcite
      </text>
    </svg>
  );
}

function JoinTreeShapesSvg() {
  return (
    <svg
      viewBox="0 0 800 176"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Left-Deep, Right-Deep, and Bushy join trees over four tables A, B, C, and D"
    >
      {/* Left-Deep */}
      <rect x="8" y="6" width="252" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="134" y="25" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--accent)">
        Left-Deep Tree (System R)
      </text>
      <text x="134" y="39" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Right child is ALWAYS a base table
      </text>
      {/* Tree edges */}
      <line x1="142" y1="58" x2="108" y2="82" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="142" y1="58" x2="188" y2="82" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="108" y1="82" x2="76" y2="106" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="108" y1="82" x2="144" y2="106" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="76" y1="106" x2="48" y2="130" stroke="var(--accent)" strokeWidth="1.6" />
      <line x1="76" y1="106" x2="102" y2="130" stroke="var(--border-strong)" strokeWidth="1.4" />
      {/* Join circles */}
      <circle cx="142" cy="58" r="10" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="142" y="62" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">⋈</text>
      <circle cx="108" cy="82" r="10" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="108" y="86" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">⋈</text>
      <circle cx="76" cy="106" r="10" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="76" y="110" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--accent)">⋈</text>
      {/* Leaves */}
      <rect x="33" y="122" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="48" y="134" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">A</text>
      <rect x="87" y="122" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="102" y="134" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">B</text>
      <rect x="129" y="98" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="144" y="110" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">C</text>
      <rect x="173" y="74" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="188" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">D</text>
      <text x="134" y="159" textAnchor="middle" fontSize="8.1" fill="var(--accent)" fontWeight="650">
        Pipelines cleanly; no right-subtree spool
      </text>

      {/* Right-Deep */}
      <rect x="274" y="6" width="252" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="400" y="25" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--purple)">
        Right-Deep Tree
      </text>
      <text x="400" y="39" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Left child is ALWAYS a base table
      </text>
      <line x1="392" y1="58" x2="346" y2="82" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="392" y1="58" x2="426" y2="82" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="426" y1="82" x2="390" y2="106" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="426" y1="82" x2="458" y2="106" stroke="var(--purple)" strokeWidth="1.6" />
      <line x1="458" y1="106" x2="432" y2="130" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="458" y1="106" x2="486" y2="130" stroke="var(--purple)" strokeWidth="1.6" />
      <circle cx="392" cy="58" r="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="392" y="62" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--purple)">⋈</text>
      <circle cx="426" cy="82" r="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="426" y="86" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--purple)">⋈</text>
      <circle cx="458" cy="106" r="10" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="458" y="110" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--purple)">⋈</text>
      <rect x="331" y="74" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="346" y="86" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">A</text>
      <rect x="375" y="98" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="390" y="110" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">B</text>
      <rect x="417" y="122" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="432" y="134" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">C</text>
      <rect x="471" y="122" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="486" y="134" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">D</text>
      <text x="400" y="159" textAnchor="middle" fontSize="8.1" fill="var(--purple)" fontWeight="650">
        Holds all right-side hash tables at once
      </text>

      {/* Bushy */}
      <rect x="540" y="6" width="252" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="666" y="25" textAnchor="middle" fontSize="10.8" fontWeight="750" fill="var(--ok)">
        Bushy Tree (Star Schemas)
      </text>
      <text x="666" y="39" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Joins independent subtrees (A⋈B) ⋈ (C⋈D)
      </text>
      <line x1="666" y1="58" x2="612" y2="92" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="666" y1="58" x2="720" y2="92" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="612" y1="92" x2="584" y2="128" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="612" y1="92" x2="640" y2="128" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="720" y1="92" x2="692" y2="128" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="720" y1="92" x2="748" y2="128" stroke="var(--border-strong)" strokeWidth="1.4" />
      <circle cx="666" cy="58" r="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="666" y="62" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">⋈</text>
      <circle cx="612" cy="92" r="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="612" y="96" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">⋈</text>
      <circle cx="720" cy="92" r="10" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="720" y="96" textAnchor="middle" fontSize="9.5" fontWeight="750" fill="var(--ok)">⋈</text>
      <rect x="569" y="120" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="584" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">A</text>
      <rect x="625" y="120" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="640" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">B</text>
      <rect x="677" y="120" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="692" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">C</text>
      <rect x="733" y="120" width="30" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="748" y="132" textAnchor="middle" fontSize="8.8" fontWeight="700" className="mono" fill="var(--text)">D</text>
      <text x="666" y="159" textAnchor="middle" fontSize="8.1" fill="var(--ok)" fontWeight="650">
        Shrunk subtrees + parallel execution!
      </text>
    </svg>
  );
}

function AlgebraRewriteTraceSvg() {
  return (
    <svg
      viewBox="0 0 800 174"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Concrete SQL query transformed from a naive relational algebra tree joining 10 million by 200 thousand rows into a predicate and projection pushdown tree joining only 100 thousand by 2 thousand narrow tuples"
    >
      {/* Left: Naive Initial Algebra Tree */}
      <rect x="8" y="6" width="372" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="194" y="25" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--danger)">
        1. Initial Parsed Tree (Naive SQL Order)
      </text>
      <rect x="108" y="34" width="172" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="194" y="49" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text)">
        π(o.id, c.name) [top-level]
      </text>
      <line x1="194" y1="56" x2="194" y2="66" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="64" y="66" width="260" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="194" y="81" textAnchor="middle" fontSize="8.4" fontWeight="700" className="mono" fill="var(--danger)">
        σ(o.status=&apos;OPEN&apos; ∧ c.tier=&apos;VIP&apos;)
      </text>
      <line x1="194" y1="88" x2="194" y2="98" stroke="var(--danger)" strokeWidth="1.5" />
      <rect x="92" y="98" width="204" height="22" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="194" y="113" textAnchor="middle" fontSize="8.5" fontWeight="700" className="mono" fill="var(--danger)">
        ⋈ (joins ALL 10M × 200k rows!)
      </text>
      <line x1="154" y1="120" x2="108" y2="134" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="234" y1="120" x2="280" y2="134" stroke="var(--border-strong)" strokeWidth="1.4" />
      <rect x="30" y="134" width="154" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="107" y="150" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text)">orders (10M, all cols)</text>
      <rect x="204" y="134" width="154" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="281" y="150" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text)">customers (200k, all)</text>

      {/* Center Arrow */}
      <text x="400" y="92" textAnchor="middle" fontSize="18" fontWeight="750" fill="var(--ok)">⇒</text>

      {/* Right: Rewritten Tree */}
      <rect x="420" y="6" width="372" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="606" y="25" textAnchor="middle" fontSize="10.5" fontWeight="750" fill="var(--ok)">
        2. After Predicate σ &amp; Projection π Pushdown
      </text>
      <rect x="524" y="34" width="164" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="606" y="49" textAnchor="middle" fontSize="8.5" className="mono" fill="var(--text)">
        π(o.id, c.name) [final]
      </text>
      <line x1="606" y1="56" x2="606" y2="66" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="496" y="66" width="220" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="606" y="82" textAnchor="middle" fontSize="8.6" fontWeight="700" className="mono" fill="var(--ok)">
        ⋈ (100k narrow × 2k narrow!)
      </text>
      <line x1="564" y1="90" x2="516" y2="104" stroke="var(--ok)" strokeWidth="1.6" />
      <line x1="648" y1="90" x2="696" y2="104" stroke="var(--ok)" strokeWidth="1.6" />
      <rect x="432" y="104" width="168" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="516" y="120" textAnchor="middle" fontSize="8.1" fontWeight="700" className="mono" fill="var(--teal)">
        π(id,cust_id) → σ(OPEN)
      </text>
      <rect x="612" y="104" width="168" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="696" y="120" textAnchor="middle" fontSize="8.1" fontWeight="700" className="mono" fill="var(--teal)">
        π(id,name) → σ(VIP)
      </text>
      <line x1="516" y1="128" x2="516" y2="136" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="696" y1="128" x2="696" y2="136" stroke="var(--border-strong)" strokeWidth="1.4" />
      <rect x="444" y="136" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="516" y="151" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text)">orders (idx → 100k)</text>
      <rect x="624" y="136" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="696" y="151" textAnchor="middle" fontSize="8.2" className="mono" fill="var(--text)">customers (idx → 2k)</text>
    </svg>
  );
}

/* =========================
   Topic 9.1 Definition
   ========================= */

export const optimizationAndCostModelsTopic: Topic = {
  id: 'logical-rewrites-statistics-plan-search',
  number: '9.1',
  title: 'Logical Rewrites, Statistics & Plan Enumeration',
  summary:
    'Why identical SQL varies by 10,000× in runtime: combinatorial join ordering, heuristic algebraic rewrites & subquery decorrelation, Equi-Depth histograms, MCVs & HyperLogLog NDV, the Three Deadly Optimizer Assumptions, interactive Cardinality Misestimate Lab, and System R DP vs. Cascades vs. GEQO.',
  status: 'ready',
  sections: [
    /* -------------------------
       Section 9.1.1 — Concept
       ------------------------- */
    {
      id: 'logical-rewrites-and-join-ordering',
      number: '9.1.1',
      title: 'Join Ordering Explosion & Heuristic Logical Rewrites',
      depth: 'concept',
      summary:
        'Why declarative SQL creates a factorial plan search space, how join ordering changes intermediate volume by 100,000×, always-win algebraic rewrites (pushdown, folding, equivalence), and subquery decorrelation.',
      prerequisites: [
        'Chapter 8: Relational algebra (σ, π, ⋈, γ, τ), Nested Loop / Hash / Sort-Merge joins',
        'Chapters 3–4: Disk pages, sequential vs. random I/O, B+Tree indexes',
      ],
      terms: [
        'query optimizer',
        'logical plan',
        'physical plan',
        'plan space',
        'join ordering',
        'bushy tree',
        'left-deep tree',
        'heuristic rewrite',
        'predicate pushdown',
        'projection pushdown',
        'constant folding',
        'join predicate equivalence',
        'correlated subquery',
        'subquery decorrelation',
        'semi-join',
      ],
      slides: [
        {
          id: 'why-same-sql-varies-1000x',
          title: 'Why the Same SQL Runs in 2 ms or 2 Hours',
          subtitle:
            'SQL is declarative: you specify WHAT rows you want, leaving the Query Optimizer to choose HOW to fetch and join them.',
          tag: 'Motivation',
          fragments: 2,
          takeaway:
            'For N joined tables there are (2(N−1))! / (N−1)! possible join trees — turning an N=12 query into 28 trillion candidate plans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <OptimizerPipelineSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem', minWidth: 0 }}>
                    <div className="panel-box-title">Join Tree Combinatorial Explosion</div>
                    <MathFormula
                      tex="\text{All Bushy Trees}(N) = \frac{(2(N - 1))!}{(N - 1)!}"
                      display
                    />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      Even restricting to <strong>left-deep trees</strong> (right input is always a base table) still leaves{' '}
                      <MathFormula tex="N!" /> permutations — before multiplying by scan &amp; join algorithms!
                    </div>
                  </div>
                  <div className="panel-box" style={{ padding: '0.7rem 0.9rem', minWidth: 0 }}>
                    <div className="panel-box-title">Candidate Join Orders vs. Table Count N</div>
                    <div className="kv-list mono" style={{ fontSize: '0.79rem' }}>
                      <div className="kv-row">
                        <span>N = 2 tables</span>
                        <span>2 bushy · 2 left-deep</span>
                      </div>
                      <div className="kv-row">
                        <span>N = 4 tables</span>
                        <span>120 bushy · 24 left-deep</span>
                      </div>
                      <div className="kv-row">
                        <span>N = 8 tables</span>
                        <span style={{ color: 'var(--warn)', fontWeight: 700 }}>17,297,280 bushy · 40,320 LD</span>
                      </div>
                      <div className="kv-row">
                        <span>N = 12 tables</span>
                        <span style={{ color: 'var(--danger)', fontWeight: 700 }}>2.8 × 10¹³ bushy · 479M LD</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Key Distinction:</strong> The parser turns SQL into an <strong>Abstract Syntax Tree (AST)</strong>, then into a <strong>Logical Plan</strong> (relational algebra specifying <em>what</em> joins/filters apply). A <strong>Physical Plan</strong> binds every operator to a concrete Chapter 8 algorithm (<code>Index Scan</code>, <code>Grace Hash Join</code>, <code>External Sort</code>).
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine a 3-table SQL query that ran in 2 ms on Tuesday and suddenly times out after 2 hours on
                Wednesday—without changing a single character of SQL. Because SQL is <em>declarative</em> (it states
                what rows you want, never how to fetch them), every production SQL engine separates optimization into two
                conceptual layers: (1) <strong>Logical Equivalence</strong>—rewriting relational algebra trees into
                provably equivalent algebraic forms—and (2) <strong>Physical Costing &amp; Plan Enumeration</strong>—choosing
                concrete access paths (Sequential Scan vs. B+Tree Index Scan) and join implementations
                (Nested Loop, Hash Join, Sort-Merge Join) that minimize estimated I/O (Input/Output) and CPU cost.
              </p>
              <p>
                Why is the search space so enormous? Because inner joins are both{' '}
                <strong>commutative</strong> (<MathFormula tex="A \bowtie B \equiv B \bowtie A" />) and{' '}
                <strong>associative</strong> (<MathFormula tex="(A \bowtie B) \bowtie C \equiv A \bowtie (B \bowtie C)" />).
                The number of distinct binary tree shapes over <MathFormula tex="N" /> leaves is the{' '}
                <MathFormula tex="(N-1)" />-th Catalan number{' '}
                <MathFormula tex="C_{N-1} = \frac{1}{N}\binom{2(N-1)}{N-1}" />, and assigning the{' '}
                <MathFormula tex="N!" /> table permutations to those leaves yields{' '}
                <MathFormula tex="N! \cdot C_{N-1} = \frac{(2(N-1))!}{(N-1)!}" /> distinct join trees.
                Exhaustive brute-force enumeration is impossible past ~8 tables.
              </p>
              <Callout kind="invariant" title="Optimization Is a Cost-Benefit Trade-off">
                Spending 500 ms searching for the globally optimal plan for a 2 ms{' '}
                <strong>Online Transaction Processing (OLTP)</strong> point query is a net loss.
                Production optimizers balance <em>planning time</em> against <em>execution time</em>, using fast
                heuristics first and bounded dynamic programming or branch-and-bound search second.
              </Callout>
            </>
          ),
          terms: ['query optimizer', 'logical plan', 'physical plan', 'plan space', 'join ordering'],
        },
        {
          id: 'query-equivalence-and-containment',
          title: 'Foundations: Codd’s Theorem, Undecidability & Conjunctive Query (CQ) Containment',
          subtitle:
            'Why no optimizer can ever rewrite ALL equivalent SQL queries — and how Conjunctive Query (CQ) Homomorphisms (Chandra–Merlin 1977) power practical rewrites.',
          tag: 'Formal Theory',
          fragments: 3,
          takeaway:
            'By Codd’s Theorem + Trakhtenbrot’s Theorem, full SQL equivalence is undecidable; restricting to Conjunctive Queries (Select-Project-Join, SPJ) makes equivalence decidable (NP-complete) via Chandra–Merlin homomorphisms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-3" style={{ gap: '0.52rem' }}>
                <Fragment index={0} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      1. Codd’s Theorem (1972)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      Relational Algebra (<MathFormula tex="\sigma, \pi, \bowtie, \cup, -" />) has the exact same
                      expressive power as domain-independent <strong>First-Order Logic (FOL)</strong> (Relational
                      Calculus).
                    </div>
                  </div>
                </Fragment>

                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      2. Equivalence Is Undecidable!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      By <strong>Trakhtenbrot’s Theorem (1950)</strong>, finite validity of FOL is undecidable — so
                      deciding <MathFormula tex="Q_1 \equiv Q_2" /> for arbitrary SQL (with negation /{' '}
                      <code>NOT EXISTS</code>) is <strong>undecidable</strong>!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.52rem 0.68rem', borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', fontSize: '0.8rem', marginBottom: '0.18rem' }}>
                      3. Chandra–Merlin (STOC 1977)
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.44 }}>
                      For <strong>Conjunctive Queries</strong> (<code>SELECT-PROJECT-JOIN</code>, no negation/union),{' '}
                      <MathFormula tex="Q_1 \subseteq Q_2" /> iff a <strong>homomorphism</strong>{' '}
                      <MathFormula tex="h: Q_2 \to Q_1" /> exists — decidable and <strong>NP-complete</strong>!
                    </div>
                  </div>
                </Fragment>
              </div>

              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ padding: '0.52rem 0.72rem', borderColor: 'var(--purple-border)', background: 'var(--bg-subtle)' }}>
                  <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text)', lineHeight: 1.5 }}>
                    <strong style={{ color: 'var(--purple)' }}>Why This Matters in Real Optimizers:</strong>{' '}
                    Sound syntactic rules (Cascade&apos;s memoization, join minimization, materialized view matching) run
                    in polynomial time by targeting the <em>Conjunctive Query</em> fragment — e.g. eliminating redundant
                    self-joins via CQ homomorphism while leaving arbitrary <code>NOT EXISTS</code> equivalences untouched!
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Codd’s Theorem', 'Trakhtenbrot’s Theorem', 'Conjunctive Query Containment', 'Chandra–Merlin Homomorphism'],
          notes: (
            <>
              <p>
                Why don&apos;t query optimizers have a single "canonicalizer" that reduces any two equivalent SQL queries
                to the exact same optimal plan? The answer comes from mathematical logic:
              </p>
              <ul>
                <li>
                  <strong>Codd&apos;s Theorem (1972):</strong> Edgar Codd proved that procedural{' '}
                  <em>Relational Algebra</em> and declarative <em>Tuple/Domain Relational Calculus</em> (First-Order
                  Logic over finite relations) express the exact same class of queries.
                </li>
                <li>
                  <strong>Trakhtenbrot&apos;s Theorem (1950):</strong> Finite satisfiability (and hence finite validity
                  and equivalence <MathFormula tex="Q_1 \equiv Q_2" />) of First-Order Logic sentences is{' '}
                  <strong>undecidable</strong>. Because SQL includes difference/negation (<code>EXCEPT</code>,{' '}
                  <code>NOT EXISTS</code>), no algorithm can decide semantic equivalence for all SQL queries!
                </li>
                <li>
                  <strong>Chandra &amp; Merlin (STOC 1977) — Conjunctive Query Containment:</strong> If we drop
                  negation, union, and aggregation and examine pure <strong>Conjunctive Queries (CQs)</strong> —
                  <code>SELECT ... FROM ... WHERE</code> equi-joins — Ashok Chandra and Philip Merlin proved the{' '}
                  <em>Homomorphism Theorem</em>: <MathFormula tex="Q_1 \subseteq Q_2" /> over all databases if and only
                  if there exists a symbol-preserving homomorphism from the body atoms of <MathFormula tex="Q_2" /> to{' '}
                  <MathFormula tex="Q_1" />. Testing containment (and minimizing redundant joins) is{' '}
                  <strong>NP-complete</strong> in general, and polynomial for bounded-arity or acyclic queries — directly
                  powering <strong>Materialized View Matching</strong> and <strong>Semantic Query Optimization</strong>{' '}
                  in DB2, Oracle, Snowflake, and Calcite!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Optimal Implementation of Conjunctive Queries in Relational Data Bases',
              authors: 'Ashok K. Chandra, Philip M. Merlin',
              venue: 'ACM STOC',
              year: 1977,
              note: 'Proved the Conjunctive Query Homomorphism Theorem and NP-completeness of CQ containment/minimization.',
            },
          ],
        },
        {
          id: 'worked-3-table-join-order',
          title: 'Worked Example: 3-Table Join Ordering (10M × 10M × 100)',
          subtitle:
            'All join orders return the exact same 100 output rows — yet intermediate result sizes differ by 100,000×.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'Intermediate cardinality dominates query cost: shrinking the working set at the earliest join keeps hash tables in CPU cache instead of spilling gigabytes to disk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ThreeTableJoinOrderSvg />
              <Fragment index={1}>
                <MetricChart
                  title="Intermediate Rows Materialized Between Join 1 and Join 2"
                  defaultScale="log"
                  items={[
                    {
                      label: 'Bad: (orders ⋈ lineitems) ⋈ vip_promo',
                      sublabel: '10M × 10M join first → spills ~800 MB to temp disk',
                      value: 10_000_000,
                      displayValue: '10,000,000 rows',
                      tone: 'danger',
                    },
                    {
                      label: 'Good: (vip_promo ⋈ orders) ⋈ lineitems',
                      sublabel: '100-row promo drives indexed lookups → 8 KB in L1 CPU cache',
                      value: 100,
                      displayValue: '100 rows (100,000× less)',
                      tone: 'ok',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Rule of Thumb:</strong> Put the most selective tables and filters at the <em>bottom</em> of the join tree so every parent operator processes orders of magnitude fewer tuples.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the exact byte and page math by hand! Consider a 3-way join across <code>orders</code>{' '}
                (<MathFormula tex="10{,}000{,}000" /> rows), <code>lineitems</code> (<MathFormula tex="10{,}000{,}000" />{' '}
                rows, matching 1:1 with <code>orders</code> for clarity), and <code>vip_promo</code> (
                <MathFormula tex="100" /> promotional order IDs), with 80 bytes per tuple (~100 rows per 8 KiB page, so
                10M rows = 100,000 pages ≈ <strong>800 MB</strong>) and <code>work_mem = 64 MB</code>. Because inner
                joins are associative, both plans return the identical 100 rows, yet intermediate volume differs by{' '}
                <strong>100,000×</strong>:
              </p>
              <ol>
                <li>
                  <strong>Bad order <code>(orders ⋈ lineitems) ⋈ vip_promo</code>:</strong> Join 1 hashes all{' '}
                  <MathFormula tex="10{,}000{,}000" /> <code>orders</code> rows (~800 MB &gt; 64 MB{' '}
                  <code>work_mem</code>), forcing a Grace Hash Join to spill 16 partitions to temporary disk (~3.2 GB
                  temp write+read across both tables) and materialize <strong>10,000,000 intermediate rows</strong>. Join
                  2 then probes <code>vip_promo</code> (100 rows) only to discard 9,999,900 rows (99.999% wasted work),
                  taking ~18 s.
                </li>
                <li>
                  <strong>Good order <code>(vip_promo ⋈ orders) ⋈ lineitems</code>:</strong> Join 1 reads the 100{' '}
                  <code>vip_promo</code> rows (~8 KB, fits in L1 CPU cache) and executes 100 B+Tree index lookups into{' '}
                  <code>orders</code> (~4 pages per probe = ~400 page reads), emitting just <strong>100 intermediate
                  rows</strong>. Join 2 executes 100 B+Tree probes into <code>lineitems</code> (~400 page reads) and
                  emits the same 100 final rows in ~1.8 ms!
                </li>
              </ol>
              <Callout kind="production" title="Watch Out for Join Order Barriers in SQL">
                In PostgreSQL, <code>OUTER JOIN</code> (<code>LEFT/RIGHT/FULL</code>) restricts join reordering
                because outer joins are generally <em>not</em> associative with inner joins. Likewise, writing
                materialized <strong>Common Table Expressions (CTEs)</strong> (<code>WITH x AS MATERIALIZED (...)</code>)
                or volatile functions creates optimization fences that prevent the planner from reordering across the boundary.
              </Callout>
            </>
          ),
          terms: ['join ordering', 'bushy tree', 'left-deep tree'],
        },
        {
          id: 'heuristic-logical-rewrites',
          title: 'Heuristic Logical Rewrites (Always-Win Rules)',
          subtitle:
            'Before touching cost formulas, the optimizer applies algebraic transformations that strictly reduce work without changing semantics.',
          tag: 'Logical Algebra',
          fragments: 4,
          takeaway:
            'Heuristic rewrites shrink tuple count (Predicate Pushdown), tuple width (Projection Pushdown), and open up new index paths (Join Predicate Equivalence).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Predicate Pushdown (Split &amp; Push <span style={{ textTransform: 'none' }}>σ</span>)
                    </div>
                    <MathFormula
                      tex="\sigma_{p_R \land p_S}(R \bowtie S) \;\longrightarrow\; \sigma_{p_R}(R) \bowtie \sigma_{p_S}(S)"
                      display
                    />
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                      Split conjunctive <code>WHERE</code> filters (selection <MathFormula tex="\sigma" />) and push each predicate down to its base table scan—turning a post-join discard into an early B+Tree index lookup.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Projection Pushdown (Prune Columns Early <span style={{ textTransform: 'none' }}>π</span>)
                    </div>
                    <MathFormula
                      tex="\pi_{a}(R(a,b,c) \bowtie_{b} S(b,d)) \;\longrightarrow\; \pi_{a}\!\big(\pi_{a,b}(R) \bowtie_{b} \pi_{b}(S)\big)"
                      display
                    />
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.3rem 0 0' }}>
                      Drop unused wide columns early (projection <MathFormula tex="\pi" />) before sorting or hashing so 10× more tuples fit inside <code>work_mem</code> and columnar engines skip unread columns!
                    </p>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Constant Folding &amp; Expression Simplification
                    </div>
                    <div className="mono" style={{ fontSize: '0.78rem', padding: '0.35rem 0.55rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.35rem', overflowX: 'auto' }}>
                      price &gt; 10 * 5 &nbsp;⇒&nbsp; price &gt; 50<br />
                      WHERE 1 = 0 AND ... &nbsp;⇒&nbsp; Result (0 rows, 0 I/O)
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Evaluate constant expressions once at compile time instead of per row, and eliminate dead branches or redundant predicates (<code>x = 5 AND x &gt; 3 ⇒ x = 5</code>).
                    </p>
                  </div>
                </Fragment>

                <Fragment index={4} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      4. Join Predicate Equivalence (Transitivity)
                    </div>
                    <div className="mono" style={{ fontSize: '0.78rem', padding: '0.35rem 0.55rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.35rem', overflowX: 'auto' }}>
                      A.id = B.id AND B.id = 42<br />
                      ⇒ infer A.id = 42 (Equivalence Class {'{A.id, B.id, 42}'})
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Propagating equality across join keys lets the planner use an index on <em>both</em> <code>A</code> and <code>B</code>—even though the SQL only filtered <code>B.id</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Rule-Based (Heuristic) Optimization</strong> applies algebraic identities that are
                almost universally beneficial regardless of data distribution. By shrinking the logical tree
                before plan enumeration starts, heuristics eliminate terrible plans cheaply.
              </p>
              <p>
                <strong>Watch out for Predicate Pushdown exceptions:</strong>
              </p>
              <ul>
                <li>
                  <strong>Outer joins:</strong> You cannot blindly push a filter on the nullable side of a{' '}
                  <code>LEFT JOIN</code> below the join without changing NULL-padded rows (unless the filter
                  rejects NULLs, which actually converts the <code>LEFT JOIN</code> into an <code>INNER JOIN</code>!).
                </li>
                <li>
                  <strong>Non-SARGable predicates:</strong> A predicate is <strong>SARGable (Search ARGument-able)</strong>{' '}
                  only when the optimizer can translate it into a direct B+Tree range scan. Wrapping an indexed column in
                  a function like <code>WHERE YEAR(created_at) = 2026</code> or <code>WHERE price + 10 &gt; 50</code>{' '}
                  blocks standard B+Tree range pushdown. Rewrite as{' '}
                  <code>created_at &gt;= &apos;2026-01-01&apos; AND created_at &lt; &apos;2027-01-01&apos;</code> (or
                  build a functional/expression index).
                </li>
                <li>
                  <strong>Expensive UDFs &amp; Security Barriers:</strong> Pushing a slow{' '}
                  <strong>User-Defined Function (UDF)</strong> or non-<code>LEAKPROOF</code> predicate below a cheaper
                  filter or Row-Level Security (RLS) policy can hurt performance or leak protected data (see Section 9.2.2).
                </li>
              </ul>
            </>
          ),
          terms: [
            'heuristic rewrite',
            'predicate pushdown',
            'projection pushdown',
            'constant folding',
            'join predicate equivalence',
          ],
        },
        {
          id: 'join-tree-shapes-and-rewrites',
          title: 'Join Tree Shapes & Concrete SQL-to-Algebra Rewrite Trace',
          subtitle:
            'Why System R preferred Left-Deep trees for pipelining, when Bushy trees win, and how pushdown shrinks a real query before costing.',
          tag: 'Trees & Trace',
          fragments: 2,
          takeaway:
            'Left-deep trees pipeline right base tables without spilling subtrees; bushy trees shrink star-schema joins; pushdown cuts tuple count and width before any join runs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <JoinTreeShapesSvg />
              <Fragment index={1}>
                <div className="mono" style={{ fontSize: '0.73rem', padding: '0.35rem 0.65rem', background: 'var(--bg-code)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xs)', color: 'var(--text)' }}>
                  <strong style={{ color: 'var(--accent)' }}>SQL:</strong> SELECT o.id, c.name FROM orders o JOIN customers c ON o.cust_id = c.id WHERE o.status = &apos;OPEN&apos; AND c.tier = &apos;VIP&apos;;
                </div>
              </Fragment>
              <Fragment index={2}>
                <AlgebraRewriteTraceSvg />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Why Left-Deep vs. Bushy matters:</strong> In a <strong>Left-Deep</strong> tree, the right
                child of every join is always a base relation—so an Index Nested Loop or pipelined Hash Join can
                stream tuples up the left spine without materializing intermediate right-side subtrees to memory or
                disk. Original System R restricted its search space to left-deep trees precisely to keep pipelining
                simple and shrink the search space from <MathFormula tex="(2(N-1))! / (N-1)!" /> down to{' '}
                <MathFormula tex="N!" />.
              </p>
              <p>
                However, on analytical <strong>star schemas</strong> where two small filtered dimension tables each
                shrink a separate fact/bridge subtree, a <strong>Bushy</strong> tree{' '}
                <code>(dim1 ⋈ fact1) ⋈ (dim2 ⋈ fact2)</code> avoids building a massive intermediate join and runs
                both subtrees in parallel.
              </p>
            </>
          ),
          terms: ['left-deep tree', 'bushy tree', 'predicate pushdown', 'projection pushdown'],
        },
        {
          id: 'subquery-decorrelation',
          title: 'Subquery Decorrelation: Escaping O(N²) Correlated Loops',
          subtitle:
            'A correlated subquery references an outer table column, naively forcing the inner query to re-execute once per outer row.',
          tag: 'Unnesting',
          fragments: 2,
          takeaway:
            'Decorrelation (unnesting) rewrites correlated subqueries into set-oriented Semi-Joins (⋉) or Hash-Aggregate Joins — turning O(N²) loops into O(N) scans.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SubqueryDecorrelationSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Semi-Join (⋉) &amp; Anti-Join (▷)
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: 0 }}>
                      <code>WHERE EXISTS (SELECT 1 FROM S WHERE S.k = R.k)</code> decorrelates into{' '}
                      <MathFormula tex="R \ltimes S" />: emits each row of <code>R</code> at most once as soon as a
                      first match in <code>S</code> is found (never duplicates outer rows like an inner join!).{' '}
                      <code>NOT EXISTS</code> becomes an <strong>Anti-Join</strong>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Production Pitfall: NOT IN + Nullable Column
                    </div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Under SQL 3-valued logic, if the inner <code>NOT IN</code> subquery returns even a single{' '}
                      <code>NULL</code>, the entire <code>NOT IN</code> evaluates to <code>UNKNOWN</code> (0 rows!).
                      Many planners cannot rewrite nullable <code>NOT IN</code> into a fast Hash Anti-Join—prefer{' '}
                      <code>NOT EXISTS</code>!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Modern General Unnesting:</strong> Neumann &amp; Kemper (BTW 2015) proved how to decorrelate <em>arbitrary</em> nested SQL—even <code>LATERAL</code> subqueries (where a <code>FROM</code> subquery references columns from preceding tables), <code>LIMIT</code>, or <code>OR</code> predicates—by pushing a formal <strong>Dependent Join (<MathFormula tex="\bowtie_D" />)</strong> (passing outer row bindings down the right subtree) until it disappears, powering HyPer, Umbra, and DuckDB.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A <strong>correlated subquery</strong> is an inner <code>SELECT</code> that references one or
                more columns from an outer query block (e.g., <code>d.dept = e.dept</code>). Without
                decorrelation, the execution engine must invoke the inner query plan as a parameterized
                subroutine for every single outer tuple—turning a clean 100k-row analytical query into
                10 billion row evaluations.
              </p>
              <p>
                Early optimizers (and even PostgreSQL today for complex correlated scalar aggregates!) only
                decorrelate restricted patterns such as <code>IN</code> / <code>EXISTS</code> (via Semi-Join)
                and simple <code>ANY</code>/<code>ALL</code> predicates. When PostgreSQL cannot decorrelate a
                correlated scalar aggregate, <code>EXPLAIN</code> displays a <code>SubPlan</code> node—an
                immediate red flag for Principal Engineers to rewrite the query manually using a{' '}
                <strong>Common Table Expression (CTE)</strong> or <code>GROUP BY</code> join (or window function like{' '}
                <code>AVG(sal) OVER (PARTITION BY dept)</code>).
              </p>
              <Callout kind="research" title="Unnesting Arbitrary Queries (Neumann & Kemper, BTW 2015)">
                Thomas Neumann and Alfons Kemper showed that representing correlation explicitly as a{' '}
                <em>Dependent Join</em> (<MathFormula tex="T_1 \bowtie_D T_2" />) and pushing it past
                selections, projections, joins, and group-by operators systematically eliminates correlation
                for <em>every</em> valid SQL query—including deeply nested <code>LATERAL</code> joins and
                non-equality predicates—without fragile pattern-matching hacks.
              </Callout>
            </>
          ),
          terms: ['correlated subquery', 'subquery decorrelation', 'semi-join'],
          references: [
            {
              label: 'Unnesting Arbitrary Queries',
              authors: 'Thomas Neumann, Alfons Kemper',
              venue: 'BTW (Datenbanksysteme für Business, Technologie und Web)',
              year: 2015,
              note: 'General algebraic decorrelation algorithm powering HyPer, Umbra, and DuckDB.',
            },
          ],
        },
        {
          id: 'check-8-1-1',
          title: 'Retrieval Check: Logical Rewrites & Decorrelation',
          subtitle: 'Diagnose why an anti-pattern query suddenly degraded from 15 ms to 40 seconds.',
          tag: 'Check 8.1.1',
          visual: (
            <CheckQuestion
              scenario="SELECT u.id FROM users u WHERE u.id NOT IN (SELECT o.user_id FROM orders o); -- users=500k rows, orders=5M rows, orders.user_id is NULLABLE"
              prompt="PostgreSQL rejects a fast Hash Anti-Join and executes a catastrophically slow SubPlan loop. What is the exact semantic reason and cleanest SQL fix?"
              options={[
                {
                  id: 'a',
                  label: 'SQL 3-valued NULL semantics in NOT IN block standard Anti-Join decorrelation; rewrite using NOT EXISTS',
                  detail: 'A single NULL in orders.user_id makes NOT IN return 0 rows, whereas NOT EXISTS matches anti-join semantics directly.',
                },
                {
                  id: 'b',
                  label: 'Projection pushdown dropped o.user_id before the subquery ran; add SELECT * inside the subquery',
                  detail: 'Claims projection pushdown broke the join key.',
                },
                {
                  id: 'c',
                  label: 'Join predicate equivalence cannot work on 2-table queries; add a redundant u.id = u.id filter',
                  detail: 'Claims transitivity requires 3+ tables.',
                },
                {
                  id: 'd',
                  label: 'Constant folding evaluated users.id at compile time; disable constant folding',
                  detail: 'Claims table columns are constant-folded.',
                },
              ]}
              correctId="a"
              explanation="In SQL 3-valued logic, x NOT IN (1, NULL) evaluates to x != 1 AND x != NULL, which is UNKNOWN (falsy) for every row! Unless orders.user_id is proven NOT NULL (via a schema constraint or WHERE o.user_id IS NOT NULL), the optimizer cannot safely lower NOT IN to a standard Hash Anti-Join. Rewriting with WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id) guarantees exact anti-join semantics and unlocks an O(N) Hash Anti-Join."
            />
          ),
          notes: (
            <p>
              Many engineers assume <code>NOT IN</code> and <code>NOT EXISTS</code> are purely syntactic alternatives—and
              get blindsided when a table without a <code>NOT NULL</code> constraint silently turns a 15 ms query into
              a 40-second quadratic <code>SubPlan</code> loop. Remember: a query optimizer can only apply algebraic
              rewrites that are <em>100% semantics-preserving</em> under SQL&apos;s 3-valued logic (<code>TRUE</code>,{' '}
              <code>FALSE</code>, <code>UNKNOWN</code>). Even if your application never writes <code>NULL</code> into{' '}
              <code>orders.user_id</code>, unless the catalog declares <code>NOT NULL</code> (or the SQL adds{' '}
              <code>WHERE o.user_id IS NOT NULL</code>), the planner must preserve the rule that a single{' '}
              <code>NULL</code> collapses <code>NOT IN</code> to zero rows. Always declare non-null foreign keys{' '}
              <code>NOT NULL</code> and default to <code>NOT EXISTS</code> in production SQL.
            </p>
          ),
        },
      ],
    },

    /* -------------------------
       Section 9.1.2 — Mechanism
       ------------------------- */
    {
      id: 'catalog-statistics-and-cardinality',
      number: '9.1.2',
      title: 'Catalog Statistics, Selectivity & Cardinality Traps',
      depth: 'mechanism',
      summary:
        'How databases summarize terabytes into tiny catalog sketches (Equi-Depth histograms, MCVs, HyperLogLog NDV), textbook selectivity equations, the Three Deadly Optimizer Assumptions (Leis et al., PVLDB 2015), and an interactive misestimate lab.',
      prerequisites: [
        'Section 9.1.1: Logical plans, join ordering, and intermediate cardinality',
        'Chapter 8: Nested Loop Join vs. Hash Join cost profiles',
      ],
      terms: [
        'catalog statistics',
        'selectivity',
        'cardinality estimation',
        'equi-width histogram',
        'equi-depth histogram',
        'most common values (MCV)',
        'NDV (number of distinct values)',
        'HyperLogLog',
        'uniformity assumption',
        'attribute independence assumption',
        'inclusion assumption',
        'extended multivariate statistics',
        'cost model',
      ],
      slides: [
        {
          id: 'catalog-stats-and-histograms',
          title: 'Catalog Statistics: Histograms, MCVs & HyperLogLog NDV',
          subtitle:
            'To cost plans in <1 ms without scanning terabytes, the optimizer consults compact statistical summaries built by ANALYZE.',
          tag: 'Statistics',
          fragments: 2,
          takeaway:
            'Production catalogs combine Most Common Values (for heavy hitters), Equi-Depth Histograms (for skewed ranges), and HyperLogLog sketches (for distinct counts).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <HistogramsComparisonSvg />
              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      MCV (Most Common Values)
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Stores exact <code>(value, frequency)</code> pairs for the top-<em>k</em> skewed values (e.g.,{' '}
                      <code>status=&apos;COMPLETED&apos;</code> = 82%). Eliminates point-lookup error on heavy-tailed (Zipfian) skewed columns.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Equi-Depth Histogram
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Partitions the <em>remaining</em> non-MCV values into <em>B</em> quantile buckets holding{' '}
                      <strong>equal row counts</strong> (e.g., 100 buckets of 1% each). Narrow where dense, wide where sparse.
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.6rem 0.75rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      HyperLogLog (NDV)
                    </div>
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: 0 }}>
                      Tracks <strong>Number of Distinct Values (NDV)</strong> in ~1–12 KiB RAM (~1–2% error) via leading-zero runs in hashed keys—<em>coin-flip intuition</em>: seeing <em>k</em> leading zeros takes ~2<sup>k</sup> distinct tries!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>PostgreSQL Catalog:</strong> <code>ANALYZE</code> samples <code>300 × default_statistics_target</code> rows (default 100 ⇒ 30,000 rows) to record MCVs, Equi-Depth bucket bounds, distinct counts, and <strong>physical-vs-logical ordering correlation</strong> (whether heap rows sit in key order on disk) in <code>pg_stats</code>.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Every cost-based optimizer needs two core numbers for every operator in a candidate plan:
                its <strong>selectivity</strong> <MathFormula tex="s \in [0, 1]" /> (the fraction of input rows
                that satisfy a predicate) and its output <strong>cardinality</strong>{' '}
                <MathFormula tex="\text{card} = |R| \cdot s" /> (the estimated number of surviving rows).
              </p>
              <p>
                Why doesn&apos;t PostgreSQL or Oracle compute exact counts during optimization? Because scanning a
                500 GB table takes seconds, whereas planning must complete in sub-millisecond time. Instead,
                background <code>autovacuum</code>/<code>ANALYZE</code> workers periodically take a block-level
                reservoir sample of the table and persist compact 1-D summaries in <code>pg_statistic</code>{' '}
                (<code>null_frac</code>, <code>n_distinct</code>, <code>most_common_vals</code>,{' '}
                <code>most_common_freqs</code>, <code>histogram_bounds</code>, and <code>correlation</code>),
                exposed cleanly via the human-readable <code>pg_stats</code> view.
              </p>
              <Callout kind="production" title="When default_statistics_target = 100 Is Too Small">
                On a 1-billion-row table with 5,000 active tenants, 100 MCV slots only capture the top 100 tenants—leaving
                tenant #101 (who might still own 5 million rows!) averaged into the uniform tail! Raising{' '}
                <code>ALTER TABLE orders ALTER COLUMN tenant_id SET STATISTICS 1000</code> increases MCV/histogram
                slots up to 10,000 at a tiny planning-time cost.
              </Callout>
            </>
          ),
          terms: [
            'catalog statistics',
            'selectivity',
            'cardinality estimation',
            'equi-width histogram',
            'equi-depth histogram',
            'most common values (MCV)',
            'NDV (number of distinct values)',
            'HyperLogLog',
          ],
          references: [
            {
              label: 'HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm',
              authors: 'Philippe Flajolet, Éric Fusy, Olivier Gandouet, Frédéric Meunier',
              venue: 'AofA (Analysis of Algorithms)',
              year: 2007,
              note: 'Streaming probabilistic sketch widely adopted for scalable NDV estimation.',
            },
          ],
        },
        {
          id: 'selectivity-formulas',
          title: 'Computing Selectivity & Join Cardinality',
          subtitle:
            'How the planner turns single-column histograms and NDV counts into row estimates at every node of the plan tree.',
          tag: 'Cost Math',
          takeaway:
            'Every join multiplies prior estimation errors — a modest 5× underestimate per predicate compounds into a 10,000× disaster four joins up the tree.',
          visual: (
            <Derivation
              title="Textbook Selectivity & Join Cardinality Formulas (Selinger Cost Model)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Equality Predicate (Non-MCV Value)',
                  tex: 's(A = c) = \\frac{1 - \\sum f_{\\text{MCV}} - f_{\\text{NULL}}}{\\text{NDV}(A) - |\\text{MCV}|} \\quad\\approx\\quad \\frac{1}{\\text{NDV}(A)}',
                  note: 'If constant c is in the MCV list, return its exact stored frequency; otherwise assume remaining values occur uniformly across remaining distinct keys.',
                },
                {
                  label: 'Range Predicate (Equi-Depth Interpolation)',
                  tex: 's(A \\le c) = \\frac{k}{B} + \\frac{1}{B} \\cdot \\frac{c - \\text{lo}_k}{\\text{hi}_k - \\text{lo}_k}',
                  note: 'Count the k full buckets strictly below c (each holds 1/B of rows), then linearly interpolate inside [lo_k, hi_k]. (When paired with an MCV list, histogram buckets cover only non-MCV, non-NULL rows, so this fraction scales by (1 - ∑f_MCV - f_NULL) and matching MCV frequencies are added separately.)',
                },
                {
                  label: 'Conjunction & Disjunction (Assuming Independence)',
                  tex: 's(P_1 \\land P_2) = s(P_1) \\cdot s(P_2), \\qquad s(P_1 \\lor P_2) = s(P_1) + s(P_2) - s(P_1)\\cdot s(P_2)',
                  note: 'DANGER: Multiplying selectivities assumes columns P₁ and P₂ are statistically independent — completely false for correlated attributes!',
                },
                {
                  label: 'Equi-Join Cardinality (Assuming Inclusion / Containment)',
                  tex: '|R \\bowtie_{R.A = S.B} S| = \\frac{|R| \\cdot |S|}{\\max\\big(\\text{NDV}(R.A),\\; \\text{NDV}(S.B)\\big)}',
                  note: 'Assumes every key from the smaller-NDV side appears in the larger-NDV side (holds cleanly for Foreign Key (FK) → Primary Key (PK) joins; breaks on filtered or disjoint sets).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Verify the join formula on a Foreign Key → Primary Key join! Suppose <code>orders</code> has{' '}
                <MathFormula tex="|R| = 1{,}000{,}000" /> rows and <code>customers</code> has{' '}
                <MathFormula tex="|S| = 200{,}000" /> unique primary keys (<MathFormula tex="\text{NDV}(S.id) = 200{,}000" />).
                Since every order references one valid customer, <MathFormula tex="\text{NDV}(R.cust\_id) \le 200{,}000" />.
                Plugging into the formula gives{' '}
                <MathFormula tex="\frac{1{,}000{,}000 \times 200{,}000}{\max(200{,}000, 200{,}000)} = 1{,}000{,}000" /> rows—exact!
              </p>
              <p>
                Notice what happens when you filter <code>customers</code> first (<code>WHERE c.country = &apos;JP&apos;</code>,
                leaving 10,000 customers) and join against <code>orders</code>: the optimizer scales{' '}
                <MathFormula tex="|S|" /> down to 10,000, yielding <MathFormula tex="1\text{M} \times 10\text{k} / 200\text{k} = 50{,}000" /> orders—implicitly
                assuming Japanese customers place orders at the exact same average rate as everyone else.
              </p>
              <Callout kind="pitfall" title="Compounding Error Across Multi-Way Joins">
                Even if single-table estimates are off by only 2×–4×, multiplying errors across a 6-table join
                produces <MathFormula tex="10^3\times\text{ to }10^6\times" /> cardinality errors at the upper
                operators. That is why the bottom of an <code>EXPLAIN ANALYZE</code> tree often looks accurate
                while the top join picks a catastrophic Nested Loop.
              </Callout>
            </>
          ),
          terms: ['selectivity', 'cardinality estimation', 'NDV (number of distinct values)'],
        },
        {
          id: 'worked-selectivity-and-cost-model',
          title: 'Worked Example: Selectivity Math & PostgreSQL I/O + CPU Cost Model',
          subtitle:
            'Trace concrete numbers from MCVs and Equi-Depth buckets to row counts, then compute startup_cost..total_cost from pages and tuples.',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'PostgreSQL costs every node by combining I/O page weights (seq vs. random) and CPU tuple/operator weights into startup_cost..total_cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.85rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      1. Worked Selectivity (|orders| = 100k, 1,250 pg)
                    </div>
                    <div className="mono" style={{ fontSize: '0.74rem', padding: '0.4rem 0.55rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginBottom: '0.4rem', lineHeight: 1.5, overflowX: 'auto' }}>
                      MCV(status): OPEN=0.10, PAID=0.80 · NULL=0%<br />
                      Non-MCV mass = 1 - 0.90 = 0.10 across B=4 buckets (2.5% ea)<br />
                      amount buckets: [0..40), [40..100), [100..200), [200..800]
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      <div>
                        <strong>Range</strong> <code>amount &le; 150</code> (non-MCV): 2 full buckets + ½ of <code>[100..200)</code>:
                        <br />
                        <span className="mono" style={{ color: 'var(--teal)', fontWeight: 700 }}>
                          s = (2/4 + 0.5/4) × 0.10 = 0.0625 ⇒ 6,250 rows
                        </span>
                      </div>
                      <div style={{ marginTop: '0.3rem' }}>
                        <strong>FK→PK Join</strong> (Foreign Key → Primary Key) <code>orders(6,250) ⋈ customers(20k, PK)</code>:
                        <br />
                        <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                          6,250 × 20,000 / max(20,000, 20,000) = 6,250 rows
                        </span>
                      </div>
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', padding: '0.65rem 0.85rem', borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Abstract Cost Model vs. PostgreSQL Unitless Weights
                    </div>
                    <MathFormula
                      tex="\text{Cost}_{\text{abs}} = \tau_{\text{seq}} N_{\text{seq}} + \tau_{\text{rand}} N_{\text{rand}} + \tau_{\text{cpu}} N_{\text{rows}} \;\xrightarrow{\div\,\tau_{\text{seq}}}\; \text{PG Cost}"
                      display
                    />
                    <div className="mono" style={{ fontSize: '0.73rem', padding: '0.4rem 0.55rem', background: 'var(--bg-code)', borderRadius: 'var(--radius-xs)', marginTop: '0.35rem', lineHeight: 1.48, overflowX: 'auto' }}>
                      <strong>PG Normalized (unitless, 1.0 = 1 seq 8 KiB page):</strong><br />
                      seq_page_cost=1.0 · random_page_cost=4.0 · cpu_tuple_cost=0.01<br />
                      <strong>Seq Scan:</strong> 1,250×1.0 + 100k×0.0125 = <strong>2,500.00</strong><br />
                      <strong>Index Scan:</strong> ~<strong>2,560</strong> (HDD 4.0) / <strong>~760</strong> (SSD 1.1)
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner">
                <span style={{ fontSize: '0.8rem' }}>
                  <strong>Abstract Physical Cost vs. <code>EXPLAIN</code> Units:</strong> The abstract cost model sums
                  real hardware work (<MathFormula tex="\tau_{\text{seq}}, \tau_{\text{rand}}, \tau_{\text{cpu}}" /> in
                  time/energy); PostgreSQL divides by <MathFormula tex="\tau_{\text{seq}}" /> so{' '}
                  <code>startup_cost..total_cost</code> are <strong>dimensionless</strong> ratios — never milliseconds!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hand-Trace Step 1 — Selectivity &amp; Join Cardinality:</strong> On <code>orders</code> (
                <MathFormula tex="100{,}000" /> rows, <MathFormula tex="1{,}250" /> heap pages), MCVs absorb{' '}
                <MathFormula tex="0.10 + 0.80 = 0.90" /> of the mass and <code>NULL = 0</code>, leaving{' '}
                <MathFormula tex="1 - 0.90 = 0.10" /> spread across <MathFormula tex="B = 4" /> equi-depth buckets (
                <MathFormula tex="2.5\%" /> each). For <code>amount &le; 150</code>, the first two buckets{' '}
                <code>[0..40)</code> and <code>[40..100)</code> lie strictly below 150 (<MathFormula tex="2/4" />), and
                150 sits halfway through <code>[100..200)</code> (<MathFormula tex="\frac{150-100}{200-100} = 0.5" /> of
                bucket 3). Multiplying by the non-MCV mass yields{' '}
                <MathFormula tex="s = (\frac{2}{4} + \frac{0.5}{4}) \times 0.10 = 0.625 \times 0.10 = 0.0625" />, or{' '}
                <MathFormula tex="100{,}000 \times 0.0625 = 6{,}250" /> rows. Joining those 6,250 rows with{' '}
                <code>customers</code> (<MathFormula tex="20{,}000" /> rows, primary key{' '}
                <MathFormula tex="\text{NDV} = 20{,}000" />) produces{' '}
                <MathFormula tex="\frac{6{,}250 \times 20{,}000}{\max(20{,}000,\, 20{,}000)} = 6{,}250" /> rows.
              </p>
              <p>
                <strong>Hand-Trace Step 2 — Unitless Cost Model Arithmetic:</strong> Notice how <code>EXPLAIN</code>{' '}
                prints <code>cost=startup..total</code>: streaming operators like <code>Seq Scan</code> start at{' '}
                <code>0.00</code>, while blocking operators like <code>Sort</code>/<code>Hash</code> include full child
                setup in <code>startup_cost</code> (crucial for <code>LIMIT 10</code>). PostgreSQL normalizes an abstract
                cost model <MathFormula tex="\tau_{\text{seq}} N_{\text{seq}} + \tau_{\text{rand}} N_{\text{rand}} + \tau_{\text{cpu}} N_{\text{rows}}" />{' '}
                by dividing by 1 sequential 8 KiB page read (<code>seq_page_cost = 1.0</code>,{' '}
                <code>random_page_cost = 4.0</code>, <code>cpu_tuple_cost = 0.01</code>,{' '}
                <code>cpu_operator_cost = 0.0025</code>):
              </p>
              <ul>
                <li>
                  <strong><code>Seq Scan</code>:</strong> <MathFormula tex="1{,}250 \times 1.0" /> (pages){' '}
                  <MathFormula tex="+ 100{,}000 \times (0.01 + 0.0025) = 1{,}250 + 1{,}250 = \mathbf{2{,}500.00}" />.
                </li>
                <li>
                  <strong><code>Index Scan</code> (~620 distinct random B+Tree + heap pages, 6,250 tuple checks):</strong>{' '}
                  CPU work is <MathFormula tex="6{,}250 \times 0.0125 \approx 78" />. On spinning HDDs (
                  <code>random_page_cost = 4.0</code>), <MathFormula tex="620 \times 4.0 + 78 \approx \mathbf{2{,}560}" />{' '}
                  (loses to <code>Seq Scan</code> at 2,500!). On NVMe SSDs (<code>random_page_cost = 1.1</code>),{' '}
                  <MathFormula tex="620 \times 1.1 + 78 \approx \mathbf{760}" /> (<code>Index Scan</code> wins by &gt;3×!).
                </li>
              </ul>
            </>
          ),
          terms: ['selectivity', 'cardinality estimation', 'cost model'],
        },
        {
          id: 'three-deadly-assumptions',
          title: 'The Three Deadly Optimizer Assumptions (Leis et al., 2015)',
          subtitle:
            'Classic query optimizers rely on three mathematical shortcuts that routinely shatter on real-world enterprise data.',
          tag: 'Failure Modes',
          fragments: 3,
          takeaway:
            'Leis et al. (PVLDB 2015) proved on real IMDb data that cardinality misestimation — especially attribute correlation — causes far worse plans than imprecise I/O cost constants.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Uniformity Assumption
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                      Assumes values inside a histogram bucket (or outside the MCV list) are spread evenly.
                    </p>
                    <div className="mono" style={{ fontSize: '0.75rem', padding: '0.4rem 0.55rem', background: 'var(--warn-soft)', borderRadius: 'var(--radius-xs)', color: 'var(--warn)' }}>
                      Tail skew / stale ANALYZE:<br />
                      Assumes 1/NDV even when 1 hot key holds 100,000 new rows!
                    </div>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Attribute Independence ★ (#1 Killer)
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                      Assumes predicates on different columns are statistically independent and multiplies their probabilities.
                    </p>
                    <div className="mono" style={{ fontSize: '0.75rem', padding: '0.4rem 0.55rem', background: 'var(--danger-soft)', borderRadius: 'var(--radius-xs)', color: 'var(--danger)' }}>
                      make=&apos;Honda&apos; (0.05) AND model=&apos;Civic&apos; (0.01)<br />
                      Est: 0.05 × 0.01 = 0.0005<br />
                      True: 0.01 (<strong>20×–100× underestimate!</strong>)
                    </div>
                  </div>
                </Fragment>

                <Fragment index={3} focusMode="highlight" style={{ minWidth: 0 }}>
                  <div className="panel-box" style={{ height: '100%', borderColor: 'var(--purple-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      3. Inclusion (Containment) Assumption
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0 0 0.45rem' }}>
                      Assumes every distinct join key in the smaller relation matches a key in the larger relation.
                    </p>
                    <div className="mono" style={{ fontSize: '0.75rem', padding: '0.4rem 0.55rem', background: 'var(--purple-soft)', borderRadius: 'var(--radius-xs)', color: 'var(--purple)' }}>
                      Disjoint / filtered joins:<br />
                      Archived EU users ⋈ Live US orders → predicts 50k rows, truth = 0!
                    </div>
                  </div>
                </Fragment>
              </div>

              <div className="lab-banner lab-banner--warn">
                <div style={{ fontSize: '0.82rem', lineHeight: 1.5 }}>
                  <strong>Landmark Benchmark — Leis et al. (PVLDB 2015), &ldquo;How Good Are Query Optimizers, Really?&rdquo;:</strong>{' '}
                  Tested PostgreSQL, HyPer, and commercial engines on the Join Order Benchmark (JOB) over real IMDb data.
                  Finding: <strong>every tested optimizer routinely underestimated multi-join cardinalities by 100×–10,000×</strong>,
                  causing risky Nested Loop plans to run 100× slower than Hash Joins. Feeding <em>true</em> cardinalities into even a simple cost model produced near-optimal plans!
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The classic <code>make = &apos;Honda&apos; AND model = &apos;Civic&apos;</code> example illustrates why
                single-column histograms fail on correlated real-world schemas. Every Civic is a Honda—there is a
                functional dependency <MathFormula tex="\text{model} \to \text{make}" />. Yet a planner with only
                1-D column histograms multiplies <MathFormula tex="s(\text{make}) \times s(\text{model})" />. Add a
                third correlated attribute like <code>city = &apos;San Francisco&apos; AND state = &apos;CA&apos; AND zip = &apos;94107&apos;</code> and
                the independence assumption underestimates cardinality by <strong>10,000×</strong>!
              </p>
              <p>
                <strong>How PostgreSQL solves correlation: Extended Multivariate Statistics.</strong>
              </p>
              <pre style={{ fontSize: '0.8rem', overflowX: 'auto' }}>
                {'CREATE STATISTICS orders_status_region_stats (dependencies, ndistinct, mcv)\n  ON status, region FROM orders;\nANALYZE orders;'}
              </pre>
              <p>
                PostgreSQL stores three optional multivariate summaries in <code>pg_statistic_ext_data</code>:
              </p>
              <ul>
                <li><strong><code>dependencies</code>:</strong> Degree of functional dependency <MathFormula tex="d(A \to B) \in [0,1]" />.</li>
                <li><strong><code>ndistinct</code>:</strong> Combined distinct count for <code>GROUP BY a, b</code> estimates.</li>
                <li><strong><code>mcv</code>:</strong> Multi-column Most Common Value combinations (e.g., exact frequency of <code>(&apos;OPEN&apos;, &apos;US&apos;)</code>!).</li>
              </ul>
              <Callout kind="research" title="Why Cost Model Accuracy Matters Less Than Cardinality">
                Leis et al. (PVLDB 2015) demonstrated that when given accurate row estimates, even a rudimentary
                in-memory cost model rarely picks a plan more than 1.5× slower than optimal. Conversely, when
                cardinality estimates are wrong by 100×+, no amount of tweaking <code>cpu_tuple_cost</code> can
                prevent Nested Loop disasters.
              </Callout>
            </>
          ),
          terms: [
            'uniformity assumption',
            'attribute independence assumption',
            'inclusion assumption',
            'extended multivariate statistics',
          ],
          references: [
            {
              label: 'How Good Are Query Optimizers, Really?',
              authors: 'Viktor Leis, Andrey Gubichev, Atanas Mirchev, Peter Boncz, Alfons Kemper, Thomas Neumann',
              venue: 'PVLDB (Vol. 9, No. 3)',
              year: 2015,
              note: 'Introduced the Join Order Benchmark (JOB) on real IMDb data; proved cardinality estimation dominates optimizer quality.',
            },
          ],
        },
        {
          id: 'query-optimizer-lab',
          title: 'Interactive Lab: Cardinality Misestimate & Plan Collapse',
          subtitle:
            'Inject correlated skew to watch a 100× underestimate trick the planner into a 28× runtime blowup — then fix it with CREATE STATISTICS.',
          tag: 'Interactive Lab',
          takeaway:
            'Because the optimizer is blind to cross-column correlation without CREATE STATISTICS, it emits the exact same Nested Loop plan — until multivariate MCV stats flip it to Hash Join.',
          visual: <QueryOptimizerLab />,
          notes: (
            <>
              <p>
                <strong>Recommended Lab Experiments:</strong>
              </p>
              <ol>
                <li>
                  Click <strong>1. Independent</strong>: Both predicates are independent on 10M rows (
                  <code>0.01 × 0.01 = 0.0001 ⇒ 1,000 rows</code>). The estimate is exact (1× error), so{' '}
                  <code>Index Scan</code> + <code>Nested Loop Join</code> finishes in <strong>52 ms</strong>.
                </li>
                <li>
                  Click <strong>2. 100× Blowup</strong>: Now 100,000 rows match <code>status=&apos;OPEN&apos; AND region=&apos;US&apos;</code> due to correlated skew,
                  but single-column stats still report <code>Est = 1,000</code>. Notice that the planner emits the{' '}
                  <strong>exact same plan</strong>! Runtime explodes from 52 ms to <strong>1,480 ms</strong> (~28× blowup!).
                </li>
                <li>
                  Toggle <strong>Index on orders(status) → OFF</strong> while still in Correlated Skew: even a Seq Scan
                  on <code>orders</code> still gets trapped in a 100,000-loop <code>Nested Loop Join</code> into{' '}
                  <code>customers_pkey</code> (1,610 ms)!
                </li>
                <li>
                  Click <strong>3. Fix w/ Stats</strong> (<code>CREATE STATISTICS ON</code>): The optimizer now reads the
                  joint selectivity (100,000 rows — smaller than 200,000 <code>customers</code>!), abandons Nested Loop,
                  builds a Hash Table on the 100k filtered <code>orders</code>, and probes with <code>customers</code> in{' '}
                  <strong>64 ms (23× faster!)</strong>.
                </li>
              </ol>
            </>
          ),
          terms: ['extended multivariate statistics', 'attribute independence assumption', 'cardinality estimation'],
        },
        {
          id: 'check-8-1-2',
          title: 'Retrieval Check: Diagnosing a Correlation Misestimate',
          subtitle: 'Apply selectivity math to a multi-column filter before deciding which knob to turn.',
          tag: 'Check 8.1.2',
          visual: (
            <CheckQuestion
              scenario="Table payments has 10,000,000 rows, 100 countries (uniform), 100 currencies (uniform). Every row with country = 'JP' ALWAYS has currency = 'JPY'. Query: WHERE country = 'JP' AND currency = 'JPY'."
              prompt="Without extended statistics, how many rows does the optimizer estimate vs. actual, and what is the minimal fix?"
              options={[
                {
                  id: 'a',
                  label: 'Estimates 1,000 rows vs. 100,000 actual (100× underestimate); fix with CREATE STATISTICS (dependencies, mcv) + ANALYZE',
                  detail: '10M × (1/100) × (1/100) = 1,000 estimated; true count is 10M × (1/100) = 100,000.',
                },
                {
                  id: 'b',
                  label: 'Estimates 100,000 rows vs. 1,000 actual (100× overestimate); fix by raising work_mem',
                  detail: 'Reverses the direction of the independence error.',
                },
                {
                  id: 'c',
                  label: 'Estimates 100,000 rows accurately because Equi-Depth histograms automatically detect cross-column correlations',
                  detail: '1-D histograms only track single columns independently.',
                },
                {
                  id: 'd',
                  label: 'Estimates 10,000 rows; fix by running REINDEX TABLE payments',
                  detail: 'Rebuilding B+Tree pages does not create multivariate statistics.',
                },
              ]}
              correctId="a"
              explanation="With only single-column histograms, the optimizer invokes the Attribute Independence Assumption: P(JP ∧ JPY) = P(JP) × P(JPY) = 0.01 × 0.01 = 0.0001 ⇒ 10,000,000 × 0.0001 = 1,000 estimated rows. Because country → currency is a 100% functional dependency, actual rows = 10,000,000 × 0.01 = 100,000 (100× underestimate!). Creating extended multivariate statistics (CREATE STATISTICS) and running ANALYZE captures the joint distribution directly."
            />
          ),
          notes: (
            <p>
              A common production misconception is trying to fix a slow multi-column query by raising{' '}
              <code>work_mem</code> or running <code>REINDEX</code>. Neither changes single-column statistics: 1-D
              Equi-Depth histograms only record marginal distributions, forcing the planner to multiply{' '}
              <MathFormula tex="P(\text{JP}) \times P(\text{JPY})" /> under the Attribute Independence Assumption.
              Remember also that <code>CREATE STATISTICS</code> only registers the definition in{' '}
              <code>pg_statistic_ext</code>—you <strong>must</strong> run <code>ANALYZE payments;</code> afterward to
              actually sample the table and populate <code>pg_statistic_ext_data</code>!
            </p>
          ),
        },
      ],
    },

    /* -------------------------
       Section 9.1.3 — Internals
       ------------------------- */
    {
      id: 'plan-enumeration-architectures',
      number: '9.1.3',
      title: 'Plan Enumeration: System R DP vs. Cascades vs. GEQO',
      depth: 'internals',
      summary:
        'How real query optimizers search trillions of join trees in milliseconds: Selinger bottom-up Dynamic Programming with Interesting Orders, Graefe top-down Cascades Memoization with branch-and-bound pruning, and PostgreSQL GEQO fallback.',
      prerequisites: [
        'Sections 9.1.1–9.1.2: Join search space, cardinality estimation, and cost models',
        'Chapter 8: Sort-Merge Join, Hash Join, Index Nested Loop, and External Sort',
      ],
      terms: [
        'plan enumeration',
        'System R optimizer',
        'dynamic programming (DP)',
        'principle of optimality',
        'interesting order',
        'Volcano / Cascades framework',
        'Memo table',
        'equivalence group',
        'branch-and-bound pruning',
        'physical enforcer',
        'GEQO (Genetic Query Optimizer)',
      ],
      slides: [
        {
          id: 'system-r-bottom-up-dp',
          title: 'System R Bottom-Up Dynamic Programming (DP) & Interesting Orders (Selinger 1979)',
          subtitle:
            'Instead of re-solving sub-joins across N! trees, bottom-up Dynamic Programming (DP) caches the best plan for every subset S of tables — plus one plan per Interesting Order.',
          tag: 'Bottom-Up DP',
          takeaway:
            'System R shrinks join search from factorial to O(N·2ᴺ) over left-deep trees — and retains slightly costlier sorted plans ("Interesting Orders") to avoid expensive downstream sorts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="System R Bottom-Up DP Trace: SELECT * FROM A JOIN B ON A.k=B.k JOIN C ON B.k=C.k ORDER BY A.k"
                columns={['DP Table Key (Subset, Order)', 'Best Plan & Cost', 'Transition']}
                steps={[
                  {
                    label: 'Level 1: Single Tables (|S|=1)',
                    summary:
                      'Compute cheapest unordered scan AND cheapest scan for each Interesting Order (sorted on join key k / ORDER BY k). Retain BOTH per table!',
                    state: {
                      '({A}, unordered)': 'SeqScan(A) — cost 10',
                      '({A}, sorted on k)': 'IndexScan(A.k) — cost 14 ★ (Interesting Order!)',
                      '({B}, unordered)': 'SeqScan(B) — cost 12',
                      '({B}, sorted on k)': 'IndexScan(B.k) — cost 16 ★',
                      '({C}, unordered)': 'SeqScan(C) — cost 8',
                      '({C}, sorted on k)': 'IndexScan(C.k) — cost 12 ★',
                      '({A,B}, ...)': '(not computed yet)',
                      '({A,B,C}, sorted on k)': '(not computed yet)',
                    },
                  },
                  {
                    label: 'Level 2: 2-Way Joins (|S|=2)',
                    summary:
                      'Join every 1-table DP entry with every remaining table. Unordered HashJoin(A,B) is cheapest unordered (35), while SortMergeJoin(A,B) reuses IndexScan orders with ZERO sort cost (38)!',
                    state: {
                      '({A}, unordered)': 'SeqScan(A) — cost 10',
                      '({A}, sorted on k)': 'IndexScan(A.k) — cost 14 ★ (Interesting Order!)',
                      '({B}, unordered)': 'SeqScan(B) — cost 12',
                      '({B}, sorted on k)': 'IndexScan(B.k) — cost 16 ★',
                      '({C}, unordered)': 'SeqScan(C) — cost 8',
                      '({C}, sorted on k)': 'IndexScan(C.k) — cost 12 ★',
                      '({A,B}, unordered)': 'HashJoin(Seq(A), Seq(B)) — cost 35',
                      '({A,B}, sorted on k)': 'SortMerge(Idx(A), Idx(B)) — cost 38 ★ (no sort!)',
                    },
                  },
                  {
                    label: 'Level 3: Final 3-Way Join + ORDER BY',
                    summary:
                      'Joining C with unordered HashJoin(A,B) requires an expensive final Sort (+40 ⇒ cost 90). Reusing SortMerge(A,B) + IndexScan(C.k) needs ZERO final sort (cost 62) — WINNER!',
                    status: 'ok',
                    state: {
                      '({A}, unordered)': 'SeqScan(A) — cost 10',
                      '({A}, sorted on k)': 'IndexScan(A.k) — cost 14 ★ (Interesting Order!)',
                      '({B}, unordered)': 'SeqScan(B) — cost 12',
                      '({B}, sorted on k)': 'IndexScan(B.k) — cost 16 ★',
                      '({C}, unordered)': 'SeqScan(C) — cost 8',
                      '({C}, sorted on k)': 'IndexScan(C.k) — cost 12 ★',
                      '({A,B}, unordered)': 'HashJoin(Seq(A), Seq(B)) — cost 35',
                      '({A,B}, sorted on k)': 'SortMerge(Idx(A), Idx(B)) — cost 38 ★ (no sort!)',
                      '({A,B,C} via Hash + Sort)': 'Sort(HashJoin(HashJoin(A,B), C)) — cost 90 (pruned)',
                      '({A,B,C}, sorted on k)': 'SortMerge(SortMerge(A,B), Idx(C)) — cost 62 ★ WINNER!',
                    },
                  },
                ]}
              />
              <div className="lab-banner">
                <span style={{ fontSize: '0.81rem' }}>
                  <strong>Principle of Optimality:</strong> An optimal plan for <code>{'{A, B, C}'}</code> must be built from optimal sub-plans for its subsets—so DP keys entries by <code>(Subset, Interesting Order)</code> so keeping sorted sub-plans never breaks optimality!
                </span>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Patricia Selinger et al. invented modern cost-based query optimization in IBM&apos;s{' '}
                <strong>System R (SIGMOD 1979)</strong>. Two brilliant insights made it practical on 1970s
                hardware and keep it alive in <strong>PostgreSQL, IBM DB2, and MySQL</strong> today:
              </p>
              <ol>
                <li>
                  <strong>Bottom-Up Dynamic Programming over Subsets:</strong> An optimal plan for a 4-table
                  join <code>{'{A, B, C, D}'}</code> must be built from optimal sub-plans for smaller subsets (the{' '}
                  <em>Principle of Optimality</em>). Caching the best plan per subset <MathFormula tex="S" /> avoids
                  redundant work across overlapping join permutations.
                </li>
                <li>
                  <strong>Interesting Orders:</strong> Strictly keeping only the single cheapest plan per subset
                  would <em>violate</em> the Principle of Optimality whenever a downstream <code>Sort-Merge Join</code>,{' '}
                  <code>GROUP BY</code>, <code>DISTINCT</code>, or <code>ORDER BY</code> benefits from sorted input!
                  Therefore, the DP table is keyed by <code>(Subset S, Physical Sort Order)</code> (called{' '}
                  <code>pathkeys</code> in PostgreSQL).
                </li>
              </ol>
              <Callout kind="production" title="System R Left-Deep Restriction vs. PostgreSQL Today">
                Original System R restricted search to <strong>left-deep trees</strong> (right child is always a base
                table) so intermediate results could pipeline without materializing right subtrees, and avoided
                Cartesian products unless required. Modern PostgreSQL&apos;s bottom-up DP actually supports{' '}
                <strong>bushy plans</strong> too (joining arbitrary disjoint subsets <MathFormula tex="S_1 \cup S_2" />),
                which matters when joining two small filtered star-schema subtrees before a huge fact table.
              </Callout>
            </>
          ),
          terms: ['System R optimizer', 'dynamic programming (DP)', 'principle of optimality', 'interesting order'],
          references: [
            {
              label: 'Access Path Selection in a Relational Database Management System',
              authors: 'P. Griffiths Selinger, M. M. Astrahan, D. D. Chamberlin, R. A. Lorie, T. G. Price',
              venue: 'ACM SIGMOD',
              year: 1979,
              note: 'Foundational paper introducing cost-based optimization, selectivity histograms, bottom-up DP, and Interesting Orders.',
            },
          ],
        },
        {
          id: 'cascades-top-down-memo',
          title: 'Volcano & Cascades Top-Down Memoization (Graefe 1995)',
          subtitle:
            'Instead of hardcoding join-enumeration loops in C, Cascades models every rewrite and physical algorithm as modular rules over a shared Memo table.',
          tag: 'Top-Down Memo',
          fragments: 2,
          takeaway:
            'Cascades unifies logical rewrites and physical optimization in one extensible top-down framework — using branch-and-bound pruning to skip doomed subtrees.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CascadesMemoSvg />
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Top-Down Beats Hardcoded Pipelines
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                      In System R, logical rewrites happen in a separate phase <em>before</em> cost-based join
                      search—so you cannot easily cost whether pushing a <code>GROUP BY</code> below a join is
                      actually cheaper. Cascades applies <strong>both</strong> logical transformations and physical
                      implementations inside the same cost-driven Memo!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.65rem 0.85rem', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Branch-and-Bound Pruning
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                      When optimizing Group <code>G5</code>, once Cascades finds a valid physical plan costing{' '}
                      <code>142</code>, it passes <code>upper_bound = 142</code> down to sibling search tasks. The
                      instant any alternative operator&apos;s partial cost hits <code>≥ 142</code>, Cascades{' '}
                      <strong>prunes</strong> its entire subtree immediately!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="lab-banner">
                  <span style={{ fontSize: '0.82rem' }}>
                    <strong>Physical Properties Beyond Sort Order:</strong> Cascades generalizes Interesting Orders into arbitrary <em>required physical properties</em>—such as hash partitioning across cluster nodes (<code>HashDist(cust_id)</code> in distributed SQL engines like CockroachDB, Ch. 10), satisfied automatically by injecting network Shuffle/Exchange <strong>Enforcers</strong>.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Developed by Goetz Graefe (evolving from Exodus → Volcano → <strong>Cascades, 1995</strong>),
                top-down memoized optimization is the canonical architecture behind <strong>Microsoft SQL Server</strong>,{' '}
                <strong>CockroachDB</strong>, <strong>Greenplum Orca</strong>, and <strong>Apache Calcite</strong>{' '}
                (with engines like <strong>TiDB</strong> combining a Volcano/Cascades-inspired physical search pass
                with separate heuristic logical rules).
              </p>
              <p>
                The central data structure is the <strong>Memo</strong>: a compact forest of{' '}
                <em>Equivalence Groups</em> (analogous to DP states in System R). Each group represents a logical
                sub-query and holds pointers to equivalent logical expressions and physical operators whose inputs
                point to child group IDs rather than duplicated trees—storing exponentially many plans in compact
                memory.
              </p>
              <Callout kind="invariant" title="Extensibility Trade-off">
                Cascades makes adding a new operator (e.g., a distributed Broadcast Join or partial aggregation
                pushdown) a clean, isolated rule. The engineering challenge is <em>rule ordering and duplicate
                derivation</em>: naive commutativity + associativity rules can generate the same expression many
                times unless guarded by rule-firing bitmasks.
              </Callout>
            </>
          ),
          terms: ['Volcano / Cascades framework', 'Memo table', 'equivalence group', 'branch-and-bound pruning', 'physical enforcer'],
          references: [
            {
              label: 'The Cascades Framework for Query Optimization',
              authors: 'Goetz Graefe',
              venue: 'IEEE Data Engineering Bulletin (Vol. 18, No. 3)',
              year: 1995,
              note: 'Canonical specification of top-down rule-based Memo optimization and branch-and-bound search.',
            },
          ],
        },
        {
          id: 'dp-vs-cascades-vs-geqo',
          title: 'Comparing Plan Enumerators & Scaling Past 12 Tables (GEQO)',
          subtitle:
            'Exact DP hits an exponential wall around 12–15 tables — production engines fall back to genetic or greedy heuristics.',
          tag: 'Architecture Trade-offs',
          fragments: 2,
          takeaway:
            'PostgreSQL runs exact bottom-up DP up to geqo_threshold (12 tables), then switches to Genetic Query Optimization (GEQO) — trading exhaustiveness for bounded planning time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
              <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '0.32rem 0.5rem' }}>Dimension</th>
                    <th style={{ padding: '0.32rem 0.5rem' }}>System R Bottom-Up DP</th>
                    <th style={{ padding: '0.32rem 0.5rem' }}>Volcano / Cascades Top-Down</th>
                    <th style={{ padding: '0.32rem 0.5rem' }}>Genetic / Greedy (GEQO)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 650, padding: '0.3rem 0.5rem' }}>Search Direction</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Bottom-up (base tables → root)</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Top-down (root goal → Memo groups)</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Randomized / evolutionary population</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 650, padding: '0.3rem 0.5rem' }}>Complexity</td>
                    <td className="mono" style={{ padding: '0.3rem 0.5rem' }}>
                      O(N·2ᴺ) left-deep · O(3ᴺ) bushy
                    </td>
                    <td className="mono" style={{ padding: '0.3rem 0.5rem' }}>Exponential; pruned by Branch-and-Bound</td>
                    <td className="mono" style={{ padding: '0.3rem 0.5rem' }}>Polynomial (fixed generations)</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 650, padding: '0.3rem 0.5rem' }}>Logical + Physical</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Two separate phases</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Unified in one Memo rule engine</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Join-ordering phase only</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 650, padding: '0.3rem 0.5rem' }}>Ordering / Dist.</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Interesting Orders (<code>pathkeys</code>)</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>General Properties + Enforcers</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>Cost fitness function per chromosome</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 650, padding: '0.3rem 0.5rem' }}>Production Engines</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>PostgreSQL (≤11 tbls), DB2, DuckDB*</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>SQL Server, CockroachDB, Orca, Calcite</td>
                    <td style={{ padding: '0.3rem 0.5rem' }}>PostgreSQL <code>GEQO</code> (≥12 tbls)</td>
                  </tr>
                </tbody>
              </table>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem', borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)', marginBottom: '0.25rem' }}>
                      PostgreSQL GEQO Caveat (geqo_threshold = 12)
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.42 }}>
                      At ≥12 relations, PostgreSQL treats join order as a Traveling Salesman Problem via a genetic
                      heuristic. Since PG 9.0, default <code>geqo_seed = 0.0</code> seeds a deterministic{' '}
                      <strong>PRNG (pseudorandom number generator)</strong> per query—so identical queries/stats
                      repeat, yet minor <code>ANALYZE</code> or SQL changes can still flip plans without guaranteeing
                      the global optimum!
                    </p>
                  </div>
                  <div className="panel-box" style={{ padding: '0.52rem 0.75rem', borderColor: 'var(--teal-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', marginBottom: '0.25rem' }}>
                      Graph-Aware DP (DPccp) &amp; Collapse Limits
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.42 }}>
                      On sparse join graphs (chains/stars, not cliques), <strong>DPccp (DP over Connected Subgraph
                      Complement Pairs)</strong> (Moerkotte &amp; Neumann, 2006) enumerates only connected pairs—handling
                      20+ tables exactly in milliseconds! In PostgreSQL, <code>join_collapse_limit</code> (default 8)
                      also caps explicit <code>JOIN</code> reordering.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner" style={{ padding: '0.45rem 0.75rem' }}>
                  <span style={{ fontSize: '0.8rem' }}>
                    <strong>Production Rule:</strong> If an <strong>ORM (Object-Relational Mapper)</strong>-generated 13-table report query flips from 50 ms to 45 s after a minor <code>ANALYZE</code> or SQL edit, raise <code>geqo_threshold</code> / <code>join_collapse_limit</code> (or tune <code>geqo_seed</code>) to escape a bad heuristic plan!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Deriving the Exact <MathFormula tex="O(3^N)" /> Bushy DP Bound &amp; Ibaraki–Kameda (1984):</strong>{' '}
                Why does bottom-up DP take <MathFormula tex="O(N \cdot 2^N)" /> for left-deep trees vs.{' '}
                <MathFormula tex="O(3^N)" /> for arbitrary bushy trees?
              </p>
              <ul>
                <li>
                  <strong>Left-Deep DP (<MathFormula tex="O(N \cdot 2^N)" />):</strong> Each subset <MathFormula tex="S" />{' '}
                  of size <MathFormula tex="k" /> splits only as <MathFormula tex="(S \setminus \{t\}) \bowtie \{t\}" />,
                  giving <MathFormula tex="\sum_{k=2}^N \binom{N}{k} k = N(2^{N-1}-1) = O(N \cdot 2^N)" /> checks.
                </li>
                <li>
                  <strong>Bushy DP (<MathFormula tex="O(3^N)" />):</strong> Each subset <MathFormula tex="S" /> of size{' '}
                  <MathFormula tex="k" /> splits into <em>any</em> nonempty proper subset{' '}
                  <MathFormula tex="S_1 \subset S" /> paired with <MathFormula tex="S_2 = S \setminus S_1" /> (
                  <MathFormula tex="2^k - 2" /> choices). By the Binomial Theorem, total pairs examined is{' '}
                  <MathFormula tex="\sum_{k=2}^N \binom{N}{k}(2^k - 2) = (1 + 2)^N - 2 \cdot 2^N + 1 = O(3^N)" />!
                </li>
                <li>
                  <strong>Ibaraki &amp; Kameda (ACM TODS 1984):</strong> Proved that finding the optimal join order
                  (even restricted to left-deep trees without cross products under standard nested-loop/merge cost models)
                  is <strong>NP-hard</strong> in general — explaining why exponential DP (or sparse graph pruning) is
                  unavoidable unless query graphs are acyclic with special cost structures!
                </li>
              </ul>
              <p>
                Why does PostgreSQL default <code>geqo_threshold = 12</code>? Because at{' '}
                <MathFormula tex="N = 12" />, <MathFormula tex="2^{12} = 4{,}096" /> subsets (and{' '}
                <MathFormula tex="3^{12} \approx 531{,}441" /> bushy splits); at <MathFormula tex="N = 20" />,{' '}
                <MathFormula tex="3^{20} \approx 3.48 \times 10^9" />, which would exhaust CPU and RAM during planning.
                Note that <code>geqo</code> only triggers when a single query block has ≥12 joinable relations (after
                flattening subqueries up to <code>from_collapse_limit = 8</code>).
              </p>
              <p>
                Since PostgreSQL 9.0, <code>geqo_set_seed(root, Geqo_seed)</code> resets GEQO&apos;s PRNG before
                every query using <code>geqo_seed</code> (default <code>0.0</code>, a fixed deterministic seed,
                rather than wall-clock entropy). Because GEQO is a non-exhaustive heuristic, identical SQL and
                statistics produce the same plan, but shifting table list order or tiny row-count changes can jump
                to a radically worse local minimum; raising <code>geqo_threshold</code> (e.g., to 16 on sparse schemas)
                or testing alternate <code>geqo_seed</code> values restores control.
              </p>
              <p>
                *DuckDB and HyPer use <strong>DPccp</strong> (Dynamic Programming over Connected Subgraph
                Complement Pairs) for join ordering—still bottom-up DP, but exploiting the fact that real SQL join
                graphs are sparse (star/snowflake/chain) rather than complete cliques, so far fewer valid connected
                subsets exist.
              </p>
              <Callout kind="pitfall" title="Silent Plan Lock-In From join_collapse_limit = 8">
                If you write an explicit <code>A JOIN B JOIN C ...</code> chain of 10 tables in PostgreSQL,{' '}
                <code>join_collapse_limit = 8</code> stops flattening after 8 tables and treats the rest in
                <em>written textual order</em>! A carelessly ordered SQL <code>JOIN</code> list past 8 tables can
                accidentally force a catastrophic join order without ever triggering GEQO.
              </Callout>
            </>
          ),
          terms: ['plan enumeration', 'GEQO (Genetic Query Optimizer)', 'System R optimizer', 'Volcano / Cascades framework', 'Ibaraki-Kameda NP-hardness'],
          references: [
            {
              label: 'On the Optimal Nesting Order for Computing N-Relational Joins',
              authors: 'Toshihide Ibaraki, Tiko Kameda',
              venue: 'ACM Transactions on Database Systems (TODS)',
              year: 1984,
              note: 'Proved NP-hardness of optimal join ordering under standard DBMS cost functions.',
            },
            {
              label: 'Analysis of Two Existing and One New Dynamic Programming Algorithm for the Generation of Optimal Bushy Join Trees without Cross Products',
              authors: 'Guido Moerkotte, Thomas Neumann',
              venue: 'VLDB',
              year: 2006,
              note: 'Introduced DPccp, enumerating only connected subgraph complement pairs on sparse join graphs.',
            },
          ],
        },
        {
          id: 'check-8-1-3',
          title: 'Retrieval Check: System R Dynamic Programming',
          subtitle: 'Verify the subtle edge case that separates textbook DP from a working SQL optimizer.',
          tag: 'Check 8.1.3',
          visual: (
            <CheckQuestion
              scenario="Query: SELECT * FROM A JOIN B ON A.k = B.k ORDER BY A.k. For subset {A}, SeqScan(A) has cost 10 (unordered) and IndexScan(A.k) has cost 14 (sorted on k)."
              prompt="Why MUST System R's bottom-up DP keep IndexScan(A.k) (cost 14) in the DP table instead of pruning it in favor of SeqScan(A) (cost 10)?"
              options={[
                {
                  id: 'a',
                  label: 'Because A.k is an Interesting Order — paying +4 now can eliminate a far costlier Sort for Sort-Merge Join or ORDER BY later',
                  detail: 'Keeping one best plan per (subset, interesting order) preserves the Principle of Optimality.',
                },
                {
                  id: 'b',
                  label: 'Because System R forbids SeqScan on any table that has a B+Tree index',
                  detail: 'Cost-based optimizers freely choose SeqScan whenever it is cheaper.',
                },
                {
                  id: 'c',
                  label: 'Because bottom-up DP cannot prune any plans until the final root node is constructed',
                  detail: 'Pruning dominated plans per (subset, order) is the entire reason DP beats brute force.',
                },
                {
                  id: 'd',
                  label: 'Because IndexScan(A.k) is required to satisfy Cascades branch-and-bound pruning',
                  detail: 'Branch-and-bound is a top-down Cascades technique, not why System R retains sorted subplans.',
                },
              ]}
              correctId="a"
              explanation="If System R pruned IndexScan(A.k) simply because 14 > 10, it would violate the Principle of Optimality: the globally optimal plan might use IndexScan(A.k) to feed a zero-sort Sort-Merge Join and satisfy ORDER BY A.k directly, avoiding a 40-unit external sort! Keying the DP table by (Subset, Interesting Order) keeps both the cheapest unordered plan and the cheapest plan for each useful sort order."
            />
          ),
          notes: (
            <p>
              A frequent misconception about Dynamic Programming in query optimization is assuming each subset{' '}
              <code>S</code> keeps only a single cheapest plan—which seems natural until you notice it breaks the
              Principle of Optimality whenever a downstream <code>Sort-Merge Join</code> or <code>ORDER BY</code> can
              reuse pre-sorted rows. Retaining <code>IndexScan(A.k)</code> (cost 14) alongside{' '}
              <code>SeqScan(A)</code> (cost 10) is not &ldquo;skipping pruning&rdquo; (option C) or Cascades
              branch-and-bound (option D): it simply expands the DP key from <code>Subset</code> to{' '}
              <code>(Subset, Interesting Order)</code>. In PostgreSQL&apos;s{' '}
              <code>src/backend/optimizer/path/pathkeys.c</code>, Interesting Orders are tracked as{' '}
              <code>PathKey</code> lists, and <code>add_path()</code> only discards a candidate path if another path
              dominates it across startup cost, total cost, pathkeys, and parameterization.
            </p>
          ),
        },
      ],
    },
  ],
};
