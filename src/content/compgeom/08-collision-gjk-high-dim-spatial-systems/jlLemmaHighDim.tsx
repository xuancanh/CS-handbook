import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function HypersphereShellSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Illustration of hypersphere volume vanishing inside unit hypercube and probability mass concentrating in a thin outer shell"
    >
      {/* Left: Inscribed ball vanishing */}
      <rect x="14" y="12" width="356" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Unit Sphere Inside Unit Cube (Volume Ratio)
      </text>
      <rect x="116" y="48" width="152" height="114" fill="var(--danger-soft)" fillOpacity="0.35" stroke="var(--danger)" strokeWidth="1.8" />
      <circle cx="192" cy="105" r="56" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="192" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">d=2: 78.5%</text>
      <text x="192" y="117" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">d=10: 0.25%</text>
      <text x="192" y="132" textAnchor="middle" fontSize="10.5" fill="var(--danger)">d=100: 10^-70 %!</text>
      <text x="192" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Almost ALL cube volume lives in the 2^d spiky corners!
      </text>

      {/* Right: Thin shell concentration */}
      <rect x="390" y="12" width="356" height="196" rx="10" fill="var(--bg-code)" stroke="var(--border)" strokeWidth="1.3" />
      <text x="568" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Thin Outer Shell Concentration (r ∈ [1-ε, 1])
      </text>
      <circle cx="568" cy="106" r="58" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="8" />
      <circle cx="568" cy="106" r="46" fill="var(--bg-stage)" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />
      <text x="568" y="103" textAnchor="middle" fontSize="10.5" fill="var(--text-faint)">empty core</text>
      <text x="568" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">(1-ε)^d → 0</text>
      <text x="568" y="182" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        For d=100, ε=0.05: 99.4% of volume sits in outer 5% crust!
      </text>
      <text x="568" y="198" textAnchor="middle" fontSize="10" fill="var(--purple)">
        Equally, random unit vectors are nearly orthogonal (~90° ± O(1/√d))
      </text>
    </svg>
  );
}

export const jlLemmaHighDimTopic: Topic = {
  id: 'jl-lemma-high-dim',
  number: '8.3',
  title: 'Johnson–Lindenstrauss Lemma & High-Dimensional Geometry',
  summary:
    'Hypersphere volume collapse, distance concentration, the JL random projection bound k = O(ε^-2 log n), and why random matrices preserve geometry.',
  status: 'ready',
  sections: [
    {
      id: 'jl-and-concentration',
      number: '8.3.1',
      title: 'Why 1000-D Space Feels Totally Alien — and How JL Tames It',
      depth: 'mechanism',
      summary: 'Random linear projections compress dimension d = 10,000 down to k = O(log n / ε²) with zero dependence on d!',
      terms: ['Johnson-Lindenstrauss', 'Random projection', 'Measure concentration', 'Curse of dimensionality', 'FJLT'],
      slides: [
        {
          id: 'hypersphere-visual',
          title: 'Two Shocking Facts About High-Dimensional Space',
          subtitle: 'Volume flees into hypercube corners and the thin outer shell — breaking low-D intuition completely',
          tag: 'Visual Intuition',
          visual: <HypersphereShellSvg />,
          notes: (
            <div>
              <p>
                Every intuition forged in 2D and 3D lies to you at <MathFormula tex="d = 100" />:
              </p>
              <ul>
                <li><strong>Hollow orange peel:</strong> Inside a unit ball of radius 1, the fraction of volume inside radius <MathFormula tex="1 - \varepsilon" /> is <MathFormula tex="(1 - \varepsilon)^d \approx e^{-\varepsilon d} \to 0" />. Even in <MathFormula tex="d = 100" />, <strong>99.4%</strong> of the volume is packed inside the outer 5% crust!</li>
                <li><strong>Distance concentration:</strong> For i.i.d. random points, <MathFormula tex="\frac{d_{\max} - d_{\min}}{d_{\min}} \to 0" /> as <MathFormula tex="d \to \infty" />! Every point looks almost equally far from every other point — which is why exact `k-d` trees and R-trees visit 100% of leaves!</li>
              </ul>
            </div>
          ),
          takeaway: 'In high dimensions, almost all mass sits in an outer shell and random vectors concentrate near mutual orthogonality.',
        },
        {
          id: 'jl-derivation',
          title: 'Johnson–Lindenstrauss (JL) Lemma & Target Dimension Formula',
          subtitle: 'Mind-blowing fact: target dimension k does NOT depend on the original dimension d at all!',
          tag: 'Theorem & Proof Idea',
          visual: (
            <Derivation
              title="Johnson–Lindenstrauss Lemma (1984)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Theorem statement (all pairwise distances preserved)',
                  tex: '(1 - \\varepsilon)\\|\\mathbf{u} - \\mathbf{v}\\|_2^2 \\le \\|f(\\mathbf{u}) - f(\\mathbf{v})\\|_2^2 \\le (1 + \\varepsilon)\\|\\mathbf{u} - \\mathbf{v}\\|_2^2',
                  note: 'Here u, v are any of n points in R^d, f: R^d -> R^k is a scaled random Gaussian/Rademacher matrix, and ε ∈ (0, 1) is distortion tolerance.',
                },
                {
                  label: 'Single-pair tail bound (chi-squared concentration)',
                  tex: '\\Pr\\!\\left[\\big|\\|f(\\mathbf{x})\\|^2 - \\|\\mathbf{x}\\|^2\\big| > \\varepsilon\\|\\mathbf{x}\\|^2\\right] \\le 2 \\exp\\!\\left(-\\frac{k(\\varepsilon^2 - \\varepsilon^3)}{4}\\right)',
                  note: 'Each random row projects x onto an independent N(0, 1) axis; averaging k squared normals concentrates tightly around E = ||x||²!',
                },
                {
                  label: 'Union bound over all C(n, 2) < n²/2 pairs',
                  tex: 'n^2 \\cdot \\exp\\!\\left(-\\frac{k\\varepsilon^2}{8}\\right) < 1 \\;\\Longrightarrow\\; k \\ge \\frac{8 \\ln n}{\\varepsilon^2}',
                  note: 'Notice d COMPLETELY vanished from the formula! Only log(n) and 1/ε² appear!',
                },
                {
                  label: 'Concrete worked numbers (n = 1,000,000 vectors, ε = 0.1)',
                  tex: 'k \\approx \\frac{8 \\ln(10^6)}{0.1^2} = \\frac{8 \\times 13.82}{0.01} \\approx 11{,}052',
                  note: 'Notice the practical caveat! For small ε = 0.05, 1/ε² = 400 makes k huge — JL shines most when d = 100,000+ (bag-of-words, sparse sketches) or ε = 0.2–0.3!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Always show that worked numerical example in interviews! Theory says <MathFormula tex="k = O(\varepsilon^{-2} \ln n)" /> &ldquo;doesn&apos;t depend on <MathFormula tex="d" />&rdquo; — which sounds miraculous until you plug in <MathFormula tex="\varepsilon = 0.1" /> and <MathFormula tex="n = 10^6" /> and get <MathFormula tex="k \approx 11{,}052" /> (larger than a 768-D embedding!).
              </p>
              <p>
                So in modern vector search, JL &amp; <strong>Sparse/FJLT</strong> (Fast JL Transform via Walsh-Hadamard <MathFormula tex="O(d \log d)" />) shine on <strong>ultra-high-dimensional sparse vectors</strong> (<MathFormula tex="d = 10^5\text{–}10^7" />), streaming sketches, and <strong>RaBitQ / Binary Quantization</strong> (random orthogonal rotation before 1-bit sign quantization in 2024–2026 vector DBs!).
              </p>
            </div>
          ),
          takeaway: 'JL preserves all pairwise distances using k = 8 ln(n)/ε² dimensions independent of d — great for ultra-high d, sensitive to small ε.',
        },
        {
          id: 'jl-volume-chart',
          title: 'Visualizing Volume Collapse: Unit Ball vs. Unit Cube',
          subtitle: 'Even at d = 10, a sphere inscribed in a cube fills less than 0.3% of the cube’s volume',
          tag: 'Quantitative Scale',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <MetricChart
                title="Fraction of Unit Hypercube Occupied by Inscribed Hypersphere (log scale)"
                defaultScale="log"
                items={[
                  { label: 'd = 2 (circle in square)', sublabel: 'π/4', value: 78.5, displayValue: '78.5%', tone: 'ok' },
                  { label: 'd = 3 (sphere in cube)', sublabel: 'π/6', value: 52.4, displayValue: '52.4%', tone: 'ok' },
                  { label: 'd = 5', sublabel: 'Exact Gamma ratio', value: 16.4, displayValue: '16.4%', tone: 'accent' },
                  { label: 'd = 10', sublabel: 'k-d tree efficiency collapsing', value: 0.25, displayValue: '0.25%', tone: 'warn' },
                  { label: 'd = 15', sublabel: 'Exact spatial trees dead', value: 0.004, displayValue: '0.0038%', tone: 'danger' },
                ]}
                footnote="Exact formula: V_ball / V_cube = π^(d/2) / (2^d · Γ(d/2 + 1))."
              />
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 SOTA: Random Rotation in Vector Quantization">
                  Modern ANN engines (<strong>RaBitQ</strong>, <strong>TurboQuant</strong>, Qdrant/Milvus/FAISS) apply a randomized orthogonal JL-like rotation before 1–4 bit scalar quantization so every coordinate shares identical bounded variance — crushing memory 8×–32× while keeping 95%+ recall!
                </Callout>
              </Fragment>
            </div>
          ),
          fragments: 1,
          notes: (
            <div>
              <p>
                Notice how cleanly the <MathFormula tex="d = 10 \to 15" /> cliff on this chart explains Chapter 7&apos;s exact k-d tree collapse! A query sphere only covers 0.004% of the bounding box volume yet intersects almost every axis-aligned box face.
              </p>
            </div>
          ),
        },
        {
          id: 'jl-check',
          title: 'Concept Check: Johnson–Lindenstrauss Scaling',
          subtitle: 'Verify what variables control the projected target dimension k',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You double the original ambient dimension d of your n = 100,000 vectors from d = 50,000 to d = 100,000 while keeping distortion tolerance ε and n fixed. According to the Johnson–Lindenstrauss Lemma, how must the target dimension k change?"
              options={[
                { id: 'a', label: 'k does NOT need to change — the JL bound k = O(ε^-2 ln n) is independent of d' },
                { id: 'b', label: 'k must double from k to 2k' },
                { id: 'c', label: 'k must grow by sqrt(2)' },
                { id: 'd', label: 'k must quadruple because pairwise distances are quadratic' },
              ]}
              correctId="a"
              explanation="The celebrated surprise of the Johnson–Lindenstrauss Lemma is that the required target dimension k depends only on the number of points n and the distortion tolerance ε (as O(ε^-2 ln n)), with zero dependence on the ambient dimension d."
            />
          ),
          notes: (
            <div>
              <p>
                Even projecting from <MathFormula tex="d = 10^9" /> down to <MathFormula tex="k" /> obeys the exact same bound — only the projection matrix multiplication cost scales with <MathFormula tex="d" /> (or non-zeros of input vectors for Sparse JL!).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
