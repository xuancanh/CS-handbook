import type { Topic } from '@/types/content';
import { CheckQuestion, MetricChart } from '@/primitives';
import { BridgeLightClientVerifyLab } from './labs/BridgeLightClientVerifyLab';

export const bridgesAndIntentsTopic: Topic = {
  id: 'bridges-and-intents',
  number: '8.2',
  title: 'Bridge Trust Models & Cross-Chain Intents (ERC-7683)',
  summary:
    'Comparing externally verified (multisig), optimistically verified, and natively/ZK-verified bridges — plus how intent-based protocols like ERC-7683 deliver 2-second cross-chain UX.',
  status: 'ready',
  sections: [
    {
      id: 'bridge-taxonomy',
      number: '8.2.1',
      title: 'Trusted vs. Optimistic vs. Validity Bridges',
      depth: 'concept',
      summary:
        'Every bridge chooses who attests that Chain A locked funds before Chain B mints wrapped tokens.',
      terms: ['Lock-and-Mint', 'Burn-and-Mint', 'Canonical Bridge', 'Wrapped Asset', 'Security Trilemma'],
      slides: [
        {
          id: 'bridge-trilemma',
          title: 'The Interoperability Spectrum: Who Do You Trust?',
          subtitle: 'No bridge can escape trade-offs among trustlessness, speed, and gas efficiency.',
          tag: 'Comparison',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Trusted / Multisig</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Small committee (e.g. 5/9 or MPC/TSS) signs withdrawals. Fast &amp; cheap, but <strong>compromise
                    the committee → print unbacked tokens forever</strong>.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Optimistic (Watchers)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Relayer posts root; anyone can challenge fraud within a dispute window (e.g. 30 min).
                    1-of-N honest watcher safety, slower native finality.
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Validity / ZK Light Client</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Destination contract mathematically verifies origin consensus + Merkle inclusion.
                    Strongest trust model; relies only on origin chain + verifier soundness.
                  </div>
                </div>
              </div>
              <MetricChart
                title="Bridge Risk Exposure (Max Historical Exploit Class, Illustrative USD)"
                defaultScale="log"
                items={[
                  { label: 'Ronin (5/9 Multisig Key Hack)', sublabel: '2022 · Trusted validator set', value: 625, displayValue: '$625M', tone: 'danger' },
                  { label: 'Wormhole (Solana Sysvar Bug)', sublabel: '2022 · Verification logic bug', value: 326, displayValue: '$326M', tone: 'danger' },
                  { label: 'Nomad (0x00 Init Root Bug)', sublabel: '2022 · Optimistic bridge contract bug', value: 190, displayValue: '$190M', tone: 'warn' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              <strong>Systemic contagion rule:</strong> A lock-and-mint wrapped token (like <code>wETH</code> or
              <code> wUSDC</code>) is only as safe as the <em>weakest</em> bridge holding its collateral. If
              three lending markets accept that wrapped token as collateral and the bridge is drained, all three
              lending protocols instantly accumulate bad debt!
            </p>
          ),
        },
        {
          id: 'bridge-q4',
          title: 'Check: Why Burn-and-Mint Beats Lock-and-Mint for Native Tokens',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How does Circle's CCTP (burn-and-mint native USDC) avoid one major downside of lock-and-mint wrapped bridges?"
              options={[
                { id: 'a', label: 'It prevents smart contracts from ever transferring USDC.' },
                { id: 'b', label: 'It eliminates the need for any destination chain consensus.' },
                { id: 'c', label: 'It forces users to wait 30 days for every transfer.' },
                { id: 'd', label: 'There is no giant honeypot vault locking wrapped collateral across dozens of separate fragmented bridge tokens; native USDC is burned on source and minted canonically on destination.' },
              ]}
              correctId="d"
              explanation="Lock-and-mint bridges create fragmented wrapped IOUs and massive locked-collateral honeypots. Native burn-and-mint keeps a single canonical token standard across chains (though it still trusts the issuer’s attestation)."
            />
          ),
          notes: <p>Even with burn-and-mint, issuer compromise risk remains — always evaluate both <em>contract risk</em> and <em>trust assumption</em>.</p>,
        },
      ],
    },
    {
      id: 'erc-7683-intents',
      number: '8.2.2',
      title: 'Cross-Chain Intents (ERC-7683) & Verifier Lab',
      depth: 'sota',
      summary:
        'Users sign what outcome they want instead of how to bridge; competing Solvers front instant liquidity and settle back via canonical proofs.',
      terms: ['Intent', 'ERC-7683', 'Solver', 'OriginSettler', 'DestinationSettler', 'Fill'],
      slides: [
        {
          id: 'intent-primer',
          title: 'ERC-7683: Standardizing Cross-Chain Intent Orders',
          subtitle: 'Decouple instant user execution (2 seconds) from slow cross-chain settlement (15 minutes–7 days).',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>ERC-7683 Standard Components</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>CrossChainOrder</strong></span><span>User-signed intent (input, min output, deadline)</span></div>
                  <div className="kv-row"><span><strong>Solver / Filler</strong></span><span>Market maker fronting dest liquidity immediately</span></div>
                  <div className="kv-row"><span><strong>OriginSettler</strong></span><span>Escrows user input; pays solver after proof</span></div>
                  <div className="kv-row"><span><strong>DestinationSettler</strong></span><span>Verifies solver delivered exact min output</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why Users Don’t Take Bridge Exploit Risk</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Once the Solver delivers real native USDC to Alice on Base in 2 seconds, <strong>Alice&apos;s
                  risk is zero</strong>. The Solver absorbs the settlement latency and rebalances inventory
                  across chains in bulk using canonical rollup/light-client bridges!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Co-authored by Uniswap Labs and Across, <strong>ERC-7683</strong> gives every wallet and solver
              one shared order interface so liquidity isn&apos;t siloed inside proprietary bridge UIs.
            </p>
          ),
        },
        {
          id: 'bridge-lab-slide',
          title: 'Interactive Lab: SPV Verifier, Bridge Trust Matrix & ERC-7683',
          subtitle: 'Tamper with a Merkle deposit proof, compare bridge blast radii, and step through an intent fill.',
          tag: 'Interactive Lab',
          visual: <BridgeLightClientVerifyLab />,
          notes: (
            <p>
              Try flipping <em>Corrupt Merkle Sibling</em> or toggling <em>Simulate Malicious Solver</em> in the
              ERC-7683 tab to see how cryptographic invariants protect users automatically.
            </p>
          ),
        },
        {
          id: 'intent-q5',
          title: 'Check: Who Bears Settlement Finality Delay in ERC-7683?',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In an ERC-7683 intent swap from Optimism to Arbitrum, Alice receives her destination tokens in ~2 seconds even though the canonical Optimism bridge has a 7-day challenge window. Who absorbs the settlement wait?"
              options={[
                { id: 'a', label: 'The Solver (liquidity provider), who fronts destination capital immediately and gets repaid from origin escrow once settlement proof finalizes.' },
                { id: 'b', label: 'Ethereum validators, who advance Alice ETH out of block rewards.' },
                { id: 'c', label: 'Nobody — ERC-7683 removes the Optimism 7-day challenge window entirely.' },
                { id: 'd', label: 'Alice’s wallet, which hides the pending failure until day 7.' },
              ]}
              correctId="a"
              explanation="Solvers take on short-term capital lockup and settlement timing risk in exchange for a small competitive spread (often just a few basis points), giving end users instant native assets."
            />
          ),
          notes: <p>Intent protocols shift finality wait from end-users to professional market makers who rebalance net flows efficiently.</p>,
        },
      ],
    },
  ],
};
