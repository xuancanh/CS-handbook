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
import { Ieee754KahanCancellationLab } from './labs/Ieee754KahanCancellationLab';

function CancellationAmplificationSvg() {
  return (
    <svg
      viewBox="0 0 740 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 740, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing two nearly equal numbers whose leading digits cancel, leaving only rounded noise bits"
    >
      <rect x="30" y="20" width="680" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="48" y="47" fontSize="13" fontWeight="700" fill="var(--accent)">x =</text>
      <text x="90" y="47" fontSize="16" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.00012</text>
      <text x="172" y="47" fontSize="16" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">3</text>
      <text x="195" y="47" fontSize="12" fill="var(--danger)"> ± 0.0000005 (rounding noise)</text>

      <rect x="30" y="72" width="680" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="48" y="99" fontSize="13" fontWeight="700" fill="var(--purple)">y =</text>
      <text x="90" y="99" fontSize="16" fontFamily="var(--font-mono)" fill="var(--text-muted)">1.00009</text>
      <text x="172" y="99" fontSize="16" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">8</text>
      <text x="195" y="99" fontSize="12" fill="var(--danger)"> ± 0.0000005 (rounding noise)</text>

      <rect x="30" y="128" width="680" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="42" y="156" fontSize="13" fontWeight="700" fill="var(--danger)">x − y =</text>
      <text x="110" y="156" fontSize="16" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">0.000025</text>
      <text x="208" y="156" fontSize="12" fill="var(--text-secondary)">
        Absolute error stays ~1e-6, but relative error jumps 40,000× (to 4%)!
      </text>

      {/* Cancel highlight box */}
      <rect x="86" y="16" width="84" height="104" rx="4" fill="none" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
      <text x="490" y="55" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Leading digits cancel out completely!
      </text>
      <text x="490" y="75" fontSize="10.5" fill="var(--text-secondary)">
        Exact subtraction (Sterbenz Lemma) adds NO new
      </text>
      <text x="490" y="91" fontSize="10.5" fill="var(--text-secondary)">
        error — it exposes the PRIOR rounding error in x, y.
      </text>
    </svg>
  );
}

export const cancellationAndCompensationTopic: Topic = {
  id: 'cancellation-and-compensation',
  number: '1.2',
  title: 'Catastrophic Cancellation, Kahan–Neumaier & TwoProd FMA',
  summary:
    'Understand why subtracting nearly equal floats destroys relative accuracy, master Kahan–Babuška–Neumaier compensated summation, build error-free transforms with FMA, and avoid -ffast-math traps.',
  status: 'ready',
  sections: [
    {
      id: 'catastrophic-cancellation',
      number: '1.2.1',
      title: 'Catastrophic Cancellation & Benign Rounding Error',
      depth: 'concept',
      summary:
        'Differentiate harmless rounding error from catastrophic cancellation, apply Sterbenz’s lemma, and rewrite unstable algebraic formulas.',
      terms: ['catastrophic cancellation', 'Sterbenz lemma', 'log1p', 'expm1', 'Citardauq formula'],
      slides: [
        {
          id: 'num-1-2-1-primer',
          title: 'When Subtraction Destroys 15 Digits in One Clock Cycle',
          subtitle: 'Exact subtraction cannot invent precision that earlier rounding already threw away.',
          tag: 'Primer',
          takeaway: 'Cancellation itself is exact (Sterbenz lemma); it amplifies pre-existing error by |x| / |x − y|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CancellationAmplificationSvg />
              <div className="panel-box">
                <div className="panel-box-title">Key Rule: Benign vs. Catastrophic Cancellation</div>
                <p style={{ margin: 0, fontSize: '0.88rem' }}>
                  <strong>Benign cancellation:</strong> subtracting two <em>exact</em> (unrounded) close inputs produces an
                  exact result with zero error. <strong>Catastrophic cancellation:</strong> subtracting two{' '}
                  <em>previously rounded</em> close quantities cancels the accurate leading bits and shifts old rounding
                  noise into the most significant positions.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Here is one of the most surprising theorems in floating-point arithmetic — <strong>Sterbenz’s Lemma</strong>:
                whenever <span className="mono">y/2 ≤ x ≤ 2y</span>, the floating-point subtraction{' '}
                <span className="mono">fl(x − y)</span> is <strong>mathematically exact</strong> with zero rounding error!
              </p>
              <p>
                So why is cancellation infamous? Because <span className="mono">x</span> and <span className="mono">y</span>{' '}
                almost always carry tiny prior rounding errors <span className="mono">δ_x, δ_y</span> of size{' '}
                <span className="mono">~u|x|</span>. When the true difference <span className="mono">x − y</span> is tiny,
                the relative error becomes <span className="mono">(|δ_x| + |δ_y|) / |x − y|</span> — dividing by a tiny
                number inflates a harmless 10⁻¹⁶ ripple into 100% garbage!
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-2-1-worked',
          title: 'Worked Example: The Quadratic Formula Disaster',
          subtitle: 'Solving x² − 10000x + 1 = 0 with only 6-digit floating-point arithmetic.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Textbook Formula vs. Rationalized (Citardauq) Formula in 6-digit decimal float"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Problem Setup (true small root)',
                  tex: String.raw`x^2 - 10^4 x + 1 = 0 \implies r_{\text{small}} = 1.00000001000\ldots \times 10^{-4}`,
                  note: 'Since the product of roots is c/a = 1, the large root is ≈ 9999.9999 and the small root is ≈ 1e-4.',
                },
                {
                  label: 'Step 1 — Compute √(b² − 4ac) in 6 digits',
                  tex: String.raw`\sqrt{10^8 - 4} = \sqrt{99999996} \xrightarrow{\text{6 sig figs}} 10000.0`,
                  note: 'Rounding wipes out the trailing 0.0002 difference inside the square root!',
                },
                {
                  label: 'Step 2 — Textbook Formula for Small Root (Disaster!)',
                  tex: String.raw`r_2 = \frac{-b - \sqrt{b^2 - 4ac}}{2a} = \frac{10000.0 - 10000.0}{2} = 0 \quad \text{(100\% error!)}`,
                  note: 'All 6 significant digits cancelled out simultaneously, returning exact zero instead of 1e-4.',
                },
                {
                  label: 'Step 3 — Multiply by Conjugate (No Subtraction!)',
                  tex: String.raw`r_1 = \frac{10000.0 + 10000.0}{2} = 10000.0,\quad r_2 = \frac{c}{a \cdot r_1} = \frac{1}{10000.0} = 1.00000 \times 10^{-4}`,
                  note: 'Vieta’s identity r₁·r₂ = c/a replaces catastrophic subtraction with exact division — full 6-digit accuracy restored!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Always compute the root where the two terms <strong>have the same sign</strong> (addition, never
                subtraction): <span className="mono">q = −0.5 · (b + copysign(sqrt(b² − 4ac), b))</span>. Then get the
                two roots via <span className="mono">r₁ = q / a</span> and <span className="mono">r₂ = c / q</span>.
              </p>
              <p>
                This exact algebra fix appears inside industrial physics engines, ray-sphere intersection shaders, and
                root-finding kernels worldwide.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-2-1-idioms',
          title: 'Four Essential Cancellation-Free Library Idioms',
          subtitle: 'Standard math-library primitives every systems and ML engineer should recognize on sight.',
          tag: 'Toolbox',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">log(1 + x) → log1p(x)</div>
                  <MathFormula tex={String.raw`\text{For } x = 10^{-16}: \;\log(1 + x) = 0 \text{ vs. } \operatorname{log1p}(x) = 10^{-16}`} />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">e^x − 1 → expm1(x)</div>
                  <MathFormula tex={String.raw`\text{For } x = 10^{-16}: \;e^x - 1 = 0 \text{ vs. } \operatorname{expm1}(x) = 10^{-16}`} />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1 − cos(x) → 2 sin²(x/2)</div>
                  <MathFormula tex={String.raw`1 - \cos x = 2\sin^2(x/2) \quad \text{(haversine identity)}`} />
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">√(a² + b²) → hypot(a, b)</div>
                  <MathFormula tex={String.raw`\operatorname{hypot}(a,b) = |a|\sqrt{1 + (b/a)^2} \quad \text{(no overflow)}`} />
                </div>
              </div>
              <Fragment index={1}>
                <CheckQuestion
                  prompt="When computing the Euclidean distance √(a² + b²) for a = 1e200 and b = 1e200 in IEEE 754 FP64, what happens with naive Math.sqrt(a*a + b*b) vs. Math.hypot(a, b)?"
                  options={[
                    { id: 'a', label: 'Both return 1.414e200 accurately.' },
                    { id: 'b', label: 'Naive overflows a*a to +Infinity (even though the true answer fits easily in FP64!), while hypot rescales by max(|a|,|b|) and returns 1.414e200.' },
                    { id: 'c', label: 'Naive underflows to 0.0 due to FTZ.' },
                    { id: 'd', label: 'hypot triggers catastrophic cancellation when a ≈ b.' },
                  ]}
                  correctId="b"
                  explanation="FP64 max is ~1.8e308, so squaring 1e200 gives 1e400 = +Inf before sqrt can ever recover it. hypot divides by max(|a|,|b|) first so intermediate squares lie in [0, 1]."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how <span className="mono">log1p</span> and <span className="mono">expm1</span> are directly used in
                numerical finance (compound interest), cross-entropy / softmax losses, and differential equations. Never
                write <span className="mono">log(1 + p)</span> for small probabilities <span className="mono">p</span>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'kahan-neumaier-twoprod',
      number: '1.2.2',
      title: 'Kahan–Babuška–Neumaier Summation & Error-Free Transforms',
      depth: 'mechanism',
      summary:
        'Recover the lost low-order bits of every addition in a compensation variable c, and achieve exact products with hardware FMA.',
      terms: ['Kahan summation', 'Neumaier summation', 'TwoSum', 'TwoProd', 'FMA', 'double-double'],
      slides: [
        {
          id: 'num-1-2-2-trace',
          title: 'State Trace: Why Classic Kahan Fails When |x| > |sum|',
          subtitle: 'Step through [1.0, 1e10, 1.0, −1e10] in FP32 to watch Neumaier save the exact answer 2.0.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="FP32 Comparison on Adversarial Sequence [1.0, 1e10, 1.0, −1e10] (Exact = 2.0)"
              columns={['Variable', 'Value', 'Change']}
              steps={[
                {
                  label: 'Init',
                  summary: 'Both algorithms start with sum = 0 and compensation c = 0.',
                  status: 'normal',
                  state: { x: '—', Kahan_sum: '0.0', Kahan_c: '0.0', Neumaier_sum: '0.0', Neumaier_c: '0.0' },
                },
                {
                  label: 'i=0: x = 1.0',
                  summary: 'First term fits cleanly in both sums.',
                  status: 'normal',
                  state: { x: '1.0', Kahan_sum: '1.0', Kahan_c: '0.0', Neumaier_sum: '1.0', Neumaier_c: '0.0' },
                },
                {
                  label: 'i=1: x = 1e10',
                  summary: 'CRITICAL: |x| > |sum|! Kahan computes (t − sum) − x = (1e10 − 1) − 1e10 = 0 (loses 1.0 forever!). Neumaier branches on |sum| < |x| and captures c = (x − t) + sum = +1.0!',
                  status: 'fault',
                  state: { x: '1e10', Kahan_sum: '1e10', Kahan_c: '0.0 (LOST!)', Neumaier_sum: '1e10', Neumaier_c: '+1.0 (SAVED)' },
                },
                {
                  label: 'i=2: x = 1.0',
                  summary: '1e10 swallows 1.0; both capture the newly dropped +1.0.',
                  status: 'normal',
                  state: { x: '1.0', Kahan_sum: '1e10', Kahan_c: '-1.0', Neumaier_sum: '1e10', Neumaier_c: '+2.0' },
                },
                {
                  label: 'i=3: x = −1e10 & finalize',
                  summary: 'The giant terms cancel. Kahan outputs 1.0 (50% error — or 0.0 on variant!). Neumaier adds s + c = 0.0 + 2.0 = EXACT 2.0!',
                  status: 'ok',
                  state: { x: '-1e10', Kahan_sum: '1.0 (WRONG)', Kahan_c: '0.0', Neumaier_sum: '2.0 (EXACT)', Neumaier_c: '+2.0' },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>Intuition:</strong> when you add a small number <span className="mono">y</span> to a huge running
                sum <span className="mono">s</span>, the bottom bits of <span className="mono">y</span> fall off the right
                edge of the mantissa. Classic Kahan recovers those exact fallen bits using{' '}
                <span className="mono">c = (t − s) − y</span> — because <span className="mono">t − s</span> is the part of{' '}
                <span className="mono">y</span> that <em>actually made it</em> into <span className="mono">t</span>.
              </p>
              <p>
                <strong>The classic bug:</strong> Kahan assumed <span className="mono">|s| ≥ |y|</span>. If a huge term{' '}
                <span className="mono">x</span> arrives when <span className="mono">s</span> is small, the bits that fall
                off belong to <span className="mono">s</span>, not <span className="mono">x</span>! Arnold Neumaier (1974)
                fixed this in 3 lines by comparing <span className="mono">fabs(s) &gt;= fabs(x)</span> and always extracting
                the lost low bits of the <em>smaller</em> operand.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-2-2-code',
          title: 'Error-Free Transforms: Knuth TwoSum & Hardware FMA TwoProd',
          subtitle: 'Capture the exact rounding residual of + and × in pure IEEE 754 floating-point.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Neumaier Summation, TwoSum & TwoProd (C11 with Hardware FMA)"
              filename="eft_numerics.c"
              language="c"
              code={`#include <math.h>

typedef struct { double hi, lo; } dd_t;

// Knuth's TwoSum: EXACTLY a + b = hi + lo (6 flops, zero branches)
static inline dd_t two_sum(double a, double b) {
    double s = a + b;
    double bb = s - a;
    double e = (a - (s - bb)) + (b - bb);
    return (dd_t){ s, e };
}

// Error-free TwoProd via hardware FMA: EXACTLY a * b = hi + lo (2 ops!)
static inline dd_t two_prod_fma(double a, double b) {
    double p = a * b;
    double e = fma(a, b, -p); // single rounding!
    return (dd_t){ p, e };
}

// Neumaier compensated sum: O(u) error independent of vector length n
double neumaier_sum(const double *xs, size_t n) {
    double s = 0.0, c = 0.0;
    for (size_t i = 0; i < n; i++) {
        double x = xs[i];
        double t = s + x;
        if (fabs(s) >= fabs(x)) c += (s - t) + x;
        else                    c += (x - t) + s;
        s = t;
    }
    return s + c;
}`}
              steps={[
                {
                  title: 'TwoSum — exact sum split',
                  lines: [6, 7, 8, 9, 10, 11],
                  explanation:
                    'Møller–Knuth TwoSum decomposes ANY two finite floats (without overflow) into hi + lo = a + b EXACTLY in real arithmetic, using only 6 ordinary FLOPs and zero branches.',
                },
                {
                  title: 'TwoProd with hardware FMA',
                  lines: [14, 15, 16, 17, 18],
                  explanation:
                    'A Fused Multiply-Add computes a*b - p with ONE final rounding instead of two. Because p is the rounded product, the exact residual (a*b - p) fits cleanly inside a second double — yielding double-double (~106-bit) precision!',
                },
                {
                  title: 'Neumaier running compensation',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
                  explanation:
                    'Branch-safe for arbitrary input ordering. Maintains a running sum s and residual bucket c so total relative error stays O(u) instead of growing as O(n·u).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                <strong>Error-Free Transforms (EFTs)</strong> prove that floating-point arithmetic is not "fuzzy math" —
                the rounding error of every addition and multiplication is itself an <em>exact</em> representable float!
              </p>
              <p>
                Without FMA, <span className="mono">TwoProd</span> required Veltkamp splitting into 17 FLOPs. With hardware{' '}
                <span className="mono">fma(a, b, -p)</span> (present on Haswell+, ARMv8+, Hopper/Blackwell GPUs),{' '}
                <span className="mono">TwoProd</span> drops to literally <strong>2 instructions</strong>. This powers
                double-double precision libraries (<span className="mono">qd</span>, <span className="mono">CORE-MATH</span>),
                exact geometric predicates (Shewchuk’s Delaunay triangulation), and accurate dot products (<span className="mono">Dot2</span>).
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-2-2-lab',
          title: 'Interactive Lab: Bit Inspector, FTZ Cliff & Kahan–Neumaier Arena',
          subtitle: 'Inspect bit fields across FP32/FP16/BF16/FP8, toggle FTZ cliffs, and watch naive summation break.',
          tag: 'Interactive Lab',
          visual: <Ieee754KahanCancellationLab />,
          notes: (
            <div>
              <p>
                Try two experiments in the lab above:
              </p>
              <ol>
                <li>
                  In <strong>Bit &amp; FTZ Inspector</strong>, select <span className="mono">FP16</span>, click{' '}
                  <span className="mono">0.00003</span>, and flip <strong>FTZ</strong> between OFF and ON to watch the
                  relative error jump from &lt;0.1% straight to 100%.
                </li>
                <li>
                  In <strong>Summation Arena</strong>, select <strong>Kahan Trap</strong> in FP32 and compare Classic Kahan
                  against Neumaier. Also inspect <strong>Swamping</strong>: adding 1,000 ones between{' '}
                  <span className="mono">+10⁸</span> and <span className="mono">−10⁸</span> loses precision in naive sum.
                </li>
              </ol>
            </div>
          ),
        },
      ],
    },
    {
      id: 'fast-math-traps',
      number: '1.2.3',
      title: 'Compiler -ffast-math Traps & Staff Numerics Triage',
      depth: 'internals',
      summary:
        'See how aggressive compiler flags silently delete Kahan compensation, break NaN checks, and destroy cross-platform reproducibility.',
      terms: ['-ffast-math', 'reassociation', 'contract', 'NaN', 'FP_CONTRACT'],
      slides: [
        {
          id: 'num-1-2-3-code',
          title: 'How -ffast-math Silently Deletes Kahan Summation',
          subtitle: 'Turning on -ffast-math tells LLVM/GCC that (a + b) - a == b algebraically.',
          tag: 'Compiler Internals',
          visual: (
            <CodeWalkthrough
              title="Why Kahan / TwoSum Breaks Under -ffast-math (-fassociative-math)"
              filename="fastmath_bug.c"
              language="c"
              code={`// Source code: classic Kahan inner step
double y = x - c;
double t = s + y;
c = (t - s) - y;   // <-- IEEE-strict: captures exact rounding tail!
s = t;

// What GCC/LLVM compiles under -ffast-math (-fassociative-math):
//   (t - s) - y  =>  ((s + y) - s) - y  =>  y - y  =>  0.0 !!
c = 0.0;           // <-- Entire compensation algorithm DELETED!
s = s + x;         // <-- Quietly downgraded back to naive sum!`}
              steps={[
                {
                  title: 'Author writes valid Kahan step',
                  lines: [2, 3, 4, 5],
                  explanation:
                    'Mathematically over the reals, (s + y) - s - y is identically 0. Its entire purpose depends on IEEE 754 non-associativity preserving the rounded residual.',
                },
                {
                  title: 'Optimizer assumes real-number associativity',
                  lines: [8, 9, 10],
                  explanation:
                    'Under -ffast-math (or Rust/Clang fast-math intrinsics), the optimizer folds c = 0.0 and erases TwoSum, Kahan, and Neumaier completely without issuing any warning!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Enabling <span className="mono">-ffast-math</span> simultaneously enables{' '}
                <span className="mono">-fassociative-math</span>, <span className="mono">-ffinite-math-only</span> (so{' '}
                <span className="mono">isnan(x)</span> compiles to <span className="mono">false</span>!), and{' '}
                <span className="mono">-fno-signed-zeros</span>. That destroys Kahan summation, TwoSum, TwoProd, and
                NaN-guard code in a single flag.
              </p>
              <p>
                <strong>Production fix:</strong> keep IEEE strict globally, and selectively apply{' '}
                <span className="mono">#pragma clang fp reassociate(off)</span> / <span className="mono">__attribute__((optimize("no-associative-math")))</span>{' '}
                or explicit SIMD/FMA intrinsics where performance genuinely demands vectorization.
              </p>
            </div>
          ),
        },
        {
          id: 'num-1-2-3-check',
          title: 'Staff Production Checklist for Floating-Point Correctness',
          subtitle: 'Verify your mastery of Chapter 1 edge cases.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="production" title="5 Rules Before Shipping Numerical Code">
                <ol style={{ margin: '0.35rem 0 0 1.2rem', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  <li>Never compare floats with <span className="mono">==</span> after arithmetic; use relative/ULP tolerance (<span className="mono">abs(a-b) &lt;= max(rtol*max(|a|,|b|), atol)</span>).</li>
                  <li>Never ship <span className="mono">-ffast-math</span> globally across libraries containing Kahan, TwoSum, or <span className="mono">isnan()</span> guards.</li>
                  <li>Prefer pairwise tree summation (built into NumPy/PyTorch) or Neumaier summation over naive sequential loops.</li>
                  <li>Use <span className="mono">log1p</span>, <span className="mono">expm1</span>, <span className="mono">hypot</span>, and rationalized quadratics whenever inputs cancel.</li>
                  <li>Check <span className="mono">fma()</span> support before writing <span className="mono">TwoProd</span>: unfused multiply+sub introduces 2 roundings and fails!</li>
                </ol>
              </Callout>
              <CheckQuestion
                prompt="Which compiler flag inside GCC/Clang's -ffast-math bundle is directly responsible for silently collapsing Kahan's compensation c = (t - s) - y into 0.0?"
                options={[
                  { id: 'a', label: '-funroll-loops' },
                  { id: 'b', label: '-fstack-protector' },
                  { id: 'c', label: '-fno-exceptions' },
                  { id: 'd', label: '-fassociative-math (permits algebraic reassociation of floating-point operations)' },
                ]}
                correctId="d"
                explanation="Because Kahan, Neumaier, and TwoSum rely on the exact rounding order of IEEE 754 addition and subtraction, allowing the compiler to reassociate ((s + y) - s) - y cancels the terms symbolically and deletes the error accumulator."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                With Chapter 1 complete, you now understand floating-point from individual silicon bits (including modern
                MXFP8 and NVFP4 blocks) through compiler reassociation traps. In <strong>Chapter 2</strong>, we zoom out
                from individual operations to ask: <em>when is an entire problem hard vs. when is an algorithm bad?</em>
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
