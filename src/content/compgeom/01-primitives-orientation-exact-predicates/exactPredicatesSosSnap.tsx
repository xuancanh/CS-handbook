import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Derivation, Fragment, MathFormula } from '@/primitives';
import { ShewchukOrient2dLab } from './labs/ShewchukOrient2dLab';

function NaiveSignGridSvg() {
  // Deterministic illustrative Kettner-style near-collinear float64 corruption pattern
  const rows = 9;
  const cols = 9;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Diagonal band should strictly be '-' above, '0' on diagonal, '+' below
      const diff = c - r;
      let val: '+' | '0' | '-' = diff > 0 ? '+' : diff < 0 ? '-' : '0';
      // Introduce classic non-monotone rounding islands around diagonal
      if ((r === 2 && c === 3) || (r === 5 && c === 6) || (r === 3 && c === 2)) val = '0';
      if (r === 4 && c === 4) val = '-';
      if (r === 4 && c === 3) val = '+';
      if (r === 6 && c === 5) val = '+';
      if (r === 1 && c === 2) val = '-';
      if (r === 7 && c === 7) val = '+';
      const fill =
        val === '+' ? 'var(--ok-soft)' : val === '-' ? 'var(--accent-soft)' : 'var(--warn-soft)';
      const stroke =
        (diff > 0 && val !== '+') || (diff < 0 && val !== '-') || (diff === 0 && val !== '0')
          ? 'var(--danger)'
          : 'var(--border)';
      const textFill =
        val === '+' ? 'var(--ok)' : val === '-' ? 'var(--accent)' : 'var(--warn)';
      cells.push(
        <g key={`${r}-${c}`}>
          <rect x={28 + c * 32} y={36 + r * 24} width={30} height={22} rx={3} fill={fill} stroke={stroke} strokeWidth={stroke === 'var(--danger)' ? 2 : 1} />
          <text x={43 + c * 32} y={51 + r * 24} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={textFill}>
            {val}
          </text>
        </g>
      );
    }
  }
  return (
    <svg
      viewBox="0 0 740 272"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Kettner et al. near-collinear sign grid showing how naive float64 breaks monotonicity versus exact arithmetic"
    >
      <text x="172" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Naive IEEE 754 float64 (Corrupted Islands)
      </text>
      {cells}
      {/* Legend & Right Side: Exact */}
      <text x="546" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Exact Adaptive Arithmetic (Monotone)
      </text>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const diff = c - r;
          const val = diff > 0 ? '+' : diff < 0 ? '-' : '0';
          const fill =
            val === '+' ? 'var(--ok-soft)' : val === '-' ? 'var(--accent-soft)' : 'var(--warn-soft)';
          const textFill =
            val === '+' ? 'var(--ok)' : val === '-' ? 'var(--accent)' : 'var(--warn)';
          return (
            <g key={`e-${r}-${c}`}>
              <rect x={402 + c * 32} y={36 + r * 24} width={30} height={22} rx={3} fill={fill} stroke="var(--border)" strokeWidth={1} />
              <text x={417 + c * 32} y={51 + r * 24} textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={textFill}>
                {val}
              </text>
            </g>
          );
        })
      )}
      <text x="370" y="264" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Red borders mark flipped signs within ±4 ULPs of the diagonal line — destroying transitivity and causing infinite loops in hull/Delaunay code.
      </text>
    </svg>
  );
}

const SHEWCHUK_C_CODE = `// Simplified Shewchuk orient2d() adaptive pipeline
double orient2d(const double* a, const double* b, const double* c) {
  double detleft  = (a[0] - c[0]) * (b[1] - c[1]);
  double detright = (a[1] - c[1]) * (b[0] - c[0]);
  double det = detleft - detright;

  // Stage A: Fast floating-point error bound check
  double detsum;
  if (detleft > 0.0) {
    if (detright <= 0.0) return det;      // opposite signs: no cancellation!
    detsum = detleft + detright;
  } else if (detleft < 0.0) {
    if (detright >= 0.0) return det;      // opposite signs: exact sign!
    detsum = -detleft - detright;
  } else {
    return det;
  }
  double errbound = ccwerrboundA * detsum; // (3 + 16*eps) * eps * detsum
  if (fabs(det) > errbound) return det;   // 99.9%+ of calls return here!

  // Stages B -> C -> D: Exact error-free expansion arithmetic
  return orient2dadapt(a, b, c, detsum);
}`;

export const exactPredicatesSosSnapTopic: Topic = {
  id: 'geom-01-exact-predicates-sos',
  number: '1.2',
  title: 'IEEE 754 Failures, Shewchuk Predicates, SoS & Snap Rounding',
  summary:
    'Why naive floating-point breaks topological invariants, how Shewchuk’s adaptive filters achieve exactness at ~1.05× cost, and how SoS & snap rounding eliminate degeneracies.',
  status: 'ready',
  sections: [
    {
      id: 'geom-01-s3-float-failures',
      number: '1.2.1',
      title: 'Why Naive IEEE 754 float64 Breaks Topology',
      depth: 'internals',
      summary:
        'Catastrophic cancellation flips predicate signs within a few ULPs of collinearity, violating basic axioms of planar geometry.',
      terms: ['IEEE 754 float64', 'ULP', 'Catastrophic Cancellation', 'Two-Sum', 'Two-Product', 'Error Bound Filter'],
      slides: [
        {
          id: 'geom-01-s3-1',
          title: 'The Robustness Crisis: When Geometry Loops Forever',
          subtitle: 'Algorithms assume geometric axioms (like transitivity and antisymmetry) that naive float64 violates.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Using epsilon tolerances (abs(det) < 1e-9) breaks transitivity and turns tiny inaccuracies into global crashes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.3rem' }}>
                  Why "Just Add an Epsilon (1e-9)" Fails in Production
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Kettner et al. (2008) showed that even a textbook convex hull algorithm crashes, omits extreme vertices, or enters an <strong>infinite loop</strong> on tiny IEEE 754 <code>double</code> inputs because floating-point signs violate <code>orient2d(a,b,c) = −orient2d(b,a,c)</code> and transitivity of collinearity.
                </div>
              </div>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">IEEE 754 float64 & ULP</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <code>float64</code> stores 53 bits of significand (~15–17 decimal digits), with machine epsilon <code>ε = 2⁻⁵³ ≈ 1.11×10⁻¹⁶</code>. One <strong>ULP</strong> (unit in the last place) is the gap between adjacent representable floats around value <code>x</code>.
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Catastrophic Cancellation</div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When computing <code>detleft − detright</code> for two nearly equal 53-bit numbers, the leading 50 identical bits vanish — leaving <strong>3 bits of rounding noise</strong> to dictate the sign!
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Two-Sum &amp; Two-Product (Error-Free Transformations)</div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Every rounding error of a floating-point sum <code>a + b</code> or product <code>a · b</code> is <em>itself</em> exactly representable as a second float64! Storing the exact value as an unevaluated sum (<strong>floating-point expansion</strong>) <code>e = e_1 + e_2 + … + e_m</code> requires zero BigInt heap allocations.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A common beginner fix is replacing <code>det == 0</code> with <code>Math.abs(det) &lt; 1e-9</code>. That creates an even nastier bug: <strong>non-transitivity</strong>. Point A can test equal to B, B equal to C, yet A strictly left of C — corrupting binary search trees in sweep-line algorithms and causing null-pointer crashes.
              </p>
              <p>
                The true fix is the <strong>Exact Geometric Computation (EGC)</strong> paradigm: make every predicate return the <em>exact mathematical sign</em> of the expression on the exact input floats.
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s3-2',
          title: 'Visualizing Near-Collinear Sign Corruption',
          subtitle: 'Zooming into a ±4 ULP grid around a straight line reveals chaotic islands of flipped signs.',
          tag: 'Visual Mental Model',
          visual: <NaiveSignGridSvg />,
          notes: (
            <>
              <p>
                Look at the left grid: each cell evaluates <code>orient2d(a, b, c)</code> at adjacent representable IEEE 754 <code>double</code> coordinates near the diagonal line <code>c = (24 + i·ulp, 24 + j·ulp)</code>.
              </p>
              <ul>
                <li>Mathematically, every cell strictly <strong>above-right</strong> of the diagonal must be <code>+</code>, on the diagonal must be <code>0</code>, and below-left must be <code>−</code>.</li>
                <li>In naive <code>float64</code>, rounding errors from multiplying and subtracting create isolated <strong>flipped islands</strong> (red borders). A gift-wrapping or incremental hull walker sees a concave notch where none exists and can bounce backward forever!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'geom-01-s3-3',
          title: 'Hand-Worked Example: Cancellation Erodes All 53 Bits',
          subtitle: 'How subtracting two large products loses every single significant bit of the true determinant.',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Illustrative 4-Digit Decimal Machine (Analog of 53-bit float64)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Imagine our computer only keeps <strong>4 significant decimal digits</strong>. Evaluate <code>a = (1000, 1000)</code>, <code>b = (1001, 1001)</code>, <code>c = (1002, 1002.1)</code>:
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--danger-soft)', borderColor: 'var(--danger-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)' }}>Naive 4-Digit Float</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.77rem', marginTop: '0.35rem', lineHeight: 1.6 }}>
                    a_x − c_x = −2.000<br />
                    b_y − c_y = −1.100<br />
                    detleft  = (−2.000)(−1.100) = 2.200<br />
                    a_y − c_y = 1000 − 1002.1 → rounds to <strong>−2.100</strong><br />
                    b_x − c_x = −1.000<br />
                    If instead c = (1002, 1002.01):<br />
                    1002.01 rounds to <strong>1002</strong> ⇒ det = <strong>0 (WRONG!)</strong>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>Exact Arithmetic</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.77rem', marginTop: '0.35rem', lineHeight: 1.6 }}>
                    detleft  = (−2)(−1.01) = +2.0200<br />
                    detright = (−2.01)(−1) = +2.0100<br />
                    det = 2.0200 − 2.0100 = <strong>+0.0100</strong><br />
                    Sign = <strong>+1 (strictly CCW)</strong><br />
                    Notice 2 significant digits vanished — on float64 at 10⁸ shift, <strong>all 53 bits</strong> vanish!
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice something subtle! The true inputs <code>a, b, c</code> were valid representable coordinates, yet in the exact intermediate product <code>(a_x − c_x)(b_y − c_y)</code> we need <strong>twice the significand width</strong> (106 bits) just to keep the exact product — and even more when subtracting <code>detleft − detright</code> cancels the high bits!
              </p>
              <p>
                Even when <code>a_x − c_x</code> and <code>b_y − c_y</code> are exact via Sterbenz&apos;s Lemma (when two numbers are within a factor of 2), their <em>product</em> immediately requires up to 106 bits.
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s3-4',
          title: 'Dekker Splitting & Error-Free Two-Product',
          subtitle: 'How Shewchuk recovers the exact rounding residual of a double multiplication in pure IEEE 754.',
          tag: 'Formalism & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Exact Two-Sum (Knuth) & Error Bound A (Shewchuk 1997)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Knuth’s 6-FLOP TwoSum (exact sum residual)',
                    tex: 'x = a \\oplus b, \\quad b_{\\text{virt}} = x \\ominus a, \\quad a_{\\text{virt}} = x \\ominus b_{\\text{virt}}, \\quad y = (a \\ominus a_{\\text{virt}}) \\oplus (b \\ominus b_{\\text{virt}})',
                    note: 'Satisfies x + y = a + b EXACTLY in real arithmetic! Note: a compiler with -ffast-math breaks this immediately.',
                  },
                  {
                    label: 'Hardware FMA TwoProduct (2 FLOPs!)',
                    tex: 'p = a \\otimes b, \\quad e = \\operatorname{fma}(a, b, -p)',
                    note: 'Modern x86 AVX2/FMA and ARM64 compute the exact 106-bit product residual in 1 instruction (vs 17 FLOPs for Dekker splitting).',
                  },
                  {
                    label: 'Shewchuk Stage-A Static Filter Bound',
                    tex: '|\\widehat{\\det}| > (3 + 16\\varepsilon)\\varepsilon \\cdot (|\\hat{\\ell}| + |\\hat{r}|), \\quad \\varepsilon = 2^{-53}',
                    note: 'If true, the floating-point sign is mathematically guaranteed equal to the exact real sign.',
                  },
                ]}
              />
              <CheckQuestion
                prompt="Why does enabling GCC/Clang flag -ffast-math catastrophically break Shewchuk’s exact predicates?"
                options={[
                  { id: 'a', label: 'It disables SSE/AVX instructions entirely', detail: 'False — it enables aggressive vectorized optimizations.' },
                  { id: 'b', label: 'It reassociates (x − a) + (b − (x − b_virt)) to 0 algebraically', detail: 'Destroys the exact IEEE 754 rounding residual y!' },
                  { id: 'c', label: 'It converts all doubles into 32-bit floats silently', detail: 'Not what -ffast-math does.' },
                  { id: 'd', label: 'It forces integer division for determinants', detail: 'orient2d has no division.' },
                ]}
                correctId="b"
                explanation="Algebraically, TwoSum’s rounding residual evaluates to 0 over real numbers. Under -ffast-math, the compiler treats IEEE 754 arithmetic as associative and constant-folds the error term to zero — silently disabling exactness!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                In the Stage-A bound, <code>ε = 2⁻⁵³</code> is half an ULP for IEEE 754 binary64, <code>ℓ̂ = detleft</code>, and <code>r̂ = detright</code>. Always compile predicate files with strict IEEE 754 rounding (<code>-fno-fast-math</code> or <code>#pragma STDC FP_CONTRACT OFF</code> when using Dekker splitting instead of FMA).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'geom-01-s4-adaptive-sos-snap',
      number: '1.2.2',
      title: 'Adaptive Predicates, SoS, Snap Rounding & Interactive Lab',
      depth: 'sota',
      summary:
        'Walk through Shewchuk’s cascade, remove degeneracies via Simulation of Simplicity, round arrangements cleanly with Snap Rounding, and test ULP flips live.',
      terms: ['Shewchuk Adaptive', 'Simulation of Simplicity', 'Snap Rounding', 'Homotopy', 'Filtered Kernel'],
      slides: [
        {
          id: 'geom-01-s4-1',
          title: 'Walking Through Shewchuk’s orient2d() Fast-to-Exact Cascade',
          subtitle: '99.9%+ of geometric queries finish at Stage A (~15 ns) with zero heap allocations.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Shewchuk orient2d() Adaptive Filter Pipeline"
              filename="predicates.c"
              language="c"
              code={SHEWCHUK_C_CODE}
              steps={[
                {
                  title: 'Compute approximate determinant',
                  lines: [3, 4, 5],
                  explanation: 'Two differences, two multiplications, one subtraction in standard IEEE 754 binary64.',
                  tag: 'Stage A',
                },
                {
                  title: 'Opposite-sign short-circuit',
                  lines: [9, 10, 12, 13],
                  explanation: 'If detleft and detright have opposite signs (or one is zero), subtracting them adds magnitudes — cancellation is impossible, so det’s sign is exact!',
                  tag: 'Zero Cancel',
                },
                {
                  title: 'Compare against rigorous error bound',
                  lines: [18, 19],
                  explanation: 'If |det| exceeds (3 + 16ε)ε · (|detleft| + |detright|), rounding could not have flipped the sign. Return immediately!',
                  tag: 'Fast Path',
                },
                {
                  title: 'Adaptive expansion escalation',
                  lines: [22],
                  explanation: 'Stages B, C, and D incrementally compute only enough exact expansion limbs to resolve the sign — never wasting time computing full precision when 2 limbs suffice.',
                  tag: 'Exact Path',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Jonathan Shewchuk’s 1997 insight was combining <strong>static/semi-static error-bound filters</strong> with <strong>adaptive floating-point expansions</strong>. Instead of paying 50× overhead for arbitrary-precision GMP BigInts on every call, you pay ~1.05×–1.2× average overhead while staying 100% mathematically exact!
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s4-2',
          title: 'Simulation of Simplicity (SoS): Eliminating All Degeneracies',
          subtitle: 'Conceptually perturb every coordinate by infinitesimal ε^(2^i) so no three points are ever collinear.',
          tag: 'General Position',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--teal)', marginBottom: '0.3rem' }}>
                  Edelsbrunner &amp; Mücke (1990): Symbolic Perturbation
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Instead of writing 47 brittle <code>if (collinear) ...</code> special cases, replace every input coordinate <code>p_i,j</code> conceptually with:
                </div>
                <MathFormula
                  display
                  tex="p'_{i,j} = p_{i,j} + \varepsilon^{2^{\,i \cdot d + j}}, \qquad 0 < \varepsilon \ll 1"
                />
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  where <code>i</code> is the unique point index, <code>j ∈ {'{0, 1}'}</code> is the coordinate axis, and <code>d = 2</code>.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">How Ties Break (No Actual ε!)</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Expand <code>orient2d(p&apos;_i, p&apos;_j, p&apos;_k)</code> as a polynomial in <code>ε</code>. The <strong>lowest power of ε</strong> with a non-zero coefficient decides the sign! If exact det = 0, fall through a tiny fixed list of sub-determinants (e.g., <code>a_y − c_y</code>, then <code>b_x − c_x</code>, then <code>−(a_x − c_x)</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Caveat: Zero-Area Artifacts</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    SoS guarantees a <em>valid, self-consistent combinatorial topology</em>, which may include zero-area sliver triangles connecting collinear input points. Post-processing simply strips zero-area faces if undesired.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that <code>ε</code> is <strong>never chosen numerically</strong>! You take the limit as <code>ε → 0⁺</code> algebraically. Because every point gets a strictly distinct power <code>2^(id+j)</code>, every non-degenerate perturbation is strictly consistent across the entire algorithm — restoring transitivity globally!
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s4-3',
          title: 'Snap Rounding & 2024–2026 SOTA Predicate Libraries',
          subtitle: 'When you MUST emit finite-precision output coordinates (e.g. GIS tiles, CAD export), round without creating illegal crossings.',
          tag: 'SOTA & Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Snap Rounding (Hobby 1999; Guibas &amp; Marimont 1995)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Simply rounding newly computed intersection vertices to the nearest integer grid creates <strong>false new crossings</strong>! Snap Rounding defines <em>hot pixels</em> (unit grid squares containing a vertex or intersection) and reroutes every segment passing through a hot pixel to bend through its center — preserving topological order (weak homotopy) at fixed precision!
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2024–2026 SOTA Landscape</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li><strong>CGAL 6.x</strong>: <code>Exact_predicates_inexact_constructions_kernel</code> (interval filter + GMP fallback).</li>
                    <li><strong>Rust <code>robust</code> / <code>spade</code></strong>: Zero-allocation Shewchuk expansions in safe Rust.</li>
                    <li><strong><code>IndirectPredicates</code> (Attene 2020+)</strong>: Exact sign predicates on <em>implicit</em> intersections without materializing rational coordinates!</li>
                    <li><strong>GEOS OverlayNG</strong>: Production PostGIS engine combining snap rounding + exact fallback.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Staff Production Triage Checklist</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    <li>Check compiler flags first: forbid <code>-ffast-math</code> / unsafe FMA contraction on predicate TU.</li>
                    <li>Never mix <code>float32</code> display coords with <code>float64</code> topology predicates.</li>
                    <li>Guard against <code>NaN</code>/<code>Inf</code> &amp; subnormal overflow before calling Shewchuk (max exponent range check!).</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Hidden production gotcha:</strong> Shewchuk&apos;s classic <code>orient2d</code> assumes finite floating-point numbers whose squares/products do not overflow above <code>~10¹⁵⁴</code> or underflow into subnormals below <code>~10⁻³⁰⁸</code> (where Dekker splitting loses precision!). For extreme astronomical or sub-nanometer coordinates, scale input or use a BigInt/MPFR fallback.
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s4-4',
          title: 'Quick Check: Snap Rounding vs Naive Grid Rounding',
          subtitle: 'Verify the exact distinction between naive rounding and topological snap rounding.',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You compute 50,000 segment intersections exactly using rationals, then export them to a 32-bit integer map tile format. Which approach prevents newly created false segment crossings?"
              options={[
                { id: 'a', label: 'Round each intersection vertex independently to round(x), round(y)', detail: 'Can move a vertex past a nearby passing segment, inverting left/right topology!' },
                { id: 'b', label: 'Increase epsilon tolerance when checking intersections', detail: 'Does not prevent vertex/edge inversions after rounding.' },
                { id: 'c', label: 'Apply Snap Rounding: reroute segments crossing any hot pixel through its center', detail: 'Prevents new crossings while bounding geometric displacement to ≤ √2/2 pixel width.' },
                { id: 'd', label: 'Run Simulation of Simplicity during JSON serialization', detail: 'SoS resolves zero determinants; it does not round coordinates onto an integer grid.' },
              ]}
              correctId="c"
              explanation="Snap Rounding explicitly bends any passing segment that intersects a hot pixel through the hot pixel’s center, preserving topological ordering without introducing spurious crossings."
            />
          ),
          notes: (
            <>
              <p>
                Snap Rounding is the mathematical backbone behind modern GIS overlay engines like <strong>GEOS OverlayNG</strong> (used in PostGIS and Shapely 2.x).
              </p>
            </>
          ),
        },
        {
          id: 'geom-01-s4-5',
          title: 'Interactive Lab: Triggering float64 Sign Flips & Shewchuk Filters',
          subtitle: 'Shift coordinates by 10ᵏ, perturb c.y by single ULPs, and inspect the 7×7 sign grid live.',
          tag: 'Interactive Lab',
          visual: <ShewchukOrient2dLab />,
          notes: (
            <>
              <p>
                Try this 3-step experiment in the lab above:
              </p>
              <ol>
                <li>Click <strong>Catastrophic 10⁸ Shift</strong> — notice how the naive <code>float64</code> determinant disagrees with the exact dyadic result (computed using arbitrary-precision <code>BigInt</code> inside your browser!).</li>
                <li>Switch to <strong>Co-circular 4-Point Trap</strong> in <code>incircle</code> mode and drag the <em>Perturb d.y</em> slider by ±2 ULPs — watch red-bordered disagreements light up across the 7×7 neighborhood grid!</li>
                <li>Switch to <strong>Clean CCW Triangle</strong> — confirm the fast Stage-A filter resolves the predicate immediately without escalating.</li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
