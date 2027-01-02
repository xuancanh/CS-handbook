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
      viewBox="0 0 840 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between irrevocable online decision-making at time t versus clairvoyant offline OPT seeing the full future request sequence"
    >
      <rect
        x="10"
        y="8"
        width="820"
        height="206"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <text x="26" y="31" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Ski-Trip Dilemma: Irrevocable Online Decision vs. Clairvoyant Hindsight (OPT)
      </text>

      {/* Left box: Online */}
      <rect
        x="24"
        y="46"
        width="388"
        height="152"
        rx="8"
        fill="var(--warn-soft)"
        stroke="var(--warn-border)"
        strokeWidth="1.5"
      />
      <text x="40" y="68" fontSize="11.2" fontWeight="700" fill="var(--warn)">
        Online Algorithm ALG (Past Prefix Only)
      </text>
      <rect x="40" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text
        x="218"
        y="97"
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--warn)"
      >
        Sees: [r_1, r_2, ..., r_t]  |  Hidden: [r_t+1 ... r_n]
      </text>
      <text x="40" y="126" fontSize="9.8" fill="var(--text-secondary)">
        Must commit irrevocably right now (rent or buy, keep or evict).
      </text>
      <text x="40" y="145" fontSize="9.8" fill="var(--text-secondary)">
        Skis: $10/day rent vs. $100 buy (break-even B = 10 snow days).
      </text>
      <text x="40" y="164" fontSize="9.8" fill="var(--text-secondary)">
        Buy Day 1 fails if T=1 (10x!); rent forever fails if T=100 (10x!).
      </text>
      <text x="40" y="185" fontSize="8.7" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Judged post-hoc by worst-case cost ratio vs. hindsight OPT
      </text>

      {/* Right box: Offline OPT */}
      <rect
        x="428"
        y="46"
        width="388"
        height="152"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="444" y="68" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Clairvoyant Offline OPT (Full Future Known)
      </text>
      <rect x="444" y="80" width="356" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text
        x="622"
        y="97"
        textAnchor="middle"
        fontSize="9.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        Full Input: [r_1, r_2, ..., r_t, r_t+1, ..., r_n]
      </text>
      <text x="444" y="126" fontSize="9.8" fill="var(--text-secondary)">
        Knows exact season length T upfront: buys Day 1 iff T &gt;= 10 days.
      </text>
      <text x="444" y="145" fontSize="9.8" fill="var(--text-secondary)">
        For caches, Belady MIN evicts the page needed furthest in future.
      </text>
      <text x="444" y="164" fontSize="9.8" fill="var(--text-secondary)">
        Measures information deficit, NOT slowness or NP-hardness!
      </text>
      <text x="444" y="185" fontSize="8.7" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Competitive Ratio c = max_sigma ALG(sigma) / OPT(sigma)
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
      <rect
        x="24"
        y="46"
        width="252"
        height="150"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="40" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">
        1. Oblivious Adversary
      </text>
      <rect x="38" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text
        x="150"
        y="94"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        Fixes sigma BEFORE coins are tossed
      </text>
      <text x="40" y="120" fontSize="9.5" fill="var(--text-secondary)">
        Knows ALG&apos;s code &amp; distribution,
      </text>
      <text x="40" y="137" fontSize="9.5" fill="var(--text-secondary)">
        but gets zero runtime feedback.
      </text>
      <text x="40" y="159" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Paging: 2 H_k = O(log k)
      </text>
      <text x="40" y="176" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        Ski: e/(e-1) ~ 1.582
      </text>

      {/* Card 2 */}
      <rect
        x="294"
        y="46"
        width="252"
        height="150"
        rx="8"
        fill="var(--warn-soft)"
        stroke="var(--warn-border)"
        strokeWidth="1.5"
      />
      <text x="310" y="68" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Adaptive-Online Adversary
      </text>
      <rect x="308" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text
        x="420"
        y="94"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--warn)"
      >
        Sees ALG_1..t; must serve online too
      </text>
      <text x="310" y="120" fontSize="9.5" fill="var(--text-secondary)">
        Picks next request after observing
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
      <rect
        x="564"
        y="46"
        width="252"
        height="150"
        rx="8"
        fill="var(--danger-soft)"
        stroke="var(--danger-border)"
        strokeWidth="1.5"
      />
      <text x="580" y="68" fontSize="11" fontWeight="700" fill="var(--danger)">
        3. Adaptive-Offline Adversary
      </text>
      <rect x="578" y="79" width="224" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text
        x="690"
        y="94"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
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
        'Why online algorithms face an information barrier rather than computational hardness, formal strict vs. asymptotic competitive ratio c, the three adversary models, and Yao’s Minimax Principle.',
      prerequisites: [
        'Chapter 2 (algo-01-amortized: Potential method Φ and amortized bounds)',
        'Chapter 9 (algo-08-randomized: Expectation, probability distributions, and randomized bounds)',
      ],
      terms: [
        'Competitive Ratio (c / ρ)',
        'Offline Optimum OPT(σ)',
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
            'A plain-English starter: renting vs. buying skis ($10/day vs. $100) and the vocabulary of competitive analysis',
          tag: 'Concept · Stage 1 Intuition',
          fragments: 2,
          takeaway:
            'An online algorithm commits irrevocably using only past events σ₁..σ_t; competitive analysis bounds its worst-case ratio c = ALG(σ) / OPT(σ) against a clairvoyant offline optimum with zero probabilistic guesswork.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <OnlineVsOfflineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Plain-English Primer: Core Cost Terms
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '1.1rem',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem',
                      }}
                    >
                      <li>
                        <strong>Irrevocable decision:</strong> A choice you cannot undo once made (buy skis, evict a
                        cached page, assign a job).
                      </li>
                      <li>
                        <strong>Offline optimum <MathFormula tex="\mathrm{OPT}(\sigma)" />:</strong> Lowest possible cost
                        for input sequence <MathFormula tex="\sigma" /> if you could peek at the entire future first.
                      </li>
                      <li>
                        <strong>Online cost <MathFormula tex="\mathrm{ALG}(\sigma)" />:</strong> Actual cost paid by our
                        real-time rule seeing only past steps <MathFormula tex="\sigma_1 \dots \sigma_t" />.
                      </li>
                      <li>
                        <strong>Competitive ratio <MathFormula tex="c = \mathrm{ALG}/\mathrm{OPT}" />:</strong> Worst-case
                        hindsight multiplier (also written <MathFormula tex="\rho" />). Buying skis on Day 10 pays at most{' '}
                        <MathFormula tex="\$190/\$100 = 1.90 \le 2" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Plain-English Primer: Adversaries &amp; Yao
                    </div>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '1.1rem',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem',
                      }}
                    >
                      <li>
                        <strong>Oblivious adversary:</strong> Writes down the entire future request list{' '}
                        <MathFormula tex="\sigma" /> <em>before</em> your algorithm flips any random coins.
                      </li>
                      <li>
                        <strong>Adaptive adversary:</strong> Watches each choice your algorithm makes at step{' '}
                        <MathFormula tex="t" /> and picks the worst possible next request <MathFormula tex="\sigma_{t+1}" />.
                      </li>
                      <li>
                        <strong>Yao&apos;s minimax intuition:</strong> To prove <em>no</em> randomized rule can beat some
                        ratio, flip the game—pick one sneaky random input distribution that defeats <em>every</em>{' '}
                        deterministic rule.
                      </li>
                      <li>
                        <strong>Tiny cache taste (<MathFormula tex="k = 2" />):</strong> On{' '}
                        <code>(A,B,C,A,B,C)</code>, LRU suffers 6 misses while hindsight Belady MIN suffers only 4!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine standing at a mountain lodge rental counter at the start of winter. Renting skis costs{' '}
                <MathFormula tex="\$10" /> per day, while buying a pair outright costs <MathFormula tex="B = \$100" />.
                Nobody can tell you whether snow will last one day or one hundred days, yet every morning you must make an{' '}
                <strong>irrevocable decision</strong>: pay another <MathFormula tex="\$10" /> to rent or commit{' '}
                <MathFormula tex="\$100" /> to buy. Even if you possessed an infinitely fast computer, you would still
                struggle—because the barrier is missing information about the future, not slow computation.
              </p>
              <p>
                Competitive analysis grades your real-time rule against an all-knowing twin called the{' '}
                <strong>offline optimum</strong>, <MathFormula tex="\mathrm{OPT}(\sigma)" />. On a 1-day trip, buying
                immediately spends <MathFormula tex="\$100" /> versus <MathFormula tex="\mathrm{OPT} = \$10" /> (a painful{' '}
                <MathFormula tex="10\times" /> mistake). On a 100-day winter, refusing to ever buy spends{' '}
                <MathFormula tex="\$1{,}000" /> versus <MathFormula tex="\mathrm{OPT} = \$100" /> (another{' '}
                <MathFormula tex="10\times" /> mistake). Waiting until Day 10 caps the worst-case{' '}
                <strong>competitive ratio</strong> <MathFormula tex="c = \mathrm{ALG}/\mathrm{OPT}" /> at{' '}
                <MathFormula tex="\$190/\$100 = 1.90 \le 2" /> no matter how long it snows.
              </p>
              <p>
                Notice the subtle vocabulary we will use throughout this chapter: an <strong>oblivious adversary</strong>{' '}
                fixes the weather report before you flip any coins, an <strong>adaptive adversary</strong> peeks at your
                choices before deciding whether it snows tomorrow, and <strong>Yao&apos;s minimax principle</strong> gives
                us a clean way to prove nobody can beat a target ratio with clever coin flips.
              </p>
              <Callout kind="invariant" title="Strict vs. Asymptotic Competitive Ratio">
                A deterministic algorithm <MathFormula tex="\mathrm{ALG}" /> is{' '}
                <strong>strictly <MathFormula tex="c" />-competitive</strong> for minimization if{' '}
                <MathFormula tex="\mathrm{ALG}(\sigma) \le c \cdot \mathrm{OPT}(\sigma)" /> for every input{' '}
                <MathFormula tex="\sigma" />, and <strong>asymptotically <MathFormula tex="c" />-competitive</strong>{' '}
                if <MathFormula tex="\mathrm{ALG}(\sigma) \le c \cdot \mathrm{OPT}(\sigma) + \alpha" /> for some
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
                        note: 'To lower-bound EVERY randomized algorithm against an oblivious adversary, exhibit ONE input distribution D that makes every deterministic algorithm pay >= c.',
                      },
                      {
                        label: 'Example: Yao Lower Bound for Paging (H_k)',
                        tex: 'D = \\text{i.i.d. uniform } \\sigma_t \\in \\{1, \\dots, k+1\\} \\implies \\mathbb{E}[\\text{fault}] = \\frac{1}{k+1}',
                        note: 'Every deterministic cache misses w.p. 1/(k+1) per step, while Belady MIN lasts Theta(k log k) steps between faults (coupon collector), proving c_rand >= H_k.',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)', minWidth: 0 }}>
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
                Once you add coin flips to an online algorithm, a crucial question immediately arises: how much does the
                worst-case input generator know about those flips? The three colored cards above rank adversaries from
                weakest to strongest. An <strong>oblivious adversary</strong> models ordinary, non-malicious production
                workloads whose request traces are unaffected by internal server randomness. An{' '}
                <strong>adaptive-online adversary</strong> models a strategic user who observes latency spikes or
                evictions step by step and reacts immediately, yet still has to serve the same requests online. Finally,
                an <strong>adaptive-offline adversary</strong> combines real-time spying with full hindsight—and
                completely erases any benefit from randomization.
              </p>
              <p>
                In the left derivation box, <strong>Yao&apos;s Minimax Principle</strong> flips a frustrating proof
                problem upside down. Instead of trying to analyze every conceivable randomized strategy simultaneously,
                you simply design <em>one</em> clever random input distribution <MathFormula tex="D" />—such as uniform
                random draws over <MathFormula tex="k + 1" /> pages—and show that <em>no deterministic rule</em> can
                score well on average against it. The minimax theorem guarantees that no randomized algorithm can beat
                that average either.
              </p>
              <p>
                On the right, Ben-David et al.&apos;s bridge links the three tiers quantitatively with{' '}
                <MathFormula tex="c_{\mathrm{det}} \le c_{\mathrm{ao}} \cdot c_{\mathrm{af}}" />. Keep that inequality
                handy: before designing a randomized policy, ask which adversary actually matches your threat model.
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
            'To lower-bound every randomized online algorithm against an oblivious adversary, construct one probability distribution D over inputs such that no deterministic online algorithm achieves expected ratio better than c.',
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
              Focus on <em>when</em> the client chooses its next request relative to the cache&apos;s coin flip. Ask
              yourself whether the request sequence was frozen beforehand or reacts to live eviction feedback, then
              match it to the three-tier hierarchy before locking in your answer.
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
        'Break-Even B',
        'Ski Rental (2 vs. e/(e−1))',
        'Cache Hit / Miss',
        'Randomized Marking (2H_k)',
        'Graham List Scheduling Makespan',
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
            'With break-even B = Buy/Rent days, deterministic Ski Rental buys on day B for ratio 2 − 1/B ≤ 2; Karlin et al. randomize the buy day via p(x) ∝ e^{x/B}, balancing every season length T to e/(e−1) ≈ 1.582.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.48rem 0.72rem', borderColor: 'var(--accent-border)', background: 'var(--bg-subtle)' }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Setup — Break-Even B:</strong>{' '}
                  Divide purchase price by daily rent: <MathFormula tex="B = \$100 / \$10 = 10\text{ days}" /> (same as
                  normalized <MathFormula tex="\$1/\text{day vs. } \$10" /> in the interactive lab). Before day 10 renting
                  is cheaper; from day 10 onward owning wins.
                </span>
              </div>
              <StateTrace
                title="Worked Trace: Ski Rental (Rent = $10/day, Buy = $100, Break-Even B = 10 days)"
                columns={['Policy', 'Rule / Cost', 'Ratio vs. OPT(T)']}
                steps={[
                  {
                    label: 'T = 1 (Early Thaw)',
                    status: 'ok',
                    summary:
                      'Season ends after Day 1 (OPT = $10). Buy-Day-10 pays $10 (1.00x); Buy-Day-1 pays $100 (10.0x!).',
                    state: {
                      Det_Buy_10: '$10 rent -> 1.00x OPT',
                      Buy_Day_1: '$100 buy -> 10.0x OPT',
                      Karlin_Rand: 'E[cost] = $15.82 -> 1.58x',
                    },
                  },
                  {
                    label: 'T = 10 (Break-Even)',
                    status: 'fault',
                    summary:
                      'Worst-case for Buy-Day-10: rents Days 1..9 ($90) + buys Day 10 ($100) = $190 while OPT = $100 (ratio 1.90).',
                    state: {
                      Det_Buy_10: '$90 + $100 = $190 (1.90x)',
                      Buy_Day_1: '$100 buy (1.00x)',
                      Karlin_Rand: 'E[cost] = $158.20 (1.58x)',
                    },
                  },
                  {
                    label: 'T = 50 (Long Winter)',
                    status: 'ok',
                    summary:
                      'Buying at B caps long horizons: Buy-Day-10 stays $190 (1.90x) while Always-Rent explodes to $500 (5.00x)!',
                    state: {
                      Det_Buy_10: '$190 total (1.90x)',
                      Always_Rent: '$500 rent (5.00x)',
                      Karlin_Rand: 'E[cost] <= $158.20 (1.58x)',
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
                        label: 'Choose continuous buy-time density p(x) on [0, B] (normalized r = 1)',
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
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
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
            <>
              <p>
                Every rent-or-buy problem starts with its <strong>break-even point</strong> <MathFormula tex="B" />:
                the number of rental days whose total cost equals buying outright. With{' '}
                <MathFormula tex="\$10" />/day rent and a <MathFormula tex="\$100" /> purchase price,{' '}
                <MathFormula tex="B = 10" /> days (dividing both prices by <MathFormula tex="\$10" /> gives the
                normalized <MathFormula tex="\$1" /> vs. <MathFormula tex="\$10" /> numbers you will see in the
                interactive lab). Walk through the three rows in the trace above and notice how buying deterministically
                on Day 10 never suffers a catastrophic <MathFormula tex="10\times" /> mistake—its worst moment is{' '}
                <MathFormula tex="T = 10" />, right when the season ends immediately after you buy, for a ratio of{' '}
                <MathFormula tex="1.90" />.
              </p>
              <p>
                Why can randomness shave that <MathFormula tex="2.00" /> barrier down to{' '}
                <MathFormula tex="e/(e - 1) \approx 1.582" />? Because an oblivious adversary has to pick the season
                length <MathFormula tex="T" /> <em>without</em> knowing which day <MathFormula tex="x" /> your random
                schedule chose to buy. Karlin&apos;s exponential density places small buy probabilities on early days
                (protecting you against short winters) and heavier weight near <MathFormula tex="B" /> (so you rarely
                over-rent).
              </p>
              <p>
                As the derivation confirms, the expected cost line flattens to the exact same{' '}
                <MathFormula tex="1.582\times" /> slope for every single <MathFormula tex="T \le B" />. This same
                threshold structure shows up everywhere in systems: spin-vs.-block mutex locks, TCP delayed-ACK timers,
                and cloud Reserved-vs.-On-Demand instance commitments.
              </p>
            </>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.48rem 0.72rem', borderColor: 'var(--accent-border)', background: 'var(--bg-subtle)' }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Terms:</strong>{' '}
                  A <strong>cache hit</strong> (cost 0) finds the requested page already in the{' '}
                  <MathFormula tex="k" />-slot RAM cache; a <strong>miss / fault</strong> (cost 1) loads it from disk and
                  evicts one resident page. The <strong>Marking algorithm</strong> pins pages touched in the current{' '}
                  <MathFormula tex="k" />-distinct-page phase (&ldquo;marked&rdquo;) and evicts a random{' '}
                  <em>unmarked</em> page—for <MathFormula tex="k = 3" />, cycling <code>A,B,C,D</code> hits LRU 100% of
                  the time (<MathFormula tex="3\times" /> OPT).
                </span>
              </div>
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
                    explanation:
                      'An oblivious adversary cannot predict which unmarked slot was evicted, bounding expected stale misses by H_k.',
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
                    sublabel: 'Tight worst-case deterministic bound c = k',
                    value: 64,
                    displayValue: '64.0×',
                    tone: 'danger',
                  },
                  {
                    label: 'Randomized Marking (k = 64, 2 H_64)',
                    sublabel: 'Harmonic phase bound: 2 · (ln 64 + γ) ≈ 9.49×',
                    value: 9.49,
                    displayValue: '9.49×',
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
                Caching feels completely different from Ski Rental, yet it obeys the exact same adversarial logic.
                Whenever a deterministic cache of size <MathFormula tex="k" /> evicts a page from a universe of{' '}
                <MathFormula tex="k + 1" /> pages, the adversary knows <em>exactly</em> which single page is missing and
                requests it next—forcing a miss on every single step while offline Belady MIN faults only once every{' '}
                <MathFormula tex="k" /> steps. That is why the red bar at <MathFormula tex="k = 64" /> climbs straight
                to <MathFormula tex="64\times" />.
              </p>
              <p>
                Follow the three highlighted blocks in <code>randomized_marking.py</code> to see how adding a single
                &ldquo;marked&rdquo; bit per page breaks that lockstep cycle. Slice time into phases containing{' '}
                <MathFormula tex="k" /> distinct pages. Call the <MathFormula tex="c_i" /> pages in phase{' '}
                <MathFormula tex="i" /> that were absent in phase <MathFormula tex="i - 1" /> <strong>clean</strong>:
                across both phases combined, <MathFormula tex="k + c_i" /> distinct pages arrive, so{' '}
                <MathFormula tex="\mathrm{OPT}" /> must fault at least <MathFormula tex="c_i" /> times across the pair
                (<MathFormula tex="\ge c_i / 2" /> amortized per phase). Meanwhile, when the{' '}
                <MathFormula tex="(j+1)" />-th stale page arrives, at most <MathFormula tex="c_i" /> out of{' '}
                <MathFormula tex="k - j" /> unrequested stale slots have been evicted, so expected misses per phase sum
                to <MathFormula tex="c_i(1 + H_k - H_{c_i}) \le c_i H_k" />—cutting <MathFormula tex="64\times" /> down
                to just <MathFormula tex="9.49\times" />!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.48rem 0.72rem', borderColor: 'var(--accent-border)', background: 'var(--bg-subtle)' }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Plain-English Definition — Makespan (<MathFormula tex="C_{\max}" />):</strong>{' '}
                  Total time until the <em>slowest (last-finishing)</em> machine empties its queue.{' '}
                  <strong>Graham&apos;s rule:</strong> as each job arrives, drop it immediately onto whichever of the{' '}
                  <MathFormula tex="m" /> machines currently has the smallest total queued work (e.g., loads{' '}
                  <code>[2, 2, 2]</code> + big job <code>3</code> &rarr; <code>[5, 2, 2]</code>, so{' '}
                  <MathFormula tex="C_{\max} = 5" />).
                </span>
              </div>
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
                    summary:
                      'OPT puts Job 7 alone on M1 (load 3) and splits 6 unit jobs across M2, M3 ([3, 3]) -> ratio 5/3 = 2 − 1/3!',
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
                        note: 'Using a min-heap over m machine loads runs in O(log m) per incoming job!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Offline Sorting (LPT) vs. Online Non-Clairvoyance
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      If jobs can be buffered and sorted offline by <strong>Longest Processing Time first (LPT)</strong>,
                      Graham (1969) drops the ratio to <MathFormula tex="4/3 - 1/(3m)" />. Online, however, you cannot
                      wait for big jobs before dispatching small ones—yet even simple min-heap load balancing holds{' '}
                      <MathFormula tex="< 2\times" /> worst-case makespan (and better randomization beats{' '}
                      <MathFormula tex="2" /> slightly for <MathFormula tex="m \ge 4" />, e.g. Fleischer–Wahl{' '}
                      <MathFormula tex="\approx 1.9201" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Our third classic problem moves from money and memory to parallel compute. Suppose{' '}
                <MathFormula tex="m" /> identical servers must accept incoming jobs immediately upon arrival, and you
                cannot migrate a job once queued. The goal is to minimize the <strong>makespan</strong>{' '}
                <MathFormula tex="C_{\max}" />, which is simply the wall-clock time when the very last server finishes.
                Graham&apos;s 1966 List Scheduling rule is refreshingly blunt: always assign the next job to whichever
                server currently has the lightest load.
              </p>
              <p>
                Look at the trace above to see the worst thing an adversary can do to that greedy rule: feed six tiny
                1-second jobs first so all three machines fill to load 2, and only <em>then</em> drop a heavy 3-second
                job. Because nobody left room for the late giant, the makespan jumps to{' '}
                <MathFormula tex="5" />, while offline OPT packs the giant alone for <MathFormula tex="3" />—hitting{' '}
                <MathFormula tex="5/3 = 2 - 1/m" /> on the nose.
              </p>
              <p>
                What makes the 3-line derivation below so memorable is how little machinery it needs. Identify the job{' '}
                <MathFormula tex="j^*" /> that finishes last, observe that every machine stayed busy up until{' '}
                <MathFormula tex="j^*" /> began at <MathFormula tex="t_0" />, and compare <MathFormula tex="t_0" /> and{' '}
                <MathFormula tex="p_{j^*}" /> against two trivial lower bounds on <MathFormula tex="\mathrm{OPT}" />. In
                production, a simple min-heap implements this guarantee in <MathFormula tex="O(\log m)" /> time per task!
              </p>
            </>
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
              Trace the four core queues right after the 12 short tasks arrive, then place the final 4-second task on
              the least-loaded core. Compare that finish time against the best possible offline packing before picking
              your answer—and notice how Topic 10.2 next explores stopping rules, online matching, and ML advice.
            </p>
          ),
        },
      ],
    },
  ],
};
