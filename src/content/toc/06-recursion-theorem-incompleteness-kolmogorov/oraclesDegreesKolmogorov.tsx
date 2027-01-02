import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';
import { KolmogorovQuineDiagonalLab } from './labs/KolmogorovQuineDiagonalLab';

function ArithmeticalHierarchySvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Turing jumps and the Arithmetical Hierarchy showing decidable 0, halting jump 0', double jump 0'', and intermediate degrees"
    >
      {/* Level 0 */}
      <rect x="305" y="182" width="170" height="44" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="390" y="201" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        0 = Delta_1^0 (Decidable)
      </text>
      <text x="390" y="218" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        A_DFA, A_CFG, PRIMES
      </text>

      {/* Level 1 */}
      <line x1="340" y1="182" x2="210" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="440" y1="182" x2="570" y2="142" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="390" y1="182" x2="390" y2="142" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />

      <rect x="92" y="98" width="210" height="44" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="197" y="117" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)" textAnchor="middle">
        Sigma_1^0 (RE): A_TM, HALT
      </text>
      <text x="197" y="133" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        exists y . R(x, y)
      </text>

      <rect x="478" y="98" width="210" height="44" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="583" y="117" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)" textAnchor="middle">
        Pi_1^0 (co-RE): E_TM, ALL_CFG
      </text>
      <text x="583" y="133" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        forall y . R(x, y)
      </text>

      {/* Intermediate degree */}
      <rect x="318" y="128" width="144" height="30" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="390" y="147" fontSize="10" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        Intermediate RE (0 &lt; d &lt; 0&apos;)
      </text>

      {/* Turing Jump 0' */}
      <line x1="197" y1="98" x2="340" y2="62" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="583" y1="98" x2="440" y2="62" stroke="var(--purple)" strokeWidth="1.8" />

      <rect x="242" y="18" width="296" height="46" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="390" y="37" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)" textAnchor="middle">
        0&apos; = Turing Jump (A_TM^0)  -&gt;  0&apos;&apos; (ALL_TM) -&gt; ...
      </text>
      <text x="390" y="54" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        Even with a HALT oracle, HALT^(0&apos;) = 0&apos;&apos; is strictly harder!
      </text>
    </svg>
  );
}

export const oraclesDegreesKolmogorovTopic: Topic = {
  id: 'oracles-degrees-kolmogorov',
  number: '6.2',
  title: 'Oracles, Turing Degrees, Kolmogorov Complexity & Chaitin’s Omega',
  summary:
    'Climb past the Halting Problem via oracle Turing Machines and Turing jumps; measure intrinsic information content with Kolmogorov complexity K(x); apply the incompressibility method; and confront Berry’s paradox and Chaitin’s halting probability Omega.',
  status: 'ready',
  sections: [
    {
      id: 'oracles-and-turing-degrees',
      number: '6.4',
      title: 'Oracle Turing Machines, Turing Jumps & Degrees',
      depth: 'mechanism',
      summary:
        'Giving a Turing Machine a magical black-box oracle for A_TM unlocks a whole hierarchy of strictly harder undecidable problems: 0 < 0\' < 0\'\' < ... — with rich intermediate degrees in between.',
      terms: ['Oracle TM', 'Turing Reducibility', 'Turing Jump', 'Turing Degree', 'Arithmetical Hierarchy'],
      slides: [
        {
          id: 'ch6-s4-diagram',
          title: 'What If You Had a Magic Halting-Problem Subroutine?',
          subtitle: 'Even with an oracle for A_TM, the exact same diagonal proof creates A_TM^(A_TM) — strictly harder!',
          visual: <ArithmeticalHierarchySvg />,
          notes: (
            <div className="study-notes">
              <p>
                An <strong>Oracle Turing Machine</strong> <MathFormula tex="M^A" /> is an ordinary TM equipped with a special query tape and oracle state: in <em>one single step</em>, it asks whether the query string <MathFormula tex="q" /> belongs to language <MathFormula tex="A" /> and immediately learns YES or NO.
              </p>
              <p>
                We say <MathFormula tex="B \le_T A" /> (<em>B is Turing-reducible to A</em>) if some oracle TM <MathFormula tex="M^A" /> decides <MathFormula tex="B" />. Grouping mutually reducible languages (<MathFormula tex="A \equiv_T B" />) gives the <strong>Turing degrees</strong>:
              </p>
              <ul>
                <li><strong><MathFormula tex="\mathbf{0}" /></strong>: all decidable languages.</li>
                <li><strong><MathFormula tex="\mathbf{0}'" /></strong> (the <em>Turing jump</em> of <MathFormula tex="\mathbf{0}" />): the degree of <MathFormula tex="A_{\text{TM}}" /> and <MathFormula tex="\text{HALT}_{\text{TM}}" />.</li>
                <li><strong><MathFormula tex="\mathbf{0}''" /></strong>: the jump of <MathFormula tex="\mathbf{0}'" /> — home to <MathFormula tex="\text{ALL}_{\text{TM}}" /> (&ldquo;does M accept every string?&rdquo; — which is <MathFormula tex="\Pi_2^0" />-complete!) and <MathFormula tex="EQ_{\text{TM}}" />.</li>
              </ul>
              <p>
                <strong>Post&apos;s Problem (1944)</strong> asked whether there is an RE degree strictly between <MathFormula tex="\mathbf{0}" /> and <MathFormula tex="\mathbf{0}'" />. In 1956–1957, Friedberg and Muchnik independently answered <strong>YES</strong> using the celebrated <em>priority method</em>!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'kolmogorov-complexity',
      number: '6.5',
      title: 'Kolmogorov Complexity K(x) & the Incompressibility Method',
      depth: 'mechanism',
      summary:
        'Kolmogorov complexity measures the length of the shortest program that outputs a string x — separating true algorithmic randomness from statistical coincidence and powering pigeonhole proofs.',
      terms: ['Kolmogorov Complexity', 'Invariance Theorem', 'Incompressible String', 'Descriptive Complexity'],
      slides: [
        {
          id: 'ch6-s5-primer',
          title: 'How Random Is a Single String? Measure Its Shortest Program',
          subtitle: 'Classical probability cannot tell if "101101" is random — algorithmic information theory can',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <MathFormula tex="K_U(x) = \min \big\{ |p| : U(p) = x \big\}" display />
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  Where <MathFormula tex="U" /> is a fixed Universal Turing Machine, <MathFormula tex="p" /> is a binary program description (halting with no extra input), and <MathFormula tex="|p|" /> is its length in bits.
                </div>
              </div>

              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                      Invariance Theorem (Language Independent!)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Switching from Python to Rust to a Universal TM changes <MathFormula tex="K(x)" /> by at most an <strong>additive constant <MathFormula tex="c" /></strong> (the size of an interpreter written in the other language!):
                      <MathFormula tex="|K_U(x) - K_V(x)| \le c_{U,V}" display />
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                      Counting Theorem (Almost All Are Random)
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Out of <MathFormula tex="2^n" /> binary strings of length <MathFormula tex="n" />, strictly fewer than <MathFormula tex="2^{n-c}" /> programs have length <MathFormula tex="< n - c" />. Therefore, at least fraction <strong><MathFormula tex="1 - 2^{-c}" /></strong> of all <MathFormula tex="n" />-bit strings satisfy <MathFormula tex="K(x) \ge n - c" />!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="No Lossless Compressor Can Beat K(x)">
                  If you run <code>gzip</code> or <code>zstd</code> on an incompressible string <MathFormula tex="x" /> (<MathFormula tex="K(x) \ge |x|" />), the compressed output <strong>must be at least as long as <MathFormula tex="x" /></strong> (minus at most constant header overhead) — because otherwise compressor+decompressor would yield a shorter program for <MathFormula tex="x" />!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the huge beauty of the <strong>Incompressibility Method</strong> (pioneered by Paul Vitányi and Ming Li): to prove a lower bound on a worst-case or average-case algorithm (like Shellsort, single-tape TM palindromes requiring <MathFormula tex="\Omega(n^2)" /> time, or prime-counting bounds), simply pick <strong>one</strong> incompressible string <MathFormula tex="x" /> with <MathFormula tex="K(x) \ge n" /> — if an algorithm could handle <MathFormula tex="x" /> too cheaply, you could reconstruct <MathFormula tex="x" /> from fewer than <MathFormula tex="n" /> bits, contradiction!
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s5-lab',
          title: 'Interactive Lab: Incompressibility Counting & Kleene Quine Builder',
          subtitle: 'Explore the pigeonhole bound for n-bit strings, compare pi vs. random strings, and inspect SELF = AB',
          visual: <KolmogorovQuineDiagonalLab />,
          notes: (
            <div className="study-notes">
              <p>
                Slide <strong>n</strong> and compression savings <strong>c</strong> in the first tab: even for modest <MathFormula tex="c = 6" />, over <strong>98.4%</strong> of all binary strings cannot be compressed by even 6 bits! Also click <em>First 100 bits of pi</em> — it looks random to a simple frequency test, yet has tiny <MathFormula tex="K(x)" /> because a short formula computes <MathFormula tex="\pi" />.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'uncomputability-and-omega',
      number: '6.6',
      title: "Uncomputability of K(x), Berry's Paradox & Chaitin's Omega",
      depth: 'sota',
      summary:
        'K(x) is upper-semicomputable yet uncomputable (via Berry’s Paradox / Recursion Theorem). Switching to prefix-free programs yields Chaitin’s Omega — a single real number encoding the Halting Problem with maximum algorithmic randomness.',
      terms: ["Berry's Paradox", 'Prefix-Free Complexity', 'Kraft Inequality', "Chaitin's Omega", 'Algorithmic Randomness'],
      slides: [
        {
          id: 'ch6-s6-berry',
          title: "Proof: K(x) Is Uncomputable (Berry's Paradox Made Formal)",
          subtitle: '"The smallest string not describable in under 100 bits" — described in under 100 bits!',
          visual: (
            <Derivation
              title="Uncomputability of K(x) via Kleene's Recursion Theorem"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Assume a decider computes K(x)',
                  tex: '\\text{Suppose TM } M_K \\text{ always halts and outputs } K(x) \\text{ for every string } x',
                  note: 'We know K(x) <= |x| + c always exists, so we only ask whether a program can find the EXACT minimum.',
                },
                {
                  label: 'Build self-referential searcher B',
                  tex: 'B(): \\text{ obtain } \\langle B \\rangle;\\; \\text{scan } x \\in \\Sigma^* \\text{ until } K(x) > |\\langle B \\rangle| + c_0,\\; \\text{then output } x',
                  note: 'Since K(x) grows unboundedly (only finitely many short programs exist!), B is GUARANTEED to find such an x and halt.',
                },
                {
                  label: 'Compute the description length of x via B',
                  tex: 'K(x) \\le |\\langle B \\rangle| + c_{\\text{interp}}',
                  note: 'Because B outputs x with zero input, <B> itself is a valid program for x!',
                },
                {
                  label: 'Contradiction!',
                  tex: '|\\langle B \\rangle| + c_0 < K(x) \\le |\\langle B \\rangle| + c_{\\text{interp}} \\quad (\\text{choose } c_0 > c_{\\text{interp}})',
                  note: 'Impossible! Hence K(x) is uncomputable. (In fact, you can only compute decreasing upper bounds — K(x) is upper-semicomputable!)',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the extra subtlety discovered by Gregory Chaitin: not only is <MathFormula tex="K(x)" /> uncomputable, any consistent formal system <MathFormula tex="F" /> can only prove statements of the form &ldquo;<MathFormula tex="K(x) > L_F" />&rdquo; up to a finite constant <MathFormula tex="L_F" /> depending on the size of <MathFormula tex="F" />&apos;s axioms! That gives an information-theoretic version of Gödel&apos;s Incompleteness Theorem.
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s6-omega',
          title: "Chaitin's Halting Probability Omega & Modern Connections",
          subtitle: 'Prefix-free programs satisfy Kraft’s inequality — turning the Halting Problem into a maximally random real number',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <MathFormula tex="\Omega = \sum_{p \in \mathcal{P}_{\text{pf}}\,:\, U(p) \text{ halts}} 2^{-|p|} \;\in\; (0, 1)" display />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  Because no valid program <MathFormula tex="p" /> is a prefix of another (like Huffman codes!), Kraft&apos;s inequality guarantees <MathFormula tex="\sum 2^{-|p|} \le 1" />, so <MathFormula tex="\Omega" /> converges to a well-defined probability that a random coin-flip program halts!
                </div>
              </div>

              <MetricChart
                title="Information Density Comparison (Bits of Independent Truth per Bit)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: "Chaitin's Omega (first n bits)", sublabel: 'Decides halting of ALL programs of length <= n!', value: 100, displayValue: 'n - O(1) bits (Incompressible)', tone: 'danger' },
                  { label: 'Truly random coin flips', sublabel: 'Martin-Löf random; zero computable pattern', value: 98, displayValue: '~n bits', tone: 'purple' },
                  { label: 'LZ / zstd on encrypted data', sublabel: 'Computationally pseudorandom (looks flat)', value: 95, displayValue: 'Appears ~n', tone: 'warn' },
                  { label: 'Digits of pi / e', sublabel: 'Statistically uniform, algorithmically tiny!', value: 8, displayValue: 'O(log n) bits', tone: 'ok' },
                ]}
              />

              <Callout kind="research" title="Connections to MDL, AI & Compression (2024–2026)">
                In practice, exact <MathFormula tex="K(x)" /> is uncomputable — so ML and compression approximate it via <strong>Minimum Description Length (MDL)</strong> and cross-entropy of autoregressive language models (Delétang et al., 2024: LLMs act as general-purpose lossless compressors whose bit-rate upper-bounds <MathFormula tex="K(x)" />).
              </Callout>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pause and appreciate the mind-bending punchline of <MathFormula tex="\Omega" />: knowing just the first <strong><MathFormula tex="n" /> binary digits of <MathFormula tex="\Omega" /></strong> lets you solve the Halting Problem for every single prefix-free program of length up to <MathFormula tex="n" />! (Just dovetail all programs until their summed weight <MathFormula tex="\sum 2^{-|p|}" /> exceeds the first <MathFormula tex="n" /> bits of <MathFormula tex="\Omega" /> — no remaining program of length <MathFormula tex="\le n" /> can ever halt!)
              </p>
              <p>
                That explains why the binary expansion of <MathFormula tex="\Omega" /> is <em>Martin-Löf random</em> — every single bit carries maximum irreducible mathematical information.
              </p>
            </div>
          ),
        },
        {
          id: 'ch6-s6-check',
          title: 'Final Check: Chaitin’s Omega & Prefix-Free Codes',
          visual: (
            <CheckQuestion
              prompt="Why must Chaitin's halting probability Omega be defined over a PREFIX-FREE Universal Turing Machine rather than an arbitrary encoding of Turing Machines?"
              options={[
                { id: 'a', label: 'So Kraft’s inequality guarantees the sum of 2^(-|p|) over all halting programs converges to at most 1.' },
                { id: 'b', label: 'Because prefix-free Turing Machines can decide the Halting Problem.' },
                { id: 'c', label: 'Because non-prefix-free machines cannot output binary digits.' },
                { id: 'd', label: 'So that Omega becomes a rational number.' },
              ]}
              correctId="a"
              explanation="If programs were not prefix-free, the sum of 2^(-|p|) across all valid strings of lengths 1, 2, 3, ... would diverge to infinity! Prefix-freeness lets us interpret feeding random coin flips into U as a valid probability measure, guaranteeing Omega ∈ (0, 1) by Kraft's inequality."
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Every real-world instruction set with self-delimiting opcodes (and every Huffman/arithmetic code in <code>infotheory</code>) relies on that exact prefix-free property!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
