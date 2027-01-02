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
import { ProbMethodExpandersLab } from './labs/ProbMethodExpandersLab';

function RandomAndSpectralPrimerSvg() {
  const leftTerms = [
    {
      sym: 'G(n, p)',
      desc: 'Start with n vertices; flip a biased coin (Heads w.p. p)',
      desc2: 'for each of the C(n, 2) pairs to decide if an edge exists.',
      tone: 'accent',
    },
    {
      sym: 'p*(n)',
      desc: 'Threshold function — the sharp coin-bias cliff where a',
      desc2: 'property flips from almost never (o(1)) to almost always.',
      tone: 'warn',
    },
    {
      sym: 'M-T LLL',
      desc: 'Moser–Tardos resampling — pick any broken rule and',
      desc2: 're-flip ONLY its own random variables until zero break.',
      tone: 'ok',
    },
    {
      sym: 'h(G)',
      desc: 'Edge expansion — fewest edges leaving any subset S',
      desc2: '(size ≤ n/2) divided by |S|; large h(G) means no bottlenecks.',
      tone: 'teal',
    },
  ];

  const rightTerms = [
    {
      sym: 'λ₁ ≥ … ≥ λₙ',
      desc: 'Eigenvalues of d-regular adjacency matrix A (Av = λv):',
      desc2: 'a non-zero pattern v scaled by λ when summing neighbors.',
      tone: 'accent',
    },
    {
      sym: 'd − λ',
      desc: 'Spectral gap separating trivial λ₁ = d from the rest',
      desc2: '(λ = max(|λ₂|, |λₙ|)); bigger gap ⇒ faster mixing.',
      tone: 'ok',
    },
    {
      sym: 'τ_mix',
      desc: 'Mixing time — random-walk steps needed until the',
      desc2: 'walker’s location is nearly uniform regardless of start.',
      tone: 'teal',
    },
    {
      sym: 'Ramanujan',
      desc: 'Optimal d-regular expander hitting the Alon–Boppana',
      desc2: 'spectral wall: every nontrivial |λᵢ| ≤ 2√(d − 1).',
      tone: 'warn',
    },
    {
      sym: 'HDX',
      desc: 'High-Dimensional Expander — expands not just along',
      desc2: 'edges, but also across triangles & higher simplices.',
      tone: 'purple',
    },
    {
      sym: 'qLDPC',
      desc: 'Quantum Low-Density Parity-Check code — sparse',
      desc2: 'expander checks protecting qubits with low overhead.',
      tone: 'ok',
    },
  ];

  return (
    <svg
      viewBox="0 0 820 278"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Plain-English vocabulary primer defining Erdos-Renyi G(n,p), threshold function, Moser-Tardos resampling, edge expansion h(G), d-regular adjacency eigenvalues, spectral gap, mixing time, Ramanujan graphs, HDX, and qLDPC codes"
    >
      {/* Left panel: Random Graphs, Resampling & Cut Expansion */}
      <rect x="12" y="10" width="390" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11" fontWeight="700" fill="var(--accent)">
        Random Graphs, Resampling &amp; Expansion
      </text>
      <text x="26" y="48" fontSize="8.8" fill="var(--text-muted)">
        Plain-English definitions before Section 8.2.1 proofs
      </text>

      {leftTerms.map((item, idx) => {
        const y = 60 + idx * 49;
        return (
          <g key={item.sym}>
            <rect x="24" y={y} width="366" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="30" y={y + 10} width="72" height="22" rx="4" fill={`var(--${item.tone}-soft)`} stroke={`var(--${item.tone})`} />
            <text
              x="66"
              y={y + 24.5}
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={`var(--${item.tone})`}
            >
              {item.sym}
            </text>
            <text x="112" y={y + 17} fontSize="8.9" fill="var(--text)">
              {item.desc}
            </text>
            <text x="112" y={y + 31} fontSize="8.7" fill="var(--text-secondary)">
              {item.desc2}
            </text>
          </g>
        );
      })}

      {/* Right panel: Spectral Expanders, Mixing & Modern Codes */}
      <rect x="416" y="10" width="392" height="258" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="430" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
        Eigenvalues, Expanders &amp; 2024–2026 Codes
      </text>
      <text x="430" y="48" fontSize="8.8" fill="var(--text-muted)">
        Self-contained definitions before Sections 8.2.2 &amp; 8.2.3
      </text>

      {rightTerms.map((item, idx) => {
        const y = 58 + idx * 33.5;
        return (
          <g key={item.sym}>
            <rect x="428" y={y} width="368" height="29.5" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
            <rect x="433" y={y + 5} width="82" height="19.5" rx="4" fill={`var(--${item.tone}-soft)`} stroke={`var(--${item.tone})`} />
            <text
              x="474"
              y={y + 18}
              textAnchor="middle"
              fontSize="8.0"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={`var(--${item.tone})`}
            >
              {item.sym}
            </text>
            <text x="523" y={y + 13} fontSize="8.3" fill="var(--text)">
              {item.desc}
            </text>
            <text x="523" y={y + 24.5} fontSize="8.1" fill="var(--text-secondary)">
              {item.desc2}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ErdosRenyiPhaseSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Erdos-Renyi G(n,p) phase transition diagram showing giant component emergence at np=1 and connectivity threshold at p=ln(n)/n"
    >
      {/* Left: Phase transition curve */}
      <rect x="12" y="10" width="430" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Giant Component Fraction θ = |C₁| / n vs. Mean Degree c = np
      </text>

      {/* Axes */}
      <line x1="58" y1="168" x2="418" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="58" y1="50" x2="58" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="48" y="56" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        1.0
      </text>
      <text x="48" y="112" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0.5
      </text>
      <text x="48" y="170" textAnchor="end" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        0
      </text>

      {/* Critical line c = 1 */}
      <line x1="142" y1="50" x2="142" y2="168" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="142" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        c = 1 (p = 1/n)
      </text>

      {/* Connectivity marker */}
      <line x1="366" y1="50" x2="366" y2="168" stroke="var(--ok)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="366" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        c = ln n
      </text>

      {/* Curve: flat near 0 until x=142, then rises smoothly toward y=54 */}
      <path
        d="M 58 166 L 142 165 Q 175 102 232 76 T 412 53"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
      />
      <circle cx="142" cy="165" r="4.5" fill="var(--warn)" />
      <circle cx="242" cy="73" r="4.5" fill="var(--accent)" />
      <circle cx="366" cy="54" r="4.5" fill="var(--ok)" />

      <text x="100" y="152" textAnchor="middle" fontSize="8" fill="var(--teal)">
        O(log n) trees
      </text>
      <text x="278" y="96" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1 − θ = e^(−cθ)
      </text>

      {/* Right: Threshold Ladder */}
      <rect x="456" y="10" width="352" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="472" y="32" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Double-Jump &amp; Connectivity Thresholds
      </text>

      {[
        { title: 'np < 1 (Subcritical)', body: '|C₁| = O(log n) trees; branching dies out', tone: 'teal', y: 46 },
        { title: 'np = 1 (Critical Window)', body: '|C₁| = Θ(n²/³); scale-free cluster cliff', tone: 'warn', y: 94 },
        { title: 'np = c > 1 (Giant Component)', body: '|C₁| ≈ θ(c)·n; |C₂| drops back to O(log n)', tone: 'accent', y: 142 },
      ].map((b) => (
        <g key={b.title}>
          <rect x="472" y={b.y} width="320" height="40" rx="7" fill={`var(--${b.tone}-soft)`} stroke={`var(--${b.tone})`} />
          <text x="484" y={b.y + 16} fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={`var(--${b.tone})`}>
            {b.title}
          </text>
          <text x="484" y={b.y + 31} fontSize="8.3" fill="var(--text-secondary)">
            {b.body}
          </text>
        </g>
      ))}
      <text x="632" y="198" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        p = (ln n + c)/n ⇒ 𝔼[isolated] → e^(−c) ⇒ Connected!
      </text>
    </svg>
  );
}

function SpectrumBipartiteGapSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Spectral gap comparison between non-bipartite expander and bipartite Ramanujan graph showing -d parity eigenvalue"
    >
      {/* Left: Non-Bipartite */}
      <rect x="12" y="10" width="392" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        A. Non-Bipartite d-Regular Expander
      </text>
      <text x="26" y="48" fontSize="8.5" fill="var(--text-secondary)">
        All nontrivial eigenvalues stay strictly inside [−λ, +λ] with λ &lt; d:
      </text>

      <line x1="36" y1="102" x2="380" y2="102" stroke="var(--border-strong)" strokeWidth="1.6" />
      {/* Spectral band [-lambda, lambda] */}
      <rect x="96" y="84" width="224" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeDasharray="4 3" />
      <text x="208" y="106" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Nontrivial λᵢ ∈ [−λ, +λ]
      </text>

      <circle cx="48" cy="102" r="4.5" fill="var(--border-strong)" />
      <text x="48" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        −d
      </text>
      <circle cx="96" cy="102" r="5" fill="var(--ok)" />
      <text x="96" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        λₙ ≥ −λ
      </text>
      <circle cx="320" cy="102" r="5" fill="var(--ok)" />
      <text x="320" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--ok)">
        λ₂ ≤ λ
      </text>
      <circle cx="368" cy="102" r="6" fill="var(--accent)" />
      <text x="368" y="132" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        λ₁ = d
      </text>

      <rect x="26" y="148" width="364" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Two-sided gap γ = 1 − max(|λ₂|, |λₙ|) / d &gt; 0
      </text>
      <text x="208" y="182" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Drives fast random-walk mixing AND uniform edge pseudorandomness!
      </text>

      {/* Right: Bipartite */}
      <rect x="416" y="10" width="392" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="430" y="32" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        B. Bipartite Expander (e.g., MSS Ramanujan)
      </text>
      <text x="430" y="48" fontSize="8.5" fill="var(--text-secondary)">
        Spectrum is symmetric (±μ): bipartite parity forces λₙ = −d ALWAYS!
      </text>

      <line x1="440" y1="102" x2="784" y2="102" stroke="var(--border-strong)" strokeWidth="1.6" />
      <rect x="514" y="84" width="196" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeDasharray="4 3" />
      <text x="612" y="106" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        |λᵢ| ≤ 2√(d−1) for i≠1,n
      </text>

      <circle cx="452" cy="102" r="6" fill="var(--danger)" />
      <text x="452" y="132" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        λₙ = −d!
      </text>
      <circle cx="710" cy="102" r="5" fill="var(--teal)" />
      <text x="710" y="132" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--teal)">
        λ₂
      </text>
      <circle cx="772" cy="102" r="6" fill="var(--accent)" />
      <text x="772" y="132" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        λ₁ = d
      </text>

      <rect x="430" y="148" width="364" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="612" y="166" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Naive walk oscillates L↔R (doesn’t mix)!
      </text>
      <text x="612" y="182" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Fix: Lazy walk ½(I + A/d) maps −d → 0, leaving gap ½(1 − λ₂/d) &gt; 0!
      </text>
    </svg>
  );
}

export const randomGraphsSpectralExpandersTopic: Topic = {
  id: 'random-graphs-spectral-expanders',
  number: '8.2',
  title: 'Erdős–Rényi Random Graphs, Constructive LLL & Spectral Expanders',
  summary:
    'Analyze sharp phase transitions in Erdős–Rényi G(n, p), Moser–Tardos algorithmic resampling, Spectral Expanders (Cheeger Inequality, Expander Mixing Lemma, Ramanujan bounds & Margulis/zig-zag constructions), 2024–2026 SOTA (MSS bipartite Ramanujan, HDX, qLDPC), and production mixing/gossip/FEC engineering.',
  status: 'ready',
  sections: [
    {
      id: 'erdos-renyi-moser-tardos',
      number: '8.2.1',
      title: 'Erdős–Rényi G(n, p) Phase Transitions & Moser–Tardos Constructive LLL',
      depth: 'mechanism',
      summary:
        'Start from a self-contained vocabulary primer, derive the G(n, p) giant component threshold at p = 1/n and connectivity threshold at p = ln(n)/n, and trace Moser–Tardos constructive LLL resampling with its entropy-compression termination proof.',
      prerequisites: [
        'Section 8.1.2 (First & Second Moment Inequalities)',
        'Section 8.1.3 (Lovász Local Lemma & Dependency Graphs)',
      ],
      terms: [
        'Erdős–Rényi G(n, p)',
        'Giant Component (p = 1/n)',
        'Connectivity Threshold (ln n / n)',
        'Moser–Tardos Constructive LLL',
        'Entropy Compression',
      ],
      slides: [
        {
          id: 'random-graphs-spectral-primer',
          title: 'Topic 2 On-Ramp: Random Graphs, Eigenvalues & Expanders in Plain English',
          subtitle: 'Every symbol used in Sections 8.2.1 through 8.2.3 defined cleanly right here with zero external lookups',
          tag: 'Foundations · Self-Contained Primer',
          fragments: 2,
          takeaway:
            'G(n,p) snaps through sharp coin-bias cliffs, Moser–Tardos repairs broken constraints locally, and spectral expanders use a large gap d − λ between adjacency eigenvalues to guarantee fast mixing, strong cuts, and low-overhead error-correcting codes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <RandomAndSpectralPrimerSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Quick Eigenvalue Reminder (No Prerequisite Needed)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Store a graph&apos;s connections in an <MathFormula tex="n \times n" /> table{' '}
                      <MathFormula tex="A" /> (1 if linked, 0 if not). Assign a number to every vertex as a list{' '}
                      <MathFormula tex="v" />. Multiplying <MathFormula tex="Av" /> replaces each vertex&apos;s number
                      with the <em>sum of its neighbors&apos; numbers</em>. If every vertex ends up scaled by the same
                      factor <MathFormula tex="\lambda" /> (<MathFormula tex="Av = \lambda v" />), then{' '}
                      <MathFormula tex="v" /> is an <strong>eigenvector</strong> and <MathFormula tex="\lambda" /> is its{' '}
                      <strong>eigenvalue</strong>!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Why Every d-Regular Graph Has λ₁ = d</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Give every vertex the constant number <code>1</code>. In a <MathFormula tex="d" />-regular graph
                      (every vertex has exactly <MathFormula tex="d" /> neighbors), summing your neighbors gives{' '}
                      <MathFormula tex="d" /> everywhere—so <MathFormula tex="A\mathbf{1} = d\mathbf{1}" />! That
                      &quot;flat&quot; pattern always owns <MathFormula tex="\lambda_1 = d" />; all other eigenvalues
                      measure how slowly non-flat lumps smooth out!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="One Picture Unifying All of Topic 8.2">
                  Random <MathFormula tex="G(n,p)" /> graphs show how sparse links suddenly become connected; Moser–Tardos
                  makes local-lemma existence constructive; and spectral expanders give <em>deterministic</em> sparse
                  graphs that mimic random graphs so faithfully that they power gossip protocols, fast random walks, HDX
                  samplers, and modern quantum LDPC codes!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                In Topic 8.1 you learned how to prove <em>existence</em> using probability. Topic 8.2 turns that
                toolbox toward three questions engineers actually face: (1) how do large random networks connect as you
                add links, (2) how do you <em>construct</em> an LLL solution in code instead of just knowing it exists,
                and (3) how do you measure and build sparse networks with zero bottlenecks? This single on-ramp slide
                defines every piece of vocabulary you need before we touch any proof.
              </p>
              <p>
                Scan the left card first. In the <strong>Erdős–Rényi model</strong> <MathFormula tex="G(n, p)" />, you
                start with <MathFormula tex="n" /> dots and flip one biased coin (probability <MathFormula tex="p" /> of
                Heads) for every possible pair of dots to decide whether to draw an edge. As you slowly dial{' '}
                <MathFormula tex="p" /> upward, properties don&apos;t arrive smoothly—they snap on across a sharp{' '}
                <strong>threshold function</strong> <MathFormula tex="p^*(n)" />. <strong>Moser–Tardos resampling</strong>{' '}
                is the shockingly simple fix for LLL: guess randomly, find any broken constraint, and re-flip{' '}
                <em>only</em> that constraint&apos;s own variables. Finally, <strong>edge expansion</strong>{' '}
                <MathFormula tex="h(G)" /> measures cut quality: pick any subset of at most half the vertices and count
                how many edges escape per vertex inside—high <MathFormula tex="h(G)" /> means no narrow bridge can split
                your network!
              </p>
              <p>
                Now read the right card, pausing on <strong>eigenvalues</strong> so you don&apos;t need any separate
                linear algebra textbook. Think of <MathFormula tex="Av" /> as one round of &quot;every node adds up its
                neighbors&apos; values.&quot; If a non-zero pattern of values <MathFormula tex="v" /> keeps the exact
                same shape and just stretches by <MathFormula tex="\lambda" />, that stretch factor is an eigenvalue.
                For a <MathFormula tex="d" />-regular graph, the flat all-ones vector always stretches by{' '}
                <MathFormula tex="\lambda_1 = d" />. The <strong>spectral gap</strong> <MathFormula tex="d - \lambda" />{' '}
                measures how far the remaining eigenvalues sit below <MathFormula tex="d" />: bigger gap means shorter{' '}
                <strong>mixing time</strong> <MathFormula tex="\tau_{\text{mix}}" /> (a random walker forgets where it
                started quickly). <strong>Ramanujan graphs</strong> hit the mathematically best possible gap{' '}
                <MathFormula tex="|\lambda_i| \le 2\sqrt{d-1}" />, while <strong>HDX</strong> lifts expansion from edges
                to triangles and higher shapes, and <strong>qLDPC</strong> uses sparse expander checks to protect quantum
                information with dramatically fewer physical qubits.
              </p>
            </>
          ),
          terms: ['Erdős–Rényi G(n, p)', 'Moser–Tardos Constructive LLL', 'Spectral Expander'],
        },
        {
          id: 'erdos-renyi-phase-transitions',
          title: 'Erdős–Rényi G(n, p): Giant Component (p = 1/n) & Connectivity (ln n / n)',
          subtitle: 'How adding edges past expected degree 1 triggers a critical branching explosion, while isolated nodes vanish at ln n',
          tag: 'Mechanism · Section 8.2.1',
          fragments: 2,
          takeaway:
            'G(n, p) undergoes two sharp transitions: at p = 1/n (c = 1) a unique giant component Θ(n) emerges via branching survival 1 − θ = e^{−cθ}, and at p = (ln n + ω(1))/n isolated vertices disappear and G(n,p) connects.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <ErdosRenyiPhaseSvg />
              <Fragment index={1}>
                <StateTrace
                  title="Threshold Anatomy of G(n, p) as Expected Degree c = np Increases"
                  columns={['Regime', 'Threshold Condition', 'Structural Consequence']}
                  steps={[
                    {
                      label: '1. Subcritical (c < 1)',
                      summary: 'Branching process exploring neighbors has expected offspring c < 1 and dies exponentially.',
                      status: 'normal',
                      state: {
                        'Edge prob p': 'c / n with constant 0 < c < 1',
                        'Largest component': 'O(log n) — all components are trees or unicyclic',
                        'Second largest': 'O(log n)',
                        'Global connectivity': 'Disconnected into Θ(n) tiny fragments',
                      },
                    },
                    {
                      label: '2. Critical (c = 1)',
                      summary: 'Critical window p = 1/n + λ n^(−4/3) exhibits double-jump scaling.',
                      status: 'fault',
                      state: {
                        'Edge prob p': '1 / n',
                        'Largest component': 'Θ(n²/³)  (e.g., ~100 nodes when n = 1000)',
                        'Diameter': 'Θ(n¹/³)',
                        'Sensitivity': 'Adding o(n) edges triggers linear giant emergence',
                      },
                    },
                    {
                      label: '3. Supercritical (c > 1)',
                      summary: 'A single giant component absorbs θn vertices where 1 − θ = e^(−cθ).',
                      status: 'ok',
                      state: {
                        'Edge prob p': 'c / n with c > 1 (e.g., c = 2.5 ⇒ θ ≈ 0.893)',
                        'Giant component |C₁|': '(θ + o(1)) n',
                        'Second largest |C₂|': 'O(log n) — every other cluster stays logarithmic!',
                        'Isolated vertices': 'E[I₀] = n(1−p)^(n−1) ≈ n·e^(−c) > 0 (still disconnected)',
                      },
                    },
                    {
                      label: '4. Connectivity (ln n / n)',
                      summary: 'First & second moments on isolated vertices pin connectivity at (ln n + c)/n.',
                      status: 'ok',
                      state: {
                        'Edge prob p': '(ln n + c) / n',
                        'E[Isolated vertices]': 'n · e^(−(ln n + c)) = e^(−c)',
                        'Connected prob': 'Pr[connected] → e^(−e^(−c))  (Gumbel limit!)',
                        'Bonus threshold': 'Hamiltonicity ALSO appears at (ln n + ln ln n)/n!',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why Connectivity Reduces to Checking Isolated Vertices">
                  By a sharp first-moment union bound over component sizes <MathFormula tex="k = 2, \dots, n/2" />, the
                  probability that <MathFormula tex="G(n, p)" /> has a disconnected component of size{' '}
                  <MathFormula tex="k \ge 2" /> at <MathFormula tex="p = \frac{\ln n}{n}" /> is{' '}
                  <MathFormula tex="o(1)" />! Thus the <em>last</em> obstacle to connectivity is always single isolated
                  vertices (degree 0), whose Poisson limit <MathFormula tex="\text{Pois}(e^{-c})" /> yields{' '}
                  <MathFormula tex="\Pr[I_0 = 0] = e^{-e^{-c}}" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine dropping <MathFormula tex="n" /> people into a room and gradually increasing the average number of
                friends per person, <MathFormula tex="c = np" />. You might guess the largest friend group grows
                smoothly—maybe doubling every time <MathFormula tex="c" /> doubles. Erdős and Rényi (1959/1960) proved
                something far more dramatic, captured by the blue curve on the left of the diagram.
              </p>
              <p>
                Think of exploring a vertex&apos;s component with breadth-first search (BFS), just like a spreading
                infection where each person infects <MathFormula tex="c" /> neighbors on average. While{' '}
                <MathFormula tex="c < 1" /> (<strong>Step 1: Subcritical</strong>), each wave shrinks, so the outbreak
                dies fast and every cluster stays tiny at <MathFormula tex="O(\log n)" /> nodes. At exactly{' '}
                <MathFormula tex="c = 1" /> (<MathFormula tex="p = 1/n" />, <strong>Step 2: Critical</strong>), the
                curve hits a vertical cliff called the <em>double jump</em>: the largest cluster leaps from{' '}
                <MathFormula tex="O(\log n)" /> to <MathFormula tex="\Theta(n^{2/3})" /> (around 100 nodes in a
                1,000-node graph)!
              </p>
              <p>
                Push just past <MathFormula tex="c = 1" /> into <strong>Step 3 (Supercritical)</strong> and a single{' '}
                <strong>giant component</strong> swallows a constant fraction <MathFormula tex="\theta" /> of the entire
                graph! Why does <MathFormula tex="1 - \theta = e^{-c\theta}" /> hold? A random vertex misses the giant
                component (<MathFormula tex="1 - \theta" />) only if none of its expected <MathFormula tex="c" />{' '}
                neighbors hit it; the chance each neighbor misses is <MathFormula tex="1 - \theta" />, giving{' '}
                <MathFormula tex="(1 - p\theta)^{n-1} \approx e^{-c\theta}" />. Notice, though, that even when{' '}
                <MathFormula tex="c = 2.5" /> puts 89% of vertices inside the giant component, roughly{' '}
                <MathFormula tex="n e^{-2.5} \approx 8\%" /> are still completely lonely isolated vertices! You don&apos;t
                eliminate the last isolated straggler until <strong>Step 4</strong> at{' '}
                <MathFormula tex="p = (\ln n + c)/n" />, where <MathFormula tex="\mathbb{E}[\text{isolated}] = e^{-c}" />{' '}
                and full connectivity snaps in with probability <MathFormula tex="e^{-e^{-c}}" />.
              </p>
            </>
          ),
          terms: ['Erdős–Rényi G(n, p)', 'Giant Component (p = 1/n)', 'Connectivity Threshold (ln n / n)'],
        },
        {
          id: 'moser-tardos-constructive-lll',
          title: 'Moser–Tardos Constructive LLL (2010): Resampling & Entropy Compression',
          subtitle: 'Turning LLL’s exponentially tiny non-constructive existence proof into a linear-time randomized algorithm',
          tag: 'Mechanism · Section 8.2.1',
          fragments: 2,
          takeaway:
            'Moser–Tardos initializes random variables and repeatedly resamples the variables of any violated LLL event Aᵢ—halting in ≤ Σ xᵢ/(1 − xᵢ) ≤ m/d expected steps because an infinite execution would compress incompressible random bits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Moser–Tardos Constructive LLL Algorithm (Variable Model)"
                filename="moser_tardos_lll.py"
                language="python"
                code={`def moser_tardos_lll(vars_init, bad_events, sample_var):
    assign = {v: sample_var(v) for v in vars_init}
    while True:
        violated = [ev for ev in bad_events if ev.is_violated(assign)]
        if not violated:
            return assign  # Guaranteed valid assignment!
        ev = violated[0]  # Arbitrary choice (even deterministic index)
        for v in ev.scope_vars:
            assign[v] = sample_var(v)  # Resample ONLY local variables of ev`}
                steps={[
                  {
                    title: '1. Initial Uniform Sample',
                    lines: [1, 2],
                    explanation:
                      'Sample all independent variables once. Typically ~m·p bad events are initially violated.',
                    tag: 'Init',
                  },
                  {
                    title: '2. Scan & Pick Any Violated Event',
                    lines: [3, 4, 5, 6],
                    explanation:
                      'If no event Aᵢ is violated, every constraint passes and we return. Note: picking violated[0] arbitrarily works—no clever heuristic needed!',
                    tag: 'Check',
                  },
                  {
                    title: '3. Local Resampling Only',
                    lines: [7, 8, 9],
                    explanation:
                      'Resample ONLY the variables v ∈ vbl(Aᵢ). Under LLL condition e·p·(d+1) ≤ 1 (or asymmetric xᵢ), expected total resamplings ≤ Σ xᵢ/(1−xᵢ) ≤ m/d!',
                    tag: 'O(m) Expected',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Why Entropy Compression Forbids Loops</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Imagine resampling <MathFormula tex="k" />-SAT clauses for <MathFormula tex="T" /> steps, consuming{' '}
                      <MathFormula tex="n + kT" /> truly random bits. Record the initial-step clause indices + a{' '}
                      <MathFormula tex="O(\log d)" />-bit witness tree traversal per resampling + the final assignment{' '}
                      <MathFormula tex="n" /> bits. Since each resampled clause uniquely reveals its <MathFormula tex="k" />{' '}
                      violated bits, we reconstruct ALL <MathFormula tex="n + kT" /> random bits in strictly fewer bits
                      whenever <MathFormula tex="e p (d+1) \le 1" />—impossible by Pigeonhole!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">Parallel &amp; Deterministic Variants</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Moser &amp; Tardos (<em>JACM</em> 2010) also proved that resampling a{' '}
                      <strong>maximal independent set</strong> of violated events simultaneously in parallel finishes in{' '}
                      <MathFormula tex="O(\log m)" /> rounds—and can be derandomized to <MathFormula tex="\operatorname{NC}" /> /{' '}
                      <MathFormula tex="\operatorname{poly}(m)" /> deterministic time when <MathFormula tex="d" /> is
                      constant!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Beyond Resampling: LLL in Distributed Local Computation (CONGEST/LOCAL)">
                  Modern distributed algorithms (Fischer–Ghaffari, Chang–Pettie, Rozhoň–Ghaffari STOC 2020) show that
                  constructive LLL is the universal engine behind polylog-round distributed coloring, network
                  decomposition, and edge-coloring!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Back in Section 8.1.3, the Lovász Local Lemma left us with a frustrating cliffhanger: it proved a valid
                solution exists, yet the probability of stumbling onto it by uniform guessing is roughly{' '}
                <MathFormula tex="e^{-m/(d+1)}" />—essentially zero! For 35 years people assumed fixing one broken
                constraint might domino-break its neighbors forever. Then in 2009–2010, Robin Moser and Gábor Tardos
                shocked everyone by proving the <em>dumbest imaginable algorithm</em> halts almost instantly!
              </p>
              <p>
                Walk through the 9 lines of Python code above. Line 2 samples every independent variable once. Inside
                the loop, lines 4–6 scan for any violated bad event; if none remain, we win and return immediately. If
                some events are broken, line 7 picks <em>any</em> violated event—even literally the first one in list
                order, with zero fancy heuristics!—and lines 8–9 re-flip <strong>only</strong> the variables touching
                that single event. Under the LLL condition <MathFormula tex="e \cdot p \cdot (d + 1) \le 1" />, the
                expected total number of loop iterations is at most <MathFormula tex="m / d" /> (linear in{' '}
                <MathFormula tex="m" />!).
              </p>
              <p>
                How on earth can you prove it doesn&apos;t loop forever? Read the left card:{' '}
                <strong>entropy compression</strong> is one of the coolest ideas in computer science. Pure random coin
                flips are incompressible on average (by Pigeonhole, you cannot pack <MathFormula tex="B" /> bits into
                fewer than <MathFormula tex="B" /> bits losslessly). Suppose our <MathFormula tex="k" />-SAT solver ran
                for <MathFormula tex="T" /> resamplings, burning <MathFormula tex="n + kT" /> truly random bits. Because
                a clause is only resampled when all <MathFormula tex="k" /> of its literals are forced False, logging the
                sequence of resampled clause IDs plus the final <MathFormula tex="n" />-bit state lets you replay history
                backwards and recover <em>every single random bit ever flipped</em>! Whenever{' '}
                <MathFormula tex="e p (d + 1) \le 1" />, each step costs fewer than <MathFormula tex="k" /> bits to log
                while burning <MathFormula tex="k" /> fresh random bits—so running forever is as impossible as
                compressing random noise!
              </p>
            </>
          ),
          terms: ['Moser–Tardos Constructive LLL', 'Entropy Compression'],
          references: [
            {
              label: 'A Constructive Proof of the General Lovász Local Lemma',
              authors: 'Moser, R. A. & Tardos, G.',
              venue: 'Journal of the ACM (JACM) 57(2)',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-gnp-moser-tardos',
          title: 'Diagnostic Check: G(n, p) Thresholds & Moser–Tardos Resampling',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'In G(n, p), the giant component appears at p = 1/n while full connectivity waits until p = ln(n)/n; Moser–Tardos terminates in expected O(m) local resamplings.',
          visual: (
            <CheckQuestion
              scenario="An overlay network creates random links among n = 10,000 nodes independently with probability p = 4 / n = 0.0004 (expected degree c = 4)."
              prompt="Which structural diagnosis of G(10000, 4/10000) is accurate?"
              options={[
                {
                  id: 'a',
                  label: 'The graph is fully connected a.a.s. because c = 4 > 1 exceeds the giant-component threshold',
                  detail: 'Exceeding c = 1 creates a giant component, NOT full connectivity—isolated vertices still exist until c ≈ ln(10000) ≈ 9.21!',
                },
                {
                  id: 'b',
                  label: 'All components have size O(log n) because p = 4/n is below the connectivity threshold ln(n)/n',
                  detail: 'Subcritical O(log n) applies only when c < 1; at c = 4 > 1, ~98% of vertices merge into a single giant component!',
                },
                {
                  id: 'c',
                  label: 'Every node has degree exactly 4, making it a 4-regular expander',
                  detail: 'G(n, p) degrees follow Binomial(n−1, p) ≈ Poisson(4), so Pr[deg=0] ≈ e⁻⁴ ≈ 1.83% gives ~183 isolated nodes!',
                },
                {
                  id: 'd',
                  label: 'A giant component absorbs ~98% of nodes (1 − θ = e^(−4θ) ⇒ θ ≈ 0.980), yet ~183 isolated nodes keep the graph disconnected',
                  detail: 'Solving 1 − θ = e^(−4θ) gives θ ≈ 0.9802 (~9,802 nodes in C₁), while E[I₀] ≈ 10000·e⁻⁴ ≈ 183 isolated nodes wait until p ≈ ln(n)/n!',
                },
              ]}
              correctId="d"
              explanation="At c = np = 4 > 1, G(n, p) is deep in the supercritical giant-component phase: 1 − θ = e^(−4θ) yields θ ≈ 0.9802 (~9,802 vertices in one giant component, with all other components O(log n)). Yet E[isolated] = 10,000 × e⁻⁴ ≈ 183 vertices! Full connectivity requires c > ln(10,000) ≈ 9.21 (p > ln n / n)."
            />
          ),
          notes: (
            <p>
              This exact gap between <MathFormula tex="1/n" /> (giant component) and <MathFormula tex="\ln n / n" />{' '}
              (full connectivity) shows up directly in real P2P systems: random peering with constant degree leaves
              lonely stragglers behind, which is why protocols either raise target degree above{' '}
              <MathFormula tex="\ln n" /> or enforce a minimum per-node degree (<MathFormula tex="d" />-regular overlays).
            </p>
          ),
        },
      ],
    },
    {
      id: 'spectral-expanders-cheeger-ramanujan',
      number: '8.2.2',
      title: 'Spectral Expanders: Cheeger Inequality, Mixing Lemma & Ramanujan Bounds',
      depth: 'internals',
      summary:
        'Connect graph eigenvalues λ₂ and λ = max(|λ₂|, |λₙ|) to edge expansion via Cheeger’s Inequality, prove the Expander Mixing Lemma, contrast bipartite vs. non-bipartite spectral gaps, and survey Alon–Boppana Ramanujan bounds plus Margulis, LPS, and Zig-Zag constructions.',
      prerequisites: [
        'Chapter 6 (Finite Fields 𝔽_q for Cayley LPS Graphs)',
        'Chapter 7 (Graph Cuts, Regularity & Bipartite Graphs)',
      ],
      terms: [
        'Spectral Expander',
        'Cheeger Inequality',
        'Expander Mixing Lemma',
        'Alon–Boppana & Ramanujan Bound',
        'Margulis / Zig-Zag Construction',
      ],
      slides: [
        {
          id: 'spectral-gap-bipartite-vs-nonbipartite',
          title: 'Spectral Expanders: d-Regular Eigenvalues & Bipartite vs. Non-Bipartite Gaps',
          subtitle: 'Why λ₂ governs cut bottlenecks while λ = max(|λ₂|, |λₙ|) governs random-walk mixing',
          tag: 'Internals · Section 8.2.2',
          fragments: 2,
          takeaway:
            'For a d-regular graph, λ₁ = d; one-sided spectral gap (d − λ₂) guarantees connectivity and edge expansion, whereas bipartite graphs always satisfy λₙ = −d and require lazy random walks to kill parity oscillation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <SpectrumBipartiteGapSvg />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Rayleigh Quotient Characterization of λ₂
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Adjacency matrix <MathFormula tex="A" /> (1 if linked, 0 else) is real symmetric, so it has
                      perpendicular unit-length eigenvectors{' '}
                      <MathFormula tex="v_1 = \frac{1}{\sqrt{n}}\mathbf{1}, v_2, \dots, v_n" /> (where{' '}
                      <MathFormula tex="Av_i = \lambda_i v_i" />) with real eigenvalues{' '}
                      <MathFormula tex="d = \lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n \ge -d" />. By Courant–Fischer:
                      <MathFormula tex="\lambda_2 = \max_{x \perp \mathbf{1},\, x \neq 0} \frac{x^T A x}{x^T x}" />,
                      while <MathFormula tex="\lambda(G) = \max(|\lambda_2|, |\lambda_n|) = \max_{x \perp \mathbf{1}} \frac{|x^T A x|}{x^T x}" />!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Why λₙ = −d Breaks Naive Random Walks
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In a bipartite graph <MathFormula tex="L \sqcup R" />, define <MathFormula tex="y_v = +1" /> on{' '}
                      <MathFormula tex="L" /> and <MathFormula tex="-1" /> on <MathFormula tex="R" />. Every neighbor of{' '}
                      <MathFormula tex="L" /> lies in <MathFormula tex="R" />, so <MathFormula tex="Ay = -d y" />!
                      Starting a walk in <MathFormula tex="L" /> lands strictly in <MathFormula tex="R" /> at odd steps
                      and <MathFormula tex="L" /> at even steps—never converging in total variation without adding a{' '}
                      <MathFormula tex="\frac{1}{2}" /> self-loop (lazy walk)!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Multiplicity of λ₁ = d Counts Connected Components">
                  The number of connected components of <MathFormula tex="G" /> equals the multiplicity of{' '}
                  <MathFormula tex="\lambda = d" /> (so <MathFormula tex="G" /> is connected{' '}
                  <MathFormula tex="\iff \lambda_2 < d" />), and <MathFormula tex="G" /> has a bipartite connected
                  component <MathFormula tex="\iff \lambda_n = -d" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Put every eigenvalue of a <MathFormula tex="d" />-regular graph on a number line from{' '}
                <MathFormula tex="-d" /> to <MathFormula tex="+d" />—that&apos;s what the two panels of the diagram show.
                Recall that an eigenvector <MathFormula tex="v" /> is a pattern of vertex numbers satisfying{' '}
                <MathFormula tex="Av = \lambda v" /> (summing each node&apos;s neighbors scales the pattern by{' '}
                <MathFormula tex="\lambda" />). The flat constant vector <MathFormula tex="v_1 = \frac{1}{\sqrt{n}}\mathbf{1}" />{' '}
                always owns <MathFormula tex="\lambda_1 = d" />, because every vertex simply sums{' '}
                <MathFormula tex="d" /> copies of itself. Think of the remaining eigenvectors{' '}
                <MathFormula tex="v_2, \dots, v_n" /> (all perpendicular to <MathFormula tex="\mathbf{1}" />, meaning
                their entries sum to 0) as high- and low-frequency ripples across the graph: if the graph had a narrow
                bottleneck separating two halves, putting <code>+1</code> on one half and <code>−1</code> on the other
                barely changes when neighbors average, producing an eigenvalue <MathFormula tex="\lambda_2" /> dangerously
                close to <MathFormula tex="d" />!
              </p>
              <p>
                Now compare <strong>Panel A (non-bipartite)</strong> with <strong>Panel B (bipartite)</strong>. In a
                non-bipartite expander, <em>every</em> nontrivial eigenvalue sits comfortably inside the green dashed box{' '}
                <MathFormula tex="[-\lambda, +\lambda]" /> with <MathFormula tex="\lambda < d" />. That gives a{' '}
                <strong>two-sided spectral gap</strong> <MathFormula tex="\gamma = 1 - \lambda/d > 0" />: every ripple
                shrinks rapidly toward flat equilibrium on every single random-walk step.
              </p>
              <p>
                In a bipartite graph <MathFormula tex="L \sqcup R" /> (Panel B), the bottom eigenvalue is forced to hit
                the hard red wall <MathFormula tex="\lambda_n = -d" />! Why? Assign <code>+1</code> to every node in{' '}
                <code>L</code> and <code>−1</code> to every node in <code>R</code>; since every edge crosses sides, every
                neighbor sum flips sign to <MathFormula tex="-d" /> times the vertex&apos;s own value. A naive random
                walker bounces endlessly between <code>L</code> and <code>R</code> like a ping-pong ball—never settling!
                The fix is effortless: add a 50% chance to stay put (a <strong>lazy walk</strong>{' '}
                <MathFormula tex="\frac{1}{2}(I + A/d)" />), which maps <MathFormula tex="-d \mapsto 0" /> and leaves a
                healthy gap <MathFormula tex="\frac{1}{2}(1 - \lambda_2/d)" />!
              </p>
            </>
          ),
          terms: ['Spectral Expander'],
        },
        {
          id: 'cheeger-and-expander-mixing-lemma',
          title: 'Cheeger’s Inequality & The Expander Mixing Lemma',
          subtitle: 'Bridging algebraic eigenvalues to combinatorial edge expansion and pseudorandom edge density',
          tag: 'Internals · Section 8.2.2',
          fragments: 2,
          takeaway:
            'Cheeger’s Inequality ((d−λ₂)/2 ≤ h(G) ≤ √(2d(d−λ₂))) equates spectral gap with cut expansion, while the Expander Mixing Lemma proves ||E(S,T)| − (d/n)|S||T|| ≤ λ√(|S||T|) in just 4 lines of linear algebra.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="4-Line Proof of the Expander Mixing Lemma (Alon–Chung 1988)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Expand Indicators in Eigenbasis',
                    tex: '\\mathbf{1}_S = \\sum_{i=1}^n \\alpha_i v_i,\\quad \\mathbf{1}_T = \\sum_{i=1}^n \\beta_i v_i',
                    note: 'Since v₁ = (1/√n)·1, we have α₁ = ⟨1_S, v₁⟩ = |S|/√n and β₁ = |T|/√n.',
                  },
                  {
                    label: '2. Compute Edge Count |E(S, T)|',
                    tex: '|E(S, T)| = \\mathbf{1}_S^T A \\mathbf{1}_T = \\sum_{i=1}^n \\lambda_i \\alpha_i \\beta_i = \\frac{d}{n}|S||T| + \\sum_{i=2}^n \\lambda_i \\alpha_i \\beta_i',
                    note: 'First term λ₁ α₁ β₁ = d · (|S|/√n) · (|T|/√n) = (d/n)|S||T| is the exact random-graph expectation!',
                  },
                  {
                    label: '3. Bound Error via Cauchy–Schwarz',
                    tex: '\\left||E(S,T)| - \\frac{d}{n}|S||T|\\right| \\le \\lambda \\sum_{i=2}^n |\\alpha_i \\beta_i| \\le \\lambda \\sqrt{\\sum_{i=2}^n \\alpha_i^2} \\sqrt{\\sum_{i=2}^n \\beta_i^2}',
                    note: 'Here λ = max_{i ≥ 2} |λᵢ| = max(|λ₂|, |λₙ|) bounds every error mode simultaneously.',
                  },
                  {
                    label: '4. Parseval Energy Bound',
                    tex: '\\sum_{i=2}^n \\alpha_i^2 \\le \\|\\mathbf{1}_S\\|_2^2 = |S| \\implies \\left||E(S,T)| - \\frac{d}{n}|S||T|\\right| \\le \\lambda \\sqrt{|S||T|}',
                    note: 'Even tighter: √(|S|(1−|S|/n)·|T|(1−|T|/n)) since α₁² = |S|²/n! Proves α(G) ≤ (λ/d)n and χ(G) ≥ d/λ.',
                  },
                ]}
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Discrete Cheeger Inequality (h(G) vs. d − λ₂)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Define edge expansion (Cheeger constant):{' '}
                      <MathFormula tex="h(G) = \min_{0 < |S| \le n/2} \frac{|E(S, \overline{S})|}{|S|}" />. Then:
                      <MathFormula
                        tex="\frac{d - \lambda_2}{2} \le h(G) \le \sqrt{2d(d - \lambda_2)}"
                        display
                      />
                      Wait—notice the quadratic gap! In a cycle <MathFormula tex="C_n" />,{' '}
                      <MathFormula tex="h \approx \frac{4}{n}" /> while <MathFormula tex="d - \lambda_2 \approx \frac{2\pi^2}{n^2}" />{' '}
                      (upper bound is tight!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">Vertex Expansion (Tanner / Kahale)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Spectral gap also yields vertex expansion <MathFormula tex="|N(S)| \ge (1 + \Omega(1))|S|" />,
                      capped at expansion <MathFormula tex="d/2" /> from spectral bounds alone (Kahale 1995)—whereas
                      random bipartite graphs achieve <em>lossless</em> expansion{' '}
                      <MathFormula tex="(1 - \varepsilon)d|S|" /> (crucial for Sipser–Spielman LDPC codes!).
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Pseudorandom Equivalence (Chung–Graham–Wilson)">
                  The Expander Mixing Lemma says a sparse <MathFormula tex="d" />-regular graph with{' '}
                  <MathFormula tex="\lambda = O(\sqrt{d})" /> behaves like a dense random graph{' '}
                  <MathFormula tex="G(n, d/n)" /> on <em>every</em> large pair of subsets <MathFormula tex="S, T" />{' '}
                  (error <MathFormula tex="O(\sqrt{d |S||T|})" /> vs. main term <MathFormula tex="\frac{d}{n}|S||T|" />)—using
                  only <MathFormula tex="O(dn)" /> edges instead of <MathFormula tex="\Theta(n^2)" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Eigenvalues sound abstract until two landmark theorems translate them straight into concrete edges and
                cuts: <strong>Cheeger&apos;s Inequality</strong> and the <strong>Expander Mixing Lemma</strong>. Walk
                through the 4-step proof of the Expander Mixing Lemma above—it is one of the highest-payoff derivations in
                all of computer science! Given any two vertex subsets <MathFormula tex="S" /> and <MathFormula tex="T" />,
                we want to compare the actual number of ordered edges from <MathFormula tex="S" /> to{' '}
                <MathFormula tex="T" /> against what a completely random graph of edge density{' '}
                <MathFormula tex="d/n" /> would expect: <MathFormula tex="\frac{d}{n}|S||T|" />.
              </p>
              <p>
                In <strong>Step 1</strong>, write the 0/1 indicator vectors <MathFormula tex="\mathbf{1}_S" /> and{' '}
                <MathFormula tex="\mathbf{1}_T" /> as blends of our perpendicular unit eigenvectors{' '}
                <MathFormula tex="v_1, \dots, v_n" />. Because <MathFormula tex="v_1" /> is the flat vector{' '}
                <MathFormula tex="\frac{1}{\sqrt{n}}\mathbf{1}" />, its coefficients are simply{' '}
                <MathFormula tex="\alpha_1 = |S|/\sqrt{n}" /> and <MathFormula tex="\beta_1 = |T|/\sqrt{n}" />. In{' '}
                <strong>Step 2</strong>, <MathFormula tex="\mathbf{1}_S^T A \mathbf{1}_T" /> counts edges between{' '}
                <MathFormula tex="S" /> and <MathFormula tex="T" />; because <MathFormula tex="Av_i = \lambda_i v_i" />{' '}
                and distinct eigenvectors are perpendicular, all cross terms vanish! The{' '}
                <MathFormula tex="i = 1" /> term pops right out as the random-graph expectation{' '}
                <MathFormula tex="\frac{d}{n}|S||T|" />.
              </p>
              <p>
                In <strong>Step 3</strong>, pull out the largest nontrivial magnitude <MathFormula tex="\lambda" /> and
                apply Cauchy–Schwarz to bound the sum of products by the square roots of sums of squares. In{' '}
                <strong>Step 4</strong>, Parseval&apos;s identity simply says the sum of squared coordinates cannot exceed
                the vector&apos;s squared length (<MathFormula tex="|S|" /> and <MathFormula tex="|T|" />)—done! One
                instant payoff: plug in <MathFormula tex="S = T" /> for an independent set (so{' '}
                <MathFormula tex="|E(S,S)| = 0" />) and you immediately get{' '}
                <MathFormula tex="\alpha(G) \le \frac{\lambda}{d}n" />! Below the proof, Cheeger&apos;s inequality pins
                edge expansion <MathFormula tex="h(G)" /> between <MathFormula tex="(d-\lambda_2)/2" /> and{' '}
                <MathFormula tex="\sqrt{2d(d-\lambda_2)}" />: computing exact <MathFormula tex="h(G)" /> is NP-hard,
                yet checking <MathFormula tex="\lambda_2" /> runs fast and sandwiches it cleanly!
              </p>
            </>
          ),
          terms: ['Cheeger Inequality', 'Expander Mixing Lemma'],
        },
        {
          id: 'alon-boppana-ramanujan-constructions',
          title: 'Alon–Boppana Bound, Ramanujan Graphs & Explicit Constructions',
          subtitle: 'Margulis–Gabber–Galil arithmetic, LPS Cayley graphs over 𝔽_q, and the Zig-Zag product',
          tag: 'Internals · Section 8.2.2',
          fragments: 2,
          takeaway:
            'No infinite family of d-regular graphs can beat Alon–Boppana λ₂ ≥ 2√(d−1) − o(1); Ramanujan graphs achieve λ ≤ 2√(d−1) optimally, constructed explicitly via LPS PSL₂(𝔽_q) or kept constant-degree via Reingold–Vadhan–Wigderson’s Zig-Zag product.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">1. Margulis–Gabber–Galil</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Vertices <MathFormula tex="(x, y) \in \mathbb{Z}_m^2" /> (<MathFormula tex="n = m^2" />), 8 neighbors:
                    <br />
                    <MathFormula tex="(x \pm 2y, y), (x \pm (2y+1), y)" />,
                    <br />
                    <MathFormula tex="(x, y \pm 2x), (x, y \pm (2x+1))" />.
                    <br />
                    Explicit <MathFormula tex="8" />-regular expander with <MathFormula tex="\lambda \le 5\sqrt{2} < 8" />{' '}
                    computed in <MathFormula tex="O(1)" /> integer ops!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    2. LPS Ramanujan (PSL₂(𝔽_q))
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Lubotzky–Phillips–Sarnak (1988) &amp; Margulis (1988): Cayley graphs on{' '}
                    <MathFormula tex="\operatorname{PSL}_2(\mathbb{F}_q)" /> using <MathFormula tex="p+1" /> quaternion
                    generators (<MathFormula tex="p, q" /> odd primes) achieve true Ramanujan{' '}
                    <MathFormula tex="\lambda \le 2\sqrt{p} = 2\sqrt{d-1}" /> (via Deligne’s Weil conjectures!).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title">3. Zig-Zag Product (G ⓩ H)</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    Reingold–Vadhan–Wigderson (2002): replace each vertex of a <MathFormula tex="D" />-regular graph{' '}
                    <MathFormula tex="G" /> with a <MathFormula tex="d" />-regular <MathFormula tex="D" />-node expander{' '}
                    <MathFormula tex="H" />: walk <em>step in H → cross G → step in H</em>! Shrinks degree to{' '}
                    <MathFormula tex="d^2" /> while boosting gap, proving <strong>Reingold’s SL = L</strong>!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Alon–Boppana Optimal Wall: λ₂ ≥ 2√(d − 1) − oₙ(1)">
                  Why <MathFormula tex="2\sqrt{d - 1}" />? Unrolling any <MathFormula tex="d" />-regular graph from a root
                  gives an infinite <MathFormula tex="d" />-regular tree (Bethe lattice), whose closed walks of length{' '}
                  <MathFormula tex="2k" /> grow at rate <MathFormula tex="\approx (2\sqrt{d-1})^{2k}" />! Comparing{' '}
                  <MathFormula tex="\operatorname{tr}(A^{2k}) = \sum \lambda_i^{2k}" /> against tree walk counts proves
                  that for large diameter, <MathFormula tex="\lambda_2 \ge 2\sqrt{d-1} - O(1/\operatorname{diam}(G))" />!
                  Friedman (2008) proved that a <strong>random</strong> <MathFormula tex="d" />-regular graph is{' '}
                  <em>almost</em> Ramanujan: <MathFormula tex="\lambda(G) \le 2\sqrt{d-1} + \varepsilon" /> a.a.s.!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Connecting Back to Chapter 6 &amp; Chapter 7">
                  Notice the algebraic unity across Discrete Math: LPS Ramanujan expanders are Cayley graphs over
                  projective linear groups of <strong>Chapter 6 finite fields <MathFormula tex="\mathbb{F}_q" /></strong>,
                  while Margulis expanders turn modular arithmetic from <strong>Chapter 5</strong> into instant routing
                  tables without storing an <MathFormula tex="O(n)" /> adjacency list!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                How small can we push <MathFormula tex="\lambda_2" /> in a huge <MathFormula tex="d" />-regular graph?
                The <strong>Alon–Boppana bound</strong> sets a universal speed limit:{' '}
                <MathFormula tex="\lambda_2 \ge 2\sqrt{d - 1} - o(1)" />. To picture why{' '}
                <MathFormula tex="2\sqrt{d - 1}" /> appears, unroll any <MathFormula tex="d" />-regular graph from a
                starting node like an infinite family tree where each node splits into <MathFormula tex="d - 1" /> fresh
                branches (no short cycles allowed). The number of closed walks returning home after{' '}
                <MathFormula tex="2k" /> steps grows roughly like <MathFormula tex="(2\sqrt{d - 1})^{2k}" /> (think of
                Catalan numbers <MathFormula tex="\binom{2k}{k} \approx 4^k" /> times <MathFormula tex="(d-1)^k" />!).
                Any real finite graph has <em>at least</em> as many closed walks as that infinite tree, pinning{' '}
                <MathFormula tex="\lambda_2" /> above <MathFormula tex="2\sqrt{d - 1}" />. Graphs meeting that limit are
                called <strong>Ramanujan</strong>—literally as spectral-optimal as mathematics allows!
              </p>
              <p>
                A random <MathFormula tex="d" />-regular graph gets arbitrarily close to Ramanujan (Friedman 2008), yet
                engineers often want <em>explicit</em> rules that compute any node&apos;s neighbors on the fly without
                storing a giant table. Scan the three classic blueprints left to right. <strong>1. Margulis–Gabber–Galil</strong>{' '}
                lays nodes on an <MathFormula tex="m \times m" /> wrap-around grid and uses four lines of mod-
                <MathFormula tex="m" /> arithmetic to jump far away in <MathFormula tex="O(1)" /> time—no randomness and
                no lookup table!
              </p>
              <p>
                <strong>2. LPS Ramanujan graphs</strong> build a <em>Cayley graph</em> (vertices are group elements, and
                edges multiply by a small fixed set of generators) using <MathFormula tex="2 \times 2" /> matrices over
                a finite field <MathFormula tex="\mathbb{F}_q" /> (clockwork arithmetic mod prime{' '}
                <MathFormula tex="q" />). It hits the exact Ramanujan wall for degrees <MathFormula tex="d = p + 1" />.{' '}
                <strong>3. The Zig-Zag product</strong> is purely combinatorial and amazingly intuitive: inflate every
                vertex of a big high-degree graph <MathFormula tex="G" /> into a tiny cluster{' '}
                <MathFormula tex="H" /> (a small expander). Each move takes one short step inside <MathFormula tex="H" />,
                hops across <MathFormula tex="G" />, and takes one short step inside the destination{' '}
                <MathFormula tex="H" />—shrinking degree down to <MathFormula tex="d^2" /> while keeping strong
                expansion, which enabled Reingold&apos;s breakthrough proof that undirected reachability uses only{' '}
                <MathFormula tex="O(\log n)" /> memory (<code>SL = L</code>)!
              </p>
            </>
          ),
          terms: ['Alon–Boppana & Ramanujan Bound', 'Margulis / Zig-Zag Construction'],
          references: [
            {
              label: 'Ramanujan Graphs',
              authors: 'Lubotzky, A., Phillips, R., & Sarnak, P.',
              venue: 'Combinatorica 8',
              year: 1988,
            },
            {
              label: 'Entropy Waves, the Zig-Zag Graph Product, and New Constant-Degree Expanders',
              authors: 'Reingold, O., Vadhan, S., & Wigderson, A.',
              venue: 'Annals of Mathematics 155',
              year: 2002,
            },
          ],
        },
        {
          id: 'check-cheeger-mixing-lemma',
          title: 'Diagnostic Check: Cheeger Inequality & Expander Mixing Lemma',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'Expander Mixing Lemma bounds ||E(S, T)| − (d/n)|S||T|| ≤ λ√(|S||T|), which simultaneously constrains maximum independent set size α(G) ≤ (λ/d)n.',
          visual: (
            <CheckQuestion
              scenario="A 16-regular non-bipartite expander G on n = 1,000 vertices satisfies λ = max(|λ₂|, |λₙ|) = 8 (near-Ramanujan, since 2√15 ≈ 7.75)."
              prompt="Using Cheeger’s Inequality and the Expander Mixing Lemma, what are the guaranteed lower bound on edge expansion h(G) and upper bound on maximum independent set α(G)?"
              options={[
                {
                  id: 'a',
                  label: 'h(G) ≥ (16 − 8)/2 = 4, and α(G) ≤ (8/16) · 1,000 = 500 vertices',
                  detail: 'Cheeger gives h(G) ≥ (d − λ₂)/2 ≥ (16 − 8)/2 = 4. For any independent set S = T, |E(S, S)| = 0 ⇒ (16/1000)|S|² ≤ 8|S| ⇒ |S| ≤ 500!',
                },
                {
                  id: 'b',
                  label: 'h(G) ≥ √(2·16·8) = 16, and α(G) ≤ 1,000 / 16 ≈ 62 vertices',
                  detail: '√(2d(d−λ₂)) is the UPPER bound on h(G), not the lower bound; and Hoffman/EML gives (λ/d)n, not n/d.',
                },
                {
                  id: 'c',
                  label: 'h(G) ≤ 4, and α(G) ≥ 500 vertices because G must be bipartite',
                  detail: 'λₙ ≥ −8 > −16 proves G is NOT bipartite, and 4 is the lower bound on h(G), not an upper bound.',
                },
                {
                  id: 'd',
                  label: 'Expander Mixing Lemma gives no bound on α(G) because S = T violates disjointness',
                  detail: 'EML holds for ANY subsets S, T ⊆ V—including S = T (counting directed edges 2|E(S)|)!',
                },
              ]}
              correctId="a"
              explanation="First, Cheeger’s lower bound gives h(G) ≥ (d − λ₂)/2 ≥ (16 − 8)/2 = 4: every subset S of ≤ 500 nodes has at least 4|S| edges leaving it! Second, plugging S = T (an independent set, so |E(S, S)| = 0) into the Expander Mixing Lemma gives (d/n)|S|² ≤ λ|S| ⇒ |S| ≤ (λ/d)n = (8/16)·1000 = 500 (even tighter with Hoffman’s bound −λₙ/(d − λₙ))."
            />
          ),
          notes: (
            <p>
              Keep that <MathFormula tex="S = T" /> trick in your pocket: because the Expander Mixing Lemma does{' '}
              <em>not</em> require <MathFormula tex="S" /> and <MathFormula tex="T" /> to be disjoint, plugging any
              independent set into both slots instantly gives <MathFormula tex="\alpha(G) \le (\lambda/d)n" />—and
              since every color class of a valid coloring is an independent set,{' '}
              <MathFormula tex="\chi(G) \ge n/\alpha(G) \ge d/\lambda" /> falls out for free!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-hdx-qldpc-production-lab',
      number: '8.2.3',
      title: '2024–2026 SOTA (MSS, HDX, qLDPC), Mixing/Gossip/FEC & Lab',
      depth: 'sota',
      summary:
        'Survey Marcus–Spielman–Srivastava bipartite Ramanujan graphs, High-Dimensional Expanders (HDX) & 2024–2026 classical/quantum LDPC expander codes, bound Markov mixing time τ_mix = O(log n / (1 − λ₂/d)) for gossip, routing & RaptorQ FEC, and run ProbMethodExpandersLab.',
      prerequisites: [
        'Section 8.2.1 (G(n, p) & Constructive LLL)',
        'Section 8.2.2 (Cheeger, Mixing Lemma & Ramanujan Bounds)',
      ],
      terms: [
        'Marcus–Spielman–Srivastava (MSS)',
        'High-Dimensional Expanders (HDX)',
        'Expander LDPC / qLDPC Codes',
        'Markov Mixing Time τ_mix',
        'Gossip Overlay & RaptorQ FEC',
      ],
      slides: [
        {
          id: 'sota-mss-hdx-qldpc-2024-2026',
          title: 'SOTA (→ 2026): MSS Bipartite Ramanujan, High-Dimensional Expanders & qLDPC',
          subtitle: 'From interlacing-polynomial existence for every degree d ≥ 3 to simplicial local-to-global expansion and fault-tolerant qLDPC codes',
          tag: 'SOTA · Section 8.2.3',
          fragments: 2,
          takeaway:
            'Marcus–Spielman–Srivastava proved infinite bipartite Ramanujan families exist for EVERY d ≥ 3, High-Dimensional Expanders (HDX) lift spectral gaps to k-dimensional complexes, and 2024–2026 qLDPC codes (Panteleev–Kalachev, Dinur et al., Bravyi et al. Nature 2024) slash quantum overhead by ~10×.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title">1. MSS Bipartite Ramanujan</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Marcus–Spielman–Srivastava (Annals 2015):</strong> LPS only handled{' '}
                    <MathFormula tex="d = p + 1" />. Using <em>interlacing families</em> of real-rooted matching
                    polynomials (a subtle Probabilistic Method variation!), MSS proved infinite bipartite Ramanujan
                    families exist for <strong>every</strong> degree <MathFormula tex="d \ge 3" />!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title">2. High-Dimensional (HDX)</div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>HDX &amp; Trickle-Down (2018–2026):</strong> Simplicial complexes whose vertex links are
                    strong 1D expanders exhibit <em>local-to-global spectral independence</em> (Oppenheim;
                    Anari–Liu–Oveis Gharan–Vinzant), proving <MathFormula tex="O(n \log n)" /> Glauber-dynamics MCMC
                    mixing for Ising/hardcore models and optimal list decoding!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    3. Classical &amp; Quantum qLDPC
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Expander Tanner Codes:</strong> Sipser–Spielman (1996) gave linear-time decodable LDPC codes
                    from bipartite expanders. In 2022, <strong>Panteleev–Kalachev</strong> and{' '}
                    <strong>Dinur et al.</strong> built <em>good</em> quantum LDPC codes (constant rate &amp; linear
                    distance) from 2D left-right Cayley HDX complexes!
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 Quantum &amp; Storage Coding Impact (Bivariate Bicycle qLDPC)">
                  Bravyi, Cross, Gambetta, Maslov, Rall, &amp; Yoder (<em>Nature</em>, March 2024) demonstrated{' '}
                  <strong>Bivariate Bicycle qLDPC codes</strong>—abelian 2-block Cayley expander graphs over{' '}
                  <MathFormula tex="\mathbb{Z}_\ell \times \mathbb{Z}_m" /> with check weight 6—encoding{' '}
                  <strong>12 logical qubits in 288 physical qubits</strong> (e.g., <code>[[144, 12, 12]]</code> data +
                  144 ancillas), achieving ~<strong>10× lower physical qubit overhead</strong> than standard surface
                  codes using Belief Propagation + Ordered Statistics Decoding (<code>BP-OSD</code>)!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Why Bipartite One-Sided Ramanujan Suffices for MSS &amp; LDPC">
                  In MSS bipartite graphs, <MathFormula tex="\lambda_n = -d" /> is harmless because Tanner-graph parity
                  checks and half-step belief propagation only require all <em>nontrivial</em> eigenvalues{' '}
                  <MathFormula tex="|\lambda_i| \le 2\sqrt{d-1}" /> (<MathFormula tex="2 \le i \le n-1" />). Cohen (2016)
                  later made bipartite Ramanujan constructions polynomial-time!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything you built in this module—the Probabilistic Method from Topic 8.1 and spectral expanders from
                Section 8.2.2—now collides at the frontier of modern theoretical computer science and quantum hardware!
                Walk through the three cards left to right. <strong>1. MSS Bipartite Ramanujan (2015)</strong> filled a
                27-year gap left by LPS graphs (which only existed when <MathFormula tex="d - 1" /> was a prime power).
                Marcus, Spielman, and Srivastava invented <em>interlacing families</em>: just like averaging guarantees
                some coin flip beats the mean, averaging characteristic polynomials guarantees at least one graph sign
                choice keeps <em>every</em> nontrivial root inside <MathFormula tex="[-2\sqrt{d-1}, +2\sqrt{d-1}]" />—for{' '}
                <strong>every</strong> degree <MathFormula tex="d \ge 3" />!
              </p>
              <p>
                <strong>2. High-Dimensional Expanders (HDX)</strong> generalize graphs from dots-and-edges to{' '}
                <em>simplicial complexes</em>—collections of vertices, edges, filled-in triangles, and tetrahedra. The
                &quot;link&quot; of a vertex is simply the smaller neighborhood graph formed by all triangles touching
                that vertex. Oppenheim&apos;s trickle-down miracle says if every tiny local link expands well, the whole
                global complex expands automatically! That local-to-global property solved decades-old sampling problems
                (proving fast MCMC mixing for matroids and Ising/hardcore physics models).
              </p>
              <p>
                <strong>3. Classical &amp; Quantum LDPC Codes</strong> turn bipartite expanders into real error
                correction: place data bits/qubits on the left, sparse parity-check equations on the right, and high
                expansion prevents small errors from hiding undetected. After 2D Cayley HDX complexes delivered the first
                &quot;good&quot; quantum LDPC codes in 2022, IBM&apos;s 2024 <em>Nature</em> paper deployed{' '}
                <strong>Bivariate Bicycle qLDPC codes</strong>—using a simple abelian Cayley expander over{' '}
                <MathFormula tex="\mathbb{Z}_\ell \times \mathbb{Z}_m" />—to pack 12 protected logical qubits into just
                288 physical qubits (<code>144</code> data + <code>144</code> check ancillas), slashing hardware overhead
                by roughly <strong>10×</strong> compared to classic 2D surface codes!
              </p>
            </>
          ),
          terms: ['Marcus–Spielman–Srivastava (MSS)', 'High-Dimensional Expanders (HDX)', 'Expander LDPC / qLDPC Codes'],
          references: [
            {
              label: 'Interlacing Families I: Bipartite Ramanujan Graphs of All Degrees',
              authors: 'Marcus, A. W., Spielman, D. A., & Srivastava, N.',
              venue: 'Annals of Mathematics 182(1)',
              year: 2015,
            },
            {
              label: 'Locally Testable Codes with Constant Rate, Distance, and Locality',
              authors: 'Dinur, I., Evra, S., Livne, R., Lubotzky, A., & Mozes, S.',
              venue: 'STOC 2022',
              year: 2022,
            },
            {
              label: 'Asymptotically Good Quantum and Locally Testable Classical LDPC Codes',
              authors: 'Panteleev, P. & Kalachev, G.',
              venue: 'STOC 2022',
              year: 2022,
            },
            {
              label: 'High-threshold and low-overhead fault-tolerant quantum memory',
              authors: 'Bravyi, S., Cross, A. W., Gambetta, J. M., Maslov, D., Rall, P., & Yoder, T. J.',
              venue: 'Nature 627',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-production-mixing-gossip-fec',
          title: 'Staff Production: Mixing Time τ_mix, Gossip Overlays, Hashing & RaptorQ FEC',
          subtitle: 'Sizing P2P fanout, bounding random-walk convergence O(log n / (1 − λ₂/d)), and deploying linear-time expander FEC',
          tag: 'Production · Section 8.2.3',
          fragments: 2,
          takeaway:
            'Expander topologies slash lazy random-walk mixing time from Θ(n²) on rings to O(log n / (1 − λ₂/d)), keep P2P gossip overlays partition-resistant via Cheeger h(G), cut hash load imbalance via power-of-two-choices, and power O(k) RaptorQ FEC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="Lazy Random-Walk Mixing Time τ_mix(ε = 0.01) Across n = 1,024-Node Topologies"
                defaultScale="log"
                items={[
                  {
                    label: '6-Regular Ramanujan Expander',
                    sublabel: '1 − λ₂/d ≥ 0.25 ⇒ O(log n)',
                    value: 46,
                    displayValue: '~46 steps',
                    tone: 'ok',
                  },
                  {
                    label: '10-D Hypercube Q₁₀ (d = 10)',
                    sublabel: '1 − λ₂/d = 2/10 = 0.20 (n log n scaling)',
                    value: 115,
                    displayValue: '~115 steps',
                    tone: 'teal',
                  },
                  {
                    label: '2D Torus Grid 32 × 32 (d = 4)',
                    sublabel: '1 − λ₂/d ≈ 0.019 ⇒ Θ(n)',
                    value: 600,
                    displayValue: '~600 steps',
                    tone: 'warn',
                  },
                  {
                    label: 'Ring / Cycle C₁₀₂₄ (d = 2)',
                    sublabel: '1 − λ₂/d ≈ 1.9×10⁻⁵ ⇒ Θ(n²)',
                    value: 600000,
                    displayValue: '~6×10⁵ steps',
                    tone: 'danger',
                  },
                ]}
                footnote="Lazy walk P = ½(I + A/d) satisfies ‖pₜ − π‖_TV ≤ ½√n · μ₂ᵗ, giving τ_mix(ε) = O(log(n/ε) / (1 − λ₂/d))."
              />
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title">1. P2P Gossip Overlays</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      libp2p <code>GossipSub</code> (Ethereum/IPFS) &amp; Consul <code>Serf</code> (SWIM) target mesh
                      degree <MathFormula tex="d \in [6, 12]" /> across random peers. By <MathFormula tex="G(n, p)" />{' '}
                      + expander bounds, dissemination hits all <MathFormula tex="n" /> nodes in{' '}
                      <MathFormula tex="O(\log n)" /> rounds while Cheeger <MathFormula tex="h(G) = \Omega(1)" /> blocks
                      eclipse splits!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title">2. Load Balancing &amp; Routing</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Hashing <MathFormula tex="n" /> keys into <MathFormula tex="n" /> shards gives max load{' '}
                      <MathFormula tex="\Theta(\frac{\ln n}{\ln \ln n})" />. Sampling <MathFormula tex="d = 2" />{' '}
                      random shards (<strong>Power of Two Choices</strong>, Azar–Broder–Karlin–Upfal) drops max load to{' '}
                      <MathFormula tex="\frac{\ln \ln n}{\ln 2} + O(1)" /> (4×–10× less tail skew in RPC routers!).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title">3. RaptorQ / Expander FEC</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      RFC 6330 <code>RaptorQ</code> pairs an HDPC/LDPC bipartite expander precode with sparse LT degree
                      distributions to recover <MathFormula tex="k" /> source blocks from any{' '}
                      <MathFormula tex="k + O(1)" /> packets in <MathFormula tex="O(k)" /> XOR time—versus{' '}
                      <MathFormula tex="O(k^3)" /> dense Reed–Solomon inversion!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Staff Diagnostics: Auditing Cluster Mesh Spectral Gap Before Outage">
                  In production P2P/service-mesh clusters, topology drift (e.g., AZ-affinity biasing or stale peer lists)
                  quietly collapses <MathFormula tex="1 - \lambda_2/d" /> long before messages time out! Export the peer
                  adjacency matrix periodically and run{' '}
                  <code>scipy.sparse.linalg.eigsh(L_norm, k=2, which='SM')</code> (or{' '}
                  <code>networkx.algebraic_connectivity</code>) to alert whenever normalized{' '}
                  <MathFormula tex="1 - \lambda_2/d < 0.1" />—catching impending gossip split-brain early!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Stare at the logarithmic bar chart at the top—it makes the engineering value of a spectral gap
                impossible to forget! Every topology has the exact same <MathFormula tex="n = 1{,}024" /> servers, and
                we ask: how many lazy random-walk steps until a token&apos;s location is within{' '}
                <MathFormula tex="\varepsilon = 0.01" /> in <em>total-variation distance</em> of completely uniform
                (meaning the worst-case probability error on any subset of servers is at most 1%)? On a ring{' '}
                <MathFormula tex="C_{1024}" />, the token drifts aimlessly back and forth for roughly{' '}
                <strong>600,000 steps</strong> (<MathFormula tex="\Theta(n^2)" />)! On a 2D torus grid it still takes
                ~600 steps (<MathFormula tex="\Theta(n)" />). Yet a sparse <strong>6-regular Ramanujan expander</strong>—only
                3× as many links as the ring!—forgets where it started in just <strong>~46 steps</strong>: a speedup of{' '}
                <strong>4 orders of magnitude</strong>!
              </p>
              <p>
                The three cards below map directly to production systems you encounter every day. First, in{' '}
                <strong>P2P gossip overlays</strong> (Ethereum&apos;s <code>GossipSub</code>, Consul&apos;s{' '}
                <code>Serf</code>), keeping 6–12 random neighbors gives an expander mesh: broadcasts reach every node in{' '}
                <MathFormula tex="O(\log n)" /> hops, and Cheeger&apos;s bound prevents a tiny set of dropped links from
                splitting the cluster in half. Second, <strong>Power of Two Choices</strong> asks a randomized load
                balancer to inspect just 2 random shards instead of 1 and pick the lighter one—an exponential drop in
                maximum tail load from <MathFormula tex="\ln n / \ln \ln n" /> down to{' '}
                <MathFormula tex="\ln \ln n / \ln 2" />! Third, <strong>RaptorQ forward error correction</strong> uses
                sparse bipartite expander graphs so video streams and object stores reconstruct lost packets using fast
                linear-time XOR operations instead of expensive cubic matrix inversion.
              </p>
              <p>
                Finally, bookmark the bottom production tip: real clusters drift toward skinny bottlenecks when engineers
                turn on zone-affinity routing. Periodically computing the normalized spectral gap{' '}
                <MathFormula tex="1 - \lambda_2/d" /> via <code>eigsh</code> catches silent split-brain risk long before
                your pager fires!
              </p>
            </>
          ),
          terms: ['Markov Mixing Time τ_mix', 'Gossip Overlay & RaptorQ FEC'],
        },
        {
          id: 'prob-method-expanders-lab',
          title: 'Interactive Lab: Probabilistic Method, LLL, G(n, p) & Spectral Expanders',
          subtitle: 'Predict at Step 0, then trace Max-Cut derandomization, LLL vs. Union Bound, G(n, p) giant components, and Ramanujan spectral gaps',
          tag: 'Interactive Lab · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Linearity builds Max-Cut ≥ m/2 deterministically, LLL decouples sparse dependencies from m, G(n, p) jumps at 1/n and ln(n)/n, and Ramanujan expanders maximize spectral gap γ = 1 − λ/d.',
          visual: <ProbMethodExpandersLab />,
          notes: (
            <>
              <p>
                Before clicking Next in each preset, pause on <strong>Step 0 (Predict)</strong> and commit to one answer
                button—forcing a prediction first makes the surprise at Step 3 stick far longer! All four presets tie
                the two topics of Module 8 together with concrete numbers you can verify by hand:
              </p>
              <ol>
                <li>
                  <strong>Max-Cut &amp; Derandomize:</strong> Start from the coin-flip average{' '}
                  <MathFormula tex="m/2 = 2.5" /> on a 5-edge graph, then watch the greedy conditional-expectation sweep
                  place <MathFormula tex="v_0, v_1, v_2, v_3" /> one by one without ever dropping below 2.5—even landing
                  on a clean 4-edge deterministic cut! Notice the tie-break on <MathFormula tex="v_2" /> where both
                  branches hold <MathFormula tex="\mathbb{E}[\text{Cut}] = 3.0" />.
                </li>
                <li>
                  <strong>LLL vs. Union Bound:</strong> With 10 clauses each failing w.p. <MathFormula tex="1/8" />, the
                  global Union Bound already blows past 1 (<MathFormula tex="1.25" />). Yet because each clause only
                  touches at most <MathFormula tex="d = 1" /> neighbor, the Symmetric LLL check{' '}
                  <MathFormula tex="e \cdot (1/8) \cdot 2 \approx 0.680 \le 1" /> passes—and Moser–Tardos fixes broken
                  clauses in at most 10 expected resamplings.
                </li>
                <li>
                  <strong>G(n, p) Phase Shift:</strong> Sweep mean degree <MathFormula tex="c = np" /> across four
                  regimes on 1,000 nodes: watch the largest cluster jump from ~8 nodes (<code>0.5</code>) to ~100
                  (<code>1.0</code>), surge to ~893 (<code>2.5</code>, yet still ~82 isolated stragglers!), and finally
                  hit 100% connectivity past <MathFormula tex="\ln 1000 \approx 6.91" />.
                </li>
                <li>
                  <strong>Spectral Gap &amp; Mixing:</strong> Compare two 10-node graphs side by side. Bipartite{' '}
                  <MathFormula tex="C_{10}" /> slams into the red <MathFormula tex="\lambda_n/d = -1" /> wall, while the
                  3-regular Petersen graph packs every nontrivial eigenvalue inside the dashed Ramanujan box{' '}
                  <MathFormula tex="[-2\sqrt{2}/3, +2\sqrt{2}/3]" /> with clean gap <MathFormula tex="1/3" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-mixing-bipartite',
          title: 'Diagnostic Check: Mixing Time, Bipartite Spectra & qLDPC Design',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.3',
          fragments: 0,
          takeaway:
            'Bipartite Ramanujan graphs have λₙ = −d (requiring lazy walks to mix), whereas non-bipartite expanders mix in O(log n / (1 − λ/d)) steps and power partition-tolerant gossip overlays.',
          visual: (
            <CheckQuestion
              scenario="A distributed systems team builds an n = 4,096-node gossip overlay using an 8-regular bipartite Ramanujan graph (non-trivial eigenvalues satisfy |λᵢ| ≤ 2√7 ≈ 5.29). They deploy a NON-lazy random walk (each node forwards a token to 1 uniformly random neighbor per round, without self-loops)."
              prompt="What happens to the token’s distribution after 1,000 rounds, and how does adding a ½ lazy self-loop (or switching to a non-bipartite expander) fix it?"
              options={[
                {
                  id: 'a',
                  label: 'It mixes in O(log 4096) ≈ 12 steps because MSS Ramanujan graphs guarantee the fastest possible non-lazy mixing',
                  detail: 'Bipartite graphs ALWAYS have λₙ = −d = −8 regardless of how small |λ₂| is!',
                },
                {
                  id: 'b',
                  label: 'Because G is bipartite, λₙ = −8 forces the non-lazy walk to oscillate between L and R forever (zero TV convergence); adding a ½ self-loop maps λₙ to 0 and restores O(log n) mixing via gap ½(1 − 5.29/8)',
                  detail: 'At even steps t, the token sits 100% in L (0% in R), so total-variation distance to uniform stays 1/2 forever! Lazy walk ½(I + A/d) maps eigenvalues to (1 + λᵢ/d)/2 ∈ [0, 1], giving fast O(log n) mixing!',
                },
                {
                  id: 'c',
                  label: 'The walk fails to mix because 8-regular graphs cannot satisfy Alon–Boppana at n = 4,096',
                  detail: 'Alon–Boppana is a lower bound λ₂ ≥ 2√7 − o(1), and MSS guarantees bipartite Ramanujan graphs exist for d = 8!',
                },
                {
                  id: 'd',
                  label: 'Adding a ½ self-loop reduces the Cheeger constant h(G) to 0, preventing convergence',
                  detail: 'Self-loops eliminate the −1 bipartite periodicity without breaking the cut expansion h(G) between subsets!',
                },
              ]}
              correctId="b"
              explanation="Every bipartite d-regular graph has λₙ = −d, so a non-lazy transition matrix A/d has eigenvalue −1: starting in part L puts 100% of probability mass in L on even rounds and 100% in R on odd rounds forever! Switching to a lazy walk ½(I + A/d) shifts every eigenvalue λᵢ/d to ½(1 + λᵢ/d) ≥ 0, collapsing −1 to 0 while keeping the spectral gap ½(1 − λ₂/d) ≥ ½(1 − 2√7/8) ≈ 0.169 = Ω(1)—restoring O(log n) mixing!"
            />
          ),
          notes: (
            <p>
              Congratulations on finishing Module 8! You now connect everyday coin-flip averages all the way to Ramsey
              lower bounds, Turán extremal limits, Moser–Tardos constructive LLL, <MathFormula tex="G(n,p)" /> phase
              transitions, Cheeger and Expander Mixing inequalities, Ramanujan graphs, 2024–2026 HDX/qLDPC codes, and
              real gossip/FEC systems. Notice one tiny takeaway worth keeping forever: always check <em>both</em> ends of
              a graph&apos;s spectrum (<MathFormula tex="\lambda_2" /> and <MathFormula tex="\lambda_n" />) before
              trusting a non-lazy random walk!
            </p>
          ),
        },
      ],
    },
  ],
};
