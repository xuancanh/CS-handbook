import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { GasperSlashingFinalityLab } from './labs/GasperSlashingFinalityLab';

export const bftPosSlashingAndRestakingTopic: Topic = {
  id: 'bft-pos-slashing-and-restaking',
  number: '5.2',
  title: 'Slashing Economics, BFT-PoS (CometBFT / Mysticeti), Restaking & 3SF',
  summary:
    'Inactivity leaks that heal >1/3 offline partitions, anti-correlation slashing math, CometBFT vs. Mysticeti DAG-BFT consensus, EigenLayer restaking systemic risk, Single-Slot Finality (3SF), and an interactive Gasper lab.',
  status: 'ready',
  sections: [
    {
      id: 'slashing-inactivity-leak',
      number: '5.2.1',
      title: 'Slashing Economics, Correlation Penalties & The Inactivity Leak',
      depth: 'internals',
      summary:
        'What happens when 40% of Ethereum validators vanish in a catastrophic cloud outage, how quadratic stake drain restores finality automatically, and why correlated double-signs hurt far more than lone operator mistakes.',
      terms: ['Inactivity Leak', 'Correlation Penalty', 'Client Diversity', 'Whistleblower Reward'],
      slides: [
        {
          id: 'inactivity-leak-math',
          title: 'Healing a Catastrophic Partition: The Inactivity Leak',
          subtitle: 'If 40% of validators go offline, finality halts — until the leak drains them below 33.3%',
          tag: 'Mechanism + Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">How Quadratic Drain Works</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  If more than 4 epochs pass without finalizing (because &gt;1/3 of stake is offline or partitioned), Ethereum enters <strong>Inactivity Leak</strong> mode. Online validators earn zero extra reward, while <strong>offline validators lose stake at an accelerating quadratic rate</strong>:
                </p>
                <MathFormula tex="\text{cumulative drain}(d) \propto d^2 \quad (d = \text{epochs since finality})" display />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Why? As the offline side shrinks, the surviving online partition&apos;s <em>relative share</em> rises back toward <strong>66.7%</strong> — automatically resuming Casper FFG finality without any human emergency fork! (Notice: during a true 50/50 split, <em>both</em> halves eventually finalize independently — sacrificing safety briefly to survive WW3.)
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Correlation Penalty (Anti-Centralization Incentive)</div>
                <MathFormula tex="\text{Slashed Stake} = \min\!\left(100\%,\; 3 \times \frac{S_{\text{slashed, 36d}}}{S_{\text{total}}}\right)" display />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Accidentally running duplicate keys on <strong>1 validator</strong> loses ~1% (~0.32–1 ETH after Electra/Pectra updates). A buggy supermajority client or coordinated attack double-signing <strong>≥ 33.4%</strong> of stake triggers <strong>3 × 33.4% = 100% total annihilation!</strong>
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              The correlation penalty is why <strong>client diversity</strong> (running minority clients like Besu, Nethermind, Teku, Nimbus, Lodestar instead of everyone running one client!) is life-or-death for Ethereum operators: a bug in a 66% majority client could slash 100% of every validator running it simultaneously.
            </p>
          ),
        },
        {
          id: 'slashing-check',
          title: 'Checkpoint: Correlation Penalty Math',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Using Ethereum’s correlation penalty formula min(100%, 3 × S_slashed / S_total), roughly what percentage of stake is slashed if a coordinated cartel representing 20% of total validators gets caught equivocating inside the same 36-day window?"
              options={[
                { id: 'a', label: '60% of each caught validator’s stake (3 × 20%).' },
                { id: 'b', label: '2% flat — identical to a single accidental double-sign.' },
                { id: 'c', label: '6.67% (20% / 3).' },
                { id: 'd', label: '0% unless the chain also enters inactivity leak.' },
              ]}
              correctId="a"
              explanation="The correlation multiplier scales linearly with the fraction slashed within ±18 days (a 36-day window): 3 × 20% = 60% loss! That sharply differentiates innocent single-key accidents from coordinated finality attacks or client monocultures."
            />
          ),
          notes: (
            <p>
              Notice how the 100% ceiling kicks in right at 33.3% — matching Casper FFG&apos;s accountable safety bound exactly.
            </p>
          ),
        },
      ],
    },
    {
      id: 'cometbft-mysticeti',
      number: '5.2.2',
      title: 'BFT-Style PoS: CometBFT (Tendermint) & DAG-BFT (Mysticeti)',
      depth: 'mechanism',
      summary:
        'Instant single-block finality traded against validator set size: walk through CometBFT’s 3-step round-based BFT commit and Mysticeti’s uncertified DAG 3-round commit (~400 ms finality on Sui).',
      terms: ['CometBFT (Tendermint)', 'Prevote / Precommit', 'Instant Finality', 'DAG-BFT', 'Mysticeti (2024)'],
      slides: [
        {
          id: 'cometbft-seq',
          title: 'CometBFT (Tendermint): Deterministic Finality in Every Block',
          subtitle: 'Halts cleanly if >1/3 offline (CP over AP) — zero reorgs ever after commit',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="CometBFT Consensus Round (One Block Committed in ~1–6 s)"
              actors={[
                { id: 'p', label: 'Proposer (Round r)', sublabel: 'Weighted RR' },
                { id: 'v', label: 'Validators (≥ 2/3)', sublabel: 'All-to-all BFT' },
              ]}
              steps={[
                {
                  from: 'p',
                  to: 'v',
                  label: 'PROPOSE (block H, r)',
                  detail: 'Single deterministic leader broadcasts the block for height H. No PoW puzzle needed.',
                  cost: 'O(N) msg',
                },
                {
                  from: 'v',
                  to: 'v',
                  label: 'PREVOTE (block hash)',
                  detail: 'All validators validate the block and broadcast signed Prevotes. ≥2/3+1 Prevotes = "Polka" (locks validator to block!).',
                  cost: 'O(N²) msg',
                },
                {
                  from: 'v',
                  to: 'v',
                  label: 'PRECOMMIT (block hash)',
                  detail: 'Seeing a Polka, validators broadcast Precommits. Collecting ≥2/3+1 Precommits = INSTANT, PERMANENT FINALITY!',
                  cost: 'O(N²) msg',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare CometBFT (used across Cosmos, Celestia, dYdX, Sei) with Ethereum Gasper: CometBFT gives <strong>instant 1-block finality</strong> (zero waiting 12.8 minutes!), because all validators run two explicit all-to-all voting rounds per block. The trade-off is message complexity (<MathFormula tex="O(N^2)" /> without aggregation), which practically caps validator sets at ~100–200 active validators — versus Ethereum&apos;s ~1,000,000+ validator keys!
            </p>
          ),
        },
        {
          id: 'mysticeti-sota',
          title: '2024–2026 SOTA: DAG-BFT (Narwhal/Bullshark → Mysticeti)',
          subtitle: 'Separating parallel data dissemination from zero-overhead virtual voting',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Narwhal + Bullshark (2022)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Every validator broadcasts its own mini-blocks in parallel into a <strong>certified DAG</strong> (each round requires 2f+1 signatures per block), achieving massive TPS — but paying extra latency (~2 s) for explicit certificate round-trips.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Mysticeti (Sui Mainnet, 2024–2025)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Drops explicit per-block certification! Validators simply stream <strong>uncertified DAG blocks</strong> pointing to ≥2f+1 parents from the prior round. Consensus reads votes implicitly out of DAG edges — hitting the theoretical <strong>3-message-delay commit (~400–500 ms finality!)</strong> with multi-leader throughput!
                  </p>
                </div>
              </div>
              <Callout kind="research" title="No Single Leader Bottleneck">
                In CometBFT, one crashed or slow leader stalls the block until timeout. In DAG-BFT (Mysticeti, Shoal++, Autobahn), <strong>every validator contributes transactions every round</strong>, eliminating the leader bandwidth bottleneck completely.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Mysticeti is widely regarded as the latency+throughput sweet spot of 2024–2026 BFT research: it matches the 3-round theoretical minimum of partially synchronous BFT (like HotStuff-2) while keeping the full parallel network utilization of a DAG.
            </p>
          ),
        },
        {
          id: 'bft-check',
          title: 'Checkpoint: CometBFT vs. Gasper Trade-Offs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does CometBFT typically cap its active consensus validator set around ~100–200 nodes whereas Ethereum Gasper accommodates hundreds of thousands of validators?"
              options={[
                { id: 'a', label: 'Because CometBFT requires every validator to broadcast Prevote/Precommit signatures all-to-all in O(N²) messages per single-block round.' },
                { id: 'b', label: 'Because Cosmos bans staking more than 200 tokens.' },
                { id: 'c', label: 'Because Gasper does not use cryptographic signatures.' },
                { id: 'd', label: 'Because CometBFT uses Proof-of-Work for block proposals.' },
              ]}
              correctId="a"
              explanation="Every-block instant BFT finality trades validator count for latency: all-to-all Prevote/Precommit phases scale poorly as N grows into tens of thousands. Ethereum splits validators into committees across 32 slots per epoch using BLS signature aggregation."
            />
          ),
          notes: (
            <p>
              That exact tension — <em>instant finality vs. huge validator sets</em> — drives Ethereum&apos;s Single-Slot Finality (3SF) research right next!
            </p>
          ),
        },
      ],
    },
    {
      id: 'restaking-and-3sf',
      number: '5.2.3',
      title: 'Restaking (EigenLayer), Correlated Slashing & Single-Slot Finality (3SF)',
      depth: 'sota',
      summary:
        'How restaking reuses Ethereum’s economic security to bootstrap bridges/oracles/DA layers (and its systemic leverage risks), how 3SF shrinks finality from 12.8 minutes down to 12 seconds, plus an interactive Gasper lab.',
      terms: ['Restaking (EigenLayer)', 'AVS (Actively Validated Service)', 'Correlated Slashing Risk', 'Single-Slot Finality (3SF)', 'Orbit SSF'],
      slides: [
        {
          id: 'restaking-3sf-sota',
          title: 'Restaking (EigenLayer) & Single-Slot Finality (3SF)',
          subtitle: 'Pooled economic security vs. cascading slash contagion — and shrinking finality 64×',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Restaking &amp; AVSs (EigenLayer, Symbiotic)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Bootstrapping a new bridge, oracle, or DA layer (EigenDA) normally requires issuing an inflationary token to buy security. <strong>Restaking</strong> lets staked ETH opt into <em>additional slashing conditions</em> to secure <strong>AVSs (Actively Validated Services)</strong> for extra yield!
                  </p>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--danger)' }}>
                    <strong>Systemic risk:</strong> If the same $20B of ETH secures 15 AVSs, a bug or exploit in one AVS can trigger cascading liquidations/slashing (<em>&quot;overloading Ethereum&apos;s social consensus&quot;</em>). Fix: operator-specific isolated slashable stake caps (EIGEN / unique stake).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Single-Slot Finality (3SF / Orbit SSF)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    Ethereum wants to cut finality from <strong>12.8 minutes (64 slots)</strong> down to <strong>1 single 12-second slot</strong> — killing MEV reorg games and cross-rollup lag! The bottleneck: aggregating <strong>~1M BLS signatures</strong> in ~2 seconds.
                  </p>
                  <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>2024–2026 solutions:</strong> Raising MaxEB (<strong>EIP-7251</strong>, 32 → 2048 ETH to consolidate validator keys!), <strong>Horn / Whisk</strong> aggregation trees, and <strong>Orbit SSF</strong> rotating smaller high-stake super-committees.
                  </p>
                </div>
              </div>
              <Callout kind="invariant" title="Staff Architecture Rule for Restaking">
                Never assume <em>&quot;$10B restaked TVL = $10B dedicated security.&quot;</em> Always compute <strong>unique attributable stake</strong> per AVS and verify what happens if two AVSs attempt to slash the same operator simultaneously during a market crash.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Both topics are front-and-center in modern L1/L2 design: Vitalik&apos;s classic 2023 essay <em>&quot;Don&apos;t Overload Ethereum&apos;s Consensus&quot;</em> drew the hard boundary between safe low-risk restaking (strictly in-protocol faults with clear slashing proofs) and unsafe designs asking L1 social governance to bail out external oracle failures.
            </p>
          ),
        },
        {
          id: 'gasper-lab-slide',
          title: 'Interactive Lab: Gasper Finality, Inactivity Leak & Slashing',
          subtitle: 'Simulate a 45% validator outage recovering automatically and compute correlated slash loss',
          tag: 'Interactive Lab',
          visual: <GasperSlashingFinalityLab />,
          notes: (
            <p>
              Try setting <strong>Initial online partition stake</strong> to <code>55%</code> (below 66.7%) and slide <strong>Inspect epoch</strong> from <code>0</code> to <code>220</code>: watch the quadratic leak drain the offline 45% until the online majority crosses 66.7% and resumes finality automatically! Then drag <strong>Validators slashed</strong> to <code>34%</code> to verify 100% annihilation matching Casper FFG Accountable Safety.
            </p>
          ),
        },
        {
          id: 'restaking-check',
          title: 'Checkpoint: Single-Slot Finality Bottleneck',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What is the primary technical bottleneck preventing Ethereum from instantly finalizing every single 12-second slot across ~1 million validator keys today (without changes like EIP-7251 or Orbit SSF)?"
              options={[
                { id: 'a', label: 'SHA-256 hashing takes longer than 12 seconds per block.' },
                { id: 'b', label: 'Casper FFG mathematically prohibits finalizing faster than 12 minutes.' },
                { id: 'c', label: 'UTXO coin selection cannot run inside Proof-of-Stake.' },
                { id: 'd', label: 'Collecting, gossiping, and aggregating ~1 million BLS attestation signatures inside a single 12-second slot deadline.' },
              ]}
              correctId="d"
              explanation="Today Ethereum spreads validator voting across 32 slots per epoch (~31,000 signatures/slot). Doing all ~1M attestations in ONE slot creates severe gossip bandwidth and BLS signature aggregation CPU bottlenecks — solved via consolidation (EIP-7251 MaxEB 2048 ETH), committee rotation (Orbit SSF), and improved aggregation."
            />
          ),
          notes: (
            <p>
              Congratulations — you have completed Chapters 1–5 of Blockchain Systems, spanning hash pointers and state tries, UTXO/Account/Move execution, P2P &amp; fee markets, Nakamoto PoW security, and Proof-of-Stake economic finality!
            </p>
          ),
        },
      ],
    },
  ],
};
