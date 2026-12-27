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

const MARKING_CODE = `def randomized_marking(requests, k):
    cache = set()       # current k pages in RAM
    marked = set()      # accessed in current phase
    misses = 0
    for page in requests:
        if page in cache:
            marked.add(page)
            continue
        misses += 1
        if len(cache) < k:
            cache.add(page)
            marked.add(page)
            continue
        if len(marked) == k:
            marked.clear()  # end of phase: unmark all
        unmarked = list(cache - marked)
        evict = random.choice(unmarked)
        cache.remove(evict)
        cache.add(page)
        marked.add(page)
    return misses`;

function OnlineVsOfflineSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between irrevocable online decision-making at time t versus clairvoyant offline OPT seeing the full future request sequence"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="204"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Zero Future Visibility: Irrevocable Online Step t vs. Clairvoyant Offline OPT
      </text>

      {/* Left box: Online */}
      <rect x="24" y="46" width="388" height="150" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="40" y="68" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Online Algorithm ALG (Prefix sigma_1..t Only)
      </text>
      <rect x="40" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="218" y="97" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Sees: [r_1, r_2, ..., r_t]  |  Hidden: [r_t+1 ... r_n]
      </text>
      <text x="40" y="126" fontSize="10" fill="var(--text-secondary)">
        Must commit irrevocably now (buy vs. rent, evict page, route job).
      </text>
      <text x="40" y="145" fontSize="10" fill="var(--text-secondary)">
        Example (Ski Rental $1/d vs $10): Buying on Day 1 fails if T=1 (10x);
      </text>
      <text x="40" y="164" fontSize="10" fill="var(--text-secondary)">
        waiting forever fails if T=100 (10x). Only balanced stopping survives!
      </text>
      <text x="40" y="184" fontSize="8.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Regret compared post-hoc against best hindsight trajectory OPT
      </text>

      {/* Right box: Offline OPT */}
      <rect x="428" y="46" width="388" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="444" y="68" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Clairvoyant Offline OPT (Full Sequence Benchmark)
      </text>
      <rect x="444" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="622" y="97" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Full Input: [r_1, r_2, ..., r_t, r_t+1, ..., r_n]
      </text>
      <text x="444" y="126" fontSize="10" fill="var(--text-secondary)">
        Knows exact season length T (buys Day 1 iff T &gt;= B) and exact next
      </text>
      <text x="444" y="145" fontSize="10" fill="var(--text-secondary)">
        page arrival (Belady MIN evicts furthest-in-future cache entry).
      </text>
      <text x="444" y="164" fontSize="10" fill="var(--text-secondary)">
        Notice: Competitive ratio measures information deficit, NOT P vs. NP!
      </text>
      <text x="444" y="184" fontSize="8.8" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Competitive Ratio rho = sup_sigma ALG(sigma) / OPT(sigma)
      </text>
    </svg>
  );
}

function AdversaryHierarchySvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchy of online adversaries: Oblivious, Adaptive-Online, and Adaptive-Offline with competitive power relationships"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="202"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Three Adversaries: Who Sees ALG&apos;s Random Coins and When?
      </text>

      {/* Card 1 */}
      <rect x="24" y="46" width="252" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="40" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Oblivious Adversary
      </text>
      <rect x="38" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="150" y="94" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fixes sigma BEFORE coins are tossed
      </text>
      <text x="40" y="120" fontSize="9.5" fill="var(--text-secondary)">
        Knows ALG&apos;s code &amp; distribution,
      </text>
      <text x="40" y="137" fontSize="9.5" fill="var(--text-secondary)">
        but zero runtime feedback.
      </text>
      <text x="40" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Paging: 2 H_k = O(log k)
      </text>
      <text x="40" y="176" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ski: e/(e-1) ~ 1.582
      </text>

      {/* Card 2 */}
      <rect x="294" y="46" width="252" height="150" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="310" y="68" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Adaptive-Online Adversary
      </text>
      <rect x="308" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="420" y="94" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Sees ALG_1..t; must serve online too
      </text>
      <text x="310" y="120" fontSize="9.5" fill="var(--text-secondary)">
        Picks sigma_{'{t+1}'} after observing
      </text>
      <text x="310" y="137" fontSize="9.5" fill="var(--text-secondary)">
        ALG&apos;s move; ADV also pays online.
      </text>
      <text x="310" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        Paging: collapses to &gt;= k!
      </text>
      <text x="310" y="176" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--warn)">
        c_det &lt;= c_adaptOn * c_adaptOff
      </text>

      {/* Card 3 */}
      <rect x="564" y="46" width="252" height="150" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="580" y="68" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Adaptive-Offline Adversary
      </text>
      <rect x="578" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="690" y="94" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Sees ALG_1..t AND computes OPT offline
      </text>
      <text x="580" y="120" fontSize="9.5" fill="var(--text-secondary)">
        Adapts requests to random flips,
      </text>
      <text x="580" y="137" fontSize="9.5" fill="var(--text-secondary)">
        then picks best offline hindsight.
      </text>
      <text x="580" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Randomization gives ZERO gain!
      </text>
      <text x="580" y="176" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        Optimal c_adaptOff = c_det
      </text>
    </svg>
  );
}

export const onlineModelsAndClassicProblemsTopic: Topic = {
  id: 'online-models-and-classic-problems',
  number: '10.1',
  title: 'Online Models, Adversaries & Classical Competitive Problems',
  summary:
    'Irrevocable decision-making under zero future visibility, competitive ratio bounds, Oblivious vs. Adaptive-Online vs. Adaptive-Offline adversaries, Yao’s Minimax Principle, Ski Rental (2 vs. e/(e−1)), Online Paging (k vs. 2H_k), and Graham List Scheduling (2 − 1/m).',
  status: 'ready',
  sections: [
    {
      id: 'competitive-ratio-adversaries-yao',
      number: '10.1.1',
      title: 'Irrevocable Decisions, Competitive Ratio & Adversary Models',
      depth: 'concept',
      summary:
        'Why online algorithms face an information barrier rather than computational hardness, formal strict vs. asymptotic competitive ratio ρ, the three adversary models, and Yao’s Minimax Principle.',
      prerequisites: [
        'Chapter 2 (algo-01-amortized: Potential method Φ and amortized bounds)',
        'Chapter 9 (algo-08-randomized: Expectation, probability distributions, and randomized bounds)',
      ],
      terms: [
        'Competitive Ratio (ρ)',
        'Oblivious Adversary',
        'Adaptive-Online Adversary',
        'Adaptive-Offline Adversary',
        'Yao’s Minimax Principle',
      ],
      slides: [
        {
          id: 'irrevocable-online-decisions',
          title: 'Irrevocable Decisions Under Zero Future Visibility',
          subtitle:
            'From hindsight-free Rent-or-Buy and Cache Eviction to Competitive Ratio ρ against Clairvoyant OPT',
          tag: 'Concept · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'An online algorithm commits irrevocably to step t using only prefix σ₁..σ_t; competitive analysis bounds its worst-case cost ratio against a clairvoyant offline optimum OPT(σ) without probabilistic traffic assumptions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <OnlineVsOfflineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Worked Example: Rent-or-Buy ($1/day vs. $10 Buy)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Suppose renting skis costs <MathFormula tex="r = \$1/\text{day}" /> and buying costs{' '}
                      <MathFormula tex="B = \$10" />. Buying on Day 1 pays <MathFormula tex="\$10" /> if a storm ends
                      skiing after Day 1 (<MathFormula tex="10\times" /> worse than{' '}
                      <MathFormula tex="\mathrm{OPT} = \$1" />!). Never buying pays <MathFormula tex="\$100" /> over a
                      100-day winter (<MathFormula tex="10\times" /> worse than <MathFormula tex="\mathrm{OPT} = \$10" />
                      ). Buying on Day 10 caps worst-case loss at <MathFormula tex="\$19/\$10 = 1.90 \le 2" />!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Worked Example: 2-Slot Cache Paging Over {`{A, B, C}`}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      With cache size <MathFormula tex="k = 2" /> and sequence{' '}
                      <code>(A, B, C, A, B, C)</code>, Least-Recently-Used (LRU) starts{' '}
                      <code>[A, B]</code>, evicts <code>A</code> on <code>C</code>, then immediately misses on{' '}
                      <code>A</code>—suffering <strong>6 misses</strong>. Clairvoyant <strong>Belady MIN</strong>{' '}
                      evicts <code>B</code> on <code>C</code> (furthest next use), suffering only{' '}
                      <strong>4 misses</strong> (2 warm-up + 2)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Unlike NP-hardness (where the input is completely known upfront and computation time is the bottleneck),
                an <strong>online algorithm</strong> can even have unlimited CPU time at each step and still be strictly
                bounded away from <MathFormula tex="\mathrm{OPT}" /> solely because future requests{' '}
                <MathFormula tex="\sigma_{t+1}, \dots, \sigma_n" /> are unknown.
              </p>
              <Callout kind="invariant" title="Strict vs. Asymptotic Competitive Ratio">
                A deterministic algorithm <MathFormula tex="\mathrm{ALG}" /> is{' '}
                <strong>strictly <MathFormula tex="\rho" />-competitive</strong> for minimization if{' '}
                <MathFormula tex="\mathrm{ALG}(\sigma) \le \rho \cdot \mathrm{OPT}(\sigma)" /> for every input{' '}
                <MathFormula tex="\sigma" />, and <strong>asymptotically <MathFormula tex="\rho" />-competitive</strong>{' '}
                if <MathFormula tex="\mathrm{ALG}(\sigma) \le \rho \cdot \mathrm{OPT}(\sigma) + \alpha" /> for some
                constant <MathFormula tex="\alpha" /> independent of <MathFormula tex="|\sigma|" /> (absorbing initial
                cold-cache fills).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Online Computation and Competitive Analysis',
              authors: 'Borodin, A., & El-Yaniv, R.',
              venue: 'Cambridge University Press',
              year: 1998,
            },
          ],
        },
        {
          id: 'adversary-models-and-yao-minimax',
          title: 'Oblivious vs. Adaptive Adversaries & Yao’s Minimax Principle',
          subtitle:
            'How much randomness helps depends strictly on what the adversary sees—and Yao’s Principle turns distributional deterministic bounds into randomized lower bounds',
          tag: 'Theory · Stage 2 Formalism',
          fragments: 2,
          takeaway:
            'Randomization beats deterministic lower bounds ONLY when the adversary is Oblivious (or partially limited Adaptive-Online); Yao’s Minimax proves randomized lower bounds by crafting one hard input distribution for deterministic algorithms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <AdversaryHierarchySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Yao’s Minimax Principle (Oblivious Randomized Lower Bounds)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Randomized algorithm as distribution p over deterministic rules',
                        tex: '\\mathrm{ALG}_p \\sim \\text{dist. over } \\mathcal{A}_{\\text{det}}',
                        note: 'By Von Neumann’s zero-sum game minimax theorem, mixing deterministic strategies equals an adversary mixing inputs.',
                      },
                      {
                        label: 'Yao’s Inequality (Minimax Bound)',
                        tex: '\\min_{p} \\max_{\\sigma} \\mathbb{E}_{A \\sim p}\\!\\left[\\frac{\\mathrm{cost}(A, \\sigma)}{\\mathrm{OPT}(\\sigma)}\\right] \\ge \\max_{D} \\min_{A \\in \\mathcal{A}_{\\text{det}}} \\mathbb{E}_{\\sigma \\sim D}\\!\\left[\\frac{\\mathrm{cost}(A, \\sigma)}{\\mathrm{OPT}(\\sigma)}\\right]',
                        note: 'To lower-bound EVERY randomized algorithm against an oblivious adversary, exhibit ONE input distribution D that makes every deterministic algorithm pay >= rho.',
                      },
                      {
                        label: 'Example: Yao Lower Bound for Paging (H_k)',
                        tex: 'D = \\text{i.i.d. uniform } \\sigma_t \\in \\{1, \\dots, k+1\\} \\implies \\mathbb{E}[\\text{fault}] = \\frac{1}{k+1}',
                        note: 'While every deterministic cache misses w.p. 1/(k+1) per step, Belady MIN lasts Theta(k log k) steps between offline faults (coupon collector), proving rho_rand >= H_k.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Ben-David et al. (1994) Adversary Bridge
                    </div>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Let <MathFormula tex="c_{\mathrm{det}}" />, <MathFormula tex="c_{\mathrm{ao}}" />, and{' '}
                      <MathFormula tex="c_{\mathrm{af}}" /> be the best competitive ratios against deterministic,
                      Adaptive-Online, and Adaptive-Offline adversaries:
                    </p>
                    <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      1. <strong>Adaptive-Offline</strong> eliminates randomness:{' '}
                      <MathFormula tex="c_{\mathrm{af}} = c_{\mathrm{det}}" /> (adversary simulates all future paths and
                      forces deterministic worst case).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      2. <strong>Quadratic cap:</strong>{' '}
                      <MathFormula tex="c_{\mathrm{det}} \le c_{\mathrm{ao}} \cdot c_{\mathrm{af}}" />, so if an
                      algorithm is <MathFormula tex="c" />-competitive against Adaptive-Online and <MathFormula tex="d" />
                      -competitive against Adaptive-Offline, a deterministic <MathFormula tex="(c \cdot d)" /> algorithm
                      exists!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Oblivious Adversary</strong> models real production workloads well for non-malicious
                clients (e.g., request traces generated independently of internal server RNG seeds), whereas{' '}
                <strong>Adaptive-Online</strong> models strategic users or attackers who observe cache hit/miss timing
                side channels and adapt their next query!
              </p>
              <Callout kind="pitfall" title="Yao’s Ratio vs. Expectation of Ratio">
                Be careful when applying Yao’s Minimax to ratios: <MathFormula tex="\mathbb{E}[\mathrm{ALG}/\mathrm{OPT}]" />{' '}
                equals the game value directly, whereas <MathFormula tex="\mathbb{E}[\mathrm{ALG}] / \mathbb{E}[\mathrm{OPT}]" />{' '}
                requires checking that <MathFormula tex="\mathrm{OPT}(\sigma)" /> grows linearly or stays bounded across
                the support of <MathFormula tex="D" />.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Probabilistic computations: Toward a unified measure of complexity',
              authors: 'Yao, A. C.-C.',
              venue: 'Proceedings of the 18th IEEE Symposium on Foundations of Computer Science (FOCS), pp. 222–227',
              year: 1977,
            },
            {
              label: 'On the power of randomization in on-line algorithms',
              authors: 'Ben-David, S., Borodin, A., Karp, R., Tardos, G., & Wigderson, A.',
              venue: 'Algorithmica, 11(1):2–14',
              year: 1994,
            },
          ],
        },
        {
          id: 'check-adversaries-and-yao',
          title: 'Diagnostic Check: Adversary Strength & Yao’s Minimax',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.1.1',
          fragments: 0,
          takeaway:
            'To lower-bound every randomized online algorithm against an oblivious adversary, construct one probability distribution D over inputs such that no deterministic online algorithm achieves expected ratio better than ρ.',
          visual: (
            <CheckQuestion
              scenario="An engineer claims that because Randomized Marking uses an unbiased uniform RNG to pick which unmarked page to evict, it maintains its O(log k) competitive ratio even against a timing-attack client that observes each cache miss latency and immediately requests whichever page was just evicted."
              prompt="Which adversary model describes that client, and what happens to the competitive guarantee?"
              options={[
                {
                  id: 'a',
                  label: 'Oblivious Adversary — Marking stays 2 H_k regardless of timing feedback',
                  detail: 'An oblivious adversary must fix the entire sequence before execution starts.',
                },
                {
                  id: 'b',
                  label: 'Adaptive-Offline Adversary — Marking drops to e/(e−1)',
                  detail: 'Ski Rental’s e/(e−1) constant does not apply to k-slot paging.',
                },
                {
                  id: 'c',
                  label: 'Adaptive-Online Adversary — seeing step-t evictions lets the client collapse randomized paging back to >= k',
                  detail: 'Randomization against an Adaptive-Online adversary gives no logarithmic paging speedup.',
                },
                {
                  id: 'd',
                  label: 'Yao’s Minimax Adversary — deterministic LRU improves from k to H_k',
                  detail: 'Yao’s Principle proves lower bounds; it never improves deterministic worst-case algorithms.',
                },
              ]}
              correctId="c"
              explanation="Because the client inspects the algorithm's randomized eviction decision at step t before selecting request t+1, it is an Adaptive-Online Adversary. Over k+1 pages, always requesting the page just evicted forces a miss on every step while an online/offline optimal cache faults at most once per k steps, collapsing the competitive ratio back to >= k."
            />
          ),
          notes: (
            <p>
              Keep the three-tier ordering clear: <MathFormula tex="\text{Oblivious} \le \text{Adaptive-Online} \le \text{Adaptive-Offline}" />,
              where randomization shines strictly against Oblivious adversaries.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ski-rental-paging-list-scheduling',
      number: '10.1.2',
      title: 'Ski Rental, Online Paging & Graham List Scheduling',
      depth: 'mechanism',
      summary:
        'Canonical online algorithms and tight proofs: Deterministic vs. Karlin randomized Ski Rental (2 vs. e/(e−1)), Deterministic LRU/FIFO vs. Randomized Marking Paging (k vs. 2H_k), and Graham’s (2 − 1/m) List Scheduling.',
      prerequisites: ['Section 10.1.1 (Competitive ratio, Oblivious adversary, and Yao Minimax)'],
      terms: [
        'Ski Rental',
        'Karlin Randomized Distribution',
        'Randomized Marking (2H_k)',
        'Belady MIN',
        'Graham List Scheduling',
      ],
      slides: [
        {
          id: 'ski-rental-det-vs-rand',
          title: 'Ski Rental: Deterministic 2-Comp vs. Karlin Randomized e/(e−1)',
          subtitle:
            'How breaking symmetry across unknown season length T drops the tight competitive ratio from 2 to e/(e−1) ≈ 1.582',
          tag: 'Mechanism · Rent-or-Buy',
          fragments: 2,
          takeaway:
            'Deterministic Ski Rental buys on day B for ratio 2 − 1/B ≤ 2; Karlin et al. randomize the buy threshold via p(x) ∝ e^{x/B}, equalizing expected competitive ratio across every T to e/(e−1) ≈ 1.582.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Worked Trace: Ski Rental (Rent = $1/day, Buy = $10) Across Season Lengths T"
                columns={['Policy', 'Rule / Cost', 'Ratio vs. OPT(T)']}
                steps={[
                  {
                    label: 'T = 1 (Early End)',
                    status: 'ok',
                    summary: 'Season ends after Day 1 (OPT = $1). Deterministic Wait-to-10 pays $1 (ratio 1.00); Buy-Day-1 pays $10 (10.0x!).',
                    state: {
                      Det_Buy_10: '$1 rent -> 1.00x OPT',
                      Buy_Day_1: '$10 buy -> 10.0x OPT',
                      Karlin_Rand: 'E[cost] = $1.58 -> 1.58x',
                    },
                  },
                  {
                    label: 'T = 10 (Break-Even)',
                    status: 'fault',
                    summary: 'Worst-case for Det-Buy-10: rents Days 1..9 ($9) + buys Day 10 ($10) = $19 while OPT = $10 (ratio 1.90).',
                    state: {
                      Det_Buy_10: '$9 + $10 = $19 (1.90x)',
                      Buy_Day_1: '$10 buy (1.00x)',
                      Karlin_Rand: 'E[cost] = $15.82 (1.58x)',
                    },
                  },
                  {
                    label: 'T = 50 (Long Winter)',
                    status: 'ok',
                    summary: 'Buying at <= B protects long horizons: Det-Buy-10 stays $19 (1.90x) while Always-Rent explodes to $50 (5.00x)!',
                    state: {
                      Det_Buy_10: '$19 total (1.90x)',
                      Always_Rent: '$50 rent (5.00x)',
                      Karlin_Rand: 'E[cost] <= $15.82 (1.58x)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Continuous Karlin Randomized Bound: Why e/(e−1)?"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Choose continuous buy-time density p(x) on [0, B]',
                        tex: 'p(x) = \\frac{e^{x/B}}{B(e - 1)}, \\quad \\int_0^B p(x)\\,dx = 1',
                        note: 'Probability mass grows exponentially toward B so later stopping costs are balanced.',
                      },
                      {
                        label: 'Expected cost when season ends at T <= B (OPT = T)',
                        tex: '\\mathbb{E}[C(T)] = \\int_0^T (x + B)p(x)\\,dx + \\int_T^B T\\,p(x)\\,dx = \\frac{e}{e - 1} \\cdot T',
                        note: 'Differentiating with respect to T confirms the constant slope e/(e−1) across the entire interval [0, B]!',
                      },
                      {
                        label: 'For T > B (OPT = B), algorithm already bought by time B',
                        tex: '\\mathbb{E}[C(T)] = \\mathbb{E}[C(B)] = \\frac{e}{e - 1} \\cdot B \\approx 1.58198 \\cdot \\mathrm{OPT}',
                        note: 'By Yao’s Minimax on an exponential season-length distribution, no randomized algorithm beats e/(e−1).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why Buy-Day <MathFormula tex="k = B" /> Is Deterministically Optimal
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Any deterministic policy is uniquely specified by the day <MathFormula tex="k" /> it buys. If{' '}
                      <MathFormula tex="k < B" />, the adversary picks <MathFormula tex="T = k" /> giving ratio{' '}
                      <MathFormula tex="(k - 1 + B)/k \ge 2 - 1/B" /> (strictly worse). If <MathFormula tex="k > B" />,
                      the adversary picks <MathFormula tex="T = B" /> (or <MathFormula tex="k" />) giving ratio{' '}
                      <MathFormula tex="\ge 2" />. Thus <MathFormula tex="k = B" /> uniquely minimizes the deterministic
                      competitive ratio at <MathFormula tex="2 - 1/B" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Ski Rental is the &ldquo;Hello World&rdquo; of online optimization because it cleanly isolates the
              exploration-vs.-commitment trade-off—and reappears verbatim in TCP delayed-ACK timers, spin-vs.-block
              mutexes, and cloud reserved-vs.-spot provisioning.
            </p>
          ),
          references: [
            {
              label: 'Competitive randomized algorithms for nonuniform problems',
              authors: 'Karlin, A. R., Manasse, M. S., McGeoch, L. A., & Owicki, S.',
              venue: 'Algorithmica, 11(6):542–571',
              year: 1994,
            },
          ],
        },
        {
          id: 'online-paging-lru-vs-marking',
          title: 'Online Paging: Deterministic k Lower Bound vs. Randomized Marking (2 H_k)',
          subtitle:
            'Why LRU and FIFO hit an inescapable k-competitive wall—and how randomized phase marking shrinks that wall to O(log k)',
          tag: 'Mechanism · Cache Eviction',
          fragments: 0,
          takeaway:
            'Every deterministic paging algorithm has competitive ratio >= k (matched by LRU/FIFO); Fiat et al. Randomized Marking drops the oblivious expected ratio exponentially to <= 2 H_k = O(log k).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <CodeWalkthrough
                title="Fiat et al. (1991) Randomized Marking Algorithm"
                filename="randomized_marking.py"
                language="python"
                code={MARKING_CODE}
                steps={[
                  {
                    title: 'Cache hits mark the page for the current phase',
                    lines: [5, 6, 7, 8],
                    explanation: 'Marked pages are protected from eviction until k distinct pages fill the phase.',
                    tag: 'HIT + MARK',
                  },
                  {
                    title: 'Reset phase only after all k pages are marked',
                    lines: [14, 15],
                    explanation: 'Every phase contains exactly k distinct pages; unmarked pages are stale from the prior phase.',
                    tag: 'PHASE RESET',
                  },
                  {
                    title: 'Evict uniformly at random among unmarked pages',
                    lines: [16, 17, 18, 19, 20],
                    explanation: 'An oblivious adversary cannot predict which unmarked slot was evicted, bounding expected stale misses by H_k.',
                    tag: 'RANDOM EVICT',
                  },
                ]}
              />
              <MetricChart
                title="Paging Competitive Ratio vs. Cache Capacity k (Oblivious Adversary)"
                defaultScale="log"
                items={[
                  {
                    label: 'Deterministic LRU / FIFO (k = 64)',
                    sublabel: 'Tight worst-case deterministic bound ρ = k',
                    value: 64,
                    displayValue: '64.0×',
                    tone: 'danger',
                  },
                  {
                    label: 'Randomized Marking (k = 64, 2 H_64)',
                    sublabel: 'Harmonic phase bound: 2 · (ln 64 + γ) ≈ 9.48×',
                    value: 9.48,
                    displayValue: '9.48×',
                    tone: 'accent',
                  },
                  {
                    label: 'Optimal Randomized Partition (k = 64, H_64)',
                    sublabel: 'McGeoch–Sleator / Achlioptas–Chrobak–Noga tight bound',
                    value: 4.74,
                    displayValue: '4.74×',
                    tone: 'ok',
                  },
                  {
                    label: 'Deterministic LRU at k = 1024',
                    sublabel: 'Linear explosion vs. Randomized Marking 2 H_1024 ≈ 15.0×',
                    value: 1024,
                    displayValue: '1024× vs 15.0×',
                    tone: 'warn',
                  },
                ]}
                footnote="Note: LRU and FIFO are optimal among deterministic algorithms (exact k-competitive), whereas LFU and LIFO are NOT competitive at all (unbounded ratio)!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                How does the Marking proof work in 3 lines? Partition the sequence into phases of <MathFormula tex="k" />{' '}
                distinct pages. Call a page in phase <MathFormula tex="i" /> <strong>clean</strong> if it was NOT in
                phase <MathFormula tex="i-1" />, and let <MathFormula tex="c_i" /> be the number of clean pages in phase{' '}
                <MathFormula tex="i" />. First, across two consecutive phases <MathFormula tex="i-1, i" />, there are{' '}
                <MathFormula tex="k + c_i" /> distinct pages requested, so <MathFormula tex="\mathrm{OPT}" /> must fault
                at least <MathFormula tex="c_i" /> times across the pair (<MathFormula tex="\ge c_i / 2" /> amortized
                per phase). Second, in phase <MathFormula tex="i" />, each of the <MathFormula tex="c_i" /> clean pages
                causes 1 miss and evicts an unmarked slot; by the time <MathFormula tex="j" /> distinct stale pages have
                been requested, only <MathFormula tex="c_i" /> out of <MathFormula tex="k - j" /> stale slots have been
                evicted, so each stale page misses with probability <MathFormula tex="\le c_i / (k - j)" />—summing to{' '}
                <MathFormula tex="\le c_i H_k \le 2 H_k \cdot \mathrm{OPT}_i" />!
              </p>
              <Callout kind="pitfall" title="LFU Is Not Competitive!">
                Least-Frequently-Used (LFU) can build up a high hit count on old warm-up pages and refuse to evict them
                when the working set shifts—giving an <strong>unbounded</strong> competitive ratio! Always add aging or
                frequency decay (as in TinyLFU) before deploying frequency counters.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Competitive paging algorithms',
              authors: 'Fiat, A., Karp, R. M., Luby, M., McGeoch, L. A., Sleator, D. D., & Young, N. E.',
              venue: 'Journal of Algorithms, 12(4):685–699',
              year: 1991,
            },
          ],
        },
        {
          id: 'graham-list-scheduling',
          title: 'Graham List Scheduling: Tight (2 − 1/m) Makespan Bound',
          subtitle:
            'Assigning irrevocable jobs greedily to the least-loaded of m identical machines without knowing future job durations',
          tag: 'Mechanism · Online Scheduling',
          fragments: 2,
          takeaway:
            'Greedy List Scheduling achieves makespan C_max <= (2 − 1/m)·OPT in O(log m) per job by bounding the start time of the last-finishing job against average machine load.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <StateTrace
                title="Tight Worst-Case Trace: m = 3 Machines, 6 unit-1 Jobs + 1 big Job of length 3 (OPT = 3)"
                columns={['Arriving Job', 'Machine Loads [M1, M2, M3]', 'Ratio vs. OPT=3']}
                steps={[
                  {
                    label: 'Jobs 1..6 (len 1 each)',
                    status: 'normal',
                    summary: 'Six small jobs arrive first and spread evenly across all 3 machines: loads become [2, 2, 2].',
                    state: {
                      M1: 'load = 2',
                      M2: 'load = 2',
                      M3: 'load = 2',
                    },
                  },
                  {
                    label: 'Job 7 (len 3) arrives!',
                    status: 'fault',
                    summary: 'Least-loaded machine starts at t₀ = 2, so Job 7 runs [2, 5] -> makespan C_max = 5!',
                    state: {
                      M1: '2 + 3 = 5 (C_max)',
                      M2: 'load = 2',
                      M3: 'load = 2',
                    },
                  },
                  {
                    label: 'Offline OPT Packing',
                    status: 'ok',
                    summary: 'OPT puts Job 7 alone on M1 (load 3) and splits 6 unit jobs across M2, M3 ([3, 3]) -> ratio 5/3 = 2 − 1/3!',
                    state: {
                      OPT_Schedule: '[3] | [1,1,1] | [1,1,1] -> 3',
                      ALG_Ratio: '5 / 3 = 2 - 1/m',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="3-Line Proof of Graham’s (2 − 1/m) Bound"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Two trivial lower bounds on offline OPT',
                        tex: '\\mathrm{OPT} \\ge \\max_{j} p_j \\quad \\text{and} \\quad \\mathrm{OPT} \\ge \\frac{1}{m}\\sum_{j=1}^n p_j',
                        note: 'Makespan cannot be shorter than the largest single job or total work divided equally across m machines.',
                      },
                      {
                        label: 'Bound start time t₀ of the last-finishing job j*',
                        tex: 't_0 \\le \\frac{1}{m}\\sum_{i \\neq j^*} p_i = \\frac{1}{m}\\left(\\sum_i p_i - p_{j^*}\\right) \\le \\mathrm{OPT} - \\frac{p_{j^*}}{m}',
                        note: 'Because List Scheduling picks the least-loaded machine, ALL m machines must be busy throughout [0, t₀].',
                      },
                      {
                        label: 'Add p_{j*} to get final makespan C_max',
                        tex: 'C_{\\max} = t_0 + p_{j^*} \\le \\mathrm{OPT} + \\left(1 - \\frac{1}{m}\\right)p_{j^*} \\le \\left(2 - \\frac{1}{m}\\right)\\mathrm{OPT}',
                        note: 'Note: Using a min-heap over m machine loads runs in O(log m) per incoming job!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Offline Sorting (LPT) vs. Online Non-Clairvoyance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If jobs can be buffered and sorted offline by <strong>Longest Processing Time first (LPT)</strong>,
                      Graham (1969) drops the ratio to <MathFormula tex="4/3 - 1/(3m)" />. Online, however, you cannot
                      wait for big jobs before dispatching small ones—yet even simple min-heap load balancing holds{' '}
                      <MathFormula tex="< 2\times" /> worst-case makespan (and better randomization beats <MathFormula tex="2" /> slightly for <MathFormula tex="m \ge 4" />, e.g. Fleischer–Wahl <MathFormula tex="\approx 1.9201" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Graham’s 1966 analysis of List Scheduling is widely considered the founding paper of worst-case
              approximation and online competitive analysis—demonstrating how two elementary lower bounds on{' '}
              <MathFormula tex="\mathrm{OPT}" /> yield an immediate tight guarantee.
            </p>
          ),
          references: [
            {
              label: 'Bounds for certain multiprocessing anomalies',
              authors: 'Graham, R. L.',
              venue: 'Bell System Technical Journal, 45(9):1563–1581',
              year: 1966,
            },
          ],
        },
        {
          id: 'check-ski-paging-graham',
          title: 'Diagnostic Check: Ski Rental, Marking Paging & List Scheduling',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.1.2',
          fragments: 0,
          takeaway:
            'Randomized Marking guarantees <= 2 H_k against oblivious adversaries, Karlin Ski Rental guarantees e/(e−1) ≈ 1.582, and Graham List Scheduling achieves 2 − 1/m.',
          visual: (
            <CheckQuestion
              scenario="A multi-tenant worker pool of m = 4 identical CPU cores assigns incoming tasks greedily to whichever core currently has the lowest queued work (Graham List Scheduling). An adversarial batch sends 12 one-second tasks followed by a single 4-second task."
              prompt="What is the exact makespan ratio C_max / OPT achieved on this batch, and how does it relate to Graham’s worst-case theorem?"
              options={[
                {
                  id: 'a',
                  label: 'C_max = 7s, OPT = 4s -> ratio 7/4 = 1.75 = 2 − 1/m (tight!)',
                  detail: 'First 12 tasks give loads [3,3,3,3]; adding the 4s task reaches 7s while OPT puts [4] on core 1 and [1,1,1,1] on cores 2..4.',
                },
                {
                  id: 'b',
                  label: 'C_max = 8s, OPT = 4s -> ratio 2.00',
                  detail: 'With m = 4 cores, start time t₀ = 3s so 3 + 4 = 7s, strictly below 2.00.',
                },
                {
                  id: 'c',
                  label: 'C_max = 5.33s, OPT = 4s -> ratio 4/3',
                  detail: '4/3 − 1/(3m) requires offline LPT sorting, not online arrival order.',
                },
                {
                  id: 'd',
                  label: 'C_max = 16s, OPT = 4s -> ratio m = 4.00',
                  detail: 'Least-loaded assignment prevents stacking all small tasks on one core.',
                },
              ]}
              correctId="a"
              explanation="The 12 unit tasks balance evenly to loads [3, 3, 3, 3] across the 4 cores. When the 4-second task arrives, it starts at t₀ = 3s and finishes at C_max = 7s. Meanwhile, offline OPT assigns the 4s task to core 1 and 4 unit tasks to each of cores 2, 3, and 4, giving OPT = 4s and exact ratio 7/4 = 2 − 1/4 = 1.75."
            />
          ),
          notes: (
            <p>
              With Topic 10.1 complete, you have the core competitive toolkit: adversary models, Yao’s Minimax, Ski
              Rental, Paging Marking, and List Scheduling. Next, Topic 10.2 tackles online stopping, primal-dual
              matching/AdWords, learning-augmented SOTA, and cloud production systems.
            </p>
          ),
        },
      ],
    },
  ],
};
