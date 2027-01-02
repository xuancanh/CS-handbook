import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, SequenceDiagram } from '@/primitives';
import { RollupFraudZkPeerDasLab } from './labs/RollupFraudZkPeerDasLab';

function BisectionSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Interactive bisection fraud proof narrowing a disputed trace from 1024 steps down to 1 single instruction on L1"
    >
      <text x="20" y="28" fontSize="12" fontWeight="700" fill="var(--text)">Round 0: Full Claim (N = 16 steps)</text>
      <rect x="20" y="38" width="760" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="40" y="54" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">0 (agree)</text>
      <text x="400" y="54" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">mid = 8 (query!)</text>
      <text x="760" y="54" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">16 (dispute)</text>

      <text x="20" y="88" fontSize="12" fontWeight="700" fill="var(--text)">Round 1: Mid=8 AGREES → Keep Right Half [8, 16]</text>
      <rect x="400" y="98" width="380" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="420" y="114" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">8 (agree)</text>
      <text x="590" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">mid = 12</text>
      <text x="760" y="114" textAnchor="end" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">16 (dispute)</text>

      <text x="20" y="148" fontSize="12" fontWeight="700" fill="var(--text)">Round 2–4: Narrow to 1 Single Step [11, 12] → Execute One-Step Proof on L1!</text>
      <rect x="542" y="158" width="48" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="566" y="176" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">11→12</text>
      <text x="604" y="176" fontSize="11" fill="var(--text-secondary)">L1 executes 1 opcode &amp; slashes cheater</text>
      <text x="20" y="206" fontSize="10.5" fill="var(--text-muted)">General cost: O(log₂ N) challenge rounds + O(1) L1 execution instead of replaying all N steps on-chain.</text>
    </svg>
  );
}

const BISECT_PYTHON = `def bisect_dispute(honest_states, claimed_states):
    lo, hi = 0, len(honest_states) - 1
    assert honest_states[lo] == claimed_states[lo]
    assert honest_states[hi] != claimed_states[hi]

    rounds = 0
    while hi - lo > 1:
        mid = (lo + hi) // 2
        rounds += 1
        if honest_states[mid] == claimed_states[mid]:
            # First divergence MUST be in [mid, hi]
            lo = mid
        else:
            # Divergence happened at or before mid
            hi = mid

    # Now [lo, lo + 1] is the EXACT disputed instruction!
    return lo, hi, rounds  # O(log2 N) rounds, 1 step executed on L1`;

export const channelsAndOptimisticRollupsTopic: Topic = {
  id: 'channels-and-optimistic-rollups',
  number: '7.1',
  title: 'Payment Channels & Optimistic Rollups (Bisection & BoLD)',
  summary:
    'Scaling Layer 1 without sacrificing verification: Lightning Network HTLC payment channels, Optimistic Rollup state roots, Arbitrum Nitro bisection fraud proofs, and BoLD delay-attack resistance.',
  status: 'ready',
  sections: [
    {
      id: 'payment-channels-lightning',
      number: '7.1.1',
      title: 'Payment Channels and the Lightning Network',
      depth: 'concept',
      summary:
        'Move millions of micropayments off-chain between two locked peers, using signed commitment transactions and HTLCs for trustless multi-hop routing.',
      terms: ['Payment Channel', 'Lightning Network', 'Commitment Tx', 'Revocation Key', 'HTLC', 'Watchtower'],
      slides: [
        {
          id: 'ln-primer',
          title: 'Off-Chain Channels: Only Open & Close Hit Layer 1',
          subtitle: 'Two users lock funds once on-chain, then exchange unlimited instant signed balance updates off-chain.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Lightning Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Funding Tx</strong></span><span>2-of-2 multisig deposit locked on L1</span></div>
                  <div className="kv-row"><span><strong>Commitment Tx</strong></span><span>Signed split of channel balance (broadcastable anytime)</span></div>
                  <div className="kv-row"><span><strong>Revocation Key</strong></span><span>Lets peer steal 100% if you broadcast an OLD state</span></div>
                  <div className="kv-row"><span><strong>HTLC</strong></span><span>Hash Time-Locked Contract for atomic multi-hop routing</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why State Channels Hit a Ceiling</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Channels require <strong>upfront capital locked</strong> along every hop, <strong>always-online
                  watchtowers</strong> to catch stale-state cheating during the dispute timelock, and do not
                  generalize cleanly to open-membership DeFi pools where anyone can swap.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Lightning settles coffee payments in milliseconds for fractions of a cent while inheriting Bitcoin&apos;s
              security. Yet its <em>liveness requirement</em> and <em>liquidity lockup</em> motivated the shift
              toward <strong>rollups</strong>, where transaction data is posted to L1 so anyone can reconstruct
              global shared state.
            </p>
          ),
        },
        {
          id: 'ln-htlc-seq',
          title: 'Multi-Hop Routing With HTLCs (Atomic Hashlocks)',
          subtitle: 'Alice pays Carol through Bob without trusting Bob — either every hop settles or none do.',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="3-Hop Lightning Payment: Alice → Bob → Carol (0.01 BTC)"
              actors={[
                { id: 'a', label: 'Alice', sublabel: 'Sender' },
                { id: 'b', label: 'Bob', sublabel: 'Routing Node' },
                { id: 'c', label: 'Carol', sublabel: 'Receiver' },
              ]}
              steps={[
                { from: 'c', to: 'a', label: 'Invoice: H = SHA256(r)', detail: 'Carol picks secret preimage r and shares ONLY its hash H.' },
                { from: 'a', to: 'b', label: 'HTLC(H, t=48h, 0.0101)', detail: 'Alice locks 0.0101 BTC (includes 0.0001 routing fee) redeemable with r before 48h.' },
                { from: 'b', to: 'c', label: 'HTLC(H, t=24h, 0.0100)', detail: 'Bob mirrors a SHORTER timelock (24h) so he has time to claim Alice’s hop after learning r.' },
                { from: 'c', to: 'b', label: 'Reveal secret r', detail: 'Carol reveals r to Bob and receives 0.0100 BTC instantly.', kind: 'return' },
                { from: 'b', to: 'a', label: 'Claim with r', detail: 'Bob uses the exact same r to collect 0.0101 BTC from Alice, keeping 0.0001 fee.', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              Notice the <strong>decreasing timelock delta</strong> (<code>48h → 24h</code>). If Bob revealed
              <code>r</code> to Alice after 48h expired, he&apos;d lose money — the 24-hour buffer guarantees
              Bob safely collects from Alice whenever Carol collects from Bob.
            </p>
          ),
        },
        {
          id: 'ln-q1',
          title: 'Check: Why Lightning Uses Revocation Justice Penalties',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Suppose Alice had 0.8 BTC in state #1, then paid Bob 0.5 BTC so state #2 gives Alice 0.3 BTC and Bob 0.7 BTC. What stops Alice from going offline and broadcasting the older state #1 on Bitcoin L1?"
              options={[
                { id: 'a', label: 'Bitcoin miners automatically detect old channel sequence numbers.' },
                { id: 'b', label: 'Bob must lock 2 BTC of extra collateral inside every HTLC invoice.' },
                { id: 'c', label: 'Alice’s private key is deleted by her wallet immediately after state #2.' },
                { id: 'd', label: 'State #1 outputs cannot be spent by Alice until a timelock expires, while Bob holds a revocation key allowing him to claim Alice’s ENTIRE 0.8 BTC balance as a penalty.' },
              ]}
              correctId="d"
              explanation="Each state update exchanges revocation secrets for the prior state. If Alice cheats by publishing state #1, Bob (or a watchtower) sweeps 100% of the channel via the penalty branch before Alice's timelock matures."
            />
          ),
          notes: <p>This punishment mechanism makes cheating strictly unprofitable as long as Bob or a watchtower checks L1 once per timelock window.</p>,
        },
      ],
    },
    {
      id: 'optimistic-rollups-bisection',
      number: '7.1.2',
      title: 'Optimistic Rollups and Interactive Bisection Fraud Proofs',
      depth: 'mechanism',
      summary:
        'Execute transactions off-chain, post compressed batch data to L1, assume validity by default, and settle disputes by bisecting down to one single opcode.',
      terms: ['Optimistic Rollup', 'Sequencer', 'State Root', 'Challenge Window', 'Bisection', 'One-Step Proof'],
      slides: [
        {
          id: 'op-primer',
          title: 'Optimistic Rollups: Execute Off-Chain, Verify Only on Dispute',
          subtitle: 'Instead of re-running 10,000 L2 transactions on L1, post the data and give watchers 7 days to object.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Rollup Roles &amp; Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Sequencer</strong></span><span>Orders L2 txs &amp; publishes compressed batches to L1</span></div>
                  <div className="kv-row"><span><strong>State Root</strong></span><span>32-byte Merkle root summarizing all L2 balances</span></div>
                  <div className="kv-row"><span><strong>Challenge Window</strong></span><span>~7-day period before L2→L1 withdrawals finalize</span></div>
                  <div className="kv-row"><span><strong>Fraud Proof</strong></span><span>Cryptographic proof that a posted state root is wrong</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why Data MUST Still Be Posted to L1</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If the sequencer only posted a state root without transaction inputs, nobody could recompute
                  L2 state to notice fraud or construct a proof. Posting batch bytes to L1 (now via
                  <strong> EIP-4844 blobs</strong>) preserves <strong>1-of-N honest verifier</strong> security:
                  <em> just ONE honest watcher can stop a fraudulent withdrawal!</em>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Rollups trade <em>execution</em> off-chain while keeping <strong>data availability and settlement</strong>
              on Ethereum L1. Optimistic rollups like Arbitrum and OP Mainnet minimize proving cost — zero
              expensive ZK proofs during normal operation — at the cost of a <strong>7-day L1 withdrawal delay</strong>
              (though liquidity bridges offer instant exits for a small fee).
            </p>
          ),
        },
        {
          id: 'bisect-diagram',
          title: 'Interactive Bisection: Shrinking Millions of Steps to One Opcode',
          subtitle: 'Instead of replaying an entire block on L1, defender and challenger run a binary search.',
          tag: 'Diagram',
          visual: <BisectionSvg />,
          notes: (
            <p>
              Suppose an L2 block executes <strong>1 billion WASM instructions</strong> (like Arbitrum Nitro).
              Replaying 1 billion steps on Ethereum L1 is impossible. Using binary search over intermediate
              state-hash checkpoints, <code>log₂(1,000,000,000) ≈ 30</code> tiny rounds pinpoint the exact
              instruction <code>i → i+1</code> where the two parties first disagree. L1 then simulates
              <em> that one single instruction</em> inside a tiny on-chain verifier!
            </p>
          ),
        },
        {
          id: 'bisect-code',
          title: 'Walkthrough: The Bisection Loop in 15 Lines',
          subtitle: 'Exact binary-search invariant guaranteeing progress even against a dishonest responder.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Interactive Fraud-Proof Bisection (Python)"
              filename="bisect_fraud_proof.py"
              language="python"
              code={BISECT_PYTHON}
              steps={[
                { title: 'Preconditions', lines: [2, 4], explanation: 'Both parties agree on the pre-state root (index 0) and disagree on the post-state root (index N-1). By discrete intermediate value theorem, a first divergence MUST exist.' },
                { title: 'Halve interval', lines: [7, 15], explanation: 'If the midpoint hashes match, any bug lies strictly to the right ([mid, hi]). If they differ, the earliest bug lies at or before mid ([lo, mid]).' },
                { title: 'One-Step Proof', lines: [17, 18], explanation: 'Once hi == lo + 1, both parties agree on the input state at `lo` and disagree on the output at `lo + 1`. L1 executes just 1 step and slashes the liar.' },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how the invariant holds even if the dishonest party posts random hashes at midpoints:
              if they lie at <code>mid</code>, the interval still cuts in half and traps them in an indefensible
              single step!
            </p>
          ),
        },
        {
          id: 'op-q2',
          title: 'Check: Bisection Round Count',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An Optimistic Rollup block executes 1,048,576 (2²⁰) VM steps and a challenger disputes its state root. How many interactive bisection rounds are needed to isolate the single disputed instruction?"
              options={[
                { id: 'a', label: '1,048,576 rounds (linear scan).' },
                { id: 'b', label: '20 rounds (log₂ 2²⁰ = 20), followed by 1 single-step execution on L1.' },
                { id: 'c', label: '1,024 rounds (square-root search).' },
                { id: 'd', label: 'Zero rounds — L1 directly replays the entire block in calldata.' },
              ]}
              correctId="b"
              explanation="Each round halves the remaining interval [lo, hi]. Starting from 2²⁰ steps takes exactly 20 halvings to reach width 1, keeping L1 verification gas O(log N)."
            />
          ),
          notes: <p>In practice Arbitrum Nitro uses k-ary dissection (e.g., splitting into 40 segments per round) to shrink the number of L1 transactions even further.</p>,
        },
      ],
    },
    {
      id: 'bold-and-rollup-lab',
      number: '7.1.3',
      title: 'BoLD, Delay Attacks and Interactive Rollup Lab',
      depth: 'internals',
      summary:
        'Why naive pairwise fraud proofs are vulnerable to Sybil delay attacks, how BoLD bounds confirmation delay, and hands-on experimentation.',
      terms: ['BoLD', 'Delay Attack', 'All-vs-All', 'Stage 1 / Stage 2', 'Security Council'],
      slides: [
        {
          id: 'bold-theory',
          title: 'BoLD (Bounded Liquidity Delay) & Stage-2 Decentralization',
          subtitle: 'In naive 1-vs-1 tournaments, a wealthy attacker can stall L2 withdrawals indefinitely by spawning dummy challengers.',
          tag: 'Internals',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Delay Attack on Pairwise Games</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If a rollup must resolve disputes 1-vs-1 sequentially, an attacker with <em>k</em> bonds opens
                  <em> k</em> fake challenges against the honest claim. Every lost challenge buys extra clock
                  time, draining the honest defender&apos;s capital or stalling withdrawals for weeks!
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>BoLD Fix (All-vs-All History Commitments)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  BoLD groups all defenders of the same history into a <strong>single pool</strong> playing
                  in parallel against rival pools. Even with infinite attacker funds, total confirmation delay
                  is strictly bounded to <strong>at most ~1 extra challenge period</strong> (2× total max),
                  unlocking permissionless <strong>Stage-2</strong> fraud proofs.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              L2Beat defines rollup maturity in stages: <strong>Stage 0</strong> (training wheels / trusted
              proposer), <strong>Stage 1</strong> (permissioned/semi-open proof system + Security Council escape
              hatch), and <strong>Stage 2</strong> (fully permissionless proofs with no unilateral admin overrides
              and ≥30-day upgrade timelocks).
            </p>
          ),
        },
        {
          id: 'l2-lab-slide',
          title: 'Interactive Lab: Bisection, PeerDAS & Rollup Cost Model',
          subtitle: 'Step through a 1,024-step fraud proof, test 2D Reed-Solomon withholding detection, and compare L1 fees.',
          tag: 'Interactive Lab',
          visual: <RollupFraudZkPeerDasLab />,
          notes: (
            <p>
              Explore all three tabs — we&apos;ll revisit PeerDAS and blob costs in Sections 7.2 and 7.3 as well!
            </p>
          ),
        },
        {
          id: 'op-q3',
          title: 'Check: What Attack Does BoLD Eliminate?',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What is the primary vulnerability that Arbitrum's BoLD protocol solves compared to classic 1-vs-1 dispute games?"
              options={[
                { id: 'a', label: 'A Sybil attacker stalling L2 withdrawal finality indefinitely by forcing the honest party into a linear chain of sequential delay challenges.' },
                { id: 'b', label: 'EVM contracts running out of gas during ERC-20 transfers.' },
                { id: 'c', label: 'Loss of KZG trusted setup entropy during blob verification.' },
                { id: 'd', label: 'Sequencers failing to sign EIP-712 typed messages.' },
              ]}
              correctId="a"
              explanation="BoLD enables permissionless validation with a strictly bounded worst-case delay by making rival state-history claims compete in parallel pooled tournaments rather than serial 1-vs-1 matches."
            />
          ),
          notes: <p>Because an honest party only needs to fund ONE winning bond rather than matching every attacker Sybil linearly, BoLD removes the economic DoS barrier to permissionless fraud proofs.</p>,
        },
      ],
    },
  ],
};
