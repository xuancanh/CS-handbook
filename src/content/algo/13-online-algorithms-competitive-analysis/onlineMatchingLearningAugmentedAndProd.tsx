import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';
import { OnlineCompetitiveLab } from './labs/OnlineCompetitiveLab';

const ADWORDS_PRIMAL_DUAL_CODE = `import math

def online_adwords_msvv(queries, budgets):
    spent = {u: 0.0 for u in budgets}
    alloc = []
    for q in queries:
        best_u, best_score = None, 0.0
        for u, bid in q.bids.items():
            if spent[u] + bid > budgets[u]:
                continue
            f_u = spent[u] / budgets[u]
            # Exponential dual shadow price psi(f_u)
            price = (math.exp(f_u) - 1.0) / (math.e - 1.0)
            reduced_val = bid * (1.0 - price)
            if reduced_val > best_score:
                best_score, best_u = reduced_val, u
        if best_u is not None:
            spent[best_u] += q.bids[best_u]
            alloc.append((q.id, best_u))
    return alloc`;

function SecretaryVsProphetSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Secretary Problem 1/e random-order rank stopping versus Prophet Inequality 1/2 threshold stopping with known distributions"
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
        Optimal Online Stopping: Observe-Then-Select (1/e) vs. Prophet Threshold (1/2)
      </text>

      {/* Left: Secretary */}
      <rect
        x="24"
        y="46"
        width="388"
        height="150"
        rx="8"
        fill="var(--accent-soft)"
        stroke="var(--accent-border)"
        strokeWidth="1.5"
      />
      <text x="40" y="68" fontSize="11" fontWeight="700" fill="var(--accent)">
        Secretary Problem (Dynkin 1963 — 1/e ≈ 36.8%)
      </text>
      <rect x="40" y="80" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text
        x="218"
        y="96"
        textAnchor="middle"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        [ Skip r = floor(n/e) ]  --&gt;  [ Hire 1st &gt; M_sample ]
      </text>
      <text x="40" y="123" fontSize="9.6" fill="var(--text-secondary)">
        No value priors; candidates arrive in uniform random order.
      </text>
      <text x="40" y="142" fontSize="9.6" fill="var(--text-secondary)">
        Example (n = 10): interview &amp; reject 3 to set benchmark M.
      </text>
      <text x="40" y="164" fontSize="8.6" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--accent)">
        Pr[Best Selected] = (r/n) * sum_{'{i=r+1}'}^n 1/(i-1) -&gt; 1/e
      </text>

      {/* Right: Prophet */}
      <rect
        x="428"
        y="46"
        width="388"
        height="150"
        rx="8"
        fill="var(--ok-soft)"
        stroke="var(--ok-border)"
        strokeWidth="1.5"
      />
      <text x="444" y="68" fontSize="11" fontWeight="700" fill="var(--ok)">
        Prophet Inequality (Known X_i — 1/2 = 50%)
      </text>
      <rect x="444" y="80" width="356" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text
        x="622"
        y="96"
        textAnchor="middle"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        Static Threshold T: Accept 1st X_i &gt;= T
      </text>
      <text x="444" y="123" fontSize="9.6" fill="var(--text-secondary)">
        Independent distributions X_1..X_n known (any arrival order).
      </text>
      <text x="444" y="142" fontSize="9.6" fill="var(--text-secondary)">
        Set cutoff T = 0.5 * E[max X_i] or median Pr[max &gt;= T] = 1/2.
      </text>
      <text x="444" y="164" fontSize="8.6" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        E[ALG] &gt;= 0.50 * E[max_i X_i] (Tight against 2-item trap!)
      </text>
    </svg>
  );
}

function LearningAugmentedParetoSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Pareto frontier of Consistency versus Robustness in Learning-Augmented Ski Rental parameterized by trust parameter lambda"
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
        2024–2026 SOTA: Learning-Augmented Consistency vs. Robustness Pareto Frontier
      </text>

      {/* Left: Three operating points */}
      <rect
        x="24"
        y="46"
        width="446"
        height="150"
        rx="8"
        fill="var(--bg-subtle)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      <text x="40" y="68" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Ski Rental with Untrusted ML Forecast T_hat (Trust lambda in (0, 1])
      </text>
      <rect x="40" y="80" width="414" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text
        x="247"
        y="98"
        textAnchor="middle"
        fontSize="8.3"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--danger)"
      >
        Blind Trust (lambda -&gt; 0): Cons = 1.00 | Rob = B (catastrophic!)
      </text>
      <rect x="40" y="116" width="414" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text
        x="247"
        y="134"
        textAnchor="middle"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--ok)"
      >
        Tuned lambda = 0.4: Cons &lt;= 1.40 | Rob &lt;= 3.50 (Pareto balanced)
      </text>
      <rect x="40" y="152" width="414" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text
        x="247"
        y="170"
        textAnchor="middle"
        fontSize="8.3"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--accent)"
      >
        Ignore ML (lambda = 1): Cons = 2.00 | Rob = 2.00 (Det worst-case)
      </text>

      {/* Right: Smoothness & Caching */}
      <rect
        x="486"
        y="46"
        width="330"
        height="150"
        rx="8"
        fill="var(--purple-soft)"
        stroke="var(--purple-border)"
        strokeWidth="1.5"
      />
      <text x="502" y="68" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        Three ML-Advice Guarantees (Plain Terms)
      </text>
      <text x="502" y="94" fontSize="9.3" fill="var(--text-secondary)">
        1. Consistency: ratio when ML is right (error eta = 0).
      </text>
      <text x="502" y="114" fontSize="9.3" fill="var(--text-secondary)">
        2. Robustness: worst-case ratio if ML lies (eta -&gt; inf).
      </text>
      <text x="502" y="134" fontSize="9.3" fill="var(--text-secondary)">
        3. Smoothness: gradual drop as error eta increases.
      </text>
      <rect x="502" y="148" width="298" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text
        x="651"
        y="169"
        textAnchor="middle"
        fontSize="8.1"
        fontWeight="700"
        fontFamily="var(--font-mono)"
        fill="var(--purple)"
      >
        LMarker / Rohatgi: O(1)-Cons &amp; O(log k)-Rob!
      </text>
    </svg>
  );
}

export const onlineMatchingLearningAugmentedAndProdTopic: Topic = {
  id: 'online-matching-learning-augmented-and-prod',
  number: '10.2',
  title: 'Online Matching, Learning-Augmented SOTA & Cloud Operations',
  summary:
    'Secretary Problem (1/e), Prophet Inequalities (1/2), KVV RANKING & Online Primal-Dual AdWords (1 − 1/e), adaptive adversary traps, 2024–2026 Learning-Augmented Algorithms (consistency vs. robustness Pareto frontiers), and cloud spot/load-shedding/CDN engineering.',
  status: 'ready',
  sections: [
    {
      id: 'secretary-prophet-primal-dual-adwords',
      number: '10.2.1',
      title: 'Secretary (1/e), Prophet Inequalities (1/2) & Online Primal-Dual / AdWords (1 − 1/e)',
      depth: 'mechanism',
      summary:
        'Optimal stopping under random order vs. known distributions, Karp–Vazirani–Vazirani RANKING bipartite matching, and Buchbinder–Naor / MSVV exponential dual pricing for Online AdWords.',
      prerequisites: [
        'Section 10.1.1 (Competitive ratio and oblivious vs. random-order models)',
        'Chapter 7 (algo-06-network-flows: Bipartite matching and Max-Flow/Min-Cut duality)',
      ],
      terms: [
        '1/e Observe-Then-Select Rule',
        'Prophet Threshold (1/2)',
        'KVV RANKING (1 − 1/e)',
        'Online Primal-Dual',
        'AdWords Bid-Shading (1 − e^{f−1})',
      ],
      slides: [
        {
          id: 'secretary-and-prophet-inequalities',
          title: 'Optimal Stopping: Secretary Problem (1/e) vs. Prophet Inequalities (1/2)',
          subtitle:
            'How knowing value distributions vs. only relative ranks separates 1/2 from 1/e',
          tag: 'Mechanism · Optimal Stopping',
          fragments: 2,
          takeaway:
            'Without priors, skipping floor(n/e) random-order candidates succeeds with probability 1/e ≈ 36.8%; with known independent distributions X_i, a single static threshold guarantees >= 1/2 of the prophet expectation E[max X_i].',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SecretaryVsProphetSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Prophet Inequality 1/2 Proof (Samuel-Cahn 1984 Threshold)"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Decompose expected gain around threshold T',
                        tex: '\\mathbb{E}[\\mathrm{ALG}] \\ge \\Pr[\\text{stop}]\\cdot T + \\sum_{i=1}^n \\Pr[\\text{reach } i]\\cdot \\mathbb{E}[(X_i - T)_+]',
                        note: 'By independence, reaching step i only depends on X_1..X_{i-1} and is independent of X_i!',
                      },
                      {
                        label: 'Bound the prophet surplus above T',
                        tex: '\\mathbb{E}[\\max_i X_i] \\le T + \\sum_{i=1}^n \\mathbb{E}[(X_i - T)_+]',
                        note: 'Even an omniscient prophet pays T plus at most the sum of positive excesses over T.',
                      },
                      {
                        label: 'Pick T so q = Pr[max X_i >= T] = 1/2 (or T = 0.5 E[max])',
                        tex: '\\Pr[\\text{reach } i] \\ge 1 - q = \\tfrac{1}{2} \\implies \\mathbb{E}[\\mathrm{ALG}] \\ge \\tfrac{1}{2} T + \\tfrac{1}{2}\\sum_i \\mathbb{E}[(X_i - T)_+] \\ge \\tfrac{1}{2}\\mathbb{E}[\\max_i X_i]',
                        note: 'Tightness: X₁ = 1 deterministically, X₂ = 1/ε w.p. ε (0 otherwise) yields E[max] -> 2 while any online rule gets 1!',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Plain-English Intuition: Why <MathFormula tex="1/e \approx 36.8\%" />?
                    </div>
                    <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In the <strong>observe-then-select</strong> rule, rejecting the first <MathFormula tex="r" />{' '}
                      candidates sets a benchmark without committing. Candidate <MathFormula tex="i > r" /> is both the
                      global best (prob <MathFormula tex="1/n" />) AND hired iff the best of{' '}
                      <MathFormula tex="\{1, \dots, i-1\}" /> fell inside the sample (prob{' '}
                      <MathFormula tex="r/(i-1)" />).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Summing <MathFormula tex="\frac{r}{n}\sum_{i=r+1}^n \frac{1}{i-1} \approx \frac{r}{n}\ln\frac{n}{r}" />{' '}
                      peaks at <MathFormula tex="r/n = 1/e" />, giving exact limit <MathFormula tex="1/e" />! (On{' '}
                      <MathFormula tex="n = 2" /> with <MathFormula tex="X_1 = \$1" /> sure vs.{' '}
                      <MathFormula tex="X_2 = \$100" /> w.p. <MathFormula tex="1\%" />, a prophet threshold of{' '}
                      <MathFormula tex="T = \$1" /> illustrates the <MathFormula tex="1/2" /> gap!)
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                So far we have tried to minimize <em>cost</em>; now we flip the objective to maximize <em>reward</em>{' '}
                when you get exactly one irrevocable &ldquo;yes.&rdquo; Suppose you are hiring one engineer or selling
                one house to buyers who walk through the door sequentially and vanish forever the moment you say no.
                The diagram above contrasts two classic information worlds.
              </p>
              <p>
                When you know nothing about future offer magnitudes—only who is better than whom among people seen so
                far—you face the <strong>Secretary Problem</strong>. Rejecting too few candidates leaves you with a weak
                benchmark and hires an early decoy; rejecting too many risks watching the true superstar pass during
                your warm-up phase. The <strong>observe-then-select</strong> sweet spot skips the first{' '}
                <MathFormula tex="\lfloor n/e \rfloor \approx 37\%" /> purely to calibrate the bar, then grabs the
                very first candidate who clears it—winning the single best applicant{' '}
                <MathFormula tex="1/e \approx 36.8\%" /> of the time.
              </p>
              <p>
                When you <em>do</em> know each offer&apos;s probability distribution upfront, you jump to the{' '}
                <strong>Prophet Inequality</strong>. As Samuel-Cahn&apos;s 3-line proof shows, a single static{' '}
                <strong>prophet threshold</strong> <MathFormula tex="T" /> guarantees at least half of what a
                clairvoyant prophet expects to earn. That exact threshold idea powers posted-price auctions across
                modern e-commerce and cloud capacity markets!
              </p>
            </>
          ),
          references: [
            {
              label: 'Comparison of threshold stop rules and maximum for independent nonnegative random variables',
              authors: 'Samuel-Cahn, E.',
              venue: 'Annals of Probability, 12(4):1213–1216',
              year: 1984,
            },
          ],
        },
        {
          id: 'online-matching-primal-dual-adwords',
          title: 'Online Bipartite Matching & Online Primal-Dual AdWords (1 − 1/e)',
          subtitle:
            'Karp–Vazirani–Vazirani RANKING and MSVV bid-shading (1 − e^{f−1}) via exponential dual shadow pricing',
          tag: 'Mechanism · Online Primal-Dual',
          fragments: 2,
          takeaway:
            'Deterministic greedy matching stalls at 1/2, but randomizing offline node priorities (KVV RANKING) or shading AdWords bids by 1 − e^{f_u − 1} lifts the worst-case competitive ratio to 1 − 1/e ≈ 0.632.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div
                className="panel-box"
                style={{ padding: '0.48rem 0.72rem', borderColor: 'var(--ok-border)', background: 'var(--bg-subtle)' }}
              >
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Plain-English Bid-Shading Factor (<MathFormula tex="1 - e^{f-1}" />):</strong>{' '}
                  Let <MathFormula tex="f = \text{spent}/\text{budget} \in [0, 1]" />. Fresh budget (
                  <MathFormula tex="f = 0" />) keeps <MathFormula tex="1 - e^{-1} \approx 63.2\%" /> of raw bid;
                  half-spent (<MathFormula tex="f = 0.5" />) drops to <MathFormula tex="39.3\%" />; empty (
                  <MathFormula tex="f = 1" />) drops to{' '}
                  <MathFormula tex="0\%" />. Algebraically,{' '}
                  <MathFormula tex="1 - e^{f-1} = (1 - \tfrac{1}{e})\bigl(1 - \tfrac{e^f - 1}{e - 1}\bigr)" />, so it
                  picks the <em>exact same winner</em> as MSVV&apos;s code below!
                </span>
              </div>
              <CodeWalkthrough
                title="Mehta–Saberi–Vazirani–Vazirani (MSVV) Online AdWords via Exponential Dual Price"
                filename="online_adwords_msvv.py"
                language="python"
                code={ADWORDS_PRIMAL_DUAL_CODE}
                steps={[
                  {
                    title: 'Check budget headroom and compute spent fraction f_u in [0, 1]',
                    lines: [9, 10, 11],
                    explanation:
                      'Tracks how close advertiser u is to exhausting budget B_u under small-bid assumption b_{u,v} << B_u.',
                    tag: 'BUDGET FRAC',
                  },
                  {
                    title: 'Apply convex exponential penalty ψ(f_u) = (e^{f_u} − 1)/(e − 1)',
                    lines: [12, 13, 14],
                    explanation:
                      'Smoothly increases dual shadow price from 0 (empty budget) to 1 (exhausted budget), shading saturated bidders.',
                    tag: 'DUAL PRICE',
                  },
                  {
                    title: 'Assign query to highest reduced bid b_{u,v}(1 − ψ(f_u))',
                    lines: [15, 16, 17, 18, 19],
                    explanation:
                      'Maintains primal-dual invariant ΔP >= (1 − 1/e) ΔD at every step, proving 1 − 1/e competitive revenue!',
                    tag: '1 − 1/e OPT',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Why Deterministic Greedy Matching Stops at 1/2
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      On a 4-node graph with offline <MathFormula tex="\{u_1, u_2\}" />, first online arrival{' '}
                      <MathFormula tex="v_1" /> connects to both <MathFormula tex="u_1, u_2" />. Whichever offline node
                      greedy picks (say <MathFormula tex="u_1" />), the adversary forces <MathFormula tex="v_2" /> to
                      connect <em>only</em> to <MathFormula tex="u_1" />—leaving <MathFormula tex="u_2, v_2" />{' '}
                      unmatched (<MathFormula tex="|M| = 1" /> vs. <MathFormula tex="\mathrm{OPT} = 2" />)!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. KVV RANKING &amp; Buchbinder–Naor Primal-Dual Bridge
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In unweighted bipartite matching, <strong>KVV RANKING (1990)</strong> draws a uniform random
                      rank <MathFormula tex="y_u \in [0, 1]" /> for each offline node upfront and matches each arriving
                      node to its lowest-<MathFormula tex="y_u" /> available neighbor. In the continuous primal-dual
                      view (Devanur–Jain–Kleinberg 2013), this exactly matches dual scaling{' '}
                      <MathFormula tex="g(y_u) = e^{y_u - 1}" /> yielding <MathFormula tex="1 - 1/e \approx 0.632" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Search-engine ad auctions turn online matching into a billion-dollar resource allocation problem: queries
                arrive one at a time, each advertiser carries a fixed daily budget <MathFormula tex="B_u" />, and you
                cannot claw back an impression once served. Pure greedy assignment—always awarding the query to the
                highest raw bid—gets stuck at <MathFormula tex="50\%" /> of optimal revenue because an adversary can
                drain Advertiser A early on contested queries and then send late exclusive queries that only A wanted.
              </p>
              <p>
                The green banner above introduces the elegant fix: <strong>bid-shading</strong> by{' '}
                <MathFormula tex="1 - e^{f_u - 1}" />, where <MathFormula tex="f_u" /> is the fraction of advertiser{' '}
                <MathFormula tex="u" />&apos;s budget already spent. As <MathFormula tex="u" /> runs low on cash, the
                exponential discount steadily lowers its effective score, gently redirecting contested queries toward
                unspent competitors so everyone stays funded for late exclusive demand.
              </p>
              <p>
                Walk through lines 9–19 of <code>online_adwords_msvv.py</code> to see how this exact scaling acts as an
                online dual shadow price: because <MathFormula tex="1 - \psi(f_u)" /> equals{' '}
                <MathFormula tex="1 - e^{f_u - 1}" /> up to the positive constant <MathFormula tex="e/(e-1)" />, both
                expressions pick the exact same winner and lock in the celebrated{' '}
                <MathFormula tex="1 - 1/e \approx 63.2\%" /> bound (assuming individual bids are tiny relative to
                budgets).
              </p>
            </>
          ),
          references: [
            {
              label: 'An optimal algorithm for on-line bipartite matching',
              authors: 'Karp, R. M., Vazirani, U. V., & Vazirani, V. V.',
              venue: 'Proceedings of the 22nd ACM Symposium on Theory of Computing (STOC), pp. 352–358',
              year: 1990,
            },
            {
              label: 'AdWords and generalized online matching',
              authors: 'Mehta, A., Saberi, A., Vazirani, U., & Vazirani, V.',
              venue: 'Journal of the ACM (JACM), 54(5):Article 22',
              year: 2007,
            },
          ],
        },
        {
          id: 'check-secretary-prophet-adwords',
          title: 'Diagnostic Check: Stopping Thresholds & Primal-Dual Pricing',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.2.1',
          fragments: 0,
          takeaway:
            'MSVV AdWords protects nearly exhausted budgets via ψ(f_u) = (e^{f_u} − 1)/(e − 1), preventing early depletion traps and hitting 1 − 1/e ≈ 63.2%.',
          visual: (
            <CheckQuestion
              scenario="An ad-exchange auctioneer uses greedy highest-bid routing (ignoring remaining advertiser budgets). Advertiser A has $100 budget and bids $1.00 on 100 morning queries where Advertiser B ($100 budget) bids $0.99; then 100 afternoon queries arrive that ONLY Advertiser A wants at $1.00."
              prompt="How does MSVV Online Primal-Dual fix Greedy’s 50% revenue loss?"
              options={[
                {
                  id: 'a',
                  label: 'It waits until 37% of queries pass (Secretary rule) before bidding',
                  detail: 'Dropping the first 37% of queries throws away guaranteed AdWords revenue.',
                },
                {
                  id: 'b',
                  label: 'It shades bids by (1 − ψ(f_u)), shifting morning queries to B once A’s budget fraction f_A rises so A stays funded for afternoon queries',
                  detail: 'Exponential shadow pricing lifts revenue toward (1 − 1/e) · OPT ≈ 63.2%+. ',
                },
                {
                  id: 'c',
                  label: 'It gives Advertiser A an unlimited overdraft credit line',
                  detail: 'Budget constraints are hard capacity limits that cannot be violated.',
                },
                {
                  id: 'd',
                  label: 'It runs offline Hopcroft–Karp after all 200 queries finish',
                  detail: 'Queries must be served irrevocably in real time as impressions arrive.',
                },
              ]}
              correctId="b"
              explanation="Greedy drains A's entire $100 budget in the morning for a mere $0.01/query edge over B, forcing all 100 afternoon queries (which only A values) to go unmatched—earning $100 vs OPT $199. MSVV applies reduced bid b*(1 - (e^{f_u}-1)/(e-1)), so as f_A climbs past ~0.01, B's unspent reduced bid $0.99 exceeds A's shaded bid, saving A's budget for afternoon exclusive queries!"
            />
          ),
          notes: (
            <p>
              Compare what happens to Advertiser A&apos;s effective score after serving just a handful of morning
              queries against Advertiser B&apos;s untouched budget. Notice why preserving slack on constrained bidders
              beats chasing a tiny one-cent immediate gain.
            </p>
          ),
        },
      ],
    },
    {
      id: 'adaptive-traps-and-learning-augmented',
      number: '10.2.2',
      title: 'Adaptive Adversary Traps & Learning-Augmented Algorithms (2024–2026 SOTA)',
      depth: 'internals',
      summary:
        'Why Adaptive-Online adversaries and correlated bursts break classical competitive bounds, and how 2024–2026 Learning-Augmented Algorithms achieve Pareto-optimal consistency vs. robustness using untrusted ML predictions.',
      prerequisites: ['Section 10.1.2 (Randomized Marking and Ski Rental)'],
      terms: [
        'Adaptive-Online Collapse',
        'Correlated Burst Thrashing',
        'Learning-Augmented Algorithm',
        'Consistency (ML Right)',
        'Robustness (ML Adversarial)',
      ],
      slides: [
        {
          id: 'adaptive-adversary-and-burst-traps',
          title: 'Adaptive Adversary Traps & Correlated-Burst Breakdown',
          subtitle:
            'How observing step-t randomized evictions defeats O(log k) paging—and why scan bursts punish naive competitive caches',
          tag: 'Deep Dive · Stage 4 Scaling Walls',
          fragments: 2,
          takeaway:
            'Randomization only hides state from an Oblivious adversary: an Adaptive-Online adversary reads each cache eviction and requests that exact page next, collapsing randomized O(log k) paging back to >= k.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <SequenceDiagram
                title="Adaptive-Online Adversary Breaking Randomized Marking (k = 3, Pages {A,B,C,D})"
                actors={[
                  { id: 'ADV', label: 'Adaptive Adversary', sublabel: 'Reads Evictions' },
                  { id: 'ALG', label: 'Randomized Marking', sublabel: 'k=3 Cache' },
                ]}
                steps={[
                  {
                    from: 'ADV',
                    to: 'ALG',
                    label: 't=1: Request D (while cache = {A, B, C})',
                    detail: 'All unmarked; Marking flips random coin and evicts e.g. B -> cache = {A, C, D}.',
                    cost: 'ALG miss #1',
                  },
                  {
                    from: 'ALG',
                    to: 'ADV',
                    label: 'Side-channel / eviction visible: B was evicted',
                    detail: 'Adaptive-Online adversary observes which slot was dropped (latency spike or state query).',
                    kind: 'return',
                  },
                  {
                    from: 'ADV',
                    to: 'ALG',
                    label: 't=2: Immediately request B!',
                    detail: 'Guaranteed miss! Marking must evict another unmarked slot (say A) -> cache = {B, C, D}.',
                    cost: 'ALG miss #2',
                  },
                  {
                    from: 'ADV',
                    to: 'ALG',
                    label: 't=3..T: Repeat targeting exact evicted page',
                    detail: 'ALG misses 100% of requests (T misses), while adversary/OPT online cache faults <= T/k -> ratio >= k!',
                    cost: 'Ratio >= k',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Adaptive Adversary Side-Channel Reality
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      In shared cloud caches, multi-tenant attackers measure <strong>hit vs. miss response latency</strong>{' '}
                      (microseconds vs. milliseconds) to infer evictions in real time. Once the request stream correlates
                      with internal eviction RNG, <MathFormula tex="2 H_k" /> collapses immediately to{' '}
                      <MathFormula tex="k" />—requiring cryptographic partitioning or deterministic worst-case isolation!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Competitive-Ratio Blindness Under Correlated Bursts
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Even without an attacker, worst-case competitive analysis treats <strong>LRU and FIFO identically</strong>{' '}
                      (both are <MathFormula tex="k" />-competitive!). Yet under real Zipfian traffic mixed with{' '}
                      <em>correlated one-hit-wonder scans</em> (e.g., nightly database backups), naive LRU flushes the
                      entire hot working set, motivating scan-resistant caches (<code>ARC</code>, <code>S3-FIFO</code>,{' '}
                      <code>TinyLFU</code>) and ML-guided eviction!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before celebrating our <MathFormula tex="O(\log k)" /> Randomized Marking bound, let&apos;s break it on
                purpose. Step through the sequence diagram above: at <MathFormula tex="t = 1" />, Marking flips a fair
                coin and randomly evicts page <code>B</code>. Against an oblivious adversary that coin flip stayed
                secret—but if a tenant can <em>observe</em> the eviction (for example, by timing hit versus miss latency
                on a shared cache), it simply requests <code>B</code> next!
              </p>
              <p>
                Every single round repeats the exact same trap, driving Marking to a 100% miss rate while an offline
                optimal cache faults only once per <MathFormula tex="k" /> steps. Overnight, our glossy logarithmic
                guarantee snaps straight back to <MathFormula tex="\ge k" />.
              </p>
              <p>
                And notice the second failure mode on the right: even on benign traffic, classic competitive ratios are
                too pessimistic to distinguish between LRU, FIFO, and scan-resistant caches during a nightly backup
                sweep. One practical classic escape hatch is <strong>resource augmentation</strong> (Sleator &amp; Tarjan
                1985): giving online LRU a cache of size <MathFormula tex="k" /> against an offline{' '}
                <MathFormula tex="\mathrm{OPT}" /> restricted to size <MathFormula tex="h &lt; k" /> cuts the ratio to{' '}
                <MathFormula tex="\frac{k}{k - h + 1}" />—just <MathFormula tex="2\times" /> at double RAM. Next,
                we&apos;ll see the modern escape hatch: adding untrusted ML predictions!
              </p>
            </>
          ),
          references: [
            {
              label: 'Amortized efficiency of list update and paging rules',
              authors: 'Sleator, D. D., & Tarjan, R. E.',
              venue: 'Communications of the ACM (CACM), 28(2):202–208',
              year: 1985,
            },
          ],
        },
        {
          id: 'learning-augmented-algorithms-sota',
          title: '2024–2026 SOTA: Learning-Augmented Algorithms (Untrusted ML Predictions)',
          subtitle:
            'Consistency vs. Robustness Pareto frontiers for Ski Rental and Caching when Machine Learning forecasts may fail under distribution shift',
          tag: 'SOTA · 2024–2026 Research',
          fragments: 2,
          takeaway:
            'Learning-Augmented Algorithms break worst-case pessimism by exploiting ML predictions when accurate (Consistency -> 1 + ε) while strictly guaranteeing bounded worst-case ratios even under adversarial ML error (Robustness <= O(1) or O(log k)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <LearningAugmentedParetoSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <Derivation
                    title="Purohit–Kumar–Svitkina λ-Trusted Ski Rental Proof"
                    revealAllByDefault={false}
                    steps={[
                      {
                        label: 'Algorithm given ML season prediction T_hat and trust λ in (0, 1]',
                        tex: '\\text{Buy at } b = \\begin{cases} \\lceil \\lambda B \\rceil & \\text{if } \\hat{T} \\ge B \\\\ \\lceil B / \\lambda \\rceil & \\text{if } \\hat{T} < B \\end{cases}',
                        note: 'Trusting a long forecast buys early at λB; trusting a short forecast delays buying until B/λ.',
                      },
                      {
                        label: 'Consistency (when ML prediction holds: T = T_hat)',
                        tex: '\\frac{\\mathrm{ALG}}{\\mathrm{OPT}} \\le 1 + \\lambda \\quad (\\text{e.g. } 1.40\\times \\text{ at } \\lambda = 0.4)',
                        note: 'For B = $100, $10/day, λ = 0.4: buy day 4 pays $30 + $100 = $130 vs OPT $100 = 1.30x <= 1.40x!',
                      },
                      {
                        label: 'Robustness (when ML error η -> infinity)',
                        tex: '\\frac{\\mathrm{ALG}}{\\mathrm{OPT}} \\le 1 + \\frac{1}{\\lambda} \\quad (\\text{e.g. } 3.50\\times \\text{ at } \\lambda = 0.4)',
                        note: 'If ML lied and winter ended at day 4 (OPT = $40), cost is $130 / $40 = 3.25x <= 3.50x (beats $100/$10 = 10x!).',
                      },
                    ]}
                  />
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Learning-Augmented Caching &amp; 2024–2026 Multi-Hint SOTA
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Lykouris &amp; Vassilvitskii (ICML 2018 / JACM 2021)</strong> introduced{' '}
                      <strong>Predictive Marker</strong>, and <strong>Rohatgi (SODA 2020)</strong> /{' '}
                      <strong>Wei (FOCS 2020)</strong> proved optimal <MathFormula tex="O(1)" />-consistent and{' '}
                      <MathFormula tex="O(\log k)" />-robust randomized caching using predicted next-arrival times{' '}
                      <MathFormula tex="\hat{t}(p)" />. Recent 2024–2026 SOTA (ICML / NeurIPS / SODA) extends this to{' '}
                      <strong>multi-predictor portfolio switching</strong> and learned eviction (<code>S3-FIFO</code> /{' '}
                      <code>GL-Cache</code>) with regret-bounded fallbacks!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Classical competitive analysis is notoriously paranoid: it designs every algorithm as if the universe
                is actively trying to sabotage you, even when historical traffic predicts tomorrow&apos;s workload 95%
                of the time. <strong>Learning-augmented algorithms</strong>—also called algorithms with predictions—give
                you a clean, mathematically sound way to trust a machine learning forecast without betting the company on
                it.
              </p>
              <p>
                Two plain-English metrics govern the Pareto frontier shown at the top.{' '}
                <strong>Consistency</strong> asks: how close to optimal <MathFormula tex="\mathrm{OPT}" /> are we when
                the ML prediction is accurate (<MathFormula tex="\eta = 0" />)? <strong>Robustness</strong> asks: how
                badly can we blow up if the ML model hallucinates under a sudden distribution shift (
                <MathFormula tex="\eta \to \infty" />)? Notice the trust dial <MathFormula tex="\lambda \in (0, 1]" />{' '}
                in Ski Rental: at <MathFormula tex="\lambda = 0.4" /> on our <MathFormula tex="\$100" /> ski trip, we
                buy on Day 4 instead of Day 1, dropping our cost to <MathFormula tex="1.30\times" /> when right while
                capping catastrophe at <MathFormula tex="3.25\times" /> (instead of <MathFormula tex="10\times" />) if
                the snow melts immediately.
              </p>
              <p>
                The exact same philosophy powers modern caching research, pairing ML next-access predictions with
                phase-marking safety nets so worst-case thrashing stays locked at <MathFormula tex="O(\log k)" />.
              </p>
              <Callout kind="research" title="Why Never Deploy Raw ML Without a Robustness Guard">
                A pure ML policy (&ldquo;Belady-Oracle: always evict page with largest predicted next-use{' '}
                <MathFormula tex="\hat{t}(p)" />&rdquo;) achieves <MathFormula tex="1" />-consistency when accurate,
                but suffers an <strong>unbounded <MathFormula tex="\Omega(N)" /> competitive ratio</strong> if a single
                mispredicted hot key is pinned or evicted repeatedly! Wrapping the oracle inside Predictive Marker or
                Pareto switching guarantees <MathFormula tex="O(\log k)" /> robustness under any distribution shift.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Competitive caching with machine learned advice',
              authors: 'Lykouris, T., & Vassilvitskii, S.',
              venue: 'Journal of the ACM (JACM), 68(4):Article 24 (ICML 2018)',
              year: 2021,
            },
            {
              label: 'Improving online algorithms via ML predictions',
              authors: 'Purohit, M., Svitkina, Z., & Kumar, R.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 31)',
              year: 2018,
            },
            {
              label: 'Near-optimal bounds for online caching with machine learned advice',
              authors: 'Rohatgi, D.',
              venue: 'Proceedings of the ACM-SIAM Symposium on Discrete Algorithms (SODA), pp. 1834–1845',
              year: 2020,
            },
          ],
        },
        {
          id: 'check-learning-augmented-pareto',
          title: 'Diagnostic Check: Consistency vs. Robustness Trade-Off',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.2.2',
          fragments: 0,
          takeaway:
            'Learning-Augmented Ski Rental with parameter λ trades off (1 + λ) consistency against (1 + 1/λ) robustness, while Predictive Marker preserves O(log k) robustness for caching.',
          visual: (
            <CheckQuestion
              scenario="A caching team deploys an LSTM model predicting next-access timestamps for every CDN object and replaces LRU with 'BlindOracle' (always evict the object with the furthest predicted next access). During normal traffic hit rates soar, but during an unpredicted flash viral spike, cache misses explode 50× worse than offline OPT."
              prompt="In Learning-Augmented terminology, what property did BlindOracle violate, and how do Rohatgi / Lykouris–Vassilvitskii fix it?"
              options={[
                {
                  id: 'a',
                  label: 'BlindOracle violated Consistency (1.0 when accurate); fix by disabling ML completely',
                  detail: 'BlindOracle was 1-consistent when right—the failure occurred when the prediction failed.',
                },
                {
                  id: 'b',
                  label: 'BlindOracle violated Robustness (unbounded worst-case error when η -> ∞); fix via Predictive Marker / switching to maintain O(1)-consistency and O(log k)-robustness',
                  detail: 'Combining predicted eviction order inside phase marking caps worst-case thrashing at O(log k).',
                },
                {
                  id: 'c',
                  label: 'BlindOracle violated Yao’s Minimax Principle by using deterministic weights',
                  detail: 'Yao’s Principle is an oblivious lower-bound tool, not a fix for bad predictions.',
                },
                {
                  id: 'd',
                  label: 'BlindOracle violated Adaptive-Offline bounds by failing to check Belady MIN',
                  detail: 'Belady MIN requires future knowledge and cannot be run online.',
                },
              ]}
              correctId="b"
              explanation="BlindOracle optimizes Consistency (= 1 when predictions are perfect) at the expense of zero Robustness: an adversarial or mispredicted object can be repeatedly evicted or pinned forever, causing Omega(n) misses vs OPT = 1. Predictive Marker / Rohatgi's algorithm pairs ML eviction rankings with randomized phase-marking fallback to guarantee O(1) consistency and O(log k) worst-case robustness."
            />
          ),
          notes: (
            <p>
              Separate the two regimes carefully: how did the LSTM-guided cache behave when traffic matched history,
              versus during the surprise viral spike? Match that failure mode to the exact Learning-Augmented property.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cloud-spot-load-shedding-cdn-lab',
      number: '10.2.3',
      title: 'Production Engineering: Cloud Spot Provisioning, Load Shedding & CDN Eviction + Lab',
      depth: 'sota',
      summary:
        'Applying Ski Rental, MSVV exponential dual pricing, and scan-resistant / learning-augmented caching to cloud spot-vs.-reserved autoscaling, adaptive overload shedding, and CDN cache eviction.',
      prerequisites: [
        'Sections 10.2.1–10.2.2 (Ski Rental, AdWords Primal-Dual, and Learning-Augmented Pareto bounds)',
      ],
      terms: [
        'Spot vs. Reserved Provisioning',
        'Exponential Dual Load Shedding',
        'CDN Scan Resistance (S3-FIFO / TinyLFU)',
        'Break-Even Commitment Horizon',
      ],
      slides: [
        {
          id: 'cloud-spot-load-shedding-cdn',
          title: 'Cloud Spot-vs.-Reserved, Adaptive Load Shedding & CDN Cache Bounds',
          subtitle:
            'Translating competitive online algorithms into cloud cost controls, tail-latency protection, and edge cache hit ratios',
          tag: 'Production · Stage 6 Systems',
          fragments: 2,
          takeaway:
            'Cloud Reserved-vs.-On-Demand commitments are Ski Rental (break-even ~7–9 months); overload shedding applies exponential shadow pricing to queue utilization; CDN eviction pairs S3-FIFO/TinyLFU frequency filters with bounded worst-case marking.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <MetricChart
                title="1-Year Cloud GPU Instance Spend ($k) Across Job Lifetimes (On-Demand $4/hr vs. 1-Yr Reserved $24k)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Short Burst (1,500 hrs, OPT = $6k On-Demand)',
                    sublabel: 'Det Ski stays On-Demand ($6k) | ML (λ=0.4) waits -> $6k | Blind Reserve = $24k (4.0×!)',
                    value: 6,
                    displayValue: '$6k (1.0× OPT)',
                    tone: 'ok',
                  },
                  {
                    label: 'Break-Even Trap (6,000 hrs, OPT = $24k Reserved)',
                    sublabel: 'Det threshold pays $24k + $24k = $48k (2.0×); Karlin Rand E[cost] = $38k (1.58×)',
                    value: 38,
                    displayValue: '$38k Rand vs $48k Det',
                    tone: 'warn',
                  },
                  {
                    label: 'ML-Trusted (λ=0.4, Correct Forecast >= 6,000 hrs)',
                    sublabel: 'Commits at 0.4 * 6000h = 2,400h -> $9.6k + $24k = $33.6k (1.40× OPT!)',
                    value: 33.6,
                    displayValue: '$33.6k (1.40× OPT)',
                    tone: 'accent',
                  },
                  {
                    label: 'Always On-Demand (12,000 hrs, OPT = $24k Reserved)',
                    sublabel: 'Refusing to commit burns $48k+ (scales unboundedly with uptime)',
                    value: 48,
                    displayValue: '$48k+ (Unbounded)',
                    tone: 'danger',
                  },
                ]}
                footnote="Break-even B = Reserved_Cost / OnDemand_Hourly_Rate = $24,000 / ($4/hr) = 6,000 hours (~8.3 months). Spot-to-On-Demand checkpoint migration adds a fixed preemption overhead B_ckpt!"
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Adaptive Load Shedding via Dual Shadow Pricing
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      An ingress proxy serving mixed-priority RPCs (SLA tier <MathFormula tex="v_r \in [1, 100]" />)
                      under finite worker concurrency <MathFormula tex="C" /> is an online knapsack / AdWords instance.
                      Raising rejection threshold exponentially with queue occupancy{' '}
                      <MathFormula tex="u = q / C" /> via <MathFormula tex="\psi(u) = (e^u - 1)/(e - 1)" /> sheds
                      low-value batch retries early while reserving capacity for critical checkout RPCs—preventing
                      retry-storm goodput collapse!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)', minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. CDN Cache Eviction: Scan Resistance &amp; Bounds
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Because pure LRU fails under full-catalog scans and pure LFU is non-competitive under workload
                      shifts, modern CDNs and systems (<code>S3-FIFO</code>, <code>W-TinyLFU</code>) filter one-hit
                      wonders through a small probation FIFO queue (10% RAM) backed by a frequency sketch or ghost queue
                      before admitting to the 90% main cache—combining scan immunity with bounded recency fallback.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every mechanism you just studied runs silently inside modern cloud infrastructure—often disguised under
                operations jargon. Look at the GPU spending chart above: deciding when to upgrade an elastic training
                cluster from <MathFormula tex="\$4" />/hr On-Demand to a <MathFormula tex="\$24\text{k}" /> 1-year
                Reserved Instance is literally Ski Rental with a break-even horizon of{' '}
                <MathFormula tex="B = 6{,}000" /> hours (~8.3 months). Blindly committing on day 1 wastes{' '}
                <MathFormula tex="4\times" /> on short experiments, while trusting an ML duration forecast with{' '}
                <MathFormula tex="\lambda = 0.4" /> commits at 2,400 hours for just{' '}
                <MathFormula tex="1.40\times" /> when accurate and stays bounded if canceled early.
              </p>
              <p>
                The same bridge connects our other two ideas directly to production reliability. Under overload, an
                ingress proxy behaves like an AdWords auctioneer: raising an exponential rejection price{' '}
                <MathFormula tex="\psi(u) = (e^u - 1)/(e - 1)" /> as queue occupancy <MathFormula tex="u" /> climbs sheds
                low-priority batch retries while saving capacity for high-value checkout requests.
              </p>
              <p>
                And at the CDN edge, <code>S3-FIFO</code> and <code>W-TinyLFU</code> pair lightweight probation queues
                with frequency filters so one-hit scans never flush hot working sets—blending practical hit rates with
                bounded worst-case behavior.
              </p>
              <Callout kind="production" title="Observability Signals for Online Policies">
                In production, track <strong>post-hoc regret</strong> (comparing live spend/evictions against an offline
                daily replay of Belady MIN or clairvoyant Reserved sizing) alongside <strong>ML calibration drift</strong>{' '}
                so an automated controller can widen <MathFormula tex="\lambda \to 1" /> whenever predictor error{' '}
                <MathFormula tex="\eta" /> spikes!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'FIFO queues are all you need for cache eviction (S3-FIFO)',
              authors: 'Yang, J., Zhang, Y., Qiu, Z., Yue, Y., & Vinayak, R.',
              venue: 'Proceedings of the 29th ACM Symposium on Operating Systems Principles (SOSP)',
              year: 2023,
            },
          ],
        },
        {
          id: 'online-competitive-lab-slide',
          title: 'Interactive Lab: Online Algorithms, Adversaries & Learning-Augmented Pareto',
          subtitle:
            'Predict → Observe → Explain (POE) across Ski Rental, Marking Paging, Adaptive Traps, Secretary/Prophet, AdWords, and ML-Augmented Pareto',
          tag: 'Interactive Lab · Ch 10',
          fragments: 0,
          takeaway:
            'Stepping through Ski Rental break-evens, Marking phase harmonics, Adaptive eviction probes, Secretary/Prophet thresholds, MSVV dual shading, and λ-trusted ML Pareto bounds unifies Chapter 10.',
          visual: <OnlineCompetitiveLab />,
          notes: (
            <p>
              Start in <strong>Mode A</strong> and work through all three presets (Ski Rental, Marking Paging, and
              Adaptive Trap): pick a prediction at <strong>Step 0 (Predict)</strong> before stepping into{' '}
              <strong>Step 1 (Observe Trace)</strong> and <strong>Step 2 (Explain)</strong>. (Note that the Ski
              Rental trace normalizes <MathFormula tex="\$10/\text{day vs. } \$100" /> to{' '}
              <MathFormula tex="\$1/\text{day vs. } \$10" /> with the same <MathFormula tex="B = 10" /> days.) Then
              switch to <strong>Mode B</strong> to test Secretary vs. Prophet, AdWords dual pricing, and{' '}
              <MathFormula tex="\lambda" />-trusted ML Ski Rental.
            </p>
          ),
        },
        {
          id: 'check-cloud-spot-ml-robustness',
          title: 'Diagnostic Check: Cloud Spot/Reserved Provisioning & ML Guardrails',
          subtitle: 'Predict → Observe → Explain (POE)',
          tag: 'Retrieval Check · Section 10.2.3',
          fragments: 0,
          takeaway:
            'Setting commit threshold b = ceil(λ * B) caps worst-case overspend at 1 + 1/λ when ML workload duration forecasts fail, avoiding both unbounded on-demand spend and catastrophic day-1 lock-in.',
          visual: (
            <CheckQuestion
              scenario="A platform team runs transient ML training clusters where On-Demand GPUs cost $5/hour and a 1-year non-refundable Reserved Instance costs $20,000 upfront (break-even B = 4,000 hours). An internal usage forecaster predicts a new team will run > 8,000 hours, but historical ML predictions occasionally misfire on canceled projects."
              prompt="Using λ-trusted Learning-Augmented Ski Rental with λ = 0.5, when should the orchestrator purchase the Reserved Instance, and what are the exact Consistency and Robustness bounds?"
              options={[
                {
                  id: 'a',
                  label: 'Buy immediately at hour 0 for 1.0× consistency and 1.0× robustness',
                  detail: 'Buying at hour 0 costs $20,000 even if the project cancels after 10 hours ($50 OPT -> 400× ratio!).',
                },
                {
                  id: 'b',
                  label: 'Wait until 4,000 hours (λ=1) for 1.50× consistency and 1.50× robustness',
                  detail: 'Buying deterministically at B = 4,000 hours gives 2 − 1/B ≈ 2.00× worst-case ratio, not 1.50×.',
                },
                {
                  id: 'c',
                  label: 'Run On-Demand forever unless ML confidence exceeds 99%',
                  detail: 'Pure On-Demand loses unboundedly (3×–5×+) on long-running clusters.',
                },
                {
                  id: 'd',
                  label: 'Commit at λ·B = 2,000 hours ($10k rent + $20k reserve), guaranteeing <= 1.50× Consistency when accurate and <= 3.00× Robustness if canceled right after commit',
                  detail: 'Consistency = 1 + λ = 1.50; Robustness = 1 + 1/λ = 3.00.',
                },
              ]}
              correctId="d"
              explanation="With break-even B = 4,000 hours ($20,000 / $5/hr) and trust λ = 0.5, committing after λ·B = 2,000 hours spends $10,000 On-Demand + $20,000 Reserved = $30,000 total. If the cluster runs >= 4,000 hours as predicted (OPT = $20,000), cost is $30k/$20k = 1.50 = 1 + λ. Even if the project cancels at hour 2,000 (OPT = $10,000), cost is $30k/$10k = 3.00 = 1 + 1/λ—completely eliminating the 400× blind-commit disaster!"
            />
          ),
          notes: (
            <p>
              Compute the break-even hours <MathFormula tex="B" /> first, then plug <MathFormula tex="\lambda = 0.5" />{' '}
              into both the commit threshold <MathFormula tex="\lambda B" /> and the two guarantee formulas{' '}
              <MathFormula tex="1 + \lambda" /> and <MathFormula tex="1 + 1/\lambda" />. Compare the early-cancel
              penalty against buying immediately at hour 0 before selecting your final answer.
            </p>
          ),
        },
      ],
    },
  ],
};
