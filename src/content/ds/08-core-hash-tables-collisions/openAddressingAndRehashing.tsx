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
import { HashCollisionProbingLab } from './labs/HashCollisionProbingLab';

function LinearProbingClusteringSvg() {
  const slots = [
    { idx: 0, key: '', home: '', cls: 'empty' },
    { idx: 1, key: '', home: '', cls: 'empty' },
    { idx: 2, key: '13', home: 'h₁=2', cls: 'cluster' },
    { idx: 3, key: '25', home: 'h₁=3', cls: 'cluster' },
    { idx: 4, key: '4', home: 'h₁=4', cls: 'cluster' },
    { idx: 5, key: '16', home: 'h₁=5', cls: 'cluster' },
    { idx: 6, key: '24', home: 'h₁=2→6', cls: 'new' },
    { idx: 7, key: '', home: '', cls: 'empty' },
    { idx: 8, key: '', home: '', cls: 'empty' },
    { idx: 9, key: '20', home: 'h₁=9', cls: 'ok' },
    { idx: 10, key: '', home: '', cls: 'empty' },
  ];

  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Linear Probing array of 11 slots showing a contiguous primary cluster from slot 2 to slot 6 inside a single 64-byte CPU cache line"
    >
      <defs>
        <marker id="ds8-lp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Open Addressing with Linear Probing (m = 11): Contiguous Array vs. Primary Clustering
      </text>
      <text x="28" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Probe h(k, i) = (h₁(k) + i) mod m · Sequential slots share one 64 B CPU cache line
      </text>

      {/* Cache line bracket spanning slots 0..7 */}
      <rect x="34" y="60" width="564" height="106" rx="8" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="5 3" />
      <text x="42" y="75" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        64 B Cache Line (8 × 8-byte slots fit together → zero pointer chasing!)
      </text>

      {slots.map((s, i) => {
        const x = 42 + i * 69;
        const fill =
          s.cls === 'cluster'
            ? 'var(--warn-soft)'
            : s.cls === 'new'
            ? 'var(--danger-soft)'
            : s.cls === 'ok'
            ? 'var(--ok-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          s.cls === 'cluster'
            ? 'var(--warn)'
            : s.cls === 'new'
            ? 'var(--danger)'
            : s.cls === 'ok'
            ? 'var(--ok)'
            : 'var(--border)';

        return (
          <g key={`lp-${s.idx}`}>
            <text x={x + 31} y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              [{s.idx}]
            </text>
            <rect x={x} y="102" width="62" height="52" rx="6" fill={fill} stroke={stroke} strokeWidth={s.cls === 'empty' ? '1' : '1.7'} />
            <text
              x={x + 31}
              y="124"
              textAnchor="middle"
              fontSize={s.key ? '12' : '9.2'}
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={s.cls === 'empty' ? 'var(--text-faint)' : 'var(--text)'}
            >
              {s.key ? `k=${s.key}` : 'EMPTY'}
            </text>
            <text x={x + 31} y="142" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {s.home || 'free'}
            </text>
          </g>
        );
      })}

      {/* Cluster bracket below */}
      <line x1="180" y1="176" x2="518" y2="176" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#ds8-lp-arr)" />
      <text x="349" y="194" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Cluster [2..6] of length L = 5 absorbs any key hashing to slots 2, 3, 4, 5, or 6 (5/11 = 45.5% of inserts!)
      </text>
    </svg>
  );
}

function TombstoneContaminationSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing naive EMPTY deletion causing a false miss, DELETED tombstone restoring lookup, and tombstone contamination degrading a table under delete-insert churn"
    >
      <defs>
        <marker id="ds8-tomb-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="ds8-tomb-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Top row: Naive EMPTY bug */}
      <rect x="12" y="10" width="400" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Naive Delete (Write EMPTY) → False Miss!
      </text>
      <text x="26" y="48" fontSize="9.4" fill="var(--text-muted)">
        delete(17) clears slot 2 to EMPTY; lookup(25) halts too early
      </text>

      {[
        { idx: 1, lbl: 'k=9', kind: 'full' },
        { idx: 2, lbl: 'EMPTY!', kind: 'err' },
        { idx: 3, lbl: 'k=25', kind: 'orphaned' },
        { idx: 4, lbl: 'EMPTY', kind: 'empty' },
      ].map((c, i) => {
        const x = 32 + i * 92;
        return (
          <g key={`naive-${c.idx}`}>
            <text x={x + 40} y="76" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              [{c.idx}]
            </text>
            <rect
              x={x}
              y="82"
              width="80"
              height="44"
              rx="6"
              fill={c.kind === 'err' ? 'var(--danger-soft)' : c.kind === 'orphaned' ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={c.kind === 'err' ? 'var(--danger)' : c.kind === 'orphaned' ? 'var(--warn)' : 'var(--border-strong)'}
              strokeWidth={c.kind === 'err' ? '1.8' : '1.2'}
            />
            <text x={x + 40} y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.lbl}
            </text>
          </g>
        );
      })}
      <path d="M 72 132 L 72 146 L 164 146 L 164 132" fill="none" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#ds8-tomb-err)" />
      <text x="212" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        lookup(25) checks [1], sees EMPTY at [2] → misses k=25!
      </text>
      <text x="212" y="186" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        k=25 at slot 3 becomes permanently unreachable
      </text>

      {/* Right: Tombstone Fix + Load-Factor Rot */}
      <rect x="428" y="10" width="400" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="442" y="32" fontSize="11.4" fontWeight="700" fill="var(--warn)">
        B. Tombstone (DEL) Fixes Correctness — Until Rot
      </text>
      <text x="442" y="48" fontSize="9.4" fill="var(--text-muted)">
        Under churn, DEL fills empty slots: n_live = 25%, n_live+DEL = 100%!
      </text>

      {[
        { idx: 1, lbl: 'k=9', kind: 'full' },
        { idx: 2, lbl: 'DEL', kind: 'del' },
        { idx: 3, lbl: 'DEL', kind: 'del' },
        { idx: 4, lbl: 'k=25', kind: 'ok' },
      ].map((c, i) => {
        const x = 448 + i * 92;
        return (
          <g key={`tomb-${c.idx}`}>
            <text x={x + 40} y="76" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              [{c.idx}]
            </text>
            <rect
              x={x}
              y="82"
              width="80"
              height="44"
              rx="6"
              fill={c.kind === 'del' ? 'var(--danger-soft)' : c.kind === 'ok' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={c.kind === 'del' ? 'var(--danger)' : c.kind === 'ok' ? 'var(--ok)' : 'var(--border-strong)'}
              strokeWidth={c.kind === 'ok' ? '1.8' : '1.2'}
            />
            <text x={x + 40} y="109" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {c.lbl}
            </text>
          </g>
        );
      })}
      <path d="M 488 132 L 488 146 L 764 146 L 764 132" fill="none" stroke="var(--ok)" strokeWidth="1.7" markerEnd="url(#ds8-tomb-ok)" />
      <text x="628" y="168" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Effective load = (n_live + n_tomb) / m → O(m) misses!
      </text>
      <text x="628" y="186" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Rehash in-place (or use Backward-Shift) to purge tombstones
      </text>
    </svg>
  );
}

const OPEN_ADDRESSING_CODE = `#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>

enum SlotState { SLOT_EMPTY = 0, SLOT_OCCUPIED = 1, SLOT_DELETED = 2 };

typedef struct {
    uint64_t key;
    uint64_t val;
    uint8_t  state;
} Slot;

/* Double Hashing lookup: m is prime (or power-of-2 with odd h2) */
int64_t oa_double_find(const Slot *tbl, size_t m, uint64_t key, uint64_t h1, uint64_t h2) {
    size_t idx = (size_t)(h1 % m);
    size_t step = (size_t)(1 + (h2 % (m - 1)));   /* coprime to prime m */
    for (size_t probe = 0; probe < m; ++probe) {
        if (tbl[idx].state == SLOT_EMPTY) {
            return -1;                            /* Never reached past EMPTY: absent */
        }
        if (tbl[idx].state == SLOT_OCCUPIED && tbl[idx].key == key) {
            return (int64_t)idx;                  /* Exact hit */
        }
        /* Continue past SLOT_DELETED tombstones and colliding keys */
        idx = (idx + step) % m;
    }
    return -1;
}

/* Safe insert with tombstones: remember first DEL, keep probing until EMPTY! */
bool oa_double_insert(Slot *tbl, size_t m, uint64_t key, uint64_t val, uint64_t h1, uint64_t h2) {
    size_t idx = (size_t)(h1 % m);
    size_t step = (size_t)(1 + (h2 % (m - 1)));
    int64_t first_del = -1;
    for (size_t probe = 0; probe < m; ++probe) {
        if (tbl[idx].state == SLOT_EMPTY) {
            size_t dst = (first_del >= 0) ? (size_t)first_del : idx;
            tbl[dst] = (Slot){ .key = key, .val = val, .state = SLOT_OCCUPIED };
            return true;
        }
        if (tbl[idx].state == SLOT_OCCUPIED && tbl[idx].key == key) {
            tbl[idx].val = val;                   /* Update existing key: NO duplicate! */
            return false;
        }
        if (tbl[idx].state == SLOT_DELETED && first_del < 0) {
            first_del = (int64_t)idx;             /* Save first tombstone, keep scanning */
        }
        idx = (idx + step) % m;
    }
    return false;
}`;

export const openAddressingAndRehashingTopic: Topic = {
  id: 'open-addressing-and-rehashing',
  number: '3.2',
  title: 'Open Addressing, Tombstones & Amortized Dynamic Resizing',
  summary:
    'Inline probe sequences (Linear, Quadratic, Double Hashing), clustering curves, Tombstone vs. Backward-Shift deletion invariants, potential-function amortized rehashing with shrink hysteresis, 2024–2026 production engines, and the interactive Probing Lab.',
  status: 'ready',
  sections: [
    {
      id: 'open-addressing-probing-schemes',
      number: '3.2.1',
      title: 'Open Addressing: Linear, Quadratic & Double Hashing',
      depth: 'mechanism',
      summary:
        'Contiguous array probing with α ≤ 1, Linear Probing spatial locality vs. Primary Clustering, Quadratic half-table/triangular coverage, and Double Hashing coprime strides.',
      prerequisites: ['Section 3.1.1 (Load Factor)', 'Section 3.1.3 (Cache Misses in Chaining)'],
      terms: [
        'Open Addressing',
        'Linear Probing',
        'Primary Clustering',
        'Quadratic Probing',
        'Secondary Clustering',
        'Double Hashing',
      ],
      slides: [
        {
          id: 'linear-probing-and-primary-clustering',
          title: 'Open Addressing & Linear Probing: Cache Locality vs. Primary Clustering',
          subtitle:
            'Packing all keys into a flat m-slot array (α ≤ 1) wins L1 cache hits—until clusters grow quadratically near α ≥ 0.75',
          tag: 'Mechanism · Linear Probing',
          fragments: 2,
          takeaway:
            'Linear Probing checks consecutive slots inside the same 64-byte cache line, but suffers Primary Clustering: runs of length L absorb new keys with probability (L+1)/m, driving miss probes to ½(1 + 1/(1−α)²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <LinearProbingClusteringSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Why Linear Probing Beats Chaining at Low α
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because slots sit contiguously in <strong>Random Access Memory (RAM)</strong>, probing{' '}
                      <code>i = 0, 1, 2, 3</code> hits the <strong>exact same 64-byte cache line</strong> in the{' '}
                      <strong>Level 1 (L1) CPU Cache</strong> (~1 ns), with zero <code>malloc</code> headers and zero
                      pointer chasing!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Primary Clustering (Knuth 1963 Bounds)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Expected hit probes <MathFormula tex="\approx \frac{1}{2}\left(1 + \frac{1}{1-\alpha}\right)" />,
                      but unsuccessful misses blow up as{' '}
                      <MathFormula tex="\approx \frac{1}{2}\left(1 + \frac{1}{(1-\alpha)^2}\right)" />. At{' '}
                      <MathFormula tex="\alpha = 0.90" />, a miss averages <strong>50.5 probes</strong> (crossing 6+
                      cache lines!), and merging two adjacent runs creates one super-cluster!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the dashed 64-byte cache-line frame in the diagram above. Because Open Addressing places every
                key-value slot back-to-back in one flat array, stepping through slots <code>2, 3, 4, 5, 6</code> touches
                memory that the CPU already pulled into L1 cache on the first probe. At low load factors, that spatial
                locality beats pointer-chasing Separate Chaining decisively.
              </p>
              <p>
                The danger is the rich-get-richer feedback loop Knuth famously analyzed in 1963. A contiguous run of
                length <MathFormula tex="L" /> captures any new key hashing into any of its <MathFormula tex="L" />{' '}
                slots, plus the slot immediately before it if that merges two runs—extending the cluster with probability{' '}
                <MathFormula tex="(L + 1)/m" />. Miss probes climb sharply as{' '}
                <MathFormula tex="\frac{1}{2}(1 + 1/(1-\alpha)^2)" />, jumping past 50 probes at{' '}
                <MathFormula tex="\alpha = 0.90" />.
              </p>
              <p>
                Because of that cliff, classic Linear Probing usually caps <MathFormula tex="\alpha_{\max}" /> near{' '}
                <code>0.50–0.65</code>. Modern engines push higher load factors safely using two upgrades explored in
                Chapter 4: <strong>Robin Hood hashing</strong> swaps displaced entries with closer-to-home keys to keep
                maximum probe distance tiny, while <strong>SwissTable</strong> stores 1-byte metadata fingerprints per
                slot so SIMD instructions check 16 slots in a single cycle.
              </p>
            </>
          ),
          terms: ['Open Addressing', 'Linear Probing', 'Primary Clustering'],
          references: [
            {
              label: 'Notes on "Open" Addressing (1963 Technical Report) & TAOCP Vol. 3',
              authors: 'Donald E. Knuth',
              venue: 'Addison-Wesley / Stanford Report',
              year: 1963,
              note: 'First rigorous derivation of Linear Probing expected hit and miss probe counts.',
            },
          ],
        },
        {
          id: 'quadratic-probing-and-double-hashing',
          title: 'Quadratic Probing & Double Hashing: Breaking Probe Clustering',
          subtitle:
            'From Secondary Clustering and half-table prime guarantees to full-permutation Double Hashing',
          tag: 'Mechanism · Probe Schedules',
          fragments: 2,
          takeaway:
            'Quadratic Probing eliminates primary clustering but suffers Secondary Clustering and requires careful parameters; Double Hashing gives m² probe sequences and keeps misses near 1/(1−α).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Expected Unsuccessful (Miss) Probes: Linear Probing vs. Double Hashing"
                defaultScale="linear"
                allowScaleToggle={true}
                items={[
                  {
                    label: 'Linear Probing (α = 0.50)',
                    sublabel: '0.5 × (1 + 1 / 0.5²)',
                    value: 2.5,
                    displayValue: '2.5 probes',
                    tone: 'ok',
                  },
                  {
                    label: 'Double Hashing (α = 0.50)',
                    sublabel: '1 / (1 − 0.50)',
                    value: 2.0,
                    displayValue: '2.0 probes',
                    tone: 'ok',
                  },
                  {
                    label: 'Linear Probing (α = 0.75)',
                    sublabel: '0.5 × (1 + 1 / 0.25²)',
                    value: 8.5,
                    displayValue: '8.5 probes',
                    tone: 'warn',
                  },
                  {
                    label: 'Double Hashing (α = 0.75)',
                    sublabel: '1 / (1 − 0.75)',
                    value: 4.0,
                    displayValue: '4.0 probes',
                    tone: 'accent',
                  },
                  {
                    label: 'Linear Probing (α = 0.90)',
                    sublabel: '0.5 × (1 + 1 / 0.10²)',
                    value: 50.5,
                    displayValue: '50.5 probes (cliff!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Double Hashing (α = 0.90)',
                    sublabel: '1 / (1 − 0.90)',
                    value: 10.0,
                    displayValue: '10.0 probes',
                    tone: 'purple',
                  },
                ]}
                footnote="Under Simple Uniform Hashing Assumption (SUHA); Linear Probing stays competitive below α ≤ 0.5 due to L1 cache-line spatial locality."
              />

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Quadratic Probing &amp; Full-Coverage Rules</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Uses <MathFormula tex="h(k, i) = (h_1(k) + c_1 i + c_2 i^2) \bmod m" />. Avoids primary
                      clusters, yet keys with equal <MathFormula tex="h_1(k)" /> still share identical paths (
                      <strong>Secondary Clustering</strong>). With <MathFormula tex="c_1=0, c_2=1" /> and prime{' '}
                      <code>m</code>, only <MathFormula tex="\lceil m/2 \rceil" /> slots are visited (safe only for{' '}
                      <MathFormula tex="\alpha < 0.5" />); whereas <strong>triangular probing</strong>{' '}
                      <MathFormula tex="h_1(k) + \frac{i(i+1)}{2} \pmod{2^p}" /> visits <strong>all</strong>{' '}
                      <MathFormula tex="2^p" /> slots!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Double Hashing: gcd(h₂(k), m) = 1
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Computes <MathFormula tex="h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m" />. By ensuring{' '}
                      <strong>Greatest Common Divisor (GCD)</strong> <MathFormula tex="\gcd(h_2(k), m) = 1" />—either{' '}
                      <code>m</code> prime with <MathFormula tex="h_2(k) = 1 + (h_2'(k) \bmod (m-1))" /> or{' '}
                      <MathFormula tex="m = 2^p" /> with <strong>odd</strong> <MathFormula tex="h_2(k)" />—every key
                      cycles through all <code>m</code> slots, yielding <MathFormula tex="m^2" /> probe paths and{' '}
                      <MathFormula tex="\frac{1}{\alpha}\ln\frac{1}{1-\alpha}" /> hit probes!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                The bar chart above makes the difference between Linear Probing and Double Hashing unmistakable. At{' '}
                <MathFormula tex="\alpha = 0.50" /> they look almost tied (2.5 vs. 2.0 miss probes), so Linear Probing
                usually wins on CPU cache hits. By <MathFormula tex="\alpha = 0.90" />, however, Linear Probing hits a
                cliff at 50.5 probes while Double Hashing stays at 10.0 probes because every key follows its own stride{' '}
                <MathFormula tex="h_2(k)" />.
              </p>
              <p>
                Watch out for the classic coprimality bug when coding Double Hashing. If{' '}
                <MathFormula tex="h_2(k) = 0" />, probing loops forever on the home slot. If{' '}
                <MathFormula tex="\gcd(h_2(k), m) &gt; 1" />—for example <MathFormula tex="m = 12" /> and{' '}
                <MathFormula tex="h_2(k) = 4" />—the probe sequence cycles through only{' '}
                <MathFormula tex="12 / 4 = 3" /> slots and reports “table full” even when nine slots are empty.
              </p>
              <p>
                On real hardware, Double Hashing’s lower probe count comes with a catch: every step jumps to an
                unrelated cache line in RAM. That is why Google’s SwissTable design (detailed in Chapter 4) keeps local
                probing inside each 16-slot group and stores a 7-bit fingerprint byte per slot, letting one SIMD compare
                reject almost every non-matching key before touching the full key array.
              </p>
            </>
          ),
          terms: ['Quadratic Probing', 'Secondary Clustering', 'Double Hashing'],
          references: [
            {
              label: 'The analysis of double hashing',
              authors: 'Leo J. Guibas & Endre Szemerédi',
              venue: 'Journal of Computer and System Sciences, 16(2):226–274',
              year: 1978,
              note: 'Proves double hashing matches uniform probing asymptotically up to α < 0.319 (later extended across α ∈ (0, 1) by Lueker & Molodowitch, 1988).',
            },
            {
              label: 'Uniform hashing is optimal',
              authors: 'Andrew Chi-Chih Yao',
              venue: 'Journal of the ACM (JACM)',
              year: 1985,
              note: 'Proves no open-addressing probe strategy beats uniform random probing in expected probe count.',
            },
          ],
        },
        {
          id: 'open-addressing-code-walkthrough',
          title: 'Reference Implementation: Double Hashing Lookup & Safe Insert in C',
          subtitle: 'Handling SLOT_EMPTY, SLOT_OCCUPIED, and SLOT_DELETED without creating duplicate keys',
          tag: 'Mechanism · Reference Code',
          fragments: 0,
          takeaway:
            'Open addressing lookup stops only on SLOT_EMPTY, whereas insert records the first SLOT_DELETED slot and keeps scanning to SLOT_EMPTY so updates never insert duplicate keys.',
          visual: (
            <CodeWalkthrough
              title="Double Hashing Find & Tombstone-Safe Insert in C"
              filename="open_addr_double.c"
              language="c"
              code={OPEN_ADDRESSING_CODE}
              steps={[
                {
                  title: 'Coprime Stride Computation',
                  lines: [14, 15, 16],
                  tag: 'Full Permutation',
                  explanation:
                    'For prime m, setting step = 1 + (h2 % (m - 1)) guarantees 1 ≤ step ≤ m - 1 so gcd(step, m) = 1 and every slot is reachable.',
                },
                {
                  title: 'Lookup: Stop on EMPTY, Skip DELETED',
                  lines: [17, 18, 19, 20, 21, 22, 23, 24, 25],
                  tag: 'Search Invariant',
                  explanation:
                    'SLOT_EMPTY proves the key was never pushed further along the probe sequence; SLOT_DELETED and non-matching keys advance idx by step mod m.',
                },
                {
                  title: 'Insert: Remember First Tombstone, Verify Uniqueness',
                  lines: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47],
                  tag: 'No-Duplicate Bugfix',
                  explanation:
                    'A classic bug is overwriting SLOT_DELETED immediately on sight! If key already exists further down the probe chain, you would create a duplicate key. Recording first_del and scanning until SLOT_EMPTY (or key match) prevents duplicates.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through <code>oa_double_find</code> first. Line 16 computes{' '}
                <code>step = 1 + (h2 % (m - 1))</code>, which stays strictly between <code>1</code> and{' '}
                <code>m - 1</code> so it is coprime to prime table size <code>m</code>. Inside the loop,{' '}
                <code>SLOT_EMPTY</code> is the only definitive stop sign for a miss; both colliding keys and{' '}
                <code>SLOT_DELETED</code> tombstones force probing to continue.
              </p>
              <p>
                Now look closely at lines 35–46 of <code>oa_double_insert</code>. A notoriously common bug is writing
                the new key into the very first <code>SLOT_DELETED</code> slot you see and returning immediately. If
                that same key already lives further down the probe sequence, you accidentally create a duplicate entry!
              </p>
              <p>
                Saving <code>first_del</code> while continuing the scan until <code>SLOT_EMPTY</code> or an existing
                key match keeps both invariants intact: updates overwrite the existing slot cleanly, and truly new keys
                still recycle the earliest tombstone so probe chains stay as short as possible.
              </p>
            </>
          ),
        },
        {
          id: 'check-open-addressing-probing',
          title: 'Diagnostic Check: Probing Schedules & Coverage Invariants',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.1',
          fragments: 0,
          takeaway:
            'Quadratic probing with h(k, i) = (h₁(k) + i²) mod m (prime m) only reaches (m+1)/2 slots, whereas Double Hashing with gcd(h₂(k), m) = 1 visits all m slots.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a power-of-two Double Hashing table with capacity m = 1024 and writes step = (h2 & 1023) (allowing even steps or 0) alongside a secondary engineer who proposes Quadratic Probing (h1 + i*i) % 1024."
              prompt="Why can BOTH configurations fail to find an empty slot even when the table is only 30% full (α = 0.30)?"
              options={[
                {
                  id: 'a',
                  label: 'Both schemes violate Simple Uniform Hashing because 1024 is too small for 64-bit keys',
                  detail: 'Table size m does not cause fixed probe cycles if step coprimality holds.',
                },
                {
                  id: 'b',
                  label: 'Both schemes suffer Primary Clustering that shrinks probe sequences below 1024',
                  detail: 'Primary clustering slows Linear Probing but still visits every slot.',
                },
                {
                  id: 'c',
                  label: 'Even h₂ steps share factors with 2¹⁰ (visiting ≤ 512 or 1 slot), and i² mod 2¹⁰ misses most slots',
                  detail: 'Full coverage mod 2^p requires odd h₂ for Double Hashing or i(i+1)/2 for Quadratic.',
                },
                {
                  id: 'd',
                  label: 'Open addressing cannot operate above α = 0.25 without Separate Chaining fallback',
                  detail: 'Open addressing routinely operates up to α = 0.50–0.875 when probe coverage is valid.',
                },
              ]}
              correctId="c"
              explanation="When m = 2¹⁰ = 1024, any even h₂ shares factor 2 with 1024 (gcd(h₂, 1024) ≥ 2), restricting the probe cycle to at most m/2 slots—or just 1 slot if h₂ = 0! Similarly, i² mod 1024 produces far fewer than 1024 quadratic residues. Fix Double Hashing on m = 2^p by forcing h₂ odd (step = (h2 | 1) & (m - 1)), or use triangular probing i(i+1)/2 mod 2^p."
            />
          ),
          notes: (
            <>
              <p>
                Any time you write a custom open-addressed table, test the permutation property before benchmarking
                speed. A probe sequence that silently skips slots can fail insertions while the table is mostly empty.
              </p>
              <p>
                When capacity is a power of two (<MathFormula tex="m = 2^p" />), you get full coverage cheaply in one
                bitwise instruction: force the Double Hashing stride odd with <code>step |= 1</code> so{' '}
                <MathFormula tex="\gcd(\text{step}, 2^p) = 1" />, or switch Quadratic Probing to triangular steps{' '}
                <MathFormula tex="i(i+1)/2 \bmod 2^p" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'deletion-tombstones-vs-backward-shift',
      number: '3.2.2',
      title: 'Deletion Semantics: Tombstones vs. Backward-Shift',
      depth: 'internals',
      summary:
        'Why naive deletion severs probe chains, how DELETED tombstones cause Load-Factor Rot under churn, and how Backward-Shift deletion eliminates tombstones completely.',
      prerequisites: ['Section 3.2.1 (Open Addressing)'],
      terms: ['Tombstone (DELETED Sentinel)', 'Tombstone Contamination', 'Backward-Shift Deletion'],
      slides: [
        {
          id: 'tombstones-and-load-factor-rot',
          title: 'Deletion in Open Addressing: Tombstones & Load-Factor Rot',
          subtitle:
            'Clearing a slot to EMPTY breaks lookups for downstream keys—yet DELETED tombstones quietly poison miss latency',
          tag: 'Internals · Deletion Hazard',
          fragments: 2,
          takeaway:
            'Deleting by writing EMPTY severs probe chains and causes false misses; DELETED tombstones restore correctness but accumulate under delete-insert churn ("Load-Factor Rot") until rehash.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TombstoneContaminationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Tombstone Contamination (Load-Factor Rot)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose a cache maintains <MathFormula tex="n_{\text{live}} = 0.25m" /> active keys while churning
                      inserts and deletes. Even though <MathFormula tex="\alpha_{\text{live}} = 0.25" />, tombstones
                      fill the remaining 75% of slots! Misses no longer hit <code>EMPTY</code> quickly—effective probe
                      load approaches 100%, collapsing lookups to <MathFormula tex="O(m)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Production Mitigation: Track n_deleted Separately
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Production tables track <code>occupied_plus_deleted</code> separately from <code>n_live</code>.
                      When <code>(n_live + n_del) / m &gt; α_max</code> while <code>n_live</code> is still small, they
                      run an <strong>in-place same-size rehash</strong> (purging tombstones back to <code>EMPTY</code>{' '}
                      without growing capacity).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panel A and Panel B in the diagram above. Writing <code>EMPTY</code> into slot 2 silently
                severs the probe chain, causing <code>lookup(25)</code> to stop too early and report a key missing even
                though it is sitting right next door in slot 3. Replacing the deleted entry with a{' '}
                <code>DEL</code> tombstone repairs correctness immediately because searches know to keep stepping past
                it.
              </p>
              <p>
                The hidden danger appears over days of steady insert-and-delete churn. Imagine a fixed-size cache that
                keeps only 25% live keys while rotating entries continuously. Over 48 hours, tombstones gradually
                consume every remaining <code>EMPTY</code> slot, dragging lookups from 200 nanoseconds into tens of
                microseconds even though memory usage and live key count look completely flat.
              </p>
              <p>
                This is why the resize check must never look solely at <code>n_live</code>. Always track{' '}
                <code>n_live + n_deleted</code> separately: when their combined load crosses{' '}
                <MathFormula tex="\alpha_{\max}" /> while live occupancy stays low, trigger an in-place same-size
                rehash to scrub every tombstone cleanly back to <code>EMPTY</code>.
              </p>
            </>
          ),
          terms: ['Tombstone (DELETED Sentinel)', 'Tombstone Contamination'],
        },
        {
          id: 'backward-shift-deletion-trace',
          title: 'Backward-Shift Deletion: Zero-Tombstone Repair in Linear Probing',
          subtitle:
            'Sliding displaced neighbors backward until an EMPTY slot or a home-position key (dist = 0) is reached',
          tag: 'Internals · Zero Tombstones',
          fragments: 0,
          takeaway:
            'In Linear Probing and Robin Hood hashing, Backward-Shift pulls subsequent displaced keys left by 1 slot until hitting EMPTY or a key at its home slot (dist = 0), eliminating tombstones entirely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StateTrace
                title="Backward-Shift Delete(17) at Slot 2 (m = 8, Linear Probing, h₁(k) = k mod 8)"
                columns={['Slot / Register', 'State (key, home, dist)', 'Invariant Action']}
                steps={[
                  {
                    label: 'Initial Table',
                    status: 'normal',
                    summary: 'Keys 9, 17, 25 all hashed to h₁=1 and probed to [1, 2, 3]. Key 4 sits at its home slot 4 (dist=0).',
                    state: {
                      'slot[1]': 'key=9 (h₁=1, dist=0)',
                      'slot[2]': 'key=17 (h₁=1, dist=1)  ← DELETE TARGET',
                      'slot[3]': 'key=25 (h₁=1, dist=2)',
                      'slot[4]': 'key=4 (h₁=4, dist=0)',
                      'slot[5]': 'EMPTY',
                    },
                  },
                  {
                    label: 'Clear [2], Inspect [3]',
                    status: 'fault',
                    summary: 'Erase key 17 leaving hole at slot 2. Next slot [3] holds key 25 with dist = 2 > 0 (home=1 precedes hole=2).',
                    state: {
                      'slot[1]': 'key=9 (h₁=1, dist=0)',
                      'slot[2]': 'HOLE (was 17)',
                      'slot[3]': 'key=25 (h₁=1, dist=2 > 0 → MUST SHIFT LEFT)',
                      'slot[4]': 'key=4 (h₁=4, dist=0)',
                      'slot[5]': 'EMPTY',
                    },
                  },
                  {
                    label: 'Shift 25 → [2], Check [4]',
                    status: 'normal',
                    summary: 'Move key 25 from slot 3 into slot 2 (dist drops 2→1). Hole moves to slot 3. Inspect [4]: dist(4) = 0 (at home)!',
                    state: {
                      'slot[1]': 'key=9 (h₁=1, dist=0)',
                      'slot[2]': 'key=25 (h₁=1, dist=1)',
                      'slot[3]': 'HOLE → check slot[4]',
                      'slot[4]': 'key=4 (h₁=4, dist=0 → ALREADY HOME, STOP!)',
                      'slot[5]': 'EMPTY',
                    },
                  },
                  {
                    label: 'Mark [3] EMPTY (Done)',
                    status: 'ok',
                    summary: 'Stop before [4] and mark slot 3 EMPTY. Zero tombstones created; lookup(25) checks 1→2 and succeeds!',
                    state: {
                      'slot[1]': 'key=9 (h₁=1, dist=0)',
                      'slot[2]': 'key=25 (h₁=1, dist=1)',
                      'slot[3]': 'EMPTY (0 tombstones!)',
                      'slot[4]': 'key=4 (h₁=4, dist=0)',
                      'slot[5]': 'EMPTY',
                    },
                  },
                ]}
              />
              <Callout kind="invariant" title="Why Backward-Shift Works for Linear Probing (Not Double Hashing)">
                Because Linear Probing always steps by <code>+1</code>, every key in a contiguous run moves along the
                exact same path—so sliding a neighbor 1 slot closer to its home <code>h₁</code> preserves probe validity
                whenever <code>dist(next) &gt; 0</code>. In Double Hashing or Quadratic Probing, neighbor keys have
                unrelated strides <code>h₂(k)</code>, so you cannot shift them back by 1!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the four-row state trace above to feel why Backward-Shift deletion is so elegant. Deleting
                key <code>17</code> creates a hole at slot 2. We check the next slot, <code>[3]</code>, and find key{' '}
                <code>25</code> sitting two slots away from its home bucket (<code>dist = 2</code>). Because Linear
                Probing always steps by <code>+1</code>, sliding <code>25</code> left into slot 2 moves it closer to
                home without breaking any probe path.
              </p>
              <p>
                That shifts the hole to slot 3, so we inspect slot 4. Key <code>4</code> already sits at its exact home
                slot (<code>dist = 0</code>), meaning it cannot legally slide left past its own starting index. We stop
                immediately and mark slot 3 <code>EMPTY</code>—zero tombstones created!
              </p>
              <p>
                When implementing this in code, handle array wrap-around from slot <code>m - 1</code> back to{' '}
                <code>0</code> cleanly by computing cyclic distance{' '}
                <code>d = (cur - home) &amp; (m - 1)</code> for power-of-two tables and shifting while{' '}
                <code>d &gt; 0</code>. As a bonus, every shifted key actually gets <em>faster</em> to look up—an idea
                that pairs naturally with Robin Hood hashing, which balances probe distances across inserts as well
                (Chapter 4).
              </p>
            </>
          ),
          terms: ['Backward-Shift Deletion'],
          references: [
            {
              label: 'Robin Hood Hashing (PhD Thesis CS-86-14)',
              authors: 'Pedro Celis',
              venue: 'University of Waterloo',
              year: 1986,
              note: 'Formalizes backward-shift deletion and low-variance probe distance balancing.',
            },
          ],
        },
        {
          id: 'check-tombstones-vs-backward-shift',
          title: 'Diagnostic Check: Tombstone Contamination vs. Backward-Shift',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.2',
          fragments: 0,
          takeaway:
            'Backward-Shift avoids tombstones in Linear Probing by shifting keys with dist > 0 toward their home slot, whereas Double Hashing relies on tombstones plus tombstone-aware in-place rehashing.',
          visual: (
            <CheckQuestion
              scenario="A Double Hashing table (m = 1024, α = 0.25 live keys) handles 10,000 deletes and 10,000 fresh inserts per second. The developer only triggers a rehash when n_live > 768."
              prompt="Why does miss latency climb toward O(m) over time, and can the developer fix it using Linear-Probing Backward-Shift deletion?"
              options={[
                {
                  id: 'a',
                  label: 'No: Double Hashing keys have distinct strides h₂(k) so they cannot backward-shift; tombstones fill every EMPTY slot until n_live+n_del triggers a rehash',
                  detail: 'Only single-stride Linear/Robin Hood probing supports backward-shift; Double Hashing must track tombstones and rehash in-place.',
                },
                {
                  id: 'b',
                  label: 'Yes: Double Hashing can shift any key at (hole + h₂) mod m back into hole in O(1) with zero tombstones',
                  detail: 'The key sitting at (hole + h₂_deleted) has its own unrelated h₂_neighbor stride.',
                },
                {
                  id: 'c',
                  label: 'No: Double Hashing cannot support delete() at all, because DELETED sentinels corrupt h₂(k)',
                  detail: 'DELETED sentinels are completely valid in Double Hashing; they simply accumulate if not rehashed.',
                },
                {
                  id: 'd',
                  label: 'Yes: Marking deleted slots EMPTY in Double Hashing is safe whenever α_live < 0.50',
                  detail: 'Writing EMPTY at any α < 1 still breaks downstream keys that collided with the deleted key.',
                },
              ]}
              correctId="a"
              explanation="Because n_live stays at 256 (≤ 768), the naive resize condition never fires while DELETED tombstones slowly replace every EMPTY slot ('Tombstone Contamination'), forcing misses to scan nearly all 1024 slots. Double Hashing cannot use Backward-Shift because each key probes with a different stride h₂(k); the fix is triggering an in-place rehash whenever (n_live + n_del) / m exceeds α_max."
            />
          ),
          notes: (
            <>
              <p>
                Keep the exact pairing straight when choosing a deletion strategy. Single-stride schemes—Linear Probing
                and Robin Hood hashing—can run Backward-Shift cleanly because every key in a cluster shares the same{' '}
                <code>+1</code> step.
              </p>
              <p>
                Multi-stride schemes like Double Hashing and Quadratic Probing cannot pull arbitrary neighbors backward
                because each neighbor owns an unrelated probe path. Those tables must use tombstones and trigger an
                in-place rehash whenever <code>n_live + n_del</code> climbs past the load ceiling.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'amortized-rehashing-sota-and-lab',
      number: '3.2.3',
      title: 'Amortized Rehashing, Production Engines, Lab & Synthesis',
      depth: 'sota',
      summary:
        'Potential-function amortized O(1) doubling & shrink hysteresis, Redis incremental rehashing vs. p99.9 latency spikes, Python compact dicts, Go 1.24 SwissTable migration, and the interactive Probing Lab.',
      prerequisites: ['Section 3.1.3 (Separate Chaining)', 'Section 3.2.1–3.2.2 (Open Addressing & Deletion)'],
      terms: [
        'Amortized Doubling & Shrinking',
        'Hysteresis',
        'Incremental Rehashing',
        'Compact Dictionary (PEP 412)',
      ],
      slides: [
        {
          id: 'amortized-doubling-shrinking-hysteresis',
          title: 'Amortized O(1) Rehashing & Why Shrinking Needs Hysteresis',
          subtitle:
            'Proving O(1) amortized cost via Potential Function Φ(T) = 2n − m, and preventing O(n) oscillation at resize boundaries',
          tag: 'Adv Theory · Amortized Analysis',
          fragments: 0,
          takeaway:
            'Doubling capacity (m → 2m) at n = m achieves O(1) amortized insert cost (3 units via Φ = 2n − m), while shrinking only at α ≤ 0.25 (hysteresis) prevents O(n) thrashing on alternating insert/delete.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Derivation
                title="Potential Function Proof of O(1) Amortized Table Doubling (Cormen–Leiserson–Rivest–Stein / CLRS Ch 17)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define Potential Function Φ(T)',
                    tex: '\\Phi(T) = 2n - m \\quad (\\text{invariant: } n \\ge m/2 \\implies \\Phi(T) \\ge 0)',
                    note: 'Counts stored "banked credits": each element inserted past the halfway mark m/2 banks 2 credits.',
                  },
                  {
                    label: 'Case 1: Non-Expanding Insert (n < m)',
                    tex: '\\hat{c}_i = c_i + \\Phi(T_i) - \\Phi(T_{i-1}) = 1 + (2(n+1) - m) - (2n - m) = 3 = O(1)',
                    note: 'Actual cost is 1 write; potential increases by +2, giving amortized cost 3.',
                  },
                  {
                    label: 'Case 2: Doubling Rehash Insert (n = m → m′ = 2m)',
                    tex: '\\hat{c}_i = (m + 1) + \\big(2(m+1) - 2m\\big) - (2m - m) = (m + 1) + (2 - m) = 3 = O(1)',
                    note: 'Actual cost is m re-insertions + 1 new insert = m + 1; Φ drops from m down to 2, paying for all m moves!',
                  },
                  {
                    label: 'Shrinking With Hysteresis (Shrink m → m/2 Only at n = m/4)',
                    tex: '\\Phi(T) = \\begin{cases} 2n - m & n \\ge m/2 \\\\ m/2 - n & n < m/2 \\end{cases} \\implies \\text{At } n = m/4,\\; \\Delta\\Phi = 0 - m/4 = -m/4',
                    note: 'If you shrank at n < m/2, alternating insert/delete right at m/2 would trigger O(n) resizes on EVERY op! Waiting until n = m/4 gives m/4 buffered steps before the next resize.',
                  },
                ]}
              />
              <Callout kind="invariant" title="Hysteresis Rule: Expand at α_max, Shrink at α_max / 4">
                In real open-addressed hash tables (e.g., <MathFormula tex="\alpha_{\max} = 0.75" />), never shrink
                immediately below <MathFormula tex="0.375" />—wait until <MathFormula tex="\alpha < 0.1875" /> (or{' '}
                <MathFormula tex="m/4" /> capacity), and note many C++/Rust maps (<code>std::unordered_map</code>,{' '}
                <code>hashbrown</code>) <strong>never auto-shrink on erase</strong> unless you call{' '}
                <code>shrink_to_fit()</code> explicitly!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the four steps of the potential-function proof as a savings-account analogy. Define{' '}
                <MathFormula tex="\Phi(T) = 2n - m" /> to measure banked credits: every normal insert past the halfway
                point pays 1 unit to write itself and deposits 2 credits into the bank, for an amortized cost of 3.
                When the table finally hits <MathFormula tex="n = m" /> and doubles, the bank holds exactly{' '}
                <MathFormula tex="m" /> credits—enough to pay for moving all <MathFormula tex="m" /> existing keys into
                the new array, leaving the amortized cost of the resize insert at the exact same 3!
              </p>
              <p>
                That same credit intuition explains why shrinking requires hysteresis. If you halved capacity the moment{' '}
                <MathFormula tex="n" /> dipped below <MathFormula tex="m/2" />, alternating insert and delete operations
                right at the boundary would trigger expensive full-table copies over and over. Waiting until{' '}
                <MathFormula tex="n = m/4" /> guarantees at least <MathFormula tex="m/4" /> cheap operations before the
                next resize can ever fire.
              </p>
              <p>
                Remember, though, that amortized <MathFormula tex="O(1)" /> averages cost across a sequence—it does not
                erase single-operation stalls. Over <MathFormula tex="N" /> inserts total work stays under{' '}
                <MathFormula tex="3N" />, yet the single insert that triggers doubling still pauses for{' '}
                <MathFormula tex="\Theta(n)" /> work to rehash every key, motivating the production mitigations on the
                next slide.
              </p>
            </>
          ),
          terms: ['Amortized Doubling & Shrinking', 'Hysteresis'],
          references: [
            {
              label: 'Introduction to Algorithms (4th ed.), Chapter 17: Amortized Analysis',
              authors: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest & Clifford Stein',
              venue: 'MIT Press',
              year: 2022,
              note: 'Section 17.4 derives potential-function bounds for dynamic table expansion and contraction.',
            },
          ],
        },
        {
          id: 'production-sota-engines-2024-2026',
          title: 'Production Internals & 2024–2026 SOTA: Redis, Python, Go 1.24 & Ch 4 Bridge',
          subtitle:
            'Eliminating stop-the-world rehash pauses, shrinking memory layouts, and Go’s 2025 SwissTable migration',
          tag: 'SOTA · Production Systems',
          fragments: 3,
          takeaway:
            'Redis avoids O(n) resize stalls via dual-table Incremental Rehashing; Python 3.6+ compacts indices + entries (PEP 412); Go 1.24 (2025) replaced bucket chaining with SwissTable probing (detailed in Ch 4).',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Redis Incremental Rehashing (p99.9 Fix)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A single-threaded server resizing a 10M-key dict in one shot freezes for ~250 ms (spiking{' '}
                    <strong>99.9th percentile (p99.9)</strong> latency!). Redis keeps two tables (<code>ht[0]</code>,{' '}
                    <code>ht[1]</code>) and moves <strong>1 non-empty bucket per command</strong> plus 1 ms background
                    slices (<code>dictRehashMilliseconds</code>) until <code>ht[0]</code> drains.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    2. Python Compact Dict (PEP 412 / 3.6+)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Classical open addressing wastes 24 B per empty slot.{' '}
                    <strong>Python Enhancement Proposal (PEP) 412</strong> splits <code>dict</code> into a tiny sparse{' '}
                    <code>dk_indices</code> array of <code>int8/16/32</code> offsets pointing into a dense{' '}
                    <code>dk_entries</code> array—cutting RAM by ~20–24% and preserving insertion order!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. Go 1.24 (2025) &amp; SwissTable Design
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    In 2025, <strong>Go 1.24</strong> replaced classic 8-entry bucket chaining with a SwissTable-based
                    map (<code>internal/runtime/maps</code>), cutting map CPU by 20–50%. SwissTable stores 1-byte
                    fingerprint control bytes so <strong>Single Instruction, Multiple Data (SIMD)</strong> checks 16
                    slots in parallel—paired in modern stacks with <code>rapidhash</code> and seeded SipHash defense
                    against <strong>HashDoS</strong>.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                These three production designs show how engineers solve the exact bottlenecks uncovered in this chapter.
                When you know the approximate key count ahead of time, always pre-size with <code>reserve(n)</code> or{' '}
                <code>make(map[K]V, n)</code> to skip intermediate doubling allocations and GC churn. Where cardinality
                grows unpredictably inside a latency-sensitive single-threaded server like Redis, incremental rehashing
                spreads migration across commands—just budget for the dual-table memory spike, because{' '}
                <code>ht[0]</code> and <code>ht[1]</code> coexist briefly at <MathFormula tex="1.5\times\text{–}3\times" />{' '}
                live size and can trigger the Linux Out-Of-Memory killer on tight hosts.
              </p>
              <p>
                Python’s compact dict solves a different waste: keeping sparse <code>int8/16/32</code> slot indices
                separate from dense key-value entries cuts memory roughly 20–24% while giving deterministic insertion
                order for free.
              </p>
              <p>
                Putting it all together, choose Separate Chaining (<code>std::unordered_map</code>) when you need strict
                pointer stability across inserts. Choose flat Open Addressing when throughput and RAM density matter
                most—like <code>absl::flat_hash_map</code>, Rust’s <code>hashbrown</code>, and Go 1.24’s SwissTable,
                whose 1-byte SIMD control groups and randomized HashDoS defenses we unpack at instruction level in
                Chapter 4.
              </p>
            </>
          ),
          terms: ['Incremental Rehashing', 'Compact Dictionary (PEP 412)'],
          references: [
            {
              label: 'Redis dict.c Incremental Rehashing Implementation',
              authors: 'Salvatore Sanfilippo & Redis Contributors',
              venue: 'Redis Open Source Server',
              year: 2024,
              note: 'Dual-table ht[0]/ht[1] amortized per-command and activeRehash millisecond migration.',
            },
            {
              label: 'Go 1.24 Release Notes: SwissTable Map Implementation (internal/runtime/maps)',
              authors: 'The Go Authors',
              venue: 'Go 1.24 Language Runtime',
              year: 2025,
              note: 'Documents Go 1.24 transition from bmap overflow buckets to extendable SwissTable open addressing.',
            },
            {
              label: 'PEP 412 – Key-Sharing Dictionary (and CPython 3.6 Compact Dict)',
              authors: 'Mark Shannon & Raymond Hettinger',
              venue: 'Python Enhancement Proposals',
              year: 2016,
              note: 'Separates sparse index table dk_indices from dense insertion-ordered dk_entries.',
            },
          ],
        },
        {
          id: 'hash-collision-probing-lab',
          title: 'Interactive Lab: Probing Clustering, Tombstones & Backward-Shift',
          subtitle:
            'Predict → Observe → Explain across Linear Probing, Double Hashing, Naive Delete Bugs & Backward-Shift',
          tag: 'Interactive Lab · Section 3.2.3',
          fragments: 0,
          takeaway:
            'Step through real probe hops to see Primary Clustering in Linear Probing, stride-based cluster avoidance in Double Hashing, false misses from naive EMPTY deletes, and zero-tombstone Backward-Shift.',
          visual: <HashCollisionProbingLab />,
          notes: (
            <>
              <p>
                Use the <strong>Predict → Observe → Explain</strong> rhythm on all four presets before peeking at the
                verdict banner. In Presets 1 and 2, compare the exact same cluster <code>[2..5]</code> under Linear
                Probing versus Double Hashing: watch how a single <code>+1</code> collision extends the run and forces
                subsequent misses to walk 6 slots, while stride <code>h₂(24) = 5</code> vaults straight to slot 7.
              </p>
              <p>
                Then step through Presets 3 and 4 to contrast deletion semantics: first see how clearing slot 2 to{' '}
                <code>EMPTY</code> silently breaks <code>lookup(25)</code> and why <code>DEL</code> restores it, and
                finally watch Backward-Shift pull key <code>25</code> left without creating a single tombstone.
              </p>
            </>
          ),
        },
        {
          id: 'check-amortized-rehashing-production',
          title: 'Diagnostic Check: Amortized Resizing, Hysteresis & Incremental Rehash',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.2.3',
          fragments: 0,
          takeaway:
            'Amortized O(1) doubling hides Θ(n) single-operation latency spikes unless mitigated by pre-sizing or incremental dual-table rehashing, and shrink thresholds need hysteresis (α ≤ α_max/4) to avoid thrashing.',
          visual: (
            <CheckQuestion
              scenario="An interactive trading service wraps a custom Open Addressing table (capacity m = 1,048,576, α_max = 0.50). To save Random Access Memory (RAM), the author sets the shrink threshold to n < 0.50 * m (halving immediately whenever n drops below half capacity). The workload hovers near 524,288 active orders with bursts of 500 inserts followed by 500 deletes."
              prompt="Which pair of production failures will this table exhibit?"
              options={[
                {
                  id: 'a',
                  label: 'Double Hashing cycles prematurely at m = 2²⁰, and Φ(T) becomes negative during shrinking',
                  detail: 'Power-of-two tables support valid odd-stride probing and shrinking does not depend on positive Φ alone.',
                },
                {
                  id: 'b',
                  label: 'Tombstones prevent shrinking, and Backward-Shift increases insert complexity to O(n²)',
                  detail: 'Rehashing clears tombstones, and Backward-Shift is O(cluster) on delete, not insert.',
                },
                {
                  id: 'c',
                  label: 'Separate Chaining would allocate 2²⁰ list nodes at startup, eliminating amortized O(1) bounds',
                  detail: 'Separate chaining allocates bucket headers initially and nodes per insert.',
                },
                {
                  id: 'd',
                  label: 'Resize thrashing across the n = 524,288 boundary (no hysteresis) plus Θ(n) stop-the-world 99.9th percentile (p99.9) latency spikes during synchronous rehashes',
                  detail: 'Expanding at 524,288 and shrinking immediately below 524,288 causes repeated full-table Θ(n) pauses.',
                },
              ]}
              correctId="d"
              explanation="Setting expand and shrink thresholds at the same boundary (n = 0.50·m) eliminates hysteresis: oscillating across 524,288 triggers full Θ(n) table reallocations and rehashes repeatedly! Fixing it requires shrink hysteresis (e.g., shrink only when n ≤ m/4 or disable auto-shrink) plus pre-sizing or dual-table incremental rehashing (like Redis) to bound p99.9 latency."
            />
          ),
          notes: (
            <>
              <p>
                This closing check pairs the two resize traps that catch real services off guard: putting expand and
                shrink thresholds at the same count destroys hysteresis, causing repeated full-table reallocations under
                tiny traffic oscillations, and synchronous doubling still freezes tail latency at p99.9.
              </p>
              <p>
                You now own the complete foundation of core hash tables. Next, Chapter 4 builds directly on these ideas
                with secret-seeded SipHash against HashDoS, low-variance Robin Hood probing, 16-slot SIMD SwissTable
                control groups, and space-efficient probabilistic filters (Bloom, Cuckoo, and XOR).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
