import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function SvdRotationStretchRotationSvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric Singular Value Decomposition A = U Sigma V transpose transforming the unit circle through rotation V transpose, axis-aligned stretch Sigma, and rotation U into an ellipse"
    >
      <defs>
        <marker id="svd-geo-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="svd-geo-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="svd-geo-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Stage 0: Domain Unit Circle with v1, v2 */}
      <rect x="12" y="12" width="174" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="99" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Domain x ∈ ℝⁿ
      </text>
      <text x="99" y="49" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unit Circle · basis v₁ ⊥ v₂
      </text>
      <line x1="36" y1="126" x2="162" y2="126" stroke="var(--border)" strokeWidth="1" />
      <line x1="99" y1="68" x2="99" y2="184" stroke="var(--border)" strokeWidth="1" />
      <circle cx="99" cy="126" r="40" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="99" y1="126" x2="128" y2="98" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#svd-geo-ok)" />
      <text x="134" y="96" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">v₁</text>
      <line x1="99" y1="126" x2="71" y2="97" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#svd-geo-warn)" />
      <text x="56" y="95" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">v₂</text>
      <text x="99" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        ‖x‖₂ = 1
      </text>

      {/* Arrow V^T */}
      <line x1="190" y1="118" x2="216" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#svd-geo-acc)" />
      <text x="203" y="106" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Vᵀ</text>

      {/* Stage 1: V^T x aligns v1, v2 to e1, e2 */}
      <rect x="220" y="12" width="174" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="307" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        2. Rotate (Vᵀ)
      </text>
      <text x="307" y="49" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Aligns v₁, v₂ → e₁, e₂
      </text>
      <line x1="244" y1="126" x2="370" y2="126" stroke="var(--border)" strokeWidth="1" />
      <line x1="307" y1="68" x2="307" y2="184" stroke="var(--border)" strokeWidth="1" />
      <circle cx="307" cy="126" r="40" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <line x1="307" y1="126" x2="347" y2="126" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#svd-geo-ok)" />
      <text x="352" y="120" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">e₁</text>
      <line x1="307" y1="126" x2="307" y2="86" stroke="var(--warn)" strokeWidth="2.3" markerEnd="url(#svd-geo-warn)" />
      <text x="313" y="84" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">e₂</text>
      <text x="307" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Isometry: lengths saved
      </text>

      {/* Arrow Sigma */}
      <line x1="398" y1="118" x2="424" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#svd-geo-acc)" />
      <text x="411" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Σ</text>

      {/* Stage 2: Sigma stretches along axes */}
      <rect x="428" y="12" width="174" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="515" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        3. Stretch (Σ)
      </text>
      <text x="515" y="49" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Scale axes by σ₁ ≥ σ₂ ≥ 0
      </text>
      <line x1="444" y1="126" x2="586" y2="126" stroke="var(--border)" strokeWidth="1" />
      <line x1="515" y1="74" x2="515" y2="178" stroke="var(--border)" strokeWidth="1" />
      <ellipse cx="515" cy="126" rx="58" ry="18" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="515" y1="126" x2="573" y2="126" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#svd-geo-ok)" />
      <text x="546" y="118" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">σ₁e₁</text>
      <line x1="515" y1="126" x2="515" y2="108" stroke="var(--warn)" strokeWidth="2.2" markerEnd="url(#svd-geo-warn)" />
      <text x="521" y="102" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">σ₂e₂</text>
      <text x="515" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Pads/drops if m ≠ n
      </text>

      {/* Arrow U */}
      <line x1="606" y1="118" x2="632" y2="118" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#svd-geo-ok)" />
      <text x="619" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">U</text>

      {/* Stage 3: U rotates into output space */}
      <rect x="636" y="12" width="172" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="722" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. Rotate (U) ∈ ℝᵐ
      </text>
      <text x="722" y="49" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Semi-axes σ₁u₁ ⊥ σ₂u₂
      </text>
      <line x1="654" y1="126" x2="790" y2="126" stroke="var(--border)" strokeWidth="1" />
      <line x1="722" y1="74" x2="722" y2="178" stroke="var(--border)" strokeWidth="1" />
      <g transform="translate(722, 126) rotate(-26)">
        <ellipse cx="0" cy="0" rx="55" ry="17" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.9" />
      </g>
      <line x1="722" y1="126" x2="771" y2="102" stroke="var(--ok)" strokeWidth="2.3" markerEnd="url(#svd-geo-ok)" />
      <text x="752" y="95" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">σ₁u₁</text>
      <line x1="722" y1="126" x2="714" y2="111" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#svd-geo-warn)" />
      <text x="682" y="106" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">σ₂u₂</text>
      <text x="722" y="198" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        A vᵢ = σᵢ uᵢ
      </text>
    </svg>
  );
}

function FullVsThinSvdSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Full Singular Value Decomposition with zero-padded nullspace blocks versus Compact Thin SVD of rank r and outer-product spectral sum"
    >
      {/* Left: Full SVD */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Full SVD: A = U Σ Vᵀ (Complete Orthonormal Bases)
      </text>
      <text x="28" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        m × n = (m × m) · (m × n) · (n × n) — includes nullspaces!
      </text>

      {/* U (m x m) */}
      <rect x="28" y="64" width="48" height="92" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="76" y="64" width="44" height="92" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="52" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Uᵣ</text>
      <text x="52" y="121" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">C(A)</text>
      <text x="98" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">U₀</text>
      <text x="98" y="121" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">N(Aᵀ)</text>
      <text x="74" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">m × m</text>

      {/* Sigma (m x n) */}
      <rect x="134" y="64" width="48" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="182" y="64" width="44" height="48" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.1" strokeDasharray="3 2" />
      <rect x="134" y="112" width="92" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1.1" strokeDasharray="3 2" />
      <text x="158" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Σᵣ</text>
      <text x="204" y="92" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="180" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
      <text x="180" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">m × n</text>

      {/* V^T (n x n) */}
      <rect x="240" y="64" width="92" height="48" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <rect x="240" y="112" width="92" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="286" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Vᵣᵀ · C(Aᵀ)</text>
      <text x="286" y="138" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">V₀ᵀ · N(A)</text>
      <text x="286" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">n × n</text>

      <text x="206" y="196" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Full U, V store (m−r) and (n−r) nullspace columns multiplied by 0!
      </text>

      {/* Right: Thin / Compact SVD & Outer-Product Sum */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        B. Thin (Economy) SVD: A = Uᵣ Σᵣ Vᵣᵀ = ∑ᵢ₌₁ʳ σᵢ uᵢ vᵢᵀ
      </text>
      <text x="436" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Drop zero blocks: only r = rank(A) active pairs stored
      </text>

      {/* U_r (m x r) */}
      <rect x="438" y="64" width="48" height="92" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="462" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Uᵣ</text>
      <text x="462" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">m × r</text>

      {/* Sigma_r (r x r) */}
      <rect x="502" y="64" width="48" height="48" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="526" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">Σᵣ</text>
      <text x="526" y="128" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--purple)">r × r</text>

      {/* V_r^T (r x n) */}
      <rect x="566" y="64" width="92" height="48" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="612" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Vᵣᵀ</text>
      <text x="612" y="128" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">r × n</text>

      {/* Outer Product Sum Card */}
      <rect x="670" y="64" width="124" height="92" rx="7" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="732" y="86" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--teal)">
        Rank-1 Layers
      </text>
      <text x="732" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        σ₁ u₁ v₁ᵀ
      </text>
      <text x="732" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        + σ₂ u₂ v₂ᵀ
      </text>
      <text x="732" y="142" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        + … + σᵣ uᵣ vᵣᵀ
      </text>

      <rect x="438" y="180" width="356" height="20" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="616" y="194" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Storage shrinks from m² + n² to r(m + n + 1) scalars!
      </text>
    </svg>
  );
}

function EckartYoungSpectrumSvg() {
  const bars = [
    { label: 'σ₁', h: 112, val: '9.4', kept: true },
    { label: 'σ₂', h: 74, val: '6.2', kept: true },
    { label: 'σ₃', h: 40, val: '3.3', kept: true },
    { label: 'σ₄', h: 16, val: '1.3', kept: false },
    { label: 'σ₅', h: 9, val: '0.7', kept: false },
    { label: 'σ₆', h: 5, val: '0.4', kept: false },
  ];

  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Singular value decay curve showing rank k equals 3 cutoff where kept singular values form A_k and discarded tail defines spectral error sigma_k+1 and Frobenius error"
    >
      <rect x="12" y="10" width="468" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Singular Spectrum Cutoff (Keep Top k = 3 Rank-1 Layers)
      </text>
      <text x="28" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Aₖ = ∑ᵢ₌₁ᵏ σᵢ uᵢ vᵢᵀ keeps largest energy; tail i &gt; k is residual E = A − Aₖ
      </text>

      {/* Baseline */}
      <line x1="42" y1="176" x2="452" y2="176" stroke="var(--border-strong)" strokeWidth="1.3" />
      {bars.map((b, i) => {
        const x = 56 + i * 64;
        const y = 176 - b.h;
        return (
          <g key={b.label}>
            <rect
              x={x}
              y={y}
              width="38"
              height={b.h}
              rx="4"
              fill={b.kept ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={b.kept ? 'var(--ok)' : 'var(--danger)'}
              strokeWidth="1.6"
            />
            <text x={x + 19} y={y - 6} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={b.kept ? 'var(--ok)' : 'var(--danger)'}>
              {b.val}
            </text>
            <text x={x + 19} y="192" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Rank k=3 Cutoff Line */}
      <line x1="238" y1="58" x2="238" y2="196" stroke="var(--purple)" strokeWidth="2" strokeDasharray="5 3" />
      <rect x="200" y="54" width="76" height="18" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="238" y="66" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        rank k = 3
      </text>

      {/* Right Box: Error Guarantees */}
      <rect x="494" y="10" width="314" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="510" y="32" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        Eckart–Young–Mirsky Guarantees
      </text>
      <text x="510" y="48" fontSize="9.4" fill="var(--text-muted)">
        Over ALL matrices B with rank(B) ≤ k:
      </text>

      <rect x="510" y="62" width="282" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="522" y="81" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Spectral (Operator 2-Norm) Error:
      </text>
      <text x="522" y="102" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        min ‖A − B‖₂ = ‖A − Aₖ‖₂ = σₖ₊₁
      </text>

      <rect x="510" y="130" width="282" height="64" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="522" y="149" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Frobenius (RMS Matrix) Error:
      </text>
      <text x="522" y="169" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        min ‖A − B‖_F = √(∑ᵢ₌ₖ₊₁ʳ σᵢ²)
      </text>
      <text x="522" y="185" fontSize="8.9" fill="var(--text-muted)">
        Energy retained: (∑ᵢ₌₁ᵏ σᵢ²) / (∑ᵢ₌₁ʳ σᵢ²)
      </text>
    </svg>
  );
}

function PcaSvdVsCovarianceSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of numerically unsafe Covariance Eigenvalue Decomposition forming X transpose X versus numerically stable direct SVD of centered data X tilde for Principal Component Analysis"
    >
      {/* Left: Naive Covariance EVD */}
      <rect x="12" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Naive Covariance EVD (Squares Conditioning!)
      </text>
      <text x="28" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Center X̃ = X − μ, then form C = (1/(n−1)) X̃ᵀ X̃
      </text>
      <rect x="28" y="64" width="356" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        κ₂(X̃ᵀX̃) = κ₂(X̃)²  (e.g., 10⁴ → 10⁸!)
      </text>
      <text x="206" y="99" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Small variances σᵢ² &lt; ε_mach · σ₁² vanish in float rounding
      </text>
      <text x="28" y="132" fontSize="9.6" fill="var(--text-secondary)">
        • Extra O(nd²) matmul to materialize d × d matrix X̃ᵀX̃
      </text>
      <text x="28" y="150" fontSize="9.6" fill="var(--text-secondary)">
        • Loses twice as many decimal digits of precision!
      </text>
      <text x="28" y="176" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Avoid X̃ᵀX̃ when κ₂(X̃) ≥ 10³ or d is large
      </text>

      {/* Right: Direct Centered SVD */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="436" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Production PCA via Direct Centered SVD (scikit-learn)
      </text>
      <text x="436" y="48" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Factor centered X̃ = U Σ Vᵀ directly without squaring
      </text>
      <rect x="436" y="64" width="356" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="614" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Principal Axes = V · Scores = X̃ V = U Σ
      </text>
      <text x="614" y="99" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Component variance = σᵢ² / (n − 1) · keeps full κ₂(X̃) accuracy
      </text>
      <text x="436" y="132" fontSize="9.6" fill="var(--text-secondary)">
        • Orthogonally invariant: Householder QR / bidiagonalization
      </text>
      <text x="436" y="150" fontSize="9.6" fill="var(--text-secondary)">
        • Randomized SVD computes top-k axes in O(n d k) FLOPs!
      </text>
      <text x="436" y="176" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Explained Variance Ratio = σᵢ² / ∑ⱼ σⱼ² (exact Eckart–Young!)
      </text>
    </svg>
  );
}

export const svdAndLowRankGeometryTopic: Topic = {
  id: 'svd-and-low-rank-geometry',
  number: '6.1',
  title: 'Singular Value Decomposition (SVD) & Optimal Low-Rank Approximation',
  summary:
    'Unpack every rectangular matrix as rotation–stretch–rotation (UΣVᵀ), derive singular bases from Positive Semidefinite (PSD) Gram matrices, prove Eckart–Young–Mirsky optimality, and connect truncated SVD to Principal Component Analysis (PCA).',
  status: 'ready',
  sections: [
    {
      id: 'svd-geometry-and-bases',
      number: '6.1.1',
      title: 'Geometric SVD: Rotation–Stretch–Rotation & Orthonormal Bases',
      depth: 'concept',
      summary:
        'See why every m×n matrix A factors as UΣVᵀ—even rectangular or non-diagonalizable ones—and how U and V furnish orthonormal bases for all Four Fundamental Subspaces.',
      prerequisites: [
        'Chapter 3 (Orthogonality & QR) and Chapter 4 (Spectral Theorem & Positive Semidefinite matrices)',
      ],
      terms: [
        'Singular Value Decomposition (SVD)',
        'Singular Value',
        'Right Singular Vector',
        'Left Singular Vector',
        'Thin (Reduced) SVD',
        'Outer Product',
      ],
      slides: [
        {
          id: 'svd-geometric-rotation-stretch',
          title: 'Singular Value Decomposition (SVD): Every Matrix Is Rotation–Stretch–Rotation',
          subtitle:
            'Why Eigenvalue Decomposition (EVD) requires square diagonalizable matrices, while SVD exists for EVERY real m×n matrix',
          tag: 'Concept · Spectral Geometry',
          fragments: 3,
          takeaway:
            'Every m×n matrix A factors as A = UΣVᵀ with orthogonal U ∈ ℝ^{m×m}, orthogonal V ∈ ℝ^{n×n}, and diagonal nonnegative Σ ∈ ℝ^{m×n} (σ₁ ≥ σ₂ ≥ … ≥ 0).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SvdRotationStretchRotationSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Input Rotation (<MathFormula tex="V^T" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Right singular vectors <MathFormula tex="v_1, \dots, v_n" /> form an orthonormal basis of the
                      domain <MathFormula tex="\mathbb{R}^n" />. Multiplying by <MathFormula tex="V^T" /> rotates those
                      orthogonal directions onto standard coordinate axes without changing any lengths.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Axis Stretch (<MathFormula tex="\Sigma" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Diagonal singular values <MathFormula tex="\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r &gt; 0" />{' '}
                      stretch (or squash) each axis into an ellipsoid and handle any shape change from{' '}
                      <MathFormula tex="\mathbb{R}^n" /> to <MathFormula tex="\mathbb{R}^m" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      3. Output Rotation (<MathFormula tex="U" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Left singular vectors <MathFormula tex="u_1, \dots, u_m" /> orient the stretched ellipsoid in{' '}
                      <MathFormula tex="\mathbb{R}^m" /> so that every pair satisfies{' '}
                      <MathFormula tex="A v_i = \sigma_i u_i" /> (unlike eigenvectors, <MathFormula tex="u_i" /> and{' '}
                      <MathFormula tex="v_i" /> live in <em>different</em> spaces!).
                    </p>
                  </div>
                </Fragment>
              </div>
              <div
                style={{
                  padding: '0.58rem 0.85rem',
                  borderRadius: '8px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border)',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--text)' }}>Worked 2×2 Example (Rank-1):</strong>{' '}
                Let <MathFormula tex="B = [[1, 1], [1, 1]]" />. Its SVD is{' '}
                <MathFormula tex="U = \frac{1}{\sqrt{2}}[[1,1],[1,-1]]" />,{' '}
                <MathFormula tex="\Sigma = [[2,0],[0,0]]" /> (singular values <MathFormula tex="\sigma_1 = 2, \sigma_2 = 0" />),{' '}
                <MathFormula tex="V^T = \frac{1}{\sqrt{2}}[[1,1],[1,-1]]" />. Trace <MathFormula tex="x = [1, 0]^T" />:{' '}
                rotate <MathFormula tex="V^T x = \frac{1}{\sqrt{2}}[1, 1]^T" /> → stretch{' '}
                <MathFormula tex="\Sigma V^T x = \sqrt{2}[1, 0]^T" /> → rotate{' '}
                <MathFormula tex="U\Sigma V^T x = [1, 1]^T = Bx" /> ✓!
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Concrete 2×2 Arithmetic Verification:</strong> Let{' '}
                <MathFormula tex="A = \begin{bmatrix} 3 &amp; 0 \\ 0 &amp; 1 \end{bmatrix}" /> (already aligned with the
                axes) or a rotated rank-1 example{' '}
                <MathFormula tex="B = \begin{bmatrix} 1 &amp; 1 \\ 1 &amp; 1 \end{bmatrix}" />. Its SVD is{' '}
                <MathFormula tex="U = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 &amp; 1 \\ 1 &amp; -1 \end{bmatrix}" />,{' '}
                <MathFormula tex="\Sigma = \begin{bmatrix} 2 &amp; 0 \\ 0 &amp; 0 \end{bmatrix}" />, and{' '}
                <MathFormula tex="V^T = \frac{1}{\sqrt{2}}\begin{bmatrix} 1 &amp; 1 \\ 1 &amp; -1 \end{bmatrix}" />.
                Multiply left-to-right: <MathFormula tex="\Sigma V^T" /> keeps only row 1 scaled by{' '}
                <MathFormula tex="\sigma_1 = 2" /> (<MathFormula tex="\sqrt{2}[1, 1]" />), and multiplying by{' '}
                <MathFormula tex="U" /> outputs <MathFormula tex="\sigma_1 u_1 v_1^T = 2 \cdot \frac{1}{2}\begin{bmatrix}1&amp;1\\1&amp;1\end{bmatrix} = B" /> ✓!
              </p>
              <p>
                Compare <strong>Eigenvalue Decomposition (EVD)</strong> (<MathFormula tex="A = S \Lambda S^{-1}" />) with{' '}
                <strong>Singular Value Decomposition (SVD)</strong> (<MathFormula tex="A = U \Sigma V^T" />):
              </p>
              <ul>
                <li>
                  <strong>Universal existence:</strong> EVD fails on non-square matrices, defective shear matrices (e.g.,{' '}
                  <MathFormula tex="\bigl[\begin{smallmatrix} 0 &amp; 1 \\ 0 &amp; 0 \end{smallmatrix}\bigr]" />),
                  and real rotations with complex eigenvalues. SVD <em>always</em> exists with purely real orthogonal{' '}
                  <MathFormula tex="U, V" /> and nonnegative <MathFormula tex="\sigma_i \ge 0" />!
                </li>
                <li>
                  <strong>Two distinct bases:</strong> EVD forces the same basis <MathFormula tex="S" /> on input and
                  output (causing non-orthogonal <MathFormula tex="S" /> when <MathFormula tex="A \neq A^T" />). SVD
                  uses <em>two separate orthonormal bases</em>—<MathFormula tex="V" /> for inputs and{' '}
                  <MathFormula tex="U" /> for outputs—guaranteeing orthogonal stability.
                </li>
                <li>
                  <strong>Operator 2-norm:</strong> Because orthogonal matrices preserve Euclidean length (
                  <MathFormula tex="\|Qx\|_2 = \|x\|_2" />), the maximum stretch of the unit sphere is simply{' '}
                  <MathFormula tex="\|A\|_2 = \max_{\|x\|_2=1} \|Ax\|_2 = \sigma_1" />!
                </li>
              </ul>
              <Callout kind="invariant" title="When SVD Meets Symmetric Positive Semidefinite (PSD) Matrices">
                If <MathFormula tex="A" /> is symmetric Positive Semidefinite (PSD) with spectral decomposition{' '}
                <MathFormula tex="A = Q \Lambda Q^T" /> (<MathFormula tex="\lambda_i \ge 0" />), then its SVD coincides
                with EVD: <MathFormula tex="U = V = Q" /> and <MathFormula tex="\sigma_i = \lambda_i" />. For indefinite
                symmetric matrices, <MathFormula tex="\sigma_i = |\lambda_i|" /> and signs flip into{' '}
                <MathFormula tex="U" />.
              </Callout>
            </>
          ),
          terms: [
            'Singular Value Decomposition (SVD)',
            'Singular Value',
            'Right Singular Vector',
            'Left Singular Vector',
          ],
          references: [
            {
              label: 'Numerical Linear Algebra (Lecture 4: The Singular Value Decomposition)',
              authors: 'Trefethen, L. N. & Bau, D. III',
              venue: 'SIAM',
              year: 1997,
            },
            {
              label: 'Introduction to Linear Algebra (6th ed., Chapter 7: The Singular Value Decomposition)',
              authors: 'Strang, G.',
              venue: 'Wellesley-Cambridge Press',
              year: 2023,
            },
          ],
        },
        {
          id: 'svd-gram-construction-four-subspaces',
          title: 'Constructing SVD from Positive Semidefinite (PSD) Gram Matrices & Four Fundamental Subspaces',
          subtitle:
            'Why AᵀA and AAᵀ share nonzero eigenvalues σᵢ²—and why U and V give orthonormal bases for all four subspaces',
          tag: 'Concept · Algebraic Proof',
          fragments: 0,
          takeaway:
            'Eigenvectors of AᵀA and AAᵀ yield V and U, organizing ℝⁿ = C(Aᵀ) ⊕ N(A) and ℝᵐ = C(A) ⊕ N(Aᵀ) into exact orthonormal pairs.',
          visual: (
            <Derivation
              title="Deriving SVD from the Spectral Theorem & Mapping the Four Fundamental Subspaces"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Symmetrize via Positive Semidefinite (PSD) Gram Matrix AᵀA',
                  tex: 'A^T A \\in \\mathbb{R}^{n \\times n}, \\quad x^T (A^T A) x = \\|Ax\\|_2^2 \\ge 0 \\implies A^T A = V \\Lambda V^T',
                  note: 'AᵀA is always symmetric PSD! By the Spectral Theorem (Chapter 4), it has orthonormal eigenvectors v₁,…,vₙ and real eigenvalues λ₁ ≥ … ≥ λₙ ≥ 0.',
                },
                {
                  label: 'Define Singular Values σᵢ and Active Left Singular Vectors uᵢ',
                  tex: '\\sigma_i = \\sqrt{\\lambda_i}, \\qquad u_i = \\frac{1}{\\sigma_i} A v_i \\quad (i = 1, \\dots, r \\text{ where } \\sigma_i &gt; 0)',
                  note: 'Notice uᵢᵀ uⱼ = (vᵢᵀ Aᵀ A vⱼ)/(σᵢσⱼ) = (λⱼ vᵢᵀ vⱼ)/(σᵢσⱼ) = δᵢⱼ! Thus {u₁,…,uᵣ} are automatically orthonormal in ℝᵐ.',
                },
                {
                  label: 'Verify Dual Action and Complete Orthonormal Bases',
                  tex: 'A v_i = \\sigma_i u_i, \\qquad A^T u_i = \\frac{1}{\\sigma_i} A^T A v_i = \\sigma_i v_i',
                  note: 'Extend {u₁,…,uᵣ} to an orthonormal basis {u₁,…,uₘ} of ℝᵐ via Gram–Schmidt (Chapter 3); the remaining m−r vectors satisfy Aᵀuᵢ = 0.',
                },
                {
                  label: 'Orthonormal Bases for All Four Fundamental Subspaces',
                  tex: '\\mathcal{C}(A) = \\operatorname{Span}(u_1..u_r),\\; \\mathcal{N}(A^T) = \\operatorname{Span}(u_{r+1}..u_m),\\; \\mathcal{C}(A^T) = \\operatorname{Span}(v_1..v_r),\\; \\mathcal{N}(A) = \\operatorname{Span}(v_{r+1}..v_n)',
                  note: 'Every vector in C(Aᵀ) maps bijectively onto C(A) scaled by σᵢ, while N(A) collapses to 0. SVD upgrades Chapter 2’s oblique bases to orthogonal ones!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step derivation above line by line to see how the SVD emerges directly from Chapter
                4’s Symmetric Spectral Theorem:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Build the symmetric Gram matrix):</strong> Even when <MathFormula tex="A" /> is
                  rectangular (<MathFormula tex="m \times n" />), the product <MathFormula tex="A^T A" /> is square (
                  <MathFormula tex="n \times n" />), symmetric, and Positive Semidefinite (PSD) because{' '}
                  <MathFormula tex="x^T (A^T A) x = \|Ax\|_2^2 \ge 0" />. So its eigenvalues are guaranteed real and
                  non-negative (<MathFormula tex="\lambda_i \ge 0" />), and its eigenvectors{' '}
                  <MathFormula tex="v_1, \dots, v_n" /> are orthonormal!
                </li>
                <li>
                  <strong>Steps 2–3 (Construct <MathFormula tex="u_i" /> automatically orthonormal):</strong> Setting{' '}
                  <MathFormula tex="\sigma_i = \sqrt{\lambda_i}" /> and <MathFormula tex="u_i = Av_i / \sigma_i" /> for
                  all <MathFormula tex="\sigma_i &gt; 0" /> makes <MathFormula tex="u_i^T u_j = \delta_{ij}" /> without
                  running Gram–Schmidt on the active modes. Completing the remaining <MathFormula tex="m - r" /> columns
                  fills out the left nullspace <MathFormula tex="\mathcal{N}(A^T)" />.
                </li>
                <li>
                  <strong>Step 4 (Subspace payoff):</strong> Every input in the row space{' '}
                  <MathFormula tex="\mathcal{C}(A^T)" /> maps orthogonally to the column space{' '}
                  <MathFormula tex="\mathcal{C}(A)" /> scaled by <MathFormula tex="\sigma_i" />, while everything in{' '}
                  <MathFormula tex="\mathcal{N}(A)" /> collapses to zero.
                </li>
              </ul>
              <p>
                Remember the critical numerical caveat: on paper, factoring <MathFormula tex="A^T A" /> proves SVD
                exists; in <strong>floating-point numerical software</strong>, we <em>never</em> form{' '}
                <MathFormula tex="A^T A" /> to compute SVD because squaring <MathFormula tex="A" /> squares its condition
                number <MathFormula tex="\kappa_2(A^T A) = \kappa_2(A)^2" /> (Section 6.2.1).
              </p>
              <Callout kind="pitfall" title="Do Not Confuse Signs: SVD Is Unique Up to Paired Sign Flips">
                For distinct nonzero singular values (<MathFormula tex="\sigma_1 &gt; \sigma_2 &gt; \dots &gt; \sigma_r &gt; 0" />),
                the rank-1 outer products <MathFormula tex="u_i v_i^T" /> are unique, though flipping{' '}
                <MathFormula tex="(u_i, v_i) \mapsto (-u_i, -v_i)" /> simultaneously leaves <MathFormula tex="A" />{' '}
                unchanged. When singular values repeat (<MathFormula tex="\sigma_i = \sigma_{i+1}" />), any orthonormal
                basis of that eigenspace works.
              </Callout>
            </>
          ),
          terms: ['Singular Value Decomposition (SVD)', 'Four Fundamental Subspaces', 'Positive Semidefinite (PSD)'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Section 2.4: The Singular Value Decomposition)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
            {
              label: 'Matrix Analysis (2nd ed., Section 2.6: Singular Value Decomposition)',
              authors: 'Horn, R. A. & Johnson, C. R.',
              venue: 'Cambridge University Press',
              year: 2012,
            },
          ],
        },
        {
          id: 'thin-svd-and-outer-product-sum',
          title: 'Thin (Reduced) SVD & Rank-1 Outer-Product Spectral Sum',
          subtitle:
            'Stripping zero-padded nullspace blocks cuts Random-Access Memory (RAM) and Floating-Point Operations (FLOPs) from quadratic to rank-linear',
          tag: 'Concept · Memory & Rank Layers',
          fragments: 2,
          takeaway:
            'Thin SVD writes A = UᵣΣᵣVᵣᵀ = ∑ᵢ₌₁ʳ σᵢ uᵢ vᵢᵀ, expressing any rank-r matrix as r orthogonal rank-1 layers ordered by energy σᵢ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <FullVsThinSvdSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Compact Memory Layout (<MathFormula tex="U_r \Sigma_r V_r^T" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Suppose <MathFormula tex="m = 100{,}000" />, <MathFormula tex="n = 50" />, and{' '}
                      <MathFormula tex="r = 50" />. Full SVD allocates a <MathFormula tex="100{,}000 \times 100{,}000" />{' '}
                      matrix <MathFormula tex="U" /> (~80 GB in 64-bit floats!), whereas Thin SVD{' '}
                      <code>full_matrices=False</code> stores only <MathFormula tex="100{,}000 \times 50" /> (~40 MB).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)', textTransform: 'none' }}>
                      2. Rank-1 Spectral Layers (<MathFormula tex="\sum \sigma_i u_i v_i^T" />)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Each term <MathFormula tex="\sigma_i u_i v_i^T" /> is a rank-1 matrix of Frobenius norm{' '}
                      <MathFormula tex="\sigma_i" />, and the terms are mutually orthogonal under the Frobenius inner
                      product <MathFormula tex="\operatorname{tr}(B^T C)" />, so total energy splits cleanly as{' '}
                      <MathFormula tex="\|A\|_F^2 = \sum_{i=1}^r \sigma_i^2" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Thin SVD connects Chapter 2’s outer-product view (<MathFormula tex="AB = \sum_k a_k b_k^T" />)
                with orthogonality: unlike arbitrary outer-product factorizations, SVD’s layers{' '}
                <MathFormula tex="u_i v_i^T" /> have unit Frobenius norm (<MathFormula tex="\|u_i v_i^T\|_F = 1" />),
                are pairwise orthogonal, and are sorted strictly from most energetic (<MathFormula tex="\sigma_1" />) to
                least (<MathFormula tex="\sigma_r" />).
              </p>
              <Callout kind="production" title="Always Pass full_matrices=False for Tall/Wide Matrices">
                In NumPy (<code>np.linalg.svd(A, full_matrices=False)</code>) and PyTorch (
                <code>torch.linalg.svd(A, full_matrices=False)</code>), omitting <code>full_matrices=False</code> on a{' '}
                <MathFormula tex="10^5 \times 64" /> embedding matrix attempts to materialize a{' '}
                <MathFormula tex="10^5 \times 10^5" /> orthogonal matrix <MathFormula tex="U" /> and immediately triggers
                an Out-Of-Memory (OOM) crash!
              </Callout>
            </>
          ),
          terms: ['Thin (Reduced) SVD', 'Outer Product', 'Frobenius Norm'],
          references: [
            {
              label: 'Numerical Linear Algebra (Lecture 4 & 5: SVD and More on SVD)',
              authors: 'Trefethen, L. N. & Bau, D. III',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'check-svd-geometry-and-bases',
          title: 'Diagnostic Check: Singular Value Decomposition (SVD) Geometry & Subspace Bases',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.1',
          fragments: 0,
          takeaway:
            'Singular values equal √λᵢ(AᵀA), columns of Uᵣ span C(A), and columns of V₀ span N(A) with zero contribution to Ax.',
          visual: (
            <CheckQuestion
              scenario="A matrix A ∈ ℝ^{5×3} has Singular Value Decomposition A = U Σ Vᵀ with singular values σ₁ = 6, σ₂ = 2, and σ₃ = 0."
              prompt="Which statement about A, its operator 2-norm ‖A‖₂, and its Four Fundamental Subspaces is strictly TRUE?"
              options={[
                {
                  id: 'a',
                  label: 'rank(A) = 3, ‖A‖₂ = 36, and columns 1–2 of V span N(Aᵀ)',
                  detail: 'Operator 2-norm equals the largest eigenvalue of AᵀA and V spans codomain subspaces.',
                },
                {
                  id: 'b',
                  label: 'rank(A) = 2, ‖A‖₂ = 6, {u₁, u₂} is an orthonormal basis for C(A), and v₃ spans N(A)',
                  detail: 'Two nonzero singular values fix rank = 2; σ₁ sets ‖A‖₂; u₁,u₂ span C(A); v₃ maps to σ₃u₃ = 0.',
                },
                {
                  id: 'c',
                  label: 'rank(A) = 2, ‖A‖₂ = √40, and {u₃, u₄, u₅} is an orthonormal basis for N(A)',
                  detail: '‖A‖₂ sums squares under the square root and u₃,u₄,u₅ live in the domain ℝ³.',
                },
                {
                  id: 'd',
                  label: 'A has eigenvalues 6, 2, 0 because singular values always equal matrix eigenvalues',
                  detail: 'Singular values and eigenvalues coincide for all real matrices.',
                },
              ]}
              correctId="b"
              explanation="The number of nonzero singular values equals rank(A) = 2. The maximum stretch of any unit vector is ‖A‖₂ = σ₁ = 6 (whereas √(6²+2²) = √40 is the Frobenius norm ‖A‖_F, not ‖A‖₂). The first r = 2 left singular vectors {u₁, u₂} form an orthonormal basis for C(A) ⊂ ℝ⁵, while v₃ ∈ ℝ³ satisfies Av₃ = σ₃u₃ = 0 and spans the 1D nullspace N(A). Option D is false because 5×3 rectangular matrices do not even have eigenvalues!"
            />
          ),
          notes: (
            <>
              <p>
                Keep the two norms and two spaces crystal clear when reading any SVD <MathFormula tex="A = U \Sigma V^T" />:
              </p>
              <ul>
                <li>
                  <strong>Norms:</strong> The operator 2-norm is the <em>single largest</em> stretch{' '}
                  <MathFormula tex="\|A\|_2 = \sigma_1 = 6" /> (Option A squares it to <MathFormula tex="\lambda_1(A^T A) = 36" />).
                  The Frobenius norm sums squares of all entries: <MathFormula tex="\|A\|_F = \sqrt{6^2 + 2^2} = \sqrt{40}" />{' '}
                  (Option C confuses the two!).
                </li>
                <li>
                  <strong>Domain vs. Codomain:</strong> For <MathFormula tex="A \in \mathbb{R}^{5\times 3}" />, right
                  singular vectors <MathFormula tex="v_i \in \mathbb{R}^3" /> live in the <em>domain</em> (so{' '}
                  <MathFormula tex="v_3" /> spans <MathFormula tex="\mathcal{N}(A)" />), while left singular vectors{' '}
                  <MathFormula tex="u_i \in \mathbb{R}^5" /> live in the <em>codomain</em> (so <MathFormula tex="u_1, u_2" />{' '}
                  span <MathFormula tex="\mathcal{C}(A)" /> and <MathFormula tex="u_3, u_4, u_5" /> span{' '}
                  <MathFormula tex="\mathcal{N}(A^T)" />).
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'eckart-young-pseudoinverse-pca',
      number: '6.1.2',
      title: 'Eckart–Young–Mirsky Theorem, Pseudoinverse & Principal Component Analysis (PCA)',
      depth: 'mechanism',
      summary:
        'Prove why truncated SVD achieves the global minimum rank-k approximation error in both Spectral and Frobenius norms, construct the Moore–Penrose Pseudoinverse A⁺, and compute PCA via centered SVD.',
      prerequisites: ['Section 6.1.1 (Geometric SVD & Thin SVD)'],
      terms: [
        'Eckart–Young–Mirsky Theorem',
        'Frobenius Norm',
        'Spectral Norm',
        'Moore–Penrose Pseudoinverse',
        'Principal Component Analysis (PCA)',
      ],
      slides: [
        {
          id: 'eckart-young-mirsky-theorem',
          title: 'Eckart–Young–Mirsky Theorem: Optimal Rank-k Matrix Approximation',
          subtitle:
            'Truncating A = ∑ᵢ₌₁ʳ σᵢuᵢvᵢᵀ after k terms beats EVERY other rank-k matrix simultaneously in Spectral (‖·‖₂) and Frobenius (‖·‖_F) norms',
          tag: 'Mechanism · Optimality',
          fragments: 2,
          takeaway:
            'Among all matrices B of rank ≤ k, Aₖ = ∑ᵢ₌₁ᵏ σᵢuᵢvᵢᵀ minimizes both ‖A − B‖₂ (= σₖ₊₁) and ‖A − B‖_F (= √∑ᵢ₌ₖ₊₁ʳ σᵢ²).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <EckartYoungSpectrumSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      1. Non-Convex Rank Constraint Solved Globally
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The set <MathFormula tex="\{B : \operatorname{rank}(B) \le k\}" /> is <em>not</em> a convex set
                      or linear subspace—yet SVD finds the exact global optimum in polynomial time with zero local
                      minima!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Spectral Energy &amp; Compression Ratio
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      When singular values decay exponentially (images, embeddings, attention maps), retaining{' '}
                      <MathFormula tex="k \ll \min(m, n)" /> terms keeps <MathFormula tex="95\%–99\%" /> of Frobenius
                      energy <MathFormula tex="\|A\|_F^2" /> while cutting storage from <MathFormula tex="mn" /> to{' '}
                      <MathFormula tex="k(m + n + 1)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Originally proved for the Frobenius norm by Carl Eckart &amp; Gale Young (1936) in{' '}
                <em>Psychometrika</em>—motivated by psychometrics factor analysis—and generalized to all unitarily
                invariant norms (including the operator 2-norm) by Leon Mirsky (1960), this theorem is the mathematical
                bedrock of lossy matrix compression, recommender systems, and low-rank neural pruning.
              </p>
              <Callout kind="invariant" title="When Is Rank-k Approximation Unique?">
                The optimal rank-<MathFormula tex="k" /> approximant <MathFormula tex="A_k" /> is unique if and only if
                there is a strict spectral gap at the cutoff: <MathFormula tex="\sigma_k &gt; \sigma_{k+1}" /> (or{' '}
                <MathFormula tex="\sigma_k = 0" />). If <MathFormula tex="\sigma_k = \sigma_{k+1}" />, any choice from
                that repeated singular subspace yields the exact same error.
              </Callout>
            </>
          ),
          terms: ['Eckart–Young–Mirsky Theorem', 'Spectral Norm', 'Frobenius Norm'],
          references: [
            {
              label: 'The Approximation of One Matrix by Another of Lower Rank',
              authors: 'Eckart, C. & Young, G.',
              venue: 'Psychometrika, 1(3), pp. 211–218',
              year: 1936,
            },
            {
              label: 'Symmetric Gauge Functions and Unitarily Invariant Norms',
              authors: 'Mirsky, L.',
              venue: 'Quarterly Journal of Mathematics, 11(1), pp. 50–59',
              year: 1960,
            },
          ],
        },
        {
          id: 'eckart-young-proof-and-pseudoinverse',
          title: 'Proof Sketch of Eckart–Young & The Moore–Penrose Pseudoinverse A⁺',
          subtitle:
            'Using Nullspace dimension intersections to prove optimality—and inverting only nonzero singular values σᵢ > 0',
          tag: 'Mechanism · Proof & Pseudoinverse',
          fragments: 0,
          takeaway:
            'Every rank-k matrix B has a nullspace of dimension ≥ n−k that must intersect Span(v₁,…,vₖ₊₁), forcing ‖A − B‖₂ ≥ σₖ₊₁; meanwhile A⁺ = VᵣΣᵣ⁻¹Uᵣᵀ gives the minimum-norm least-squares solution.',
          visual: (
            <Derivation
              title="Spectral-Norm Eckart–Young Proof & Minimum-Norm Moore–Penrose Pseudoinverse"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Subspace Intersection Forces a Shared Unit Vector w',
                  tex: '\\operatorname{rank}(B) \\le k \\implies \\dim \\mathcal{N}(B) \\ge n - k; \\quad (n - k) + (k + 1) = n + 1 &gt; n',
                  note: 'By Rank–Nullity, N(B) (dim ≥ n−k) and Span(v₁,…,vₖ₊₁) (dim k+1) inside ℝⁿ must intersect in a nonzero unit vector w (‖w‖₂ = 1) with Bw = 0!',
                },
                {
                  label: 'Evaluate ‖(A − B)w‖₂ Lower Bound',
                  tex: '\\|A - B\\|_2^2 \\ge \\|(A - B)w\\|_2^2 = \\|Aw\\|_2^2 = \\sum_{i=1}^{k+1} \\sigma_i^2 (v_i^T w)^2 \\ge \\sigma_{k+1}^2 \\sum_{i=1}^{k+1} (v_i^T w)^2 = \\sigma_{k+1}^2',
                  note: 'Because w ∈ Span(v₁,…,vₖ₊₁) with ‖w‖₂ = 1 and σ₁ ≥ … ≥ σₖ₊₁, we get ‖A − B‖₂ ≥ σₖ₊₁ = ‖A − Aₖ‖₂ for EVERY rank-k matrix B!',
                },
                {
                  label: 'Define the Moore–Penrose Pseudoinverse A⁺',
                  tex: 'A^+ = V_r \\Sigma_r^{-1} U_r^T = \\sum_{i=1}^{r} \\frac{1}{\\sigma_i} v_i u_i^T \\in \\mathbb{R}^{n \\times m}',
                  note: 'Invert only the positive singular values σᵢ > 0 and transpose the orthogonal factors. Works for ANY rectangular or rank-deficient matrix!',
                },
                {
                  label: 'Optimal Least-Squares & Minimum-Norm Solution x⁺ = A⁺b',
                  tex: 'x^+ = A^+ b \\text{ minimizes } \\|Ax - b\\|_2, \\quad \\text{and among all minimizers, minimizes } \\|x\\|_2',
                  note: 'UᵣUᵣᵀb projects b onto C(A), and Vᵣ places x⁺ strictly inside Row Space C(Aᵀ) with zero nullspace component (N(A) part = 0)!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step proof and pseudoinverse construction step by step:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Dimension pigeonhole):</strong> Any competing matrix <MathFormula tex="B" /> with{' '}
                  <MathFormula tex="\operatorname{rank}(B) \le k" /> must annihilate a subspace{' '}
                  <MathFormula tex="\mathcal{N}(B)" /> of dimension at least <MathFormula tex="n - k" />. Inside{' '}
                  <MathFormula tex="\mathbb{R}^n" />, combining that subspace with the{' '}
                  <MathFormula tex="(k+1)" />-dimensional top singular span <MathFormula tex="\operatorname{Span}(v_1, \dots, v_{k+1})" />{' '}
                  sums to <MathFormula tex="(n-k)+(k+1) = n+1 &gt; n" />—forcing at least one shared unit vector{' '}
                  <MathFormula tex="w" /> where <MathFormula tex="Bw = 0" />!
                </li>
                <li>
                  <strong>Step 2 (No competitor can beat <MathFormula tex="\sigma_{k+1}" />):</strong> Applying{' '}
                  <MathFormula tex="A - B" /> to that unit vector <MathFormula tex="w" /> drops <MathFormula tex="Bw" />{' '}
                  completely, leaving <MathFormula tex="\|Aw\|_2" />—which is a weighted combination of the top{' '}
                  <MathFormula tex="k+1" /> singular stretches, so it is at least <MathFormula tex="\sigma_{k+1}" />!
                  Truncating the SVD hits <MathFormula tex="\sigma_{k+1}" /> exactly, proving global optimality.
                </li>
                <li>
                  <strong>Steps 3–4 (Minimum-norm pseudoinverse):</strong> When <MathFormula tex="A" /> is
                  rank-deficient (<MathFormula tex="r &lt; n" />), normal equations <MathFormula tex="A^T A x = A^T b" />{' '}
                  have infinitely many least-squares solutions differing by vectors in{' '}
                  <MathFormula tex="\mathcal{N}(A)" />. Inverting only <MathFormula tex="\sigma_i &gt; 0" /> in{' '}
                  <MathFormula tex="A^+ = V_r \Sigma_r^{-1} U_r^T" /> automatically zeroes out the{' '}
                  <MathFormula tex="\mathcal{N}(A)" /> component, selecting the unique <strong>minimum-norm</strong>{' '}
                  solution!
                </li>
              </ul>
              <Callout kind="production" title="Moore–Penrose Four Defining Equations">
                <MathFormula tex="A^+" /> is the unique matrix satisfying: (1) <MathFormula tex="A A^+ A = A" />, (2){' '}
                <MathFormula tex="A^+ A A^+ = A^+" />, (3) <MathFormula tex="(A A^+)^T = A A^+" /> (orthogonal projector
                onto <MathFormula tex="\mathcal{C}(A)" />), and (4) <MathFormula tex="(A^+ A)^T = A^+ A" /> (orthogonal
                projector onto <MathFormula tex="\mathcal{C}(A^T)" />).
              </Callout>
            </>
          ),
          terms: ['Eckart–Young–Mirsky Theorem', 'Moore–Penrose Pseudoinverse'],
          references: [
            {
              label: 'Matrix Computations (4th ed., Section 5.5.2: The Pseudoinverse and SVD)',
              authors: 'Golub, G. H. & Van Loan, C. F.',
              venue: 'Johns Hopkins University Press',
              year: 2013,
            },
            {
              label: 'Numerical Linear Algebra (Lecture 5 & 11)',
              authors: 'Trefethen, L. N. & Bau, D. III',
              venue: 'SIAM',
              year: 1997,
            },
          ],
        },
        {
          id: 'pca-via-centered-svd',
          title: 'Principal Component Analysis (PCA): Centered SVD Without Squaring Covariance',
          subtitle:
            'Why production Principal Component Analysis (PCA) runs SVD directly on mean-centered data X̃ instead of Eigenvalue Decomposition (EVD) on X̃ᵀX̃',
          tag: 'Mechanism · Dimensionality Reduction',
          fragments: 2,
          takeaway:
            'Running SVD on mean-centered X̃ = UΣVᵀ extracts principal axes V and variance σᵢ²/(n−1) directly, preserving numerical precision and solving rank-k variance retention via Eckart–Young.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PcaSvdVsCovarianceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Variance = Squared Singular Values
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For <MathFormula tex="n" /> centered observations <MathFormula tex="\tilde{X} \in \mathbb{R}^{n \times d}" />,
                      sample covariance is <MathFormula tex="C = \frac{1}{n-1}\tilde{X}^T \tilde{X} = V \frac{\Sigma^2}{n-1} V^T" />.
                      Thus direction <MathFormula tex="v_i" /> maximizes projected variance{' '}
                      <MathFormula tex="\frac{\sigma_i^2}{n-1}" /> orthogonal to <MathFormula tex="v_1,\dots,v_{i-1}" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Never Form <MathFormula tex="\tilde{X}^T \tilde{X}" /> in Float
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="\tilde{X}" /> has condition number <MathFormula tex="10^5" />,{' '}
                      <MathFormula tex="\tilde{X}^T \tilde{X}" /> has condition number <MathFormula tex="10^{10}" />,
                      wiping out small principal components in 64-bit floating point! Direct SVD on{' '}
                      <MathFormula tex="\tilde{X}" /> avoids squaring errors entirely.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>mean-centering</strong> (<MathFormula tex="\tilde{X}_{ij} = X_{ij} - \mu_j" />) before
                SVD is mandatory for PCA: without centering, <MathFormula tex="v_1" /> points toward the{' '}
                <em>sample mean vector</em> rather than the axis of maximal variance! (By contrast, Latent Semantic
                Analysis in text retrieval intentionally omits centering on sparse Term–Document matrices.)
              </p>
              <Callout kind="pitfall" title="Feature Scaling Changes PCA Axes">
                PCA is <em>rotation-invariant</em> (orthogonal changes of basis preserve <MathFormula tex="\sigma_i" />),
                but <strong>NOT scale-invariant</strong>! Multiplying one feature column from meters to millimeters
                scales its variance by <MathFormula tex="10^6" /> and hijacks <MathFormula tex="v_1" />. Standardize
                columns (<MathFormula tex="\tilde{X}_{\cdot,j} / s_j" />) whenever units differ.
              </Callout>
            </>
          ),
          terms: ['Principal Component Analysis (PCA)', 'Singular Value Decomposition (SVD)', 'Eckart–Young–Mirsky Theorem'],
          references: [
            {
              label: 'On Lines and Planes of Closest Fit to Systems of Points in Space',
              authors: 'Pearson, K.',
              venue: 'The London, Edinburgh, and Dublin Philosophical Magazine, 2(11), pp. 559–572',
              year: 1901,
            },
            {
              label: 'Principal Component Analysis: A Review and Recent Developments',
              authors: 'Jolliffe, I. T. & Cadima, J.',
              venue: 'Philosophical Transactions of the Royal Society A, 374(2065)',
              year: 2016,
            },
          ],
        },
        {
          id: 'check-eckart-young-and-pca',
          title: 'Diagnostic Check: Eckart–Young–Mirsky Error & PCA Variance Retained',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 6.1.2',
          fragments: 0,
          takeaway:
            'Rank-k spectral error is σₖ₊₁, Frobenius error is √(∑ᵢ₌ₖ₊₁ʳ σᵢ²), and PCA variance scales with σᵢ² (not σᵢ).',
          visual: (
            <CheckQuestion
              scenario="A centered dataset X̃ ∈ ℝ^{200×4} has singular values σ₁ = 6, σ₂ = 3, σ₃ = 2, σ₄ = 1."
              prompt="If we keep the top k = 2 components via truncated SVD (X̃₂ = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ), what are the exact Frobenius error ‖X̃ − X̃₂‖_F and the percentage of total variance retained?"
              options={[
                {
                  id: 'a',
                  label: '‖X̃ − X̃₂‖_F = 2, and 75.0% of variance is retained',
                  detail: 'Error equals σ₃ = 2 and variance share is (6 + 3) / (6 + 3 + 2 + 1) = 9/12.',
                },
                {
                  id: 'b',
                  label: '‖X̃ − X̃₂‖_F = 3, and 90.0% of variance is retained',
                  detail: 'Frobenius error sums dropped singular values σ₃ + σ₄ = 3.',
                },
                {
                  id: 'c',
                  label: '‖X̃ − X̃₂‖_F = √5, and 75.0% of variance is retained',
                  detail: 'Frobenius error uses √(2² + 1²) while variance ratios remain linear in σᵢ.',
                },
                {
                  id: 'd',
                  label: '‖X̃ − X̃₂‖_F = √5, and 90.0% of variance is retained',
                  detail: '‖X̃ − X̃₂‖_F = √(2² + 1²) = √5; kept variance ratio = (36 + 9) / (36 + 9 + 4 + 1) = 45/50 = 90.0%.',
                },
              ]}
              correctId="d"
              explanation="By Eckart–Young–Mirsky, the rank-2 spectral error is ‖X̃ − X̃₂‖₂ = σ₃ = 2, whereas the Frobenius error is √(σ₃² + σ₄²) = √(2² + 1²) = √5 ≈ 2.236. Crucially, PCA variance scales with SQUARED singular values σᵢ²: total squared energy is 6² + 3² + 2² + 1² = 36 + 9 + 4 + 1 = 50, and the top 2 components retain (36 + 9) / 50 = 45 / 50 = 90.0% of total variance!"
            />
          ),
          notes: (
            <>
              <p>
                Check all three numbers in <strong>Option D</strong> by hand so the difference between spectral error,
                Frobenius error, and variance share never blurs together:
              </p>
              <ul>
                <li>
                  <strong>Spectral error (worst single direction):</strong> Simply the first dropped singular value,{' '}
                  <MathFormula tex="\|\tilde{X} - \tilde{X}_2\|_2 = \sigma_3 = 2" />.
                </li>
                <li>
                  <strong>Frobenius error (RMS across discarded tail):</strong>{' '}
                  <MathFormula tex="\sqrt{\sigma_3^2 + \sigma_4^2} = \sqrt{2^2 + 1^2} = \sqrt{5} \approx 2.236" />{' '}
                  (Option B mistakenly adds <MathFormula tex="2 + 1 = 3" /> without squaring).
                </li>
                <li>
                  <strong>PCA variance retained:</strong> Variance scales with <em>squared</em> singular values{' '}
                  <MathFormula tex="\sigma_i^2" />! Total energy is{' '}
                  <MathFormula tex="6^2 + 3^2 + 2^2 + 1^2 = 36 + 9 + 4 + 1 = 50" />, and keeping the top two components
                  retains <MathFormula tex="(36 + 9)/50 = 45/50 = 90.0\%" />—avoiding Option A’s classic trap of summing
                  raw <MathFormula tex="\sigma_i" /> (<MathFormula tex="9/12 = 75\%" />)!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
