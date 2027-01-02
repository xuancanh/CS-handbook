import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, MathFormula } from '@/primitives';
import { AmmSandwichMevPbsLab } from './labs/AmmSandwichMevPbsLab';

function SandwichSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Three-transaction AMM sandwich attack ordering inside a single block"
    >
      <rect x="24" y="34" width="220" height="106" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="134" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">1. Front-Run (Attacker)</text>
      <text x="134" y="83" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">High priority tip → ordered 1st</text>
      <text x="134" y="103" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Buys ETH → pushes price UP</text>
      <text x="134" y="123" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">e.g. $3,000 → $3,030</text>

      <rect x="290" y="34" width="220" height="106" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="400" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">2. Victim Swap (Alice)</text>
      <text x="400" y="83" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Executes at inflated price!</text>
      <text x="400" y="103" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Buys ETH → pushes UP more</text>
      <text x="400" y="123" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">e.g. $3,030 → $3,080</text>

      <rect x="556" y="34" width="220" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="666" y="59" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">3. Back-Run (Attacker)</text>
      <text x="666" y="83" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Sells ETH back immediately</text>
      <text x="666" y="103" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Atomic bundle (zero inventory risk)</text>
      <text x="666" y="123" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Pockets price spread − tip</text>

      <line x1="244" y1="87" x2="290" y2="87" stroke="var(--text-muted)" strokeWidth="2" />
      <line x1="510" y1="87" x2="556" y2="87" stroke="var(--text-muted)" strokeWidth="2" />
      <text x="400" y="168" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">All 3 transactions land atomically back-to-back inside the same block via a builder bundle.</text>
    </svg>
  );
}

export const flashBoysAndMevTopic: Topic = {
  id: 'flash-boys-and-mev',
  number: '9.1',
  title: 'MEV, Priority Gas Auctions, Sandwich Attacks & LVR',
  summary:
    'From Flash Boys 2.0 to AMM market microstructure: why transaction ordering creates extractable value, how constant-product AMMs leak value via sandwiches and LVR, and interactive simulation.',
  status: 'ready',
  sections: [
    {
      id: 'flash-boys-pga',
      number: '9.1.1',
      title: 'Flash Boys 2.0 and Priority Gas Auctions (PGAs)',
      depth: 'concept',
      summary:
        'Why block proposers can extract value by inserting, censoring, or reordering transactions — and why naive open-mempool bidding degrades P2P networks.',
      terms: ['MEV', 'Flash Boys 2.0', 'PGA', 'Searcher', 'Arbitrage', 'Liquidation'],
      slides: [
        {
          id: 'mev-primer',
          title: 'What Is MEV (Maximal Extractable Value)?',
          subtitle: 'Daian et al. (2019) proved that transaction ordering in public mempools creates an HFT-style race on-chain.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core MEV Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>MEV</strong></span><span>Max profit from including, excluding, or reordering txs</span></div>
                  <div className="kv-row"><span><strong>Searcher</strong></span><span>Bot scanning mempools for profitable bundles</span></div>
                  <div className="kv-row"><span><strong>PGA</strong></span><span>Bidding war raising gas price in ms for block-top slot</span></div>
                  <div className="kv-row"><span><strong>Good vs Bad MEV</strong></span><span>Arb/liquidations (healthy) vs sandwiches (predatory)</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why PGAs Harmed Public Mempools</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  When two bots spot a $1,000 DEX arbitrage, they spam replacement transactions with slightly
                  higher gas prices every few milliseconds: <code>50 → 55 → 60 → … → 490 gwei</code>.
                  <br /><br />
                  The winner pays <strong>&gt;95% of profit</strong> to the validator, the loser still burns gas
                  on a reverted tx, and the public P2P mempool drowns in spam!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Worse yet, if MEV inside a single past block greatly exceeds the block reward, miners/validators
              even face an incentive to <strong>reorg (time-bandit attack)</strong> the chain to steal that
              block&apos;s MEV for themselves! Moving bidding to private off-chain relays (Flashbots) eliminated
              public PGA spam and reduced wasted revert gas.
            </p>
          ),
        },
        {
          id: 'mev-q1',
          title: 'Check: Why PGAs Converge Toward Zero Searcher Margin',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In an open Priority Gas Auction for a risk-free $1,000 arbitrage opportunity between two equally fast bots, where does almost all of the $1,000 eventually go?"
              options={[
                { id: 'a', label: 'To the block producer/validator via escalating gas fees/tips as bots outbid each other up to the break-even profit.' },
                { id: 'b', label: 'Back to the retail trader who created the price imbalance.' },
                { id: 'c', label: 'Burned by the EVM stack underflow handler.' },
                { id: 'd', label: 'Split equally among all Ethereum full nodes.' },
              ]}
              correctId="a"
              explanation="Classic all-pay/first-price bidding competition pushes rational searchers to bid close to 100% of the arbitrage value minus execution costs, transferring the surplus to the block proposer."
            />
          ),
          notes: <p>This economic gravity toward validators is the root reason MEV shapes consensus centralization.</p>,
        },
      ],
    },
    {
      id: 'cpmm-sandwich',
      number: '9.1.2',
      title: 'Constant-Product AMMs and Sandwich Attacks',
      depth: 'mechanism',
      summary:
        'Derive exact price impact on Uniswap v2 x·y = k pools and trace a 3-transaction sandwich step-by-step by hand.',
      terms: ['CPMM', 'x·y = k', 'Price Impact', 'Slippage Tolerance', 'Front-Run', 'Back-Run'],
      slides: [
        {
          id: 'sandwich-diagram',
          title: 'Anatomy of a 3-Transaction Sandwich Attack',
          subtitle: 'If a retail swap tolerates 3% slippage, an attacker safely captures ~2.9% by wrapping it.',
          tag: 'Diagram',
          visual: <SandwichSvg />,
          notes: (
            <p>
              Unlike pure arbitrage (which helps synchronize DEX prices to CEX prices), a <strong>sandwich
              attack</strong> is strictly zero-sum extraction from a user who broadcast a swap with generous
              slippage tolerance into the public mempool.
            </p>
          ),
        },
        {
          id: 'cpmm-math',
          title: 'Constant-Product AMM Swap Formula & Worked Example',
          subtitle: 'Every reserve trade keeps k = x · y constant (ignoring the 0.3% fee γ for intuition).',
          tag: 'Math',
          visual: (
            <Derivation
              title="Exact CPMM Output Amount (x · y = k)"
              revealAllByDefault
              steps={[
                {
                  label: '1. Invariant before and after adding Δx',
                  tex: '(x + \\Delta x)(y - \\Delta y) = x \\cdot y',
                  note: 'x, y = pool reserves of token X and Y; Δx = user input; Δy = output received.',
                },
                {
                  label: '2. Solve for output Δy (with fee factor f = 1 − γ)',
                  tex: '\\Delta y = \\frac{y \\cdot (f \\cdot \\Delta x)}{x + (f \\cdot \\Delta x)}',
                  note: 'Larger Δx relative to reserve x causes steeper price impact (hyperbolic slippage curve).',
                },
                {
                  label: '3. Tiny pool check: x = 100 ETH, y = 300,000 USDC, buy with Δy = 30,000 USDC',
                  tex: '\\Delta x = \\frac{100 \\times 30{,}000}{300{,}000 + 30{,}000} = 9.091\\text{ ETH}',
                  note: 'Effective price = $3,300/ETH vs $3,000 spot (+10% price impact on a 10%-of-pool trade!).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Because the output formula is <strong>convex</strong>, splitting one trade into two pushes the
              victim further down the hyperbola — handing the attacker a risk-free profit whenever the victim&apos;s
              <code>amountOutMin</code> is looser than actual price impact.
            </p>
          ),
        },
        {
          id: 'mev-q2',
          title: 'Check: Why Private RPCs & Tight Slippage Stop Sandwiches',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which defense MOST directly stops a public-mempool sandwich bot from extracting value on your Uniswap swap?"
              options={[
                { id: 'a', label: 'Setting slippage tolerance to 20% so the trade never reverts.' },
                { id: 'b', label: 'Submitting via a private RPC / OFA (so bots cannot see your pending trade) AND setting tight slippage tolerance (`amountOutMin`) matching fair price impact.' },
                { id: 'c', label: 'Using an EIP-1153 transient storage variable in your MetaMask wallet.' },
                { id: 'd', label: 'Increasing your transaction gas limit to 30,000,000 gas.' },
              ]}
              correctId="b"
              explanation="Hiding the pending swap prevents front-running before inclusion; tight slippage bounds guarantee that even if leaked, the trade reverts rather than letting an attacker profit."
            />
          ),
          notes: <p>Note: overly tight slippage during high volatility can cause failed swaps that still cost gas — which is why batch auctions and intent solvers are so popular.</p>,
        },
      ],
    },
    {
      id: 'lvr-lp-economics',
      number: '9.1.3',
      title: 'Loss-Versus-Rebalancing (LVR) & Interactive Lab',
      depth: 'internals',
      summary:
        'Why passive AMM liquidity providers systematically lose money to informed arbitrageurs whenever external market prices move — quantified cleanly by LVR.',
      terms: ['LVR', 'Adverse Selection', 'Impermanent Loss', 'Arbitrage Leakage', 'Volatility'],
      slides: [
        {
          id: 'lvr-formula',
          title: 'LVR: Quantifying AMM Adverse Selection',
          subtitle: 'Milionis et al. (2022) showed AMMs quote stale prices between blocks, bleeding value continuously to arbitrageurs.',
          tag: 'Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MathFormula
                display
                tex="\text{LVR}(t) = \int_0^t \frac{\sigma^2}{8}\, V(s)\, ds \quad \Longrightarrow \quad \text{Daily LVR} \approx \frac{\sigma_{\text{daily}}^2}{8} \cdot \text{TVL}"
              />
              <Callout kind="invariant" title="Variable Definitions & Intuition">
                <strong>σ</strong> = asset volatility (std dev of log returns), <strong>V</strong> = total pool
                value (TVL). Unlike static <em>Impermanent Loss</em> (which reverses if price returns to start),
                <strong> LVR accumulates monotonically forever</strong> every time price wiggles, because each
                arbitrage trade permanently leaks spread to informed searchers!
              </Callout>
              <div className="panel-box">
                <div className="panel-box-title">Quick Rule-of-Thumb Number</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  At 80% annual volatility (<code>σ_daily = 0.80 / √365 ≈ 4.19%</code>), a $10M constant-product
                  pool leaks roughly <code>(0.0419² / 8) × $10M ≈ $2,190/day</code> (~8% APR) purely to CEX-DEX
                  arbitrageurs — swap fees MUST exceed that just for LPs to break even!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Concentrated liquidity (Uniswap v3) amplifies fee yield <em>and</em> LVR inside narrow price ranges.
              Shorter block times shrink stale-price windows and reduce discrete jump loss, though continuous
              volatility LVR persists unless the pool uses dynamic fees, batch auctions, or auctioned top-of-block
              rights (mcAMM / diamond).
            </p>
          ),
        },
        {
          id: 'mev-lab-slide',
          title: 'Interactive Lab: AMM Sandwich, LVR & MEV-Boost Auction',
          subtitle: 'Experiment with slippage guards, volatility vs. fee tier break-even, and PBS builder bidding.',
          tag: 'Interactive Lab',
          visual: <AmmSandwichMevPbsLab />,
          notes: <p>Try cranking victim slippage from 3% down to 0.5% in the Sandwich tab to see exactly where the attack becomes unprofitable or reverts!</p>,
        },
        {
          id: 'lvr-q3',
          title: 'Check: LVR vs. Impermanent Loss',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="If ETH swings wildly from $3,000 → $3,600 → $2,500 → back to $3,000 over one week, what happens to an AMM LP's Impermanent Loss (IL) versus cumulative LVR?"
              options={[
                { id: 'a', label: 'Both IL and LVR drop back to exactly zero.' },
                { id: 'b', label: 'Both IL and LVR double instantly when ETH returns to $3,000.' },
                { id: 'c', label: 'IL returns to zero (ignoring fees), while cumulative LVR stays permanently positive because arbitrageurs captured profits on every swing along the path.' },
                { id: 'd', label: 'LVR is strictly negative when volatility increases.' },
              ]}
              correctId="c"
              explanation="Impermanent loss depends only on start vs. end price ratio; LVR is path-dependent (proportional to variance σ²·t) and irreversibly leaks value to informed arbitrageurs whenever prices move."
            />
          ),
          notes: <p>That insight explains why passive LPs on volatile pairs lose money unless swap fees or MEV recapture offset LVR.</p>,
        },
      ],
    },
  ],
};
