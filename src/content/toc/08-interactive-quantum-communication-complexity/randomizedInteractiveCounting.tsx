import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, SequenceDiagram } from '@/primitives';

function RandomizedClassesSvg() {
  return (
    <svg
      viewBox="0 0 780 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Relationships among P, ZPP, RP, co-RP, BPP, NP, and Sigma_2^p intersect Pi_2^p"
    >
      {/* Outer Sigma2 intersect Pi2 */}
      <rect x="20" y="16" width="740" height="200" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="42" y="40" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
        Sigma_2^p ∩ Pi_2^p   (Sipser–Gács–Lautemann: BPP sits inside level 2 of PH!)
      </text>

      {/* BPP */}
      <rect x="52" y="54" width="510" height="146" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="72" y="76" fontSize="12" fontWeight="700" fill="var(--accent)">
        BPP (2-sided bounded error: ≥ 2/3 right, both YES &amp; NO)
      </text>

      {/* RP */}
      <ellipse cx="225" cy="136" rx="140" ry="52" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="150" y="130" fontSize="11.5" fontWeight="700" fill="var(--teal)" textAnchor="middle">
        RP (1-sided)
      </text>
      <text x="150" y="148" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        NO: 100% exact
      </text>
      <text x="150" y="162" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        ⊆ NP!
      </text>

      {/* co-RP */}
      <ellipse cx="385" cy="136" rx="140" ry="52" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" fillOpacity="0.6" />
      <text x="462" y="130" fontSize="11.5" fontWeight="700" fill="var(--purple)" textAnchor="middle">
        co-RP (1-sided)
      </text>
      <text x="462" y="148" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        YES: 100% exact
      </text>
      <text x="462" y="162" fontSize="9.5" fill="var(--text-muted)" textAnchor="middle">
        ⊆ co-NP!
      </text>

      {/* ZPP */}
      <rect x="234" y="102" width="142" height="68" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="305" y="122" fontSize="11" fontWeight="700" fill="var(--ok)" textAnchor="middle">
        ZPP = RP ∩ co-RP
      </text>
      <text x="305" y="138" fontSize="9" fill="var(--text-secondary)" textAnchor="middle">
        0% error (Las Vegas)
      </text>
      <rect x="272" y="144" width="66" height="20" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="305" y="158" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)" textAnchor="middle">
        P
      </text>

      {/* Right side note: Conjecture */}
      <rect x="580" y="68" width="160" height="118" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="660" y="95" fontSize="11.5" fontWeight="700" fill="var(--warn)" textAnchor="middle">
        Derandomization
      </text>
      <text x="660" y="114" fontSize="10" fill="var(--text-secondary)" textAnchor="middle">
        Widely conjectured:
      </text>
      <text x="660" y="136" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)" textAnchor="middle">
        P = ZPP = RP = BPP
      </text>
      <text x="660" y="158" fontSize="9.2" fill="var(--text-muted)" textAnchor="middle">
        (Impagliazzo–Wigderson
      </text>
      <text x="660" y="172" fontSize="9.2" fill="var(--text-muted)" textAnchor="middle">
        Hardness vs Randomness)
      </text>
    </svg>
  );
}

export const randomizedInteractiveCountingTopic: Topic = {
  id: 'randomized-interactive-counting',
  number: '8.1',
  title: 'Randomized Classes, Interactive Proofs (IP = PSPACE), PCP & #P',
  summary:
    'See how coin flips reshape complexity (BPP, RP, ZPP), watch the Sum-Check protocol verify exponentially large sums in polynomial time (IP = PSPACE), unpack the PCP Theorem’s 3-bit spot-checking, and connect counting (#P) to the entire Polynomial Hierarchy via Toda’s Theorem.',
  status: 'ready',
  sections: [
    {
      id: 'randomized-complexity',
      number: '8.1',
      title: 'Randomized Complexity: BPP, RP, co-RP & ZPP',
      depth: 'concept',
      summary:
        'Randomized algorithms trade tiny controlled failure probabilities (Monte Carlo) or random runtime (Las Vegas) for breathtaking speedups — yet strong circuit lower bounds would collapse BPP all the way to P.',
      terms: ['BPP', 'RP', 'co-RP', 'ZPP', 'Chernoff Bound', 'Derandomization'],
      slides: [
        {
          id: 'ch8-s1-classes',
          title: 'Four Ways to Use Coin Flips in Computation',
          subtitle: 'Monte Carlo (bounded error, fixed time) vs. Las Vegas (zero error, expected poly time)',
          visual: <RandomizedClassesSvg />,
          notes: (
            <div className="study-notes">
              <p>
                Keep the exact error profiles of the three randomized classes razor sharp:
              </p>
              <ul>
                <li><strong><MathFormula tex="\text{BPP}" /> (Bounded-Error Probabilistic Poly-Time):</strong> Correct with probability <MathFormula tex="\ge 2/3" /> on both YES and NO instances. Repeating <MathFormula tex="k" /> independent trials and taking the majority shrinks error exponentially to <MathFormula tex="2^{-\Omega(k)}" /> (by the Chernoff bound!).</li>
                <li><strong><MathFormula tex="\text{RP}" /> (Randomized Poly-Time):</strong> One-sided error! If <MathFormula tex="x \notin L" />, always rejects (error 0). If <MathFormula tex="x \in L" />, accepts with probability <MathFormula tex="\ge 1/2" />. (Example: Miller–Rabin compositeness check puts <code>COMPOSITES ∈ RP</code>, i.e., <code>PRIMES ∈ co-RP</code> — later proved to be in <code>P</code> by AKS 2002!)</li>
                <li><strong><MathFormula tex="\text{ZPP}" /> (Zero-Error Probabilistic Poly-Time):</strong> Always returns the exact right answer in <em>expected</em> polynomial time (Las Vegas, e.g. Randomized Quicksort). Runs an <MathFormula tex="\text{RP}" /> and a <MathFormula tex="\text{co-RP}" /> algorithm repeatedly until one yields a certain certificate!</li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'ip-pspace-sumcheck',
      number: '8.2',
      title: 'Arthur–Merlin & IP = PSPACE (The Sum-Check Protocol)',
      depth: 'internals',
      summary:
        'An all-powerful (untrusted!) prover Merlin can convince a polynomial-time randomized verifier Arthur of ANY PSPACE statement by arithmetizing Boolean logic into low-degree polynomials over a finite field.',
      terms: ['Arthur–Merlin', 'IP = PSPACE', 'Sum-Check Protocol', 'Schwartz–Zippel', 'Arithmetization'],
      slides: [
        {
          id: 'ch8-s2-primer',
          title: 'Interactive Proofs: Randomness + Conversation Beat NP!',
          subtitle: 'Graph Non-Isomorphism (AM) & Shamir’s IP = PSPACE (1992) shattered relativization',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                    NP = Static 1-Message Proof
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Merlin sends one witness <MathFormula tex="y" /> to deterministic Arthur (<MathFormula tex="\text{d}IP = \text{NP}" />). No coin flips, no back-and-forth.
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                    IP = Randomized Multi-Round Chat
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Arthur flips coins &amp; asks <MathFormula tex="\text{poly}(n)" /> challenges! <strong>Completeness ≥ 2/3</strong> (honest Merlin convinces). <strong>Soundness ≤ 1/3</strong> (even an omnipotent cheating Merlin fails!).
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ fontSize: '0.83rem' }}>
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Warm-Up: Proving Two Graphs G_1, G_2 Are NOT Isomorphic!
                  </div>
                  <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    No short static NP proof is known for Graph Non-Isomorphism. Yet Arthur simply picks a secret coin <MathFormula tex="b \in \{1, 2\}" />, randomly permutes the vertices of <MathFormula tex="G_b" /> to get <MathFormula tex="H" />, and asks Merlin: &ldquo;Which graph did I permute?&rdquo; If <MathFormula tex="G_1 \not\cong G_2" />, Merlin answers correctly 100%; if <MathFormula tex="G_1 \cong G_2" />, <MathFormula tex="H" /> hides <MathFormula tex="b" /> perfectly so Merlin can only guess 50%!
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Shamir's Theorem (1992): IP = PSPACE">
                  Adding interaction + randomness jumps all the way from <code>NP</code> to <strong><code>PSPACE</code></strong>! (Including chess-winning strategies and TQBF — problems believed wildly harder than NP!) Crucially, this proof uses <em>arithmetization</em> and does NOT relativize!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice that Goldwasser–Sipser (1986) also proved <strong>public coins (Arthur–Merlin, <code>AM</code>)</strong> are nearly as powerful as private coins (<code>IP</code>): Arthur can just announce his random challenges openly! That public-coin property is exactly what lets us remove interaction later using the <strong>Fiat–Shamir heuristic</strong> in modern ZK-STARKs.
              </p>
            </div>
          ),
        },
        {
          id: 'ch8-s2-sumcheck-seq',
          title: 'Worked Walkthrough: The Sum-Check Protocol Step-by-Step',
          subtitle: 'Verify a sum over 2^m Boolean inputs in just m tiny rounds over a finite field F_p',
          visual: (
            <SequenceDiagram
              title="Sum-Check on g(x_1, x_2) = 2x_1x_2 + 3x_1 + x_2 + 1 over F_11"
              actors={[
                { id: 'P', label: 'Prover (Merlin)', sublabel: 'Unbounded, untrusted' },
                { id: 'V', label: 'Verifier (Arthur)', sublabel: 'Poly-time + coins' },
              ]}
              steps={[
                {
                  from: 'P',
                  to: 'V',
                  label: 'Claim H = 3 (mod 11)',
                  detail: 'Prover claims sum_{x1,x2 in {0,1}} g(x1, x2) = 1 + 2 + 4 + 7 = 14 ≡ 3 (mod 11). (Checking directly takes 2^m evals!)',
                  cost: 'O(1) field elt',
                },
                {
                  from: 'P',
                  to: 'V',
                  label: 'Send s_1(X_1) = 8X_1 + 3',
                  detail: 'Merlin sums out x_2: s_1(X_1) = g(X_1, 0) + g(X_1, 1) = (3X_1+1)+(5X_1+2) = 8X_1+3.',
                  cost: 'deg + 1 coeffs',
                },
                {
                  from: 'V',
                  to: 'P',
                  label: 'Check s_1(0)+s_1(1)==3, send r_1=5',
                  detail: 's_1(0)+s_1(1) = 3 + 0 = 3 ✓! Now Arthur picks random r_1 = 5 ∈ F_11 and asks for s_2(X_2) = g(5, X_2).',
                  cost: '1 coin draw',
                  kind: 'return',
                },
                {
                  from: 'P',
                  to: 'V',
                  label: 'Send s_2(X_2) ≡ 5 (mod 11)',
                  detail: 'Exact mod 11: g(5, X_2) = 10X_2 + 15 + X_2 + 1 = 11X_2 + 16 ≡ 5 (mod 11). Check s_2(0)+s_2(1) = 5+5 = 10 vs s_1(5)=43≡10 ✓!',
                  cost: 'deg + 1 coeffs',
                },
                {
                  from: 'V',
                  to: 'P',
                  label: 'Pick r_2 = 2, evaluate g(5, 2) directly!',
                  detail: 'Arthur checks directly that s_2(2) == g(5, 2) = 20+15+2+1 = 38 ≡ 5 (mod 11) ✓! ACCEPT! A cheater fails with prob >= 1 - md/|F|!',
                  cost: '1 oracle eval',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                Pause and verify the arithmetic mod 11 yourself!
              </p>
              <ul>
                <li><MathFormula tex="g(x_1, x_2) = 2x_1x_2 + 3x_1 + x_2 + 1 \pmod{11}" />.</li>
                <li><MathFormula tex="g(5, X_2) = 10X_2 + 15 + X_2 + 1 = 11X_2 + 16 \equiv 5 \pmod{11}" />.</li>
                <li>Check <MathFormula tex="s_1(5) = 8(5) + 3 = 43 \equiv 10 \pmod{11}" />, and <MathFormula tex="s_2(0) + s_2(1) = 5 + 5 = 10 \pmod{11}" /> — exact match!</li>
              </ul>
              <p>
                <strong>Soundness by Schwartz–Zippel:</strong> If Merlin lies about <MathFormula tex="s_1(X_1)" />, then <MathFormula tex="s_1" /> differs from the true polynomial <MathFormula tex="g_1" />. Two distinct degree-<MathFormula tex="d" /> univariate polynomials intersect at <strong>at most <MathFormula tex="d" /> points</strong> in <MathFormula tex="\mathbb{F}_p" />! So with probability <MathFormula tex="\ge 1 - d/p" />, Arthur&apos;s random <MathFormula tex="r_1" /> forces Merlin to keep lying into Round 2 — until the final direct evaluation catches him red-handed!
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'pcp-and-toda',
      number: '8.3',
      title: 'The PCP Theorem, #P & Toda’s Theorem',
      depth: 'sota',
      summary:
        'Reading just O(1) random bits of an encoded NP proof detects any flaw (PCP Theorem) — unlocking optimal hardness of approximation. Meanwhile, counting solutions (#P) is so monstrously strong that P^(#P) contains ALL of PH (Toda’s Theorem).',
      terms: ['PCP Theorem', 'MAX-3SAT 7/8', '#P', 'Valiant Permanent', "Toda's Theorem"],
      slides: [
        {
          id: 'ch8-s3-pcp-toda',
          title: 'Two Crown Jewels of Modern Complexity Theory',
          subtitle: 'Spot-checking proofs in O(1) queries (PCP) & counting witnesses (#P swallowing all of PH)',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.8rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  The PCP Theorem (AS, ALMSS 1992)
                </div>
                <MathFormula tex="\mathsf{NP} = \mathsf{PCP}\big(O(\log n),\, O(1)\big)" display />
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Every NP witness can be re-encoded into a poly-size proof where a verifier flips <strong><MathFormula tex="O(\log n)" /> coins</strong> and reads just <strong>3 bits</strong> (O(1)!) to reject any invalid proof with probability ≥ 1/2!
                  <br /><br />
                  <strong>Shocking corollary (Håstad 1997):</strong> Unless <MathFormula tex="\text{P}=\text{NP}" />, no poly-time algorithm can approximate <code>MAX-3SAT</code> better than <strong>7/8 = 87.5%</strong> — the exact score of pure random guessing!
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  #P, Valiant &amp; Toda&apos;s Theorem (1991)
                </div>
                <MathFormula tex="\mathsf{PH} \subseteq \mathsf{P}^{\#\mathsf{P}}" display />
                <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong><code>#P</code></strong> asks <em>how many</em> accepting witnesses exist (e.g., <code>#SAT</code>). Shockingly, Leslie Valiant proved computing the <strong>Permanent</strong> of a 0–1 matrix is <code>#P</code>-complete (even though the Determinant is in <code>P</code>!).
                  <br /><br />
                  <strong>Toda&apos;s Theorem:</strong> One single oracle call to counting (<code>#SAT</code>) collapses <strong>every level of the entire Polynomial Hierarchy</strong> into deterministic polynomial time!
                </div>
              </div>
            </div>
          ),
          notes: (
            <div className="study-notes">
              <p>
                Notice the staggering contrast between <strong>Determinant</strong> (alternating signs <MathFormula tex="\text{sgn}(\sigma)" /> allow Gaussian elimination in <MathFormula tex="O(n^3)" />) and <strong>Permanent</strong> (all <MathFormula tex="+" /> signs — <code>#P</code>-complete!). That exact sign-cancellation miracle reappears in quantum amplitude interference on the very next slide.
              </p>
              <p>
                And don&apos;t confuse the two acronyms named PCP in this book: Chapter 5&apos;s <code>PCP</code> is <em>Post&apos;s Correspondence Problem</em> (undecidable dominoes), while Chapter 8&apos;s <code>PCP</code> is <em>Probabilistically Checkable Proofs</em> (3-bit verification!).
              </p>
            </div>
          ),
        },
        {
          id: 'ch8-s3-check',
          title: 'Quick Check: Sum-Check Soundness & PCP',
          visual: (
            <CheckQuestion
              prompt="In the Sum-Check protocol over a finite field F_p, if the polynomial g has individual degree at most d in each of its m variables, what upper bounds the probability that a cheating prover fools the verifier across the m rounds?"
              options={[
                { id: 'a', label: 'At most 2^(-p), independent of d and m.' },
                { id: 'b', label: 'At most 1/2 regardless of field size.' },
                { id: 'c', label: 'Exactly zero because polynomials cannot collide.' },
                { id: 'd', label: 'At most (m * d) / |F_p| by the union bound and the root bound for degree-d univariate polynomials.' },
              ]}
              correctId="d"
              explanation="In each of the m rounds, a cheating univariate polynomial of degree at most d differs from the true polynomial, so it can match at most d out of |F_p| random field challenges. By the union bound over all m rounds, the total cheating probability is at most (m * d) / |F_p| — which becomes tiny as soon as |F_p| >> m * d!"
            />
          ),
          notes: (
            <div className="study-notes">
              <p>
                That exact formula <MathFormula tex="m \cdot d / |\mathbb{F}|" /> is tuned every day by ZK-STARK engineers picking 64-bit Goldilocks/BabyBear fields vs. 128-bit security parameters!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
