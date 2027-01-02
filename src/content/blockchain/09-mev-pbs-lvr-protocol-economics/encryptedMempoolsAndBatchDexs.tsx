import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough } from '@/primitives';

const COW_SOLVER_PYTHON = `def solve_uniform_clearing_batch(orders, amm_spot_price):
    """
    orders: list of (side, amount_in, limit_price)
    First net Coincidence of Wants (CoW) directly peer-to-peer at amm_spot_price!
    """
    buy_eth_usdc = sum(o["amount"] for o in orders if o["side"] == "BUY")
    sell_eth_usdc = sum(o["amount"] * amm_spot_price for o in orders if o["side"] == "SELL")

    # Peer-to-peer matched volume avoids AMM fees AND sandwich attacks completely!
    matched_usdc = min(buy_eth_usdc, sell_eth_usdc)
    residual_usdc = abs(buy_eth_usdc - sell_eth_usdc)
    residual_side = "BUY" if buy_eth_usdc > sell_eth_usdc else "SELL"

    return {
        "clearing_price": amm_spot_price,
        "p2p_cow_matched": matched_usdc,
        "routed_to_amm": residual_usdc,
        "residual_side": residual_side,
    }`;

export const encryptedMempoolsAndBatchDexsTopic: Topic = {
  id: 'encrypted-mempools-and-batch-dexs',
  number: '9.3',
  title: 'Encrypted Mempools, Batch Auctions & Uniswap v4 Hooks',
  summary:
    'Eliminating ordering-based MEV at the protocol and application layer: threshold-encrypted mempools, CoW Swap uniform-clearing batch auctions, and programmable Uniswap v4 hooks.',
  status: 'ready',
  sections: [
    {
      id: 'encrypted-mempools-cow-hooks',
      number: '9.3.1',
      title: 'Encrypted Mempools, CoW Swap & Uniswap v4 Hooks',
      depth: 'sota',
      summary:
        'Stop leaking pending intent before ordering is locked, net opposite orders peer-to-peer at one uniform clearing price, and customize AMM fee curves via singleton hooks.',
      terms: ['Encrypted Mempool', 'Threshold Encryption', 'Batch Auction', 'CoW Swap', 'Uniform Clearing Price', 'Uniswap v4 Hooks'],
      slides: [
        {
          id: 'enc-mempool-primer',
          title: 'Three Ways to Blind Attackers Before Transaction Ordering',
          subtitle: 'If nobody knows your trade until the block order is locked, front-running becomes impossible.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Threshold Encryption</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Users encrypt txs to a validator committee key (e.g. Shutter). Proposers order ciphertexts
                  blindly; committee decrypts <em>after</em> ordering is finalized.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Timelock Puzzles (VDF)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  No trusted decryption committee needed — anyone can decrypt only after ~T seconds of sequential
                  squaring. Risk: high hardware asymmetry &amp; latency.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Hardware TEEs (SGX/TDX)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Trusted enclaves build blocks privately without seeing/leaking plaintext (used by Flashbots
                  BuilderNet / SUAVE). Risk: side-channel hardware trust.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Important nuance:</strong> Encrypted mempools kill <em>front-running and sandwiching</em>,
              but do not remove <em>back-running/arbitrage</em> — after decryption, the last trader still leaves
              an arbitrage gap for the next block unless paired with a batch auction!
            </p>
          ),
        },
        {
          id: 'cow-code',
          title: 'Walkthrough: CoW Swap Batch Auction & Coincidence of Wants',
          subtitle: 'All traders in a batch share ONE uniform clearing price — making within-batch ordering completely irrelevant!',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Coincidence of Wants (CoW) Netting Model (Python)"
              filename="cow_batch_solver.py"
              language="python"
              code={COW_SOLVER_PYTHON}
              steps={[
                { title: 'Aggregate batch demand', lines: [6, 7], explanation: 'Collect all signed BUY and SELL intents in the same batch window (~12s–30s) rather than executing each sequentially against an AMM curve.' },
                { title: 'Peer-to-peer CoW netting', lines: [10, 10], explanation: 'If Alice buys $100k of ETH and Bob sells $100k of ETH in the same batch, they swap directly — zero AMM LP fee, zero price impact, zero sandwich!' },
                { title: 'Route only net residual', lines: [11, 12], explanation: 'Only the unmatched imbalance hits on-chain liquidity pools, dramatically shrinking total price impact and LVR.' },
              ]}
            />
          ),
          notes: (
            <p>
              Because every ETH/USDC fill in the batch settles at the exact same <strong>uniform clearing price</strong>,
              there is zero advantage to being transaction #1 versus transaction #50 inside the batch — destroying
              intra-batch front-running economically.
            </p>
          ),
        },
        {
          id: 'v4-hooks',
          title: 'Uniswap v4 Singleton & Programmable Hooks',
          subtitle: 'One contract holds every pool (flash accounting with EIP-1153!), while hooks let builders plug in MEV/LVR defenses.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Flash Accounting (Singleton + EIP-1153)</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Instead of transferring ERC-20 tokens at every hop of a 4-pool swap, v4 tracks net deltas in
                  <strong> transient storage (<code>TSTORE</code>)</strong> and transfers only the final net
                  amount once — slashing multi-hop gas dramatically!
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Popular Anti-MEV / LVR Hook Patterns</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Dynamic Fee Hook</strong></span><span>Raises fee γ during high volatility to offset LVR</span></div>
                  <div className="kv-row"><span><strong>TWAMM Hook</strong></span><span>Slices giant whale orders smoothly over hours</span></div>
                  <div className="kv-row"><span><strong>Auction / Tax Hook</strong></span><span>Auctions 1st swap per block; returns bid to LPs!</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how Chapters 6 and 9 connect directly: Cancun&apos;s <strong>EIP-1153 transient storage</strong>
              is the exact EVM primitive that makes Uniswap v4&apos;s singleton flash-accounting pattern cheap enough
              for mainnet production!
            </p>
          ),
        },
        {
          id: 'cow-q7',
          title: 'Check: Why Uniform Clearing Prices Prevent Sandwiches',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How does a CoW Swap batch auction prevent an attacker from front-running Alice's swap inside the same batch?"
              options={[
                { id: 'a', label: 'It charges Alice a 10% emergency MEV penalty.' },
                { id: 'b', label: 'Every matched order for the same token pair in that batch executes at ONE uniform clearing price, eliminating any profit from ordering one trade ahead of another.' },
                { id: 'c', label: 'It splits Alice’s order across 100 separate Ethereum blocks automatically.' },
                { id: 'd', label: 'It executes trades only on weekends when validators are offline.' },
              ]}
              correctId="b"
              explanation="Because intra-batch execution order does not affect the uniform clearing price, a front-runner gets the exact same price as the victim and cannot extract a spread."
            />
          ),
          notes: <p>Combined with peer-to-peer Coincidence of Wants netting, batch auctions simultaneously cut fees and eliminate sandwiching.</p>,
        },
        {
          id: 'v4-q8',
          title: 'Check: Encrypted Mempools vs. Residual Arbitrage',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Even if a blockchain adopts a perfect threshold-encrypted mempool so no validator sees transactions before ordering is finalized, which form of MEV STILL exists?"
              options={[
                { id: 'a', label: 'Plaintext sandwich attacks targeting pending mempool orders.' },
                { id: 'b', label: 'Copying unencrypted EIP-712 swap signatures before block inclusion.' },
                { id: 'c', label: 'Post-state arbitrage / LVR (e.g., racing to arbitrage a DEX pool against Binance right after a large encrypted swap reveals the new pool price).' },
                { id: 'd', label: 'Zero MEV — encrypted mempools make all AMMs permanently risk-free for LPs.' },
              ]}
              correctId="c"
              explanation="Encrypted mempools hide pending user trades before ordering (killing front-running and sandwiches), but as soon as the block executes and reveals new prices, stale-pool arbitrage (LVR) remains."
            />
          ),
          notes: <p>In Chapter 10, we shift to the defensive engineering pillar: securing smart contracts, invariant fuzzing, formal verification, and running resilient production nodes and indexers.</p>,
        },
      ],
    },
  ],
};
