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

function VandermondeVsCauchySvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Vandermonde encoding matrices (potential singular submatrices if not extended carefully) versus Cauchy encoding matrices (every square submatrix invertible and convertible to XOR schedules)"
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
      <text x="208" y="98" textAnchor="middle" fontSize="8" fill="var(--warn)">
        Trap: Naive V appended directly under Iₖ can yield SINGULAR k×k subsets!
      </text>
      <text x="208" y="142" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Fix (Plank / ISA-L): Invert top k×k of V (or pick distinct generators)
      </text>
      <text x="208" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        so every combination of k surviving rows stays full rank.
      </text>

      <rect x="418" y="10" width="388" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Cauchy Matrix: C[i, j] = 1 / (xᵢ ⊕ yⱼ)
      </text>
      <text x="612" y="47" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Distinct sets X ∩ Y = ∅ in GF(2⁸) (k + m ≤ 256)
      </text>
      <rect x="434" y="60" width="356" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="612" y="80" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        Theorem: EVERY square submatrix of C is invertible!
      </text>
      <text x="612" y="98" textAnchor="middle" fontSize="8" fill="var(--text)">
        Systematic MDS guaranteed unconditionally for any k, m.
      </text>
      <text x="612" y="142" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Cauchy Reed–Solomon (CRS): Replaces GF(2ʷ) multiplications with a
      </text>
      <text x="612" y="160" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        w×w binary bit-matrix → pure XOR schedules (Jerasure / fast software)!
      </text>
    </svg>
  );
}

export const reedSolomonAndGf256Topic: Topic = {
  id: 'reed-solomon-and-gf256',
  number: '6.1',
  title: 'Exabyte Storage Math: MDS Bounds, GF(2⁸) & Cauchy RS',
  summary:
    'Why 3x replication breaks exabyte budgets, Singleton MDS bounds for RS(k, m), Galois Field GF(2⁸) arithmetic modulo 0x11d, and Vandermonde vs. Cauchy matrix invertibility.',
  status: 'ready',
  sections: [
    {
      id: 'mds-and-3x-collapse',
      number: '6.1.1',
      title: 'Why 3x Replication Collapses & RS(k, m) MDS Bounds',
      depth: 'concept',
      summary:
        'Exabyte CAPEX economics of 3x replication (200% overhead) vs. Reed–Solomon MDS codes (40% overhead with 2× higher fault tolerance).',
      terms: ['3x Replication', 'Reed-Solomon', 'MDS', 'Singleton Bound', 'Erasure Code'],
      slides: [
        {
          id: 'replication-vs-rs-economics',
          title: 'Stage 1/2 — Exabyte Economics & The Singleton MDS Lower Bound',
          subtitle: '3x replication burns 200% extra hardware for 2-fault tolerance; RS(10,4) burns 40% for 4-fault tolerance.',
          tag: 'First Principles',
          fragments: 1,
          takeaway:
            'By the Singleton Bound (d_min ≤ n − k + 1), an RS(k, m) Maximum Distance Separable (MDS) code achieves the information-theoretic optimum: any k of n = k + m chunks reconstruct the object.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Raw Storage Needed for 100 PB Logical Dataset (3x Replication vs. Erasure Coding)"
                defaultScale="linear"
                items={[
                  { label: '3x Replication', sublabel: 'Tolerates 2 failures (200% tax)', value: 300, displayValue: '300 PB (3.00×)', tone: 'danger' },
                  { label: 'RS(6, 3)', sublabel: 'Tolerates 3 failures (50% tax)', value: 150, displayValue: '150 PB (1.50×)', tone: 'warn' },
                  { label: 'RS(10, 4)', sublabel: 'Tolerates 4 failures (40% tax)', value: 140, displayValue: '140 PB (1.40×)', tone: 'accent' },
                  { label: 'Azure LRC(12, 2, 2)', sublabel: 'Tolerates 3–4 failures (33% tax)', value: 133, displayValue: '133 PB (1.33×)', tone: 'teal' },
                ]}
              />
              <Fragment index={1}>
                <Derivation
                  title="Singleton Bound & MDS Optimal Storage Overhead"
                  revealAllByDefault={false}
                  steps={[
                    {
                      label: 'Singleton Bound for Linear [n, k, d_min] Codes',
                      tex: 'd_{\\min} \\le n - k + 1 = m + 1',
                      note: 'A code can tolerate up to (d_min − 1) erasures. You can NEVER tolerate more erasures than parity chunks m.',
                    },
                    {
                      label: 'Maximum Distance Separable (MDS) Equality',
                      tex: 'd_{\\min} = m + 1 \\implies \\text{any } k \\text{ of } n = k + m \\text{ chunks recover } D_0 \\dots D_{k-1}',
                      note: 'Storage overhead = n / k = 1 + m / k. For RS(10, 4): 1.40× storage vs. 3.00× for 3-way replication!',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                At 100 PB of user data, <strong>3× replication</strong> demands <strong>300 PB</strong> of raw disks,
                racks, switches, and datacenter power—yet still survives only <strong>2</strong> simultaneous chunk
                losses! Moving to <strong>RS(10, 4)</strong> cuts physical hardware from 300 PB down to{' '}
                <strong>140 PB</strong> (saving 160 PB = thousands of HDDs and megawatts) while simultaneously doubling
                fault tolerance to <strong>4</strong> lost drives/racks.
              </p>
              <p>
                Why did we specify <em>erasure</em> coding rather than <em>error</em> coding? In storage systems, drives
                and checksums (CRC32C / T10-PI / ZFS Merkle hashes) already tell us <strong>which</strong> chunks are
                missing or corrupt (an <em>erasure</em> with known position), letting <MathFormula tex="m" /> parity
                chunks repair <MathFormula tex="m" /> erasures rather than only <MathFormula tex="\lfloor m/2 \rfloor" />{' '}
                unlocated errors.
              </p>
            </>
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
        'Why regular integers overflow/fail division, how GF(2⁸) turns addition into XOR and multiplication into polynomial reduction modulo 0x11d, and Cauchy vs. Vandermonde matrices.',
      terms: ['GF(2⁸)', 'Irreducible Polynomial', '0x11d', 'Vandermonde', 'Cauchy Matrix', 'CRS'],
      slides: [
        {
          id: 'gf256-arithmetic-walkthrough',
          title: 'Stage 3 — Galois Field GF(2⁸): Exact Byte Arithmetic Without Overflow',
          subtitle: 'Every 8-bit byte is a degree-7 polynomial over F₂; addition is XOR, and multiplication stays 8 bits.',
          tag: 'Finite Fields',
          fragments: 1,
          takeaway:
            'In GF(2⁸), every nonzero byte has an exact multiplicative inverse and every result fits cleanly in 8 bits: addition is XOR, and multiplication reduces modulo primitive polynomial 0x11d.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="GF(2⁸) Branchless Shift-Reduce & Russian Peasant Multiplication"
                filename="gf256.c"
                language="c"
                code={GF_MUL_CODE}
                steps={[
                  {
                    title: 'xtime(): Multiply a Byte by x (0x02)',
                    lines: [2, 3, 4, 5, 6, 7],
                    tag: 'Modulo 0x11d',
                    explanation:
                      'Left-shifting multiplies polynomial a(x) by x. If bit 7 (x^7) overflows into x^8, XOR with 0x1d (= x^4+x^3+x^2+1) cancels x^8 using x^8 ≡ x^4+x^3+x^2+1 (mod 0x11d).',
                  },
                  {
                    title: 'Addition in GF(2⁸) = Single-Cycle XOR',
                    lines: [12],
                    tag: 'Carryless',
                    explanation:
                      'Polynomial coefficients live in F_2 ({0,1}), so 1 + 1 = 0 with NO carry propagation between bits. Subtraction and addition are both identical to XOR!',
                  },
                  {
                    title: 'Bit-by-Bit Polynomial Multiplication',
                    lines: [9, 10, 11, 12, 13, 14, 15, 16],
                    tag: 'Exact 8-bit',
                    explanation:
                      'Example: 0xAE × 0x02 -> (0xAE << 1) = 0x15C; drop x^8 (0x5C) ^ 0x1D = 0x41. Zero precision loss, and every nonzero byte has a unique inverse a⁻¹!',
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
                Why can&apos;t we use normal 64-bit integer or floating-point arithmetic for <MathFormula tex="k+m" />{' '}
                equations? Integers modulo <MathFormula tex="2^8" /> are not a field (even numbers have no inverse: you
                cannot divide by 2!), regular integer sums grow wider than 8 bits (expanding data size!), and floating
                point loses exact bit precision.
              </p>
              <p>
                <strong>Galois Field</strong> <MathFormula tex="\mathrm{GF}(2^8)" /> has{' '}
                <MathFormula tex="2^8 = 256" /> elements—every byte <code>0x00..0xFF</code>—closed under addition,
                subtraction, multiplication, and division (for nonzero elements), guaranteeing exact lossless bit
                reconstruction.
              </p>
            </>
          ),
        },
        {
          id: 'vandermonde-vs-cauchy',
          title: 'Stage 3/4 — Vandermonde Inversion Traps vs. Cauchy Matrices',
          subtitle: 'Why naive Vandermonde parity rows fail MDS invertibility, and why Cauchy Reed–Solomon wins.',
          tag: 'Matrix Conditioning',
          fragments: 1,
          takeaway:
            'A systematic matrix formed from a raw Vandermonde matrix can have singular k×k submatrices; a Cauchy matrix C[i,j] = 1/(xᵢ ⊕ yⱼ) guarantees every square submatrix is invertible and converts into pure-XOR schedules.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VandermondeVsCauchySvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The Famous Plank Vandermonde Bug</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a non-systematic Vandermonde matrix, every <MathFormula tex="k \times k" /> submatrix is
                      invertible. However, software needs <strong>systematic</strong> codes (the first{' '}
                      <MathFormula tex="k" /> chunks stay unmodified plaintext!). Placing <MathFormula tex="I_k" /> on top
                      and raw Vandermonde rows below breaks the all-submatrices-invertible property unless you transform
                      via <MathFormula tex="V \cdot V_{\text{top}}^{-1}" /> (or pick specialized generators).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Cauchy + Binary Bit-Matrices Scale</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Any <MathFormula tex="m \times k" /> Cauchy matrix <MathFormula tex="C" /> over{' '}
                      <MathFormula tex="\mathrm{GF}(2^8)" /> remains MDS in systematic form{' '}
                      <MathFormula tex="[I_k \mid C]^T" /> because inverting any subset of rows maps to inverting a smaller
                      square Cauchy submatrix—whose determinant is provably nonzero whenever <MathFormula tex="x_i, y_j" />{' '}
                      are distinct!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the practical engineering consequence: <strong>systematic encoding</strong> is mandatory in
                storage systems so normal reads of <MathFormula tex="D_i" /> require zero decoding math (you just read
                chunk <MathFormula tex="D_i" /> directly). Under systematic Cauchy RS, you always verify/recover via{' '}
                <MathFormula tex="G_{\text{survivors}}^{-1}" /> over <MathFormula tex="\mathrm{GF}(2^8)" />.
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
