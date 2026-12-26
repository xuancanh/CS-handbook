import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function KaratsubaTreeSvg() {
  return (
    <svg
      viewBox="0 0 840 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Schoolbook 4-branch multiplication recursion versus Karatsuba 3-branch multiplication recursion using Gauss trick"
    >
      <defs>
        <marker
          id="algo2-kara-arr-danger"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker
          id="algo2-kara-arr-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Schoolbook 4-way */}
      <rect
        x="14"
        y="10"
        width="394"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger-border)"
        strokeWidth="1.6"
      />
      <text x="30" y="34" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Schoolbook Split: 4 Half-Size Products → Θ(n²)
      </text>
      <text x="30" y="51" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        A·B = (A₁B₁)·2ⁿ + (A₁B₀ + A₀B₁)·2^(n/2) + A₀B₀
      </text>

      <rect x="136" y="66" width="150" height="32" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="211" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Size n (4 calls)
      </text>

      {[
        { x: 30, label: 'A₁B₁' },
        { x: 122, label: 'A₁B₀' },
        { x: 214, label: 'A₀B₁' },
        { x: 306, label: 'A₀B₀' },
      ].map((child) => (
        <g key={child.label}>
          <line
            x1="211"
            y1="98"
            x2={child.x + 43}
            y2="132"
            stroke="var(--danger)"
            strokeWidth="1.4"
            markerEnd="url(#algo2-kara-arr-danger)"
          />
          <rect
            x={child.x}
            y="136"
            width="86"
            height="34"
            rx="6"
            fill="var(--bg-subtle)"
            stroke="var(--danger-border)"
          />
          <text
            x={child.x + 43}
            y="157"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            fill="var(--text)"
          >
            {child.label}
          </text>
        </g>
      ))}

      <rect x="30" y="182" width="362" height="26" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        T(n) = 4T(n/2) + Θ(n) → 4^log₂(n) = n² leaves
      </text>

      {/* Right: Karatsuba 3-way */}
      <rect
        x="432"
        y="10"
        width="394"
        height="210"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.7"
      />
      <text x="448" y="34" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Karatsuba Split: 3 Products → Θ(n^1.585)
      </text>
      <text x="448" y="51" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Cross = (A₁+A₀)(B₁+B₀) − P₁ − P₀ (1 mult, 2 subs!)
      </text>

      <rect x="554" y="66" width="150" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="629" y="86" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Size n (3 calls)
      </text>

      {[
        { x: 452, label: 'P₁ = A₁B₁' },
        { x: 572, label: 'P₂ = (A₁+A₀)(B₁+B₀)' },
        { x: 706, label: 'P₀ = A₀B₀' },
      ].map((child, idx) => {
        const w = idx === 1 ? 124 : 108;
        return (
          <g key={child.label}>
            <line
              x1="629"
              y1="98"
              x2={child.x + w / 2}
              y2="132"
              stroke="var(--ok)"
              strokeWidth="1.5"
              markerEnd="url(#algo2-kara-arr-ok)"
            />
            <rect
              x={child.x}
              y="136"
              width={w}
              height="34"
              rx="6"
              fill="var(--ok-soft)"
              stroke="var(--ok-border)"
            />
            <text
              x={child.x + w / 2}
              y="157"
              textAnchor="middle"
              fontSize="9.2"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {child.label}
            </text>
          </g>
        );
      })}

      <rect x="448" y="182" width="362" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="199" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        T(n) = 3T(n/2) + Θ(n) → 3^log₂(n) ≈ n^1.585 leaves
      </text>
    </svg>
  );
}

function StrassenBlocksSvg() {
  const formulas = [
    'M₁ = (A₁₁ + A₂₂)(B₁₁ + B₂₂)',
    'M₂ = (A₂₁ + A₂₂)B₁₁',
    'M₃ = A₁₁(B₁₂ − B₂₂)',
    'M₄ = A₂₂(B₂₁ − B₁₁)',
    'M₅ = (A₁₁ + A₁₂)B₂₂',
    'M₆ = (A₂₁ − A₁₁)(B₁₁ + B₁₂)',
    'M₇ = (A₁₂ − A₂₂)(B₂₁ + B₂₂)',
  ];

  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Strassen 2x2 block matrix decomposition computing 7 submatrix products M1 through M7 instead of 8 to achieve O(n^2.807)"
    >
      <rect
        x="14"
        y="10"
        width="320"
        height="225"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="30" y="34" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        Block Partition (n/2 × n/2 Submatrices)
      </text>
      <rect x="30" y="50" width="132" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="96" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        A = [A₁₁ A₁₂]
      </text>
      <text x="96" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}[A₂₁ A₂₂]
      </text>

      <rect x="186" y="50" width="132" height="72" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="252" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        B = [B₁₁ B₁₂]
      </text>
      <text x="252" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        {'    '}[B₂₁ B₂₂]
      </text>

      <rect x="30" y="136" width="288" height="84" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="174" y="156" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Recombining C = A·B (Additions Only)
      </text>
      <text x="42" y="176" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C₁₁ = M₁ + M₄ − M₅ + M₇   C₁₂ = M₃ + M₅
      </text>
      <text x="42" y="195" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        C₂₁ = M₂ + M₄             C₂₂ = M₁ − M₂ + M₃ + M₆
      </text>
      <text x="174" y="212" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        T(n) = 7T(n/2) + Θ(n²) → Θ(n^log₂ 7) ≈ Θ(n^2.807)
      </text>

      {/* Right: 7 Strassen products */}
      <rect
        x="352"
        y="10"
        width="474"
        height="225"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.6"
      />
      <text x="370" y="34" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        The 7 Recursive Products (Trade 1 Multiply for 18 Block Adds/Subs)
      </text>
      {formulas.map((f, idx) => {
        const y = 48 + idx * 25;
        return (
          <g key={f}>
            <rect
              x="370"
              y={y}
              width="438"
              height="20"
              rx="4"
              fill={idx % 2 === 0 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke="var(--border)"
            />
            <text x="382" y={y + 14} fontSize="10" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text)">
              {f}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PolyConvolutionPipelineSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Polynomial multiplication pipeline: Coefficient vectors transformed via O(N log N) FFT to point-value form, multiplied pointwise in O(N), and inverted via O(N log N) IFFT"
    >
      <defs>
        <marker
          id="algo2-pipe-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect
        x="14"
        y="10"
        width="812"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Fast Convolution Pipeline: Bypassing Θ(N²) Coefficient Cauchy Products via Roots of Unity
      </text>

      {/* Step 1 */}
      <rect x="30" y="56" width="166" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="113" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Coefficient Form
      </text>
      <text x="113" y="100" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        A(x) = Σ aⱼ xʲ
      </text>
      <text x="113" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        B(x) = Σ bⱼ xʲ
      </text>
      <text x="113" y="137" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        Direct conv: Θ(N²)
      </text>

      <line x1="196" y1="102" x2="254" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo2-pipe-arr)" />
      <rect x="199" y="70" width="52" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="225" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        FFT
      </text>

      {/* Step 2 */}
      <rect x="260" y="56" width="184" height="92" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="352" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Point-Value Samples
      </text>
      <text x="352" y="100" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        A(ω_N^k), B(ω_N^k)
      </text>
      <text x="352" y="118" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        k = 0 .. N−1
      </text>
      <text x="352" y="137" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Eval cost: Θ(N log N)
      </text>

      <line x1="444" y1="102" x2="500" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo2-pipe-arr)" />
      <rect x="448" y="70" width="48" height="20" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="472" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Θ(N)
      </text>

      {/* Step 3 */}
      <rect x="506" y="56" width="142" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="577" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Pointwise ×
      </text>
      <text x="577" y="102" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        C(ω^k) =
      </text>
      <text x="577" y="119" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        A(ω^k)·B(ω^k)
      </text>
      <text x="577" y="137" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        N scalar mults
      </text>

      <line x1="648" y1="102" x2="704" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo2-pipe-arr)" />
      <rect x="652" y="70" width="48" height="20" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="676" y="83" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        IFFT
      </text>

      {/* Step 4 */}
      <rect x="710" y="56" width="102" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="761" y="79" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        4. Output
      </text>
      <text x="761" y="102" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        C(x) =
      </text>
      <text x="761" y="119" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        A(x)·B(x)
      </text>
      <text x="761" y="137" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--accent)">
        Θ(N log N)
      </text>

      <text x="420" y="182" textAnchor="middle" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Pad degree-d inputs to power-of-two N ≥ 2d + 1 so C(x) is uniquely determined without wrap-around aliasing.
      </text>
    </svg>
  );
}

function CooleyTukeyButterflySvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cooley-Tukey Radix-2 Butterfly cell combining Even output E_k and twiddled Odd output omega_N^k * O_k into y_k and y_{k+N/2}"
    >
      <defs>
        <marker
          id="algo2-bfly-arr-a"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker
          id="algo2-bfly-arr-ok"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect
        x="14"
        y="10"
        width="812"
        height="198"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="32" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Cooley–Tukey Radix-2 Butterfly: Reusing One Twiddle Multiply ω_N^k · O_k for Two Outputs
      </text>

      {/* Left inputs */}
      <rect x="44" y="62" width="176" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="132" y="81" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        E_k = A_even(ω_(N/2)^k)
      </text>
      <text x="132" y="98" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        top wing (index k)
      </text>

      <rect x="44" y="130" width="176" height="44" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="132" y="149" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        O_k = A_odd(ω_(N/2)^k)
      </text>
      <text x="132" y="166" textAnchor="middle" fontSize="9.4" fill="var(--text-muted)">
        bottom wing (index k + N/2)
      </text>

      {/* Twiddle multiply node */}
      <rect x="278" y="134" width="110" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="333" y="156" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        t = ω_N^k · O_k
      </text>
      <line x1="220" y1="152" x2="274" y2="152" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#algo2-bfly-arr-a)" />

      {/* Butterfly Cross Wires */}
      <line x1="220" y1="84" x2="556" y2="84" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#algo2-bfly-arr-a)" />
      <line x1="388" y1="152" x2="556" y2="84" stroke="var(--ok)" strokeWidth="1.9" markerEnd="url(#algo2-bfly-arr-ok)" />
      <line x1="220" y1="84" x2="556" y2="152" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="5 3" markerEnd="url(#algo2-bfly-arr-a)" />
      <line x1="388" y1="152" x2="556" y2="152" stroke="var(--warn)" strokeWidth="1.9" markerEnd="url(#algo2-bfly-arr-a)" />

      {/* Labels clear of nodes */}
      <rect x="448" y="54" width="54" height="18" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="475" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        + t
      </text>

      <rect x="448" y="162" width="54" height="18" rx="4" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="475" y="174" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        − t
      </text>

      {/* Right outputs */}
      <rect x="562" y="62" width="244" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="684" y="81" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        y_k = E_k + ω_N^k · O_k
      </text>
      <text x="684" y="98" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Evaluates A(+ω_N^k)
      </text>

      <rect x="562" y="130" width="244" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="684" y="149" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        y_(k+N/2) = E_k − ω_N^k · O_k
      </text>
      <text x="684" y="166" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Uses ω_N^(k+N/2) = −ω_N^k
      </text>
    </svg>
  );
}

export const karatsubaStrassenAndFftTopic: Topic = {
  id: 'algebraic-divide-conquer-and-fft',
  number: '3.1',
  title: 'Algebraic Divide & Conquer & Fast Fourier Transform',
  summary:
    'Shrink subproblem branching via algebraic identities—from Karatsuba and Strassen to Cooley–Tukey Fast Fourier Transform (FFT) butterflies, bit-reversal permutations, and exact Number Theoretic Transforms (NTT).',
  status: 'ready',
  sections: [
    {
      id: 'divide-conquer-subquadratic-arithmetic',
      number: '3.1.1',
      title: 'Sub-Quadratic Multiplication: Karatsuba & Strassen',
      depth: 'concept',
      summary:
        'Reduce the recursive branching factor a in Master Theorem recurrences T(n) = aT(n/b) + f(n) by trading scalar multiplications for cheap linear additions.',
      prerequisites: ['Chapter 2 (algo-01-amortized): Master Theorem recurrences'],
      terms: ['Karatsuba Multiplication', "Strassen's Algorithm", 'Crossover Threshold'],
      slides: [
        {
          id: 'karatsuba-3-subproblems',
          title: 'Karatsuba Multiplication: Trading 4 Multiplies for 3',
          subtitle:
            'Splitting n-bit integers into half-size limbs cuts recursive branches from 4 to 3, dropping Θ(n²) to Θ(n^1.585)',
          tag: 'Concept · Divide & Conquer',
          fragments: 2,
          takeaway:
            'Computing (A₁+A₀)(B₁+B₀) − A₁B₁ − A₀B₀ replaces 2 cross-term multiplies with 1 multiply plus linear adds/subs, shrinking Master Theorem branching from 4 to 3.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <KaratsubaTreeSvg />
              <Derivation
                title="Deriving Karatsuba's Sub-Quadratic Asymptotic Bound"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Decompose into n/2-digit halves',
                    tex: 'A = A_1 2^{n/2} + A_0, \\quad B = B_1 2^{n/2} + B_0',
                    note: 'Each half-integer fits in n/2 bits; naive FOIL expansion forms 4 recursive products.',
                  },
                  {
                    label: 'Compute 3 products + 1 algebraic reuse',
                    tex: 'P_1 = A_1 B_1,\\quad P_0 = A_0 B_0,\\quad P_2 = (A_1 + A_0)(B_1 + B_0)',
                    note: 'Recover the middle coefficient as P₂ − P₁ − P₀ = A₁B₀ + A₀B₁ using only Θ(n) additions/shifts.',
                  },
                  {
                    label: 'Apply Master Theorem (Case 1)',
                    tex: 'T(n) = 3T(n/2) + \\Theta(n) \\implies T(n) = \\Theta\\!\\left(n^{\\log_2 3}\\right) \\approx \\Theta(n^{1.585})',
                    note: 'Since log₂(3) ≈ 1.585 > 1, leaf work dominates linear shift/add combine work.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Carry Bits Still Stay Linear</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Summing <MathFormula tex="A_1 + A_0" /> can produce an <MathFormula tex="(n/2 + 1)" />-bit
                      number. Separating the extra top carry bit keeps recursive calls strictly at size{' '}
                      <MathFormula tex="n/2" /> with <MathFormula tex="O(n)" /> carry propagation.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Crossover in Big-Integer Libraries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Production libraries such as the <strong>GNU Multiple Precision Arithmetic Library (GMP)</strong>{' '}
                      use base-case schoolbook loops up to a tuned limb threshold (typically 16–32 machine words), then
                      Karatsuba, Toom-Cook, and modular transforms at larger sizes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In 1960, Andrey Kolmogorov conjectured that multiplying two <MathFormula tex="n" />-digit integers
                required <MathFormula tex="\Omega(n^2)" /> operations. Within a week, 23-year-old student Anatoly
                Karatsuba discovered the 3-product identity and refuted the conjecture.
              </p>
              <Callout kind="production" title="Hybrid Crossover Threshold n₀">
                Recursing all the way down to 1-bit leaves destroys performance due to call-stack overhead, temporary
                allocations, and extra additions. Real big-integer engines stop recursion at a hardware-tuned limb count{' '}
                <code>KARATSUBA_THRESHOLD</code> where a tight multiply-accumulate loop saturates CPU execution ports.
              </Callout>
            </>
          ),
          terms: ['Karatsuba Multiplication', 'Crossover Threshold'],
          references: [
            {
              label: 'Multiplication of Multidigit Numbers on Automata',
              authors: 'Karatsuba, A. & Ofman, Y.',
              venue: 'Doklady Akademii Nauk SSSR, 145(2), pp. 293–294',
              year: 1962,
            },
            {
              label: 'The Art of Computer Programming, Vol. 2: Seminumerical Algorithms (Section 4.3.3)',
              authors: 'Knuth, D. E.',
              venue: 'Addison-Wesley (3rd ed.)',
              year: 1997,
            },
          ],
        },
        {
          id: 'strassen-matrix-multiplication',
          title: 'Strassen’s Matrix Multiplication: 7 Products Instead of 8',
          subtitle:
            'Applying the same branching-reduction principle to n × n block matrices breaks the O(n³) barrier down to O(n^2.807)',
          tag: 'Concept · Matrix Algebra',
          fragments: 2,
          takeaway:
            'Strassen trades 1 recursive submatrix multiplication for 18 O(n²) additions, beating O(n³) asymptotically while demanding a large crossover threshold and careful floating-point error analysis.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StrassenBlocksSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Crossover vs. Cache-Blocked BLAS GEMM</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Standard <strong>Basic Linear Algebra Subprograms (BLAS)</strong>{' '}
                      <strong>General Matrix Multiply (GEMM)</strong> tiles matrices into Level-1 (L1) / Level-2 (L2)
                      cache registers to reach near-peak hardware floating-point operations. Strassen only wins above{' '}
                      <MathFormula tex="n_0 \approx 512\text{–}2048" /> where fewer{' '}
                      <MathFormula tex="n^{2.807}" /> ops beat extra temporary allocations.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Floating-Point Stability Trade-off
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="M_1 \dots M_7" /> subtract large blocks (e.g.,{' '}
                      <MathFormula tex="B_{12} - B_{22}" />), IEEE 754 floating-point arithmetic can suffer slightly
                      larger componentwise rounding error than inner-product GEMM—whereas over exact integer/modular
                      rings, Strassen is 100% exact.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the Master Theorem comparison: naive block matrix multiplication computes 8 products of size{' '}
                <MathFormula tex="n/2 \times n/2" />, giving <MathFormula tex="T(n) = 8T(n/2) + \Theta(n^2) = \Theta(n^3)" />.
                Strassen’s 7 products give <MathFormula tex="T(n) = 7T(n/2) + \Theta(n^2) = \Theta(n^{\log_2 7}) \approx \Theta(n^{2.8074})" />.
              </p>
              <Callout kind="pitfall" title="Memory Footprint & Catastrophic Cancellation">
                Unlike in-place tiled GEMM, each Strassen recursion level allocates temporary{' '}
                <MathFormula tex="(n/2) \times (n/2)" /> sum/difference buffers, increasing peak DRAM usage by{' '}
                <MathFormula tex="\approx \frac{1}{3} n^2" /> per level unless scheduled with Winograd’s 15-addition
                variant. Moreover, Strassen satisfies normwise stability (<MathFormula tex="\| \hat{C} - AB \|" />), not
                elementwise stability when matrix entries span huge dynamic ranges.
              </Callout>
            </>
          ),
          terms: ["Strassen's Algorithm", 'Crossover Threshold'],
          references: [
            {
              label: 'Gaussian Elimination Is Not Optimal',
              authors: 'Strassen, V.',
              venue: 'Numerische Mathematik, 13(4), pp. 354–356',
              year: 1969,
            },
            {
              label: 'Accuracy and Stability of Numerical Algorithms (Ch. 23: Fast Matrix Multiplication)',
              authors: 'Higham, N. J.',
              venue: 'SIAM (2nd ed.)',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-karatsuba-strassen',
          title: 'Diagnostic Check: Sub-Quadratic Crossover & Constant Factors',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Production math kernels switch from Strassen or Karatsuba to cache-blocked schoolbook kernels at a tuned crossover n₀ because extra additions and buffer allocations dominate small subproblems.',
          visual: (
            <CheckQuestion
              scenario="An engineer implements pure recursive Strassen matrix multiplication down to 1×1 scalar base cases and benchmarks it against a tiled Basic Linear Algebra Subprograms (BLAS) kernel on 256×256 matrices."
              prompt="Why does pure recursive Strassen lose badly to the O(n³) tiled BLAS kernel at n = 256, and how do production libraries fix this?"
              options={[
                {
                  id: 'a',
                  label: 'Strassen still performs 8 recursive multiplies; libraries pad n to primes',
                  detail: 'Only prime-sized matrices unlock the log₂(7) exponent in practice.',
                },
                {
                  id: 'b',
                  label: '18 block additions and allocations dominate small n; stop at threshold n₀',
                  detail: 'Hybrid kernels run Strassen for large blocks and hand off to L1-tiled GEMM.',
                },
                {
                  id: 'c',
                  label: 'Strassen has Θ(n³ log n) recursion depth; libraries drop base-case loops',
                  detail: 'Summing O(n²) additions over log₂ n levels exceeds cubic arithmetic cost.',
                },
                {
                  id: 'd',
                  label: 'Hardware CPUs reject floating-point subtraction; libraries force exact rings',
                  detail: 'IEEE 754 pipelines stall whenever matrix blocks use negative signs.',
                },
              ]}
              correctId="b"
              explanation="At n = 256, (256^2.807) saves relatively few multiplies compared to 256³, while recursing to 1×1 pays massive call-frame overhead, 18 matrix additions per level, and temporary heap allocations that destroy L1/L2 cache locality. Production solvers recurse with Strassen only above a crossover threshold n₀ (e.g., 512–2048) and invoke cache-blocked GEMM below n₀."
            />
          ),
          notes: (
            <p>
              Both Karatsuba and Strassen rely on the exact same systems principle: asymptotic exponents govern large{' '}
              <MathFormula tex="n" />, while constant-factor memory traffic and instruction-level parallelism govern small{' '}
              <MathFormula tex="n \le n_0" />.
            </p>
          ),
        },
      ],
    },
    {
      id: 'polynomial-evaluation-and-fft',
      number: '3.1.2',
      title: 'Polynomial Multiplication & Cooley–Tukey Fast Fourier Transform',
      depth: 'mechanism',
      summary:
        'Multiply degree-d polynomials in Θ(N log N) by evaluating at complex N-th Roots of Unity via Cooley–Tukey radix-2 butterflies, bit-reversal permutation, and exact finite-field NTT.',
      prerequisites: ['Section 3.1.1 (Branching-factor reduction)'],
      terms: [
        'Fast Fourier Transform (FFT)',
        'Discrete Fourier Transform (DFT)',
        'Roots of Unity',
        'Bit-Reversal Permutation',
        'Number Theoretic Transform (NTT)',
      ],
      slides: [
        {
          id: 'coefficient-vs-point-value',
          title: 'Dual Representations: Coefficient Form vs. Point-Value Samples',
          subtitle:
            'The Fast Fourier Transform (FFT) and Inverse Fast Fourier Transform (IFFT) evaluate and invert the Discrete Fourier Transform (DFT) at Roots of Unity in Θ(N log N)',
          tag: 'Mechanism · Convolution',
          fragments: 2,
          takeaway:
            'Point-value multiplication takes Θ(N) time; choosing N-th Roots of Unity collapses the Θ(N²) evaluation and Inverse Fast Fourier Transform (IFFT) steps to Θ(N log N).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <PolyConvolutionPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Arbitrary Points Still Cost Θ(N²)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Any degree-<MathFormula tex="(N-1)" /> polynomial is uniquely pinned by{' '}
                      <MathFormula tex="N" /> distinct points <MathFormula tex="(x_k, A(x_k))" />. Pointwise product
                      takes <MathFormula tex="\Theta(N)" />, yet evaluating at <MathFormula tex="N" /> arbitrary points
                      via Horner’s rule still costs <MathFormula tex="\Theta(N^2)" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Cancellation &amp; Halving at Roots of Unity
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Pick <MathFormula tex="\omega_N^k = e^{2\pi i k / N}" /> (the <MathFormula tex="N" />-th{' '}
                      <strong>Roots of Unity</strong>, for power-of-two <MathFormula tex="N" />). Squaring them halves
                      the set size: <MathFormula tex="(\omega_N^{k+N/2})^2 = (\omega_N^k)^2 = \omega_{N/2}^k" />,
                      unlocking divide-and-conquer evaluation and <strong>Inverse Fast Fourier Transform (IFFT)</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Two degree-<MathFormula tex="d" /> polynomials <MathFormula tex="A(x)" /> and{' '}
                <MathFormula tex="B(x)" /> have product <MathFormula tex="C(x) = A(x)B(x)" /> of degree{' '}
                <MathFormula tex="2d" /> (requiring <MathFormula tex="2d + 1" /> coefficients). Zero-padding both
                vectors to the next power of two <MathFormula tex="N \ge 2d + 1" /> prevents cyclic wrap-around
                aliasing.
              </p>
              <Callout kind="invariant" title="Convolution Theorem">
                Linear convolution of two padded coefficient vectors equals the inverse Discrete Fourier Transform
                (IDFT) of the pointwise product of their forward DFTs. The FFT is simply the{' '}
                <MathFormula tex="\Theta(N \log N)" /> algorithm that computes the DFT (and IFFT computes the IDFT).
              </Callout>
            </>
          ),
          terms: ['Fast Fourier Transform (FFT)', 'Discrete Fourier Transform (DFT)', 'Roots of Unity'],
        },
        {
          id: 'cooley-tukey-fft-butterfly',
          title: 'Cooley–Tukey Butterfly & Radix-2 Even/Odd Recursion',
          subtitle:
            'Splitting coefficients by index parity evaluates both +ω_N^k and −ω_N^k in one shared multiplication',
          tag: 'Mechanism · Butterfly',
          fragments: 2,
          takeaway:
            'Splitting A(x) = A_even(x²) + x·A_odd(x²) and pairing ω_N^(k+N/2) = −ω_N^k yields T(N) = 2T(N/2) + Θ(N) = Θ(N log N) for both FFT and IFFT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CooleyTukeyButterflySvg />
              <Derivation
                title="Cooley–Tukey Radix-2 Recurrence & IFFT Symmetry"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Split polynomial by even & odd powers',
                    tex: 'A(x) = A_{\\text{even}}(x^2) + x \\cdot A_{\\text{odd}}(x^2)',
                    note: 'A_even and A_odd each have degree < N/2, and squaring the N-th roots yields the (N/2)-th roots!',
                  },
                  {
                    label: 'Pair opposite roots via Halving Lemma',
                    tex: 'y_k = E_k + \\omega_N^k O_k, \\qquad y_{k + N/2} = E_k - \\omega_N^k O_k',
                    note: 'Because ω_N^(N/2) = −1, one twiddle product ω_N^k · O_k serves both outputs in O(1) work.',
                  },
                  {
                    label: 'Solve recurrence & invert via conjugate root',
                    tex: 'T(N) = 2T(N/2) + \\Theta(N) = \\Theta(N \\log N), \\quad a_j = \\frac{1}{N} \\sum_{k=0}^{N-1} y_k \\omega_N^{-jk}',
                    note: 'Inverse FFT is identical to forward FFT—just replace ω_N with ω_N^(−1) and divide by N.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Roots Must Satisfy ω^(N/2) = −1</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The butterfly works because evaluating at <MathFormula tex="x = \omega_N^k" /> and{' '}
                      <MathFormula tex="x = -\omega_N^k" /> shares the exact same{' '}
                      <MathFormula tex="x^2 = \omega_{N/2}^k" />, halving the subproblem set at every depth.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Why IFFT Uses the Same Butterfly
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      The Vandermonde matrix <MathFormula tex="V(\omega_N)" /> is unitary up to scale{' '}
                      <MathFormula tex="N" />: <MathFormula tex="V(\omega_N) \cdot V(\omega_N^{-1}) = N \cdot I" />, so
                      interpolation runs the exact same butterfly with conjugated twiddles <MathFormula tex="\omega_N^{-k}" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Cooley and Tukey popularized this factorization in 1965 for signal processing, though Carl Friedrich
                Gauss had discovered the core idea around 1805 (published posthumously in 1866) while interpolating
                asteroid orbits.
              </p>
              <Callout kind="invariant" title="Orthogonality Sum">
                Why does <MathFormula tex="V(\omega_N) V(\omega_N^{-1}) = N I" /> hold? For any{' '}
                <MathFormula tex="r \not\equiv 0 \pmod N" />, the geometric sum{' '}
                <MathFormula tex="\sum_{k=0}^{N-1} (\omega_N^r)^k = \frac{\omega_N^{rN} - 1}{\omega_N^r - 1} = 0" />,
                while for <MathFormula tex="r = 0" /> every term equals 1, summing to <MathFormula tex="N" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'An Algorithm for the Machine Calculation of Complex Fourier Series',
              authors: 'Cooley, J. W. & Tukey, J. W.',
              venue: 'Mathematics of Computation, 19(90), pp. 297–301',
              year: 1965,
            },
          ],
        },
        {
          id: 'bit-reversal-and-ntt-bridge',
          title: 'In-Place Bit-Reversal Permutation & Number Theoretic Transform (NTT)',
          subtitle:
            'Eliminating recursion overhead via bit-reversed indexing, and replacing floating-point roots with exact modular arithmetic',
          tag: 'Mechanism · Iterative & Exact',
          fragments: 2,
          takeaway:
            'Pre-permuting inputs by reversed log₂(N)-bit indices turns recursive FFT into an O(1)-space iterative loop, while the Number Theoretic Transform (NTT) replaces complex floats with exact prime-field roots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Iterative In-Place Radix-2 Cooley–Tukey Butterfly (FFT / NTT Skeleton)"
                filename="iterative_fft_ntt.c"
                language="c"
                code={`// In-place Radix-2 FFT or modular Number Theoretic Transform (NTT)
void fft_inplace(cplx *a, int n, int invert) {
    for (int i = 1, j = 0; i < n; i++) {         // 1. Bit-reversal permutation
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(&a[i], &a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {     // 2. Bottom-up stages: 2, 4, ..., n
        double ang = 2.0 * M_PI / len * (invert ? -1 : 1);
        cplx wlen = cos(ang) + I * sin(ang);     //    (NTT: g^((p-1)/len) mod p)
        for (int i = 0; i < n; i += len) {
            cplx w = 1.0;
            for (int j = 0; j < len / 2; j++) {  // 3. Stride-(len/2) butterfly
                cplx u = a[i + j];
                cplx v = a[i + j + len / 2] * w;
                a[i + j]           = u + v;
                a[i + j + len / 2] = u - v;
                w *= wlen;
            }
        }
    }
    if (invert) for (int i = 0; i < n; i++) a[i] /= n; // 4. Scale by 1/N (or N^-1 mod p)
}`}
                steps={[
                  {
                    title: '1. Bit-Reversal Leaf Alignment',
                    lines: [3, 4, 5, 6, 7],
                    tag: 'O(N) In-Place Swap',
                    explanation:
                      'Repeated even/odd splitting routes index i to bit-reverse(i). Swapping pairs (e.g., 001 ↔ 100 for N = 8) puts every recursion leaf pair side by side in contiguous memory.',
                  },
                  {
                    title: '2. Bottom-Up Stage Loop & Twiddle Factor',
                    lines: [9, 10, 11],
                    tag: 'log₂ N Stages',
                    explanation:
                      'Stages double block size len = 2, 4, ..., N. For exact Number Theoretic Transform (NTT), replace complex wlen with a modular root ω = g^((p−1)/len) mod p.',
                  },
                  {
                    title: '3. In-Place Butterfly Kernel',
                    lines: [14, 15, 16, 17, 18, 19],
                    tag: 'Cache-Friendly Stride',
                    explanation:
                      'Reads two elements u and v = w·a[i+j+len/2] and overwrites them in place with u+v and u−v—requiring zero auxiliary heap buffers.',
                  },
                  {
                    title: '4. Inverse Scaling',
                    lines: [23],
                    tag: 'IFFT / INTT',
                    explanation:
                      'When invert=1, divide every output by N (or multiply by modular inverse N⁻¹ mod p in NTT) to recover exact polynomial coefficients.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Bit-Reversal for N = 8 (3 Bits)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <code>000→000 (0)</code>, <code>001→100 (4)</code>, <code>010→010 (2)</code>,{' '}
                      <code>011→110 (6)</code>. Notice that <code>a[0]</code> pairs with <code>a[4]</code> and{' '}
                      <code>a[2]</code> pairs with <code>a[6]</code> right at Stage 1!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why NTT Replaces Complex Floats
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      IEEE 754 floating-point FFTs accumulate rounding drift (~10⁻¹⁵ per stage) that corrupts huge
                      integer or cryptographic products. Working mod a prime <MathFormula tex="p = c \cdot 2^k + 1" />{' '}
                      (e.g., <MathFormula tex="998244353 = 119 \cdot 2^{23} + 1" />) gives exact modular roots for big
                      integers and <strong>Post-Quantum Cryptography (PQC)</strong> lattices.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does the prime <MathFormula tex="p" /> in an <strong>NTT</strong> have to satisfy{' '}
                <MathFormula tex="p \equiv 1 \pmod N" />? By Fermat’s Little Theorem, the multiplicative group{' '}
                <MathFormula tex="\mathbb{Z}_p^\times" /> is cyclic of order <MathFormula tex="p - 1" />. It contains a
                primitive <MathFormula tex="N" />-th root of unity <MathFormula tex="\omega = g^{(p-1)/N} \bmod p" /> if
                and only if <MathFormula tex="N \mid (p - 1)" />!
              </p>
              <Callout kind="production" title="NTT in Post-Quantum Cryptography (ML-KEM / Dilithium)">
                NIST’s standardized <strong>Module-Lattice-Based Key-Encapsulation Mechanism (ML-KEM)</strong> uses an
                NTT over degree-256 polynomials modulo <MathFormula tex="q = 3329" /> (where{' '}
                <MathFormula tex="3329 - 1 = 13 \cdot 2^8" />, supporting 256th roots up to degree-2 pairs), cutting
                ring multiplication from 65,536 modular multiplies down to ~2,000!
              </Callout>
            </>
          ),
          terms: ['Bit-Reversal Permutation', 'Number Theoretic Transform (NTT)'],
          references: [
            {
              label: 'The Fast Fourier Transform in a Finite Field',
              authors: 'Pollard, J. M.',
              venue: 'Mathematics of Computation, 25(114), pp. 365–374',
              year: 1971,
            },
            {
              label: 'Introduction to Algorithms (Ch. 30: Polynomials and the FFT)',
              authors: 'Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C.',
              venue: 'MIT Press (4th ed.)',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-fft-butterfly-ntt',
          title: 'Diagnostic Check: FFT Bit-Reversal & Modular NTT Primes',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'In-place Cooley–Tukey requires power-of-two N dividing p − 1 for NTT so that a primitive N-th root of unity exists in Z_p^× and every butterfly pairs bit-reversed leaves cleanly.',
          visual: (
            <CheckQuestion
              scenario="A systems engineer implements an iterative radix-2 Number Theoretic Transform (NTT) for exact convolution of polynomials up to length N = 1024 (2^10) over a prime field Z_p."
              prompt="Which algebraic condition on prime p guarantees that a primitive 1024th root of unity exists in Z_p, and why is bit-reversal run before Stage 1?"
              options={[
                {
                  id: 'a',
                  label: '1024 must divide p − 1; bit-reversal aligns leaf pairs contiguously',
                  detail: 'Cyclic group order p − 1 yields ω = g^((p−1)/N), while rev(i) groups leaves.',
                },
                {
                  id: 'b',
                  label: '1024 must divide p + 1; bit-reversal cancels complex phase drift',
                  detail: 'Additive inverses yield roots of unity, while rev(i) removes 1/N scaling.',
                },
                {
                  id: 'c',
                  label: 'p must be smaller than 1024; bit-reversal sorts coefficients by value',
                  detail: 'Small moduli prevent carry overflow, while rev(i) enables quickselect.',
                },
                {
                  id: 'd',
                  label: 'p must equal 2^10 − 1; bit-reversal computes inverse roots ω⁻¹',
                  detail: 'Mersenne primes allow butterflies without twiddle factor multiplications.',
                },
              ]}
              correctId="a"
              explanation="Because the multiplicative group Z_p^× is cyclic of order p − 1, it has an element of exact order N = 1024 if and only if 1024 divides p − 1 (i.e., p = c·2^k + 1 with k ≥ 10). Pre-permuting input indices by bit-reversal places every recursive even/odd leaf pair adjacently so all log₂ N stages run in place with O(1) extra space."
            />
          ),
          notes: (
            <p>
              Notice how <MathFormula tex="1024 \mid (p - 1)" /> mirrors the complex unit circle dividing{' '}
              <MathFormula tex="2\pi" /> into <MathFormula tex="N" /> equal angles: in <MathFormula tex="\mathbb{Z}_p^\times" />,
              the full circle has size <MathFormula tex="p - 1" />.
            </p>
          ),
        },
      ],
    },
  ],
};
