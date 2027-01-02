import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
} from '@/primitives';
import { SelfishMiningDoubleSpendLab } from './labs/SelfishMiningDoubleSpendLab';

function SelfishStateMachineSvg() {
  return (
    <svg
      viewBox="0 0 780 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Eyal-Sirer selfish mining Markov chain states 0, 0-prime tie, 1, 2, 3 representing attacker secret lead"
    >
      <defs>
        <marker id="smArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="smRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* States */}
      <circle cx="95" cy="95" r="32" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="95" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">0</text>
      <text x="95" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Tied (pub)</text>

      <circle cx="255" cy="95" r="32" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="255" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">1</text>
      <text x="255" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Lead = 1 (secret)</text>

      <circle cx="430" cy="95" r="32" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="430" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">2</text>
      <text x="430" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Lead = 2 (reveal!)</text>

      <circle cx="605" cy="95" r="32" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="605" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">k≥3</text>
      <text x="605" y="142" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Keep hiding</text>

      <circle cx="175" cy="34" r="24" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="175" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">0&apos;</text>

      {/* Transitions */}
      <line x1="127" y1="90" x2="221" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#smArr)" />
      <text x="174" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">α</text>

      <line x1="287" y1="90" x2="396" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#smArr)" />
      <text x="342" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">α</text>

      <line x1="462" y1="90" x2="571" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#smArr)" />
      <text x="517" y="83" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">α</text>

      {/* 1 -> 0' (honest finds block → reveal race!) */}
      <line x1="234" y1="71" x2="196" y2="48" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#smRed)" />
      <text x="234" y="50" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">1−α</text>

      {/* 0' -> 0 (race resolves!) */}
      <line x1="154" y1="48" x2="117" y2="71" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#smRed)" />
      <text x="115" y="48" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">all (1.0)</text>

      {/* 2 -> 0 (honest finds block → dump 2, win 2!) */}
      <path d="M 412 122 Q 255 178 110 124" fill="none" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#smRed)" />
      <text x="260" y="168" textAnchor="middle" fontSize="9.5" fill="var(--danger)">1−α: publish 2 secret blocks, orphan honest block!</text>
    </svg>
  );
}

export const attacksBlockDagAndStratumTopic: Topic = {
  id: 'attacks-blockdag-and-stratum',
  number: '4.2',
  title: 'Double-Spend Chains, Selfish Mining, GHOST/BlockDAG & Stratum v2',
  summary:
    'Derive exact Nakamoto double-spend probabilities, analyze Eyal–Sirer selfish mining’s 25%/33% threshold, see how GHOST and BlockDAG scale PoW throughput safely, and learn how Stratum v2 removes pool centralization risks.',
  status: 'ready',
  sections: [
    {
      id: 'double-spend-markov',
      number: '4.2.1',
      title: 'Double-Spend Markov Chains & Nakamoto Confirmation Bounds',
      depth: 'mechanism',
      summary:
        'Model the secret fork race as a biased 1D random walk (Gambler’s Ruin) and compute the exact probability an attacker with hash share q overturns z confirmations.',
      terms: ['Gambler’s Ruin', 'Confirmations (z)', 'Satoshi Formula', 'Rosenfeld Correction', 'Negative Binomial'],
      slides: [
        {
          id: 'ds-derivation',
          title: 'The Double-Spend Catch-Up Race (Satoshi 2008)',
          subtitle: 'Every confirmation drives the attacker’s probability down exponentially when q < p',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Probability Attacker (share q) Catches Up After z Confirmations (p = 1 − q)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Gambler’s Ruin from deficit d = z − k ≥ 1 blocks',
                  tex: 'q_d = \\begin{cases} 1 & \\text{if } q \\ge p \\\\ (q/p)^d & \\text{if } q < p \\end{cases}',
                  note: 'Once the honest chain is z blocks ahead, suppose the attacker already secretly mined k blocks. Closing the remaining gap d = z − k is a classic biased random walk.',
                },
                {
                  label: 'Model attacker’s progress k as Poisson(λ)',
                  tex: '\\lambda = z \\cdot \\frac{q}{p}',
                  note: 'During the average time honest miners take to find z blocks, the attacker expects to find λ = z(q/p) secret blocks.',
                },
                {
                  label: 'Exact catch-up sum (whitepaper Eq.)',
                  tex: 'P(q, z) = 1 - \\sum_{k=0}^{z} \\frac{\\lambda^k e^{-\\lambda}}{k!} \\left(1 - \\left(\\frac{q}{p}\\right)^{z-k}\\right)',
                  note: 'Note: Rosenfeld (2014) later replaced the Poisson approximation with the exact Negative Binomial distribution for k, yielding slightly higher probabilities for small z!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This single theorem is why exchanges wait <strong>6 confirmations</strong> (~1 hour) for Bitcoin deposits, or <strong>60+ confirmations</strong> on small-cap PoW chains vulnerable to hashpower rentals! If <code>q = 0.10</code> (10% attacker) and <code>z = 6</code>, the catch-up chance drops to just <strong>~0.024%</strong>. If <code>q = 0.30</code>, <code>z = 6</code> still leaves a dangerous <strong>17.8%</strong> double-spend risk!
            </p>
          ),
        },
        {
          id: 'ds-worked-table',
          title: 'Worked Example: Why 6 Confirmations Is NOT a Universal Magic Number',
          subtitle: 'Confirmations scale brutally with attacker hash share q',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Nakamoto Double-Spend Probability P(q, z)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Attacker Share q</th>
                    <th style={{ padding: '0.45rem' }}>z = 1</th>
                    <th style={{ padding: '0.45rem' }}>z = 3</th>
                    <th style={{ padding: '0.45rem' }}>z = 6</th>
                    <th style={{ padding: '0.45rem' }}>z for P &lt; 0.1%</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }} className="mono">q = 10%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">20.46%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">1.32%</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)' }} className="mono">0.024% ✓</td>
                    <td style={{ padding: '0.45rem' }} className="mono"><strong>5 blocks</strong></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }} className="mono">q = 20%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">42.19%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">9.73%</td>
                    <td style={{ padding: '0.45rem', color: 'var(--warn)' }} className="mono">1.42%</td>
                    <td style={{ padding: '0.45rem' }} className="mono"><strong>11 blocks</strong></td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }} className="mono">q = 30%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">65.05%</td>
                    <td style={{ padding: '0.45rem' }} className="mono">31.59%</td>
                    <td style={{ padding: '0.45rem', color: 'var(--danger)' }} className="mono">17.74% ✗</td>
                    <td style={{ padding: '0.45rem' }} className="mono"><strong>24 blocks</strong></td>
                  </tr>
                </tbody>
              </table>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Staff exchange triage rule: scale required confirmations to <strong>dollar value ÷ mining reward per block</strong> and chain dominance (smaller chains face cheap NiceHash rental attacks exceeding 40% share!).
              </p>
            </div>
          ),
          notes: (
            <p>
              Notice how steeply required confirmations jump from 5 blocks (at 10%) to 24 blocks (at 30%). And remember: zero-confirmation (0-conf) acceptance on PoW chains is fundamentally vulnerable to trivial RBF/Finney races for high-value items.
            </p>
          ),
        },
        {
          id: 'ds-check',
          title: 'Checkpoint: Double-Spend Risk Scaling',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An exchange accepts high-value deposits on a PoW blockchain after a fixed 6 confirmations. An attacker rents hashpower temporarily reaching q = 30% of total network rate. Approximately what is their double-spend probability per attempt (using Nakamoto’s formula)?"
              options={[
                { id: 'a', label: '0.001% — 6 confirmations is cryptographically final.' },
                { id: 'b', label: '0.25% — identical to q = 10%.' },
                { id: 'c', label: '~17.7% — completely unsafe for high-value withdrawals; you would need ~24+ confirmations for <0.1% risk.' },
                { id: 'd', label: '100% — any attacker above 25% always wins instantly.' },
              ]}
              correctId="c"
              explanation="Confirmations decay exponentially in (q/p)^z, and when q = 0.30, p = 0.70, q/p = 0.428 is dangerously close to 1. Six confirmations leaves a ~17.7% success chance per attack attempt."
            />
          ),
          notes: (
            <p>
              Even better than memorizing numbers: verify the trade-off live in the interactive lab two slides ahead!
            </p>
          ),
        },
      ],
    },
    {
      id: 'selfish-mining-eyal-sirer',
      number: '4.2.2',
      title: 'Selfish Mining (Eyal–Sirer): State Machine, Threshold & Defenses',
      depth: 'internals',
      summary:
        'Why Nakamoto PoW is NOT strictly incentive-compatible even below 50%: hiding a 1–2 block lead orphans honest work and boosts a well-connected 25% pool’s revenue above its fair hash share.',
      terms: ['Selfish Mining', 'State 0′ (Tie Race)', 'Connectivity γ', 'Uniform Tie-Breaking', 'Stubborn Mining'],
      slides: [
        {
          id: 'sm-diagram',
          title: 'How Selfish Mining Works: Withholding to Orphan Honest Blocks',
          subtitle: 'The attacker deliberately wastes some of its own blocks to waste even MORE honest blocks',
          tag: 'Visual Walkthrough',
          visual: <SelfishStateMachineSvg />,
          notes: (
            <p>
              Follow the Markov states carefully! Starting at <strong>state 0</strong> (tied), if the attacker finds a block (prob <code>α</code>), it keeps it <strong>secret</strong> (state 1) and mines on top of it — giving itself a hidden head start while honest miners waste power on the old public tip. If an honest miner now finds a block (prob <code>1 − α</code>), the attacker immediately publishes its hidden block, creating a <strong>tie race (state 0&apos;)</strong> where fraction <code>γ</code> of honest miners build on the attacker&apos;s block! If the attacker reached <strong>state 2</strong> (lead = 2) and an honest miner finds 1 block, the attacker dumps <em>both</em> secret blocks, wiping out the honest block cleanly and winning <strong>2 blocks at once</strong>!
            </p>
          ),
        },
        {
          id: 'sm-derivation',
          title: 'The Eyal–Sirer Revenue Formula & Exact Profitability Threshold',
          subtitle: 'Zero revenue advantage requires beating 0% — NOT 50% — if connectivity γ = 1!',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Selfish Mining Threshold α_min as a Function of Connectivity γ"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Relative revenue ratio (pool blocks ÷ total canonical blocks)',
                  tex: 'R_{\\text{pool}}(\\alpha, \\gamma) = \\frac{\\alpha(1-\\alpha)^2(4\\alpha + \\gamma(1-2\\alpha)) - \\alpha^3}{1 - \\alpha(1 + (2-\\alpha)\\alpha)}',
                  note: 'Derived by solving the steady-state probabilities p₀, p₀′, p₁, p₂, ... of the Markov chain (Eyal & Sirer, FC 2014). Note: only valid until the next difficulty retarget (after retargeting, absolute profits rise!).',
                },
                {
                  label: 'Solve R_pool > α for profitability threshold',
                  tex: '\\alpha > \\frac{1 - \\gamma}{3 - 2\\gamma}',
                  note: 'Here γ ∈ [0, 1] is the fraction of honest miners who adopt the attacker’s block during a tie race (state 0′).',
                },
                {
                  label: 'Plug in the 3 landmark connectivity values',
                  tex: '\\gamma = 0 \\implies 33.3\\% \\quad|\\quad \\gamma = 0.5 \\implies 25.0\\% \\quad|\\quad \\gamma = 1 \\implies 0\\%!',
                  note: 'Crucial takeaway: if an attacker has instant global peering (γ ≈ 1), selfish mining is strictly profitable at ANY positive hash share!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This shocked the entire field in 2013: before Eyal–Sirer, everyone assumed you needed &gt;50% hashpower to earn more than your fair share. Notice why difficulty retargeting seals the deal: selfish mining lowers the <em>rate</em> of canonical blocks per hour, triggering a downward difficulty retarget that turns a higher <em>share</em> of blocks into higher USD/day profit! Note also that <strong>Stubborn Mining</strong> (Sapirshtein et al. 2016) beats basic Eyal–Sirer slightly by staying secret longer during losing races.
            </p>
          ),
        },
        {
          id: 'sm-defenses',
          title: 'Mitigations: Uniform Tie-Breaking & Unforgeable Progress',
          tag: 'Production',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>1. Uniform Random Tie-Breaking</div>
                <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                  Instead of &quot;mine on the first block I saw&quot; (which rewards fast attacker peering <code>γ → 1</code>), Eyal–Sirer proposed choosing <strong>randomly</strong> among tied blocks — pushing <code>γ → 0.5</code> and locking the threshold at <strong>25%</strong>.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>2. Fruitchains / Sub-Blocks / BlockDAG</div>
                <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                  Counting <strong>uncle/off-chain blocks</strong> toward rewards or chain weight (Ethereum GHOST pre-Merge, Kaspa GHOSTDAG, Fruitchains) ensures honest work isn&apos;t wiped to zero during forks — cutting selfish-mining profit dramatically!
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              In real production Bitcoin, miners stick to first-seen because uniform tie-breaking only raises the threshold from ~0% to 25% — and creates incentives to ignore it. Fortunately, real pools hold a visible reputation with miners who quickly leave if withheld blocks are caught (plus Stratum v2 limits opaque withholding!).
            </p>
          ),
        },
        {
          id: 'sm-check',
          title: 'Checkpoint: Selfish Mining Threshold',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Using Eyal–Sirer’s exact threshold α > (1 − γ) / (3 − 2γ), if a selfish mining pool has γ = 0 (ZERO honest miners ever pick its block during a tie), what minimum hashpower share α makes selfish mining profitable?"
              options={[
                { id: 'a', label: '0%' },
                { id: 'b', label: '25.0%' },
                { id: 'c', label: '33.3% (1/3 of total hashpower).' },
                { id: 'd', label: '50.1%' },
              ]}
              correctId="c"
              explanation="Plugging γ = 0 into (1 − γ) / (3 − 2γ) yields 1/3 ≈ 33.3%! Even if the attacker loses EVERY single tie race (state 0′), withholding leads of 2+ blocks still wastes enough honest work to beat honest mining above 33.3%."
            />
          ),
          notes: (
            <p>
              Notice how intuitive the boundary checks are: γ = 0 → 1/3; γ = 0.5 → 1/4; γ = 1 → 0.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ghost-blockdag-stratumv2',
      number: '4.2.3',
      title: 'GHOST, BlockDAG (GHOSTDAG / Kaspa) & Stratum v2',
      depth: 'sota',
      summary:
        'Scale Proof-of-Work without shrinking security via greedy heaviest-subtree (GHOST) and parallel BlockDAG ordering (PHANTOM/GHOSTDAG), modernize mining pool coordination with encrypted Stratum v2, and explore attacks in the interactive lab.',
      terms: ['GHOST', 'BlockDAG', 'GHOSTDAG (Kaspa)', 'Stratum v2', 'Job Negotiation'],
      slides: [
        {
          id: 'ghost-blockdag-sota',
          title: 'Solving the Fast-Block Orphan Wall: GHOST & BlockDAG',
          subtitle: 'Instead of throwing competing blocks in the trash, merge them into consensus weight',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>GHOST (Sompolinsky–Zohar 2013)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Longest-chain ignores orphaned honest blocks, letting attackers with 30% overtake a heavily forking chain. <strong>GHOST (Greedy Heaviest-Observed Sub-Tree)</strong> counts <em>all</em> valid sibling blocks inside a subtree toward fork weight — preserving ~50% threshold security even at higher orphan rates!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>BlockDAG: PHANTOM / GHOSTDAG (Kaspa)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Instead of 1 parent hash per block, every block references <strong>all current DAG tips</strong>. Nodes run a greedy k-cluster algorithm distinguishing well-connected honest (<em>blue</em>) blocks from sparse attacker (<em>red</em>) blocks, producing a deterministic total order at <strong>1–10 blocks per second!</strong>
                  </p>
                </div>
              </div>
              <Callout kind="production" title="Stratum v2: Encrypting &amp; Decentralizing Mining Pools">
                Legacy Stratum v1 sent plaintext JSON over TCP (vulnerable to <strong>hashrate hijacking MITM attacks</strong>!) and let pool operators pick 100% of included transactions (enabling censorship!). <strong>Stratum v2</strong> adds (1) <strong>AEAD Noise encryption</strong>, (2) compact binary framing (saving ~66% bandwidth), and (3) the <strong>Job Declaration Protocol</strong> letting individual miners build their <em>own</em> block templates!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              BlockDAG + Stratum v2 represent the modern frontier of Proof-of-Work engineering: GHOSTDAG turns propagation concurrency from an enemy into throughput (Kaspa targets 10 BPS via Rust Crescendo upgrade in 2025), while Stratum v2 slashes pool operator censorship risk without dismantling pool payout smoothing.
            </p>
          ),
        },
        {
          id: 'sm-ds-lab-slide',
          title: 'Interactive Lab: Selfish Mining & Double-Spend Markov Simulator',
          subtitle: 'Sweep attacker hash share α, connectivity γ, and confirmation count z live',
          tag: 'Interactive Lab',
          visual: <SelfishMiningDoubleSpendLab />,
          notes: (
            <p>
              Try two experiments: (1) set <code>γ = 0.5</code> and sweep <code>α</code> slowly past <code>25%</code> — watch the red operating dot cross above the dashed honest baseline! Then slide <code>γ</code> to <code>1.0</code> and watch selfish mining beat honest mining at <em>every</em> share. (2) Set <code>α = 0.30</code> and check how many confirmations <code>z</code> you need before the bar drops below 1%.
            </p>
          ),
        },
        {
          id: 'blockdag-check',
          title: 'Checkpoint: Stratum v2 Censorship Resistance',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which specific centralization problem in Bitcoin mining does Stratum v2’s optional Job Declaration Protocol directly address?"
              options={[
                { id: 'a', label: 'It eliminates the need for SHA-256 ASICs.' },
                { id: 'b', label: 'It shifts transaction selection from a handful of central pool operators back to individual contributing miners while preserving pooled payout variance smoothing.' },
                { id: 'c', label: 'It lowers the 21 million BTC supply cap.' },
                { id: 'd', label: 'It replaces the 80-byte block header with a Verkle tree.' },
              ]}
              correctId="b"
              explanation="In legacy Stratum v1, 2–3 dominant mining pools control the block templates (transaction censorship) for hundreds of thousands of miners. Stratum v2’s Job Declaration Protocol lets individual miners construct and propose their own transaction sets while still sharing pooled rewards."
            />
          ),
          notes: (
            <p>
              That wraps up Proof-of-Work — next in Chapter 5, we replace energy-burning hash puzzles with bonded economic stake and deterministic finality!
            </p>
          ),
        },
      ],
    },
  ],
};
