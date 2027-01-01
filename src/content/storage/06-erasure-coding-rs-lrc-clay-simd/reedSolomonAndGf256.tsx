import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

const GF_MUL_CODE = `// GF(2^8) multiplication modulo primitive polynomial 0x11d (x^8 + x^4 + x^3 + x^2 + 1)
static inline uint8_t gf_xtime(uint8_t a) {
    uint8_t hi_bit = a & 0x80;
    a <<= 1;
    if (hi_bit) a ^= 0x1d; // reduce modulo x^8 + x^4 + x^3 + x^2 + 1
    return a;
}

uint8_t gf_mul_russian_peasant(uint8_t a, uint8_t b) {
    uint8_t res = 0;
    for (int i = 0; i < 8; i++) {
        if (b & 1) res ^= a; // GF(2^8) addition is single-cycle XOR!
        a = gf_xtime(a);
        b >>= 1;
    }
    return res;
}`;

function RsStripeAndRecoverySvg() {
  const chunks = [
    { label: 'D0', kind: 'data', erased: false },
    { label: 'D1', kind: 'data', erased: true },
    { label: 'D2', kind: 'data', erased: false },
    { label: 'D3', kind: 'data', erased: false },
    { label: 'D4', kind: 'data', erased: true },
    { label: 'D5', kind: 'data', erased: false },
    { label: 'D6', kind: 'data', erased: false },
    { label: 'D7', kind: 'data', erased: true },
    { label: 'D8', kind: 'data', erased: false },
    { label: 'D9', kind: 'data', erased: false },
    { label: 'P0', kind: 'parity', erased: false },
    { label: 'P1', kind: 'parity', erased: false },
    { label: 'P2', kind: 'parity', erased: true },
    { label: 'P3', kind: 'parity', erased: false },
  ];

  return (
    <svg
      viewBox="0 0 820 212"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Systematic RS(10, 4) stripe across 14 failure domains surviving any 4 simultaneous chunk erasures using any 10 surviving chunks"
    >
      <defs>
        <marker id="rsRecArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="9.8" fontWeight="700" fill="var(--text)">
        Systematic RS(10, 4) Stripe: n = k + m = 14 Independent Nodes / Racks (Tolerates ANY 4 Erasures)
      </text>

      {chunks.map((c, idx) => {
        const x = 16 + idx * 56;
        const fill = c.erased
          ? 'var(--danger-soft)'
          : c.kind === 'data'
          ? 'var(--accent-soft)'
          : 'var(--purple-soft)';
        const stroke = c.erased
          ? 'var(--danger)'
          : c.kind === 'data'
          ? 'var(--accent)'
          : 'var(--purple)';
        return (
          <g key={c.label}>
            <rect x={x} y="32" width="50" height="58" rx="6" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text
              x={x + 25}
              y="54"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={stroke}
            >
              {c.label}
            </text>
            <text x={x + 25} y="70" textAnchor="middle" fontSize="7.4" fill="var(--text-muted)">
              {c.erased ? 'LOST' : c.kind === 'data' ? 'Data' : 'Parity'}
            </text>
            <text x={x + 25} y="82" textAnchor="middle" fontSize="6.8" fontFamily="var(--font-mono)" fill={stroke}>
              {c.erased ? '✗' : '✓ OK'}
            </text>
          </g>
        );
      })}

      {/* Brackets / Arrows down */}
      <line x1="410" y1="96" x2="410" y2="122" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#rsRecArr)" />

      <rect x="16" y="128" width="788" height="72" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="410" y="150" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ok)">
        MDS Property: Read ANY k = 10 Surviving Chunks (Here: 7 Data + 3 Parity) → Reconstruct All 4 Lost Chunks
      </text>
      <text x="410" y="169" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
        Normal reads read D₀…D₉ directly (zero decoding math). On failure, invert the 10×10 surviving submatrix over GF(2⁸).
      </text>
      <text x="410" y="186" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Overhead = 14 / 10 = 1.40× raw space (vs. 3.00× for 3x Replication, which survives only 2 failures!)
      </text>
    </svg>
  );
}

function VandermondeVsCauchySvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vandermonde encoding matrices (potential singular submatrices if stacked naively) versus Cauchy encoding matrices (every square submatrix invertible and convertible to XOR schedules)"
    >
      <rect x="14" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="208" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        Vandermonde Matrix: V[i, j] = αᵢʲ
      </text>
      <text x="208" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Classic Reed–Solomon generator over GF(2⁸)
      </text>
      <rect x="30" y="60" width="356" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="208" y="80" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Systematic Form: G = [ Iₖ | Pₘₓₖ ]ᵀ
      </text>
      <text x="208" y="98" textAnchor="middle" fontSize="7.8" fill="var(--warn)">
        Trap: Naive V stacked under Iₖ can yield SINGULAR k×k subsets!
      </text>
      <text x="208" y="142" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Fix (Plank / ISA-L): Multiply by V_top⁻¹ (or pick safe generators)
      </text>
      <text x="208" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        so every combination of k surviving rows stays full rank (det ≠ 0).
      </text>

      <rect x="418" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Cauchy Matrix: C[i, j] = 1 / (xᵢ ⊕ yⱼ)
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Disjoint sets X ∩ Y = ∅ in GF(2⁸) (requires k + m ≤ 256)
      </text>
      <rect x="434" y="60" width="356" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="612" y="80" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Theorem: EVERY square submatrix of C has det ≠ 0!
      </text>
      <text x="612" y="98" textAnchor="middle" fontSize="7.8" fill="var(--text)">
        Systematic MDS guaranteed unconditionally for any valid k, m.
      </text>
      <text x="612" y="142" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Cauchy RS (CRS): Expands each byte entry into an 8×8 binary
      </text>
      <text x="612" y="160" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        bit-matrix → pure XOR schedules (Jerasure / fast software)!
      </text>
    </svg>
  );
}

export const reedSolomonAndGf256Topic: Topic = {
  id: 'reed-solomon-and-gf256',
  number: '6.1',
  title: 'Exabyte Storage Math: MDS Bounds, GF(2⁸) & Cauchy RS',
  summary:
    'Why 3x replication breaks exabyte budgets, Singleton MDS bounds for RS(k, m), the k× degraded-read catch, Galois Field GF(2⁸) arithmetic modulo 0x11d, and Vandermonde vs. Cauchy matrices.',
  status: 'ready',
  sections: [
    {
      id: 'mds-and-3x-collapse',
      number: '6.1.1',
      title: 'Why 3x Replication Collapses & RS(k, m) MDS Bounds',
      depth: 'concept',
      summary:
        'Plain-English erasure coding primer, Singleton MDS bounds for RS(k, m), storage vs. k× degraded-read comparison, and worked 100 PB cluster math.',
      terms: ['3x Replication', 'Reed-Solomon', 'MDS', 'Singleton Bound', 'Erasure Code', 'Degraded Read'],
      slides: [
        {
          id: 'ec-primer-and-mds-bound',
          title: 'First Principles: Erasure Coding (EC), RS(k, m) & MDS Optimality',
          subtitle: 'How splitting data into k chunks + m parity chunks halves storage hardware while doubling fault tolerance.',
          tag: 'Vocabulary Primer',
          fragments: 2,
          takeaway:
            'By the Singleton Bound (d_min ≤ n − k + 1), an RS(k, m) Maximum Distance Separable (MDS) code achieves the information-theoretic optimum: any k of n = k + m chunks recover the object.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <RsStripeAndRecoverySvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Erasure Coding vs. Replication (Plain English)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>3x Replication (200% Tax):</strong> Stores 3 identical copies of every object. Survives{' '}
                        <strong>2</strong> simultaneous failures, at <strong>3.00×</strong> raw hardware cost.
                      </li>
                      <li>
                        <strong>Erasure Coding RS(k, m):</strong> Splits an object into <span className="mono">k</span>{' '}
                        equal <strong>data chunks</strong> (<MathFormula tex="D_0 \dots D_{k-1}" />) and computes{' '}
                        <span className="mono">m</span> <strong>parity chunks</strong> (<MathFormula tex="P_0 \dots P_{m-1}" />),
                        total <span className="mono">n = k + m</span> chunks placed on separate nodes/racks.
                      </li>
                      <li>
                        <strong>Erasure vs. Error:</strong> Disk timeouts and checksums (CRC32C / T10-PI) tell us{' '}
                        <em>which</em> chunks are missing (known positions = <strong>erasures</strong>), so{' '}
                        <span className="mono">m</span> parities fix <span className="mono">m</span> erasures (not{' '}
                        <span className="mono">⌊m/2⌋</span> unknown errors).
                      </li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">What MDS Means (Variables Defined)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <span className="mono">k</span> = number of original data chunks per stripe;{' '}
                        <span className="mono">m</span> = number of parity chunks; <span className="mono">n = k + m</span>{' '}
                        = total chunks in stripe.
                      </li>
                      <li>
                        <span className="mono">d_min</span> = minimum Hamming distance between distinct encoded stripes
                        (minimum chunks two stripes must differ in).
                      </li>
                      <li>
                        <strong>MDS (Maximum Distance Separable):</strong> Any linear code hitting the Singleton upper
                        bound <span className="mono">d_min = m + 1</span>. You need <em>zero</em> wasted redundancy: any{' '}
                        <span className="mono">k</span> surviving chunks out of <span className="mono">n</span> rebuild all{' '}
                        <span className="mono">k</span> data chunks!
                      </li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Derivation
                  title="Singleton Bound & MDS Optimal Storage Overhead"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Singleton Bound for Any Linear [n, k, d_min] Code',
                      tex: 'd_{\\min} \\le n - k + 1 = m + 1',
                      note: 'Variables: n = k + m total chunks, k = data chunks, m = parity chunks, d_min = minimum distance. A code can tolerate at most (d_min − 1) erasures—you can NEVER recover from losing more than m chunks.',
                    },
                    {
                      label: 'MDS Equality & Storage Factor',
                      tex: 'd_{\\min} = m + 1 \\implies \\text{Storage Factor} = \\frac{n}{k} = 1 + \\frac{m}{k}',
                      note: 'For RS(10, 4): n = 14, k = 10, m = 4 → storage factor = 14/10 = 1.40× (only 40% overhead!) while tolerating 4 simultaneous failures (2× better fault tolerance than 3x replication!).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the <strong>RS(10, 4)</strong> stripe diagram from left to right. The 10 blue boxes (
                <code>D0..D9</code>) store raw user data without modification (<strong>systematic encoding</strong>),
                and the 4 purple boxes (<code>P0..P3</code>) store algebraic parity equations computed over{' '}
                <code>GF(2⁸)</code>.
              </p>
              <p>
                Notice what happens when 4 arbitrary chunks fail simultaneously (red boxes <code>D1, D4, D7, P2</code>):
                exactly <strong>10 chunks</strong> remain alive (<code>7</code> data + <code>3</code> parity). Because
                Reed–Solomon is <strong>MDS (Maximum Distance Separable)</strong>, those 10 surviving equations suffice
                to solve for all missing unknowns—matching the theoretical Singleton limit{' '}
                <code>d_min = m + 1 = 5</code>.
              </p>
            </>
          ),
        },
        {
          id: 'replication-vs-rs-comparison',
          title: 'Comparing Replication vs. RS(6,3), RS(10,4) & RS(16,4) — The Hidden Catch',
          subtitle: 'Why wider stripes like RS(16, 4) shrink disk overhead to 25%—at the cost of 16× degraded-read fan-in.',
          tag: 'Design Trade-Off',
          fragments: 2,
          takeaway:
            'Wider RS(k, m) stripes push storage tax down (m/k → 25%), but force every degraded read or 1-node rebuild to fan out across k nodes—multiplying network traffic and p99 straggler latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Raw Capacity Needed for 100 PB Logical Dataset (3x Replication vs. RS Variants)"
                defaultScale="linear"
                items={[
                  { label: '3x Replication', sublabel: 'Tolerates 2 failures · 200% tax · 1× degraded fan-in', value: 300, displayValue: '300 PB (3.00×)', tone: 'danger' },
                  { label: 'RS(6, 3) MDS', sublabel: 'Tolerates 3 failures · 50% tax · 6× degraded fan-in', value: 150, displayValue: '150 PB (1.50×)', tone: 'warn' },
                  { label: 'RS(10, 4) MDS', sublabel: 'Tolerates 4 failures · 40% tax · 10× degraded fan-in', value: 140, displayValue: '140 PB (1.40×)', tone: 'accent' },
                  { label: 'RS(16, 4) MDS', sublabel: 'Tolerates 4 failures · 25% tax · 16× degraded fan-in', value: 125, displayValue: '125 PB (1.25×)', tone: 'teal' },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Storage Efficiency vs. Degraded-Read &amp; Rebuild Cost</div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Scheme</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Faults Tolerated</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Storage Tax (m/k)</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Degraded Read Fan-In</th>
                        <th style={{ padding: '0.4rem 0.5rem' }}>Primary Catch</th>
                      </tr>
                    </thead>
                    <tbody style={{ color: 'var(--text-secondary)' }}>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>3x Replication</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">2</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)' }} className="mono">+200% (3.00×)</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--ok)' }} className="mono">1 node (1× bytes)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>3× CAPEX, power, and rack footprint</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>RS(6, 3)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">3</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">+50% (1.50×)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">6 nodes (6× bytes)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>6× repair read &amp; smaller stripe units</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>RS(10, 4)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">4</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--accent)' }} className="mono">+40% (1.40×)</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--warn)' }} className="mono">10 nodes (10× bytes)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>10× cross-rack rebuild traffic + p99 stragglers</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.4rem 0.5rem' }}><strong>RS(16, 4)</strong></td>
                        <td style={{ padding: '0.4rem 0.5rem' }} className="mono">4</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--teal)' }} className="mono">+25% (1.25×)</td>
                        <td style={{ padding: '0.4rem 0.5rem', color: 'var(--danger)' }} className="mono">16 nodes (16× bytes)</td>
                        <td style={{ padding: '0.4rem 0.5rem' }}>Severe 16-node tail latency + needs ≥20 racks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="pitfall" title="The Hidden Catch: k× Degraded-Read Fan-In & Tail Latency">
                  Why don&apos;t clouds use <code>RS(100, 4)</code> (4% overhead)? Because whenever <em>even 1</em> node
                  is down, rebooting, or slow, reading a single missing chunk forces the client/proxy to fetch{' '}
                  <strong>k surviving chunks across k different nodes</strong> and wait for the{' '}
                  <strong>slowest of k</strong> (<MathFormula tex="\max(T_1, \dots, T_k)" />). Furthermore, random 4 KiB
                  overwrites cannot update 1 data chunk cheaply—they must read-modify-write the stripe or update all{' '}
                  <MathFormula tex="m" /> parity chunks!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the four rows of the table carefully. Moving from <strong>3x Replication</strong> to{' '}
                <strong>RS(6, 3)</strong> slashes raw capacity from <code>300 PB</code> to <code>150 PB</code> while
                raising fault tolerance from 2 to 3. Moving further to <strong>RS(10, 4)</strong> drops capacity to{' '}
                <code>140 PB</code> and tolerates 4 failures.
              </p>
              <p>
                Notice the diminishing return and rising pain as <MathFormula tex="k" /> grows: going from{' '}
                <code>RS(10, 4)</code> to <code>RS(16, 4)</code> saves only 15 PB (140 PB → 125 PB) while jumping
                degraded-read fan-in from <strong>10 nodes</strong> to <strong>16 nodes</strong> and requiring at least
                20 independent failure domains (racks/hosts). That <code>k×</code> repair amplifier is why Section 6.2
                introduces LRC and Clay codes!
              </p>
            </>
          ),
        },
        {
          id: 'worked-100pb-capacity-repair',
          title: 'Worked Math: 100 PB Cluster Capacity & 1-Node Death Repair Traffic',
          subtitle: 'Trace exact raw disks saved and network bytes moved when a single 20 TB drive dies.',
          tag: 'Worked Example',
          fragments: 2,
          takeaway:
            'On a 100 PB logical dataset, RS(10, 4) saves 160 PB (8,000 × 20 TB HDDs) vs. 3x replication—but rebuilding one dead 20 TB node requires streaming 200 TB across 10 helper nodes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Cluster Setup: 100 PB Logical User Data · 20 TB HDDs · 64 MiB Chunks</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Goal:</strong> Compute (1) raw drive count needed for 100 PB logical data, and (2) total
                  cross-network bytes read when <strong>1 node holding 20 TB</strong> permanently fails.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Case A: 3x Replication (2-Fault Tolerant)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>1. Raw Capacity:</strong>{' '}
                        <span className="mono">100 PB × 3 = 300 PB raw</span> (100,000 TB / 20 TB × 3 ={' '}
                        <strong>15,000 HDDs</strong>).
                      </li>
                      <li>
                        <strong>2. One 20 TB Node Dies:</strong> Each lost chunk has 2 intact replicas. Copy 1 replica
                        per chunk → reads <span className="mono">1 × 20 TB = 20 TB</span> across the network.
                      </li>
                      <li>
                        <strong>3. Degraded GET (64 MiB chunk):</strong> Client simply fetches from 1 surviving replica
                        (<span className="mono">64 MiB</span> transferred, 1-node latency).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%', borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Case B: RS(10, 4) MDS (4-Fault Tolerant)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li>
                        <strong>1. Raw Capacity:</strong>{' '}
                        <span className="mono">100 PB × (14 / 10) = 140 PB raw</span> →{' '}
                        <strong>7,000 HDDs</strong> (saves <strong>160 PB = 8,000 HDDs</strong> + megawatts!).
                      </li>
                      <li>
                        <strong>2. One 20 TB Node Dies:</strong> Every 64 MiB chunk on that drive belongs to a stripe
                        whose reconstruction needs <span className="mono">k = 10</span> surviving chunks →{' '}
                        <span className="mono">10 × 20 TB = 200 TB</span> read across racks!
                      </li>
                      <li>
                        <strong>3. Degraded GET (64 MiB chunk):</strong> Proxy reads{' '}
                        <span className="mono">10 × 64 MiB = 640 MiB</span> from 10 nodes and waits for the 10th slowest.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two numbers side by side because they explain the entire rest of Chapter 6:
              </p>
              <ol>
                <li>
                  <strong>CAPEX victory:</strong> At <code>100 PB</code>, <code>RS(10, 4)</code> saves{' '}
                  <strong>8,000 × 20 TB hard drives</strong> (plus servers, rack switches, cooling, and floor space)
                  while surviving <strong>4</strong> lost drives instead of 2.
                </li>
                <li>
                  <strong>Repair amplification cost:</strong> That 10× cheaper storage comes with a{' '}
                  <strong>10× network read amplifier</strong> during repair (<code>200 TB</code> read to rebuild{' '}
                  <code>20 TB</code>) and during degraded customer GETs (<code>640 MiB</code> read to serve{' '}
                  <code>64 MiB</code>). Section 6.2 shows how LRC and Clay cut that <code>10×</code> down to{' '}
                  <code>3.25×–6×</code>!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-mds-economics',
          title: 'Retrieval Check: RS(k, m) Overhead & Degraded-Read Catch',
          subtitle: 'Verify MDS fault tolerance, erasure vs. error capacity, and the k× degraded-read bottleneck.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A cloud object store currently uses 3x replication for 120 PB of user data (360 PB raw). To save hardware CAPEX while upgrading fault tolerance from 2 failures to 4 failures, the team proposes switching to RS(10, 4) or RS(20, 4)."
              prompt="Which statement accurately evaluates RS(10, 4) vs. RS(20, 4) on raw capacity, fault tolerance, and degraded-read behavior?"
              options={[
                {
                  id: 'a',
                  label: 'RS(10, 4) requires 168 PB raw (saving 192 PB) and survives 4 erasures; RS(20, 4) cuts raw space further to 144 PB, but every single-chunk degraded read or 1-node rebuild must fetch 20 chunks across 20 nodes—doubling repair network traffic and worsening p99 straggler latency.',
                  detail: '120 × 14/10 = 168 PB; 120 × 24/20 = 144 PB; degraded reads fetch k surviving chunks.',
                },
                {
                  id: 'b',
                  label: 'Because m = 4 parity chunks can only fix ⌊m/2⌋ = 2 failures, both RS(10, 4) and RS(20, 4) have the same 2-failure tolerance as 3x replication.',
                  detail: '⌊m/2⌋ applies to unlocated bit errors; storage disks/checksums identify erasures (known positions), so m = 4 parities repair all 4 erasures.',
                },
                {
                  id: 'c',
                  label: 'RS(20, 4) repairs a single missing chunk by reading only 4 parity chunks, making it 5× faster to rebuild than RS(10, 4).',
                  detail: 'MDS reconstruction always requires k surviving chunks (20 for RS(20,4), 10 for RS(10,4)).',
                },
                {
                  id: 'd',
                  label: '3x replication actually survives 3 simultaneous node failures, whereas RS(10, 4) survives only 3.',
                  detail: '3x replication has 3 copies total so losing 3 copies loses data (survives 2); RS(10,4) survives 4.',
                },
              ]}
              correctId="a"
              explanation="Because disk timeouts and checksums locate missing chunks (erasures rather than unlocated errors), RS(k, 4) MDS codes tolerate all 4 simultaneous failures. For 120 PB logical data, RS(10, 4) uses 120 × (14/10) = 168 PB (saving 192 PB vs. 360 PB). RS(20, 4) uses 120 × (24/20) = 144 PB, but widens degraded-read and single-node rebuild fan-in from 10× to 20×—doubling cross-rack repair bandwidth and increasing straggler p99 tail latency."
            />
          ),
          terms: ['MDS', 'RS(10,4)', 'Erasure', 'Degraded Read', 'Singleton Bound'],
          notes: (
            <p>
              In storage architecture reviews, always balance <strong>storage tax</strong> (<MathFormula tex="m/k" />)
              against <strong>repair fan-in</strong> (<MathFormula tex="k" />) and <strong>failure-domain count</strong>{' '}
              (you need at least <MathFormula tex="k + m" /> independent hosts/racks!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'gf256-and-matrices',
      number: '6.1.2',
      title: 'Galois Field GF(2⁸) Arithmetic & Vandermonde vs. Cauchy',
      depth: 'internals',
      summary:
        'Why standard integers/floats break byte-level parity math, hand-worked 2-byte GF(2⁸) multiplication mod 0x11d, shift-reduce code, and Cauchy vs. Vandermonde matrices.',
      terms: ['GF(2⁸)', 'Irreducible Polynomial', '0x11d', 'Vandermonde', 'Cauchy Matrix', 'CRS'],
      slides: [
        {
          id: 'gf256-why-and-hand-math',
          title: 'Why Regular Byte Math Fails & Hand-Worked GF(2⁸) Multiplication',
          subtitle: 'Every 8-bit byte is a degree-7 polynomial over F₂; addition is XOR, and multiplication stays 8 bits mod 0x11d.',
          tag: 'Finite Fields',
          fragments: 2,
          takeaway:
            'Regular integer arithmetic mod 256 lacks inverses for even numbers and integer/float sums overflow or round; GF(2⁸) modulo 0x11d keeps every sum and product in 8 bits with exact division.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                  <div className="panel-box-title">Why Normal Arithmetic Breaks Storage Codes</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>
                      <strong><code>uint8_t</code> mod 256 (Not a Field!):</strong> Even bytes have no inverse and form
                      zero divisors (<span className="mono">2 × 128 = 256 ≡ 0 mod 256</span>). Matrix inversion during
                      recovery crashes whenever a pivot is even!
                    </li>
                    <li>
                      <strong>64-bit Integers:</strong> Multiplying and summing 8-bit bytes grows beyond 8 bits (16/32/64
                      bits), inflating parity chunk size above data chunk size.
                    </li>
                    <li>
                      <strong>IEEE-754 Floats:</strong> Rounding errors destroy bit-exact lossless recovery.
                    </li>
                  </ul>
                </div>

                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">The GF(2⁸) Polynomial Rules (Mod 0x11d)</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Byte ↔ Polynomial:</strong> Byte <span className="mono">b₇…b₀</span> represents{' '}
                        <MathFormula tex="b_7x^7 + \dots + b_1x + b_0" /> over <MathFormula tex="\mathbb{F}_2 = \{0,1\}" />.
                      </li>
                      <li>
                        <strong>Addition / Subtraction = XOR (<span className="mono">^</span>):</strong> Zero carries!{' '}
                        <MathFormula tex="1 + 1 = 0" />, so <span className="mono">a + b = a - b = a ^ b</span>.
                      </li>
                      <li>
                        <strong>Multiply mod <span className="mono">0x11d</span>:</strong> Multiply polynomials and reduce
                        modulo <MathFormula tex="P(x) = x^8 + x^4 + x^3 + x^2 + 1" /> (<span className="mono">0x11d</span>):
                        whenever <MathFormula tex="x^8" /> appears, substitute{' '}
                        <MathFormula tex="x^8 \equiv x^4 + x^3 + x^2 + 1" /> (<span className="mono">0x1d</span>)!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>

              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Hand-Worked 2-Byte Example: Compute 0xAE × 0x05 in GF(2⁸) (Mod 0x11d)
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    <div>
                      <strong>Inputs:</strong>{' '}
                      <span className="mono">a = 0xAE = 1010 1110₂</span> (<MathFormula tex="x^7+x^5+x^3+x^2+x" />),{' '}
                      <span className="mono">b = 0x05 = 0000 0101₂</span> (<MathFormula tex="x^2 + 1" />). Expand{' '}
                      <span className="mono">a × (x² + 1) = (a × x²) ⊕ (a × 1)</span>:
                    </div>
                    <ol style={{ margin: '0.35rem 0 0', paddingLeft: '1.25rem' }}>
                      <li>
                        <strong>Compute <span className="mono">a × x</span> (shift left 1 + reduce if bit 7 was 1):</strong>{' '}
                        <span className="mono">0xAE &lt;&lt; 1 = 1 0101 1100₂ (0x15C)</span>. Bit 8 overflowed! Drop{' '}
                        <MathFormula tex="x^8" /> (<span className="mono">0x5C = 0101 1100₂</span>) and XOR with{' '}
                        <span className="mono">0x1D (0001 1101₂)</span> → <span className="mono">0100 0001₂ = 0x41</span>.
                      </li>
                      <li>
                        <strong>Compute <span className="mono">a × x²</span> (shift <span className="mono">0x41</span> left 1):</strong>{' '}
                        <span className="mono">0x41 &lt;&lt; 1 = 1000 0010₂ = 0x82</span>. High bit of <span className="mono">0x41</span>{' '}
                        was <span className="mono">0</span>, so NO <span className="mono">0x1D</span> reduction needed!
                      </li>
                      <li>
                        <strong>Add (XOR) partial terms for <span className="mono">x² + 1</span>:</strong>{' '}
                        <span className="mono">0x82 ⊕ 0xAE = 1000 0010₂ ⊕ 1010 1110₂ = 0010 1100₂ = 0x2C</span>! Exact 8-bit byte!
                      </li>
                    </ol>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Pause and verify Step 1–3 by hand! In ordinary integers, <code>174 × 5 = 870</code> (overflows 8 bits into
                2 bytes!). In <code>GF(2⁸)</code> modulo <code>0x11d</code>, <code>0xAE × 0x05 = 0x2C</code>—fitting
                cleanly in <strong>1 byte</strong>, with zero precision loss, and possessing a unique inverse{' '}
                <code>0x2C × 0x05⁻¹ = 0xAE</code> so lost chunks can always be solved back.
              </p>
              <p>
                Notice why <code>0xAE × 0x02 = 0x41</code> triggered an XOR with <code>0x1D</code> while{' '}
                <code>0x41 × 0x02 = 0x82</code> did not: the top bit (<code>x⁷</code>) of <code>0xAE</code> (`1010 1110`)
                was <code>1</code>, so shifting left pushed a term into <code>x⁸</code>, whereas the top bit of{' '}
                <code>0x41</code> (`0100 0001`) was <code>0</code>.
              </p>
            </>
          ),
        },
        {
          id: 'gf256-arithmetic-walkthrough',
          title: 'GF(2⁸) Shift-Reduce C Kernel & Why Storage Uses 0x11d (Not AES 0x11b)',
          subtitle: 'Branchless xtime() polynomial reduction in C and primitive vs. irreducible polynomials.',
          tag: 'Kernel Mechanics',
          fragments: 1,
          takeaway:
            'gf_xtime() multiplies by x (0x02) with a single shift + conditional XOR 0x1d; primitive polynomial 0x11d makes 0x02 generate all 255 nonzero bytes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="GF(2⁸) Shift-Reduce & Russian Peasant Multiplication"
                filename="gf256.c"
                language="c"
                code={GF_MUL_CODE}
                steps={[
                  {
                    title: 'xtime(): Multiply a Byte by x (0x02)',
                    lines: [2, 3, 4, 5, 6, 7],
                    tag: 'Modulo 0x11d',
                    explanation:
                      'Left-shifting multiplies polynomial a(x) by x. If bit 7 (a & 0x80) was 1, shifting produces x^8; XOR with 0x1d (= x^4+x^3+x^2+1) replaces x^8 with its mod-0x11d remainder.',
                  },
                  {
                    title: 'Addition in GF(2⁸) = Single-Cycle XOR',
                    lines: [12],
                    tag: 'Carryless',
                    explanation:
                      'Polynomial coefficients live in F_2 ({0, 1}), so 1 + 1 = 0 with NO carry propagation between bits. Subtraction and addition are both identical to XOR (^=)!',
                  },
                  {
                    title: 'Bit-by-Bit Russian Peasant Loop',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16, 17],
                    tag: 'Exact 8-bit',
                    explanation:
                      'Loops over the 8 bits of b: whenever bit 0 of b is set, XOR the current shifted power of a into res, then advance a = gf_xtime(a) and b >>= 1. Matches 0xAE × 0x05 = 0x2C!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Why Storage Codes Use 0x11d While AES Uses 0x11b">
                  Both <code>0x11b</code> (<MathFormula tex="x^8+x^4+x^3+x+1" />) and <code>0x11d</code> (
                  <MathFormula tex="x^8+x^4+x^3+x^2+1" />) are irreducible over <MathFormula tex="\mathbb{F}_2" />.
                  However, <code>0x11d</code> is <strong>primitive</strong> with generator <code>0x02</code>—meaning
                  powers <MathFormula tex="2^0, 2^1, \dots, 2^{254}" /> cycle through all 255 nonzero bytes (essential for
                  log/antilog tables and RAID-6 <MathFormula tex="Q" />)! Under AES&apos;s <code>0x11b</code>,{' '}
                  <code>0x02</code> has order 51, not 255 (AES uses <code>0x03</code> as its generator instead).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <code>gf_mul_russian_peasant(0xAE, 0x05)</code> through lines 9–17 to connect the C code to the
                hand calculation on the previous slide:
              </p>
              <ul>
                <li>
                  <strong>Iteration <code>i = 0</code> (<code>b = 0x05</code>, LSB = 1):</strong> Line 12 adds{' '}
                  <code>a = 0xAE</code> into <code>res</code> (<code>res = 0xAE</code>). Line 13 computes{' '}
                  <code>gf_xtime(0xAE) = 0x41</code>; <code>b</code> becomes <code>0x02</code>.
                </li>
                <li>
                  <strong>Iteration <code>i = 1</code> (<code>b = 0x02</code>, LSB = 0):</strong> Line 12 skips. Line 13
                  computes <code>gf_xtime(0x41) = 0x82</code>; <code>b</code> becomes <code>0x01</code>.
                </li>
                <li>
                  <strong>Iteration <code>i = 2</code> (<code>b = 0x01</code>, LSB = 1):</strong> Line 12 XORs{' '}
                  <code>res = 0xAE ^ 0x82 = 0x2C</code>! Iterations 3–7 have <code>b == 0</code> and finish with{' '}
                  <code>return 0x2C</code>.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'vandermonde-vs-cauchy',
          title: 'Vandermonde Inversion Traps vs. Cauchy Reed–Solomon (CRS)',
          subtitle: 'Why naive Vandermonde parity rows fail MDS invertibility, and how Cauchy matrices enable pure-XOR schedules.',
          tag: 'Matrix Conditioning',
          fragments: 2,
          takeaway:
            'A systematic matrix formed from raw Vandermonde rows can have singular k×k submatrices (det = 0); a Cauchy matrix C[i,j] = 1/(xᵢ ⊕ yⱼ) guarantees every square submatrix is invertible and maps to pure-XOR schedules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <VandermondeVsCauchySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Systematic Encoding &amp; Recovery Equations (Variables Defined)</div>
                  <MathFormula
                    tex="\mathbf{c} = G \cdot \mathbf{d} = \begin{bmatrix} I_k \\ P_{m \times k} \end{bmatrix} \mathbf{d}, \qquad \hat{\mathbf{d}} = G_{\text{surv}}^{-1} \cdot \mathbf{c}_{\text{surv}}"
                    display
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                    <strong>Variables:</strong> <MathFormula tex="\mathbf{d}" /> = <span className="mono">k×1</span>{' '}
                    data vector (<MathFormula tex="D_0 \dots D_{k-1}" />); <MathFormula tex="\mathbf{c}" /> ={' '}
                    <span className="mono">(k+m)×1</span> codeword vector; <MathFormula tex="I_k" /> ={' '}
                    <span className="mono">k×k</span> identity (keeps data chunks unmodified!);{' '}
                    <MathFormula tex="P_{m \times k}" /> = parity submatrix; <MathFormula tex="G_{\text{surv}}" /> = any{' '}
                    <span className="mono">k×k</span> submatrix of surviving rows.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">The Famous Plank Vandermonde Bug</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In a raw non-systematic Vandermonde matrix <MathFormula tex="V[i, j] = \alpha_i^j" />, every{' '}
                      <MathFormula tex="k \times k" /> submatrix is invertible. However, stacking <MathFormula tex="I_k" />{' '}
                      on top of raw Vandermonde rows breaks MDS: certain <MathFormula tex="k \times k" /> subsets of{' '}
                      <MathFormula tex="[I_k \mid V_{\text{bot}}]^T" /> have <MathFormula tex="\det = 0" /> (singular!)
                      unless transformed via <MathFormula tex="V \cdot V_{\text{top}}^{-1}" />.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, height: '100%' }}>
                    <div className="panel-box-title">Cauchy Invertibility &amp; CRS XOR Scheduling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Any <MathFormula tex="m \times k" /> Cauchy matrix{' '}
                      <MathFormula tex="C[i,j] = 1 / (x_i \oplus y_j)" /> (<MathFormula tex="X \cap Y = \emptyset" />)
                      remains MDS in systematic form <MathFormula tex="[I_k \mid C]^T" /> because every square
                      submatrix of <MathFormula tex="C" /> has <MathFormula tex="\det \ne 0" />! Better yet, each{' '}
                      <MathFormula tex="\mathrm{GF}(2^8)" /> element expands into an <span className="mono">8×8</span>{' '}
                      binary matrix over <MathFormula tex="\mathbb{F}_2" />, converting GF multiplies into{' '}
                      <strong>pure XOR schedules</strong> (Cauchy Reed–Solomon).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the SVG diagram from left to right. Storage systems mandate{' '}
                <strong>systematic encoding</strong> (<MathFormula tex="G = [I_k \mid P]^T" />) so normal reads of{' '}
                <MathFormula tex="D_i" /> stream plaintext straight off disk with zero matrix decoding.
              </p>
              <p>
                If you naively stack <MathFormula tex="I_k" /> above raw Vandermonde rows (as in early RS tutorials),
                certain combinations of surviving data + parity rows become linearly dependent (<code>det = 0</code>),
                causing catastrophic data loss at <MathFormula tex="m" /> erasures! Systematic{' '}
                <strong>Cauchy matrices</strong> eliminate that trap unconditionally, and let software either run
                XOR-only CRS bit-matrices (<code>Jerasure</code>) or vectorize <code>GF(2⁸)</code> shuffles directly (Intel{' '}
                <code>ISA-L</code>&apos;s <code>gf_gen_cauchy1_matrix()</code>).
              </p>
            </>
          ),
        },
        {
          id: 'check-gf256-cauchy',
          title: 'Retrieval Check: GF(2⁸) & Cauchy vs. Vandermonde',
          subtitle: 'Verify Galois Field properties and why systematic Cauchy matrices guarantee MDS recovery.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An engineer implements systematic RS(10, 4) over bytes. To avoid floating point, they consider using 8-bit unsigned integer arithmetic modulo 256 (uint8_t) for parity rows, or using a raw Vandermonde parity block directly beneath an I₁₀ identity matrix."
              prompt="Why do BOTH ideas fail, and how do GF(2⁸) + Cauchy matrices fix them?"
              options={[
                {
                  id: 'a',
                  label: 'Modulo 256 fails because addition overflows 8 bits; Vandermonde fails because its rows are limited to k ≤ 4.',
                  detail: 'Modulo 256 wraps to 8 bits, and Vandermonde works up to 255 rows if transformed properly.',
                },
                {
                  id: 'b',
                  label: 'Modulo 256 is a ring (not a field—even numbers like 2 have no multiplicative inverse for matrix inversion), and raw Vandermonde stacked beneath I_k can produce singular k×k submatrices; GF(2⁸) modulo 0x11d is a true 256-element field, and systematic Cauchy matrices [I_k | C]^T guarantee every k×k subset is invertible.',
                  detail: 'Every nonzero element in GF(2^8) is invertible, and every square submatrix of a Cauchy matrix C[i,j]=1/(x_i^y_j) has nonzero determinant.',
                },
                {
                  id: 'c',
                  label: 'GF(2⁸) cannot use XOR for addition; Cauchy matrices double storage overhead from 1.4× to 2.8×.',
                  detail: 'GF(2^8) addition IS XOR, and Cauchy RS(10,4) has the exact same 1.4× MDS overhead.',
                },
                {
                  id: 'd',
                  label: 'Both ideas actually succeed for single-chunk losses, so neither needs to be changed for 4-failure tolerance.',
                  detail: '4-failure tolerance requires every 10×10 surviving submatrix to be invertible.',
                },
              ]}
              correctId="b"
              explanation="Arithmetic modulo 256 (Z/256Z) has zero divisors (2 × 128 ≡ 0 mod 256), so matrix inversion during recovery fails whenever a pivot is even. GF(2⁸) modulo irreducible 0x11d is a true finite field where addition is XOR and every nonzero byte has an inverse. Furthermore, systematic Cauchy matrices [I_k | C]^T guarantee unconditionally that every square submatrix is invertible—avoiding the classic raw-Vandermonde singular-subset trap."
            />
          ),
          terms: ['GF(2⁸)', '0x11d', 'Cauchy Matrix', 'Vandermonde', 'MDS'],
          notes: (
            <p>
              In modern libraries like Intel <code>ISA-L</code>, <code>gf_gen_cauchy1_matrix()</code> is the standard
              default matrix generator for systematic Reed–Solomon pools.
            </p>
          ),
        },
      ],
    },
  ],
};
