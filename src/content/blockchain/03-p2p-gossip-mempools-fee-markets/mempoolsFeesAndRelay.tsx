import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
} from '@/primitives';
import { Eip1559MempoolRelayLab } from './labs/Eip1559MempoolRelayLab';

export const mempoolsFeesAndRelayTopic: Topic = {
  id: 'mempools-fees-and-relay',
  number: '3.2',
  title: 'Mempools, Fee Markets (EIP-1559/4844), Compact Blocks & Orphan Physics',
  summary:
    'Mempool DoS defense, RBF vs. CPFP package feerates, the mathematics of EIP-1559 base fee updates and EIP-4844 multidimensional blob gas, BIP-152 Compact Blocks, and Decker–Wattenhofer orphan-rate delay physics.',
  status: 'ready',
  sections: [
    {
      id: 'mempool-rbf-cpfp',
      number: '3.2.1',
      title: 'Mempool Architecture, DoS Eviction, RBF (BIP-125) & CPFP Packages',
      depth: 'mechanism',
      summary:
        'A mempool is bounded RAM holding unconfirmed transactions before block inclusion — learn how nodes defend it from pinning/DoS spam and how users unstick slow transactions with RBF or CPFP.',
      terms: ['Mempool', 'RBF (Replace-By-Fee)', 'CPFP (Child-Pays-For-Parent)', 'Tx Pinning', 'Cluster Mempool'],
      slides: [
        {
          id: 'mempool-primer',
          title: 'What Is a Mempool — And Why Can Attackers Crash It?',
          subtitle: 'Every node maintains its own local waiting room (default ~300 MB in Bitcoin Core)',
          tag: 'Problem + Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <div className="panel-box-title">There Is No Single "Global" Mempool</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.55 }}>
                    Every full node keeps its own RAM pool of valid-but-unconfirmed transactions. If an attacker floods the network with millions of 1-sat/vB spam transactions or deeply chained unconfirmed ancestors, nodes would OOM or burn CPU re-sorting dependency graphs — so every client enforces strict <strong>admission, eviction, and ancestor/descendant limits</strong> (e.g., Bitcoin Core: max 25 ancestors / 25 descendants, max 101 kvB package).
                  </p>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>RBF (Replace-By-Fee, BIP-125)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem' }}>
                      Sender replaces their stuck transaction by broadcasting a <em>conflicting</em> tx spending the same input/nonce with a <strong>higher fee &amp; feerate</strong> (≥ +10% in Ethereum; ≥ incremental relay fee in Bitcoin Core).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>CPFP (Child-Pays-For-Parent)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem' }}>
                      Recipient (who lacks sender&apos;s key!) spends the <em>unconfirmed output</em> of the stuck parent with a high fee. A rational miner mines <strong>both</strong> together for their combined effective feerate!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of mempool eviction like an OS memory manager under OOM pressure: when RAM hits 300 MB, drop the lowest-feerate transactions and raise the node&apos;s <code>mempoolminfee</code> floor dynamically. Note that in Ethereum, <strong>pending</strong> transactions have contiguous nonces ready to execute, while <strong>queued</strong> transactions wait behind a nonce gap.
            </p>
          ),
        },
        {
          id: 'cpfp-worked-example',
          title: 'Worked Example: Computing Effective Package Feerate (CPFP)',
          subtitle: 'Miners maximize sat/vB across ancestor packages, not isolated transactions',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Tx</th>
                    <th style={{ padding: '0.45rem' }}>Size</th>
                    <th style={{ padding: '0.45rem' }}>Fee Paid</th>
                    <th style={{ padding: '0.45rem' }}>Individual Feerate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Parent (stuck)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">200 vB</td>
                    <td style={{ padding: '0.45rem' }} className="mono">400 sats</td>
                    <td style={{ padding: '0.45rem', color: 'var(--danger)' }} className="mono">2 sat/vB (too low!)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Child (CPFP boost)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">150 vB</td>
                    <td style={{ padding: '0.45rem' }} className="mono">17,100 sats</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)' }} className="mono">114 sat/vB</td>
                  </tr>
                  <tr style={{ background: 'var(--accent-soft)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Package (P + C)</td>
                    <td style={{ padding: '0.45rem' }} className="mono"><strong>350 vB</strong></td>
                    <td style={{ padding: '0.45rem' }} className="mono"><strong>17,500 sats</strong></td>
                    <td style={{ padding: '0.45rem', color: 'var(--accent)' }} className="mono"><strong>50 sat/vB ✓</strong></td>
                  </tr>
                </tbody>
              </table>
              <MathFormula tex="\text{feerate}_{\text{pkg}} = \frac{400 + 17{,}100}{200 + 150} = \frac{17{,}500}{350} = 50\text{ sat/vB}" display />
              <Callout kind="research" title="2024–2026 SOTA: Cluster Mempool &amp; TRUC (v3 Txns)">
                Bitcoin Core&apos;s legacy ancestor-feerate heuristic struggled with <strong>transaction pinning</strong> (attackers attaching giant low-fee descendants to block Lightning fee bumps). <strong>Package Relay (BIP-331)</strong>, <strong>TRUC v3 transactions</strong> (1-parent-1-child rule), and the <strong>Cluster Mempool</strong> redesign linearize small connected components so eviction and mining are strictly optimal!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Verify the arithmetic: if block demand clears at 40 sat/vB, neither the 2 sat/vB parent alone nor the invalid-without-parent child can be mined — so the miner groups them as a 350 vB package paying 50 sat/vB and includes both immediately!
            </p>
          ),
        },
        {
          id: 'mempool-check',
          title: 'Checkpoint: RBF vs. CPFP',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You are a merchant who just received a 1 sat/vB unconfirmed Bitcoin payment while current blocks require 30 sat/vB. You do NOT control the sender’s private key. Which mechanism can you use to accelerate confirmation?"
              options={[
                { id: 'a', label: 'RBF (Replace-By-Fee) to rewrite the sender’s original signature.' },
                { id: 'b', label: 'CPFP (Child-Pays-For-Parent) by spending your unconfirmed output in a high-fee child transaction so the combined package exceeds 30 sat/vB.' },
                { id: 'c', label: 'Increase your node’s maxmempool RAM limit to 4 GB.' },
                { id: 'd', label: 'Send an IDONTWANT message to mining pools.' },
              ]}
              correctId="b"
              explanation="Only the sender can sign an RBF replacement spending the original input. The recipient can only spend their own unconfirmed output — attaching a high-fee child (CPFP) so miners include both transactions together to capture the package feerate."
            />
          ),
          notes: (
            <p>
              Remember: if the parent is pinned with 25 descendants by a malicious actor, legacy CPFP can fail — which is why Lightning adopts TRUC (v3) ephemeral anchors.
            </p>
          ),
        },
      ],
    },
    {
      id: 'eip1559-multidimensional-fees',
      number: '3.2.2',
      title: 'EIP-1559 & Multidimensional Fee Markets (EIP-4844 Blob Gas)',
      depth: 'sota',
      summary:
        'Why pure first-price auctions cause brutal fee volatility and overpayment, derive the EIP-1559 dynamic base fee controller, and see how EIP-4844 prices rollup blob space independently from EVM execution gas.',
      terms: ['EIP-1559', 'Base Fee', 'Priority Fee (Tip)', 'EIP-4844 Blob Gas', 'Multidimensional Fee Market'],
      slides: [
        {
          id: 'eip1559-primer',
          title: 'Why First-Price Gas Auctions Hurt UX — And EIP-1559’s Fix',
          subtitle: 'Separating a protocol-computed burned base fee from a tiny validator tip',
          tag: 'Primer + Formula',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">EIP-1559 Transaction Fee Decomposition</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem' }}>
                  Before 2021, Ethereum used a blind <strong>first-price auction</strong>: everyone guessed a gas price, overpaying during quiet spikes and getting stuck during congestion. <strong>EIP-1559</strong> splits block space with an <em>elastic limit</em> (target <MathFormula tex="g^* = 15\text{M}" />, hard max <MathFormula tex="g_{\max} = 30\text{M}" /> gas) and two fee components:
                </p>
                <div className="lab-grid-2">
                  <div style={{ border: '1px solid var(--accent-border)', background: 'var(--accent-soft)', padding: '0.55rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem' }}>
                    <strong>1. Base Fee <MathFormula tex="b_t" /> (BURNED):</strong> Algorithmically set from the previous block&apos;s fullness. Burning it stops miners/validators from stuffing blocks with fake self-transactions to manipulate the price up!
                  </div>
                  <div style={{ border: '1px solid var(--ok-border)', background: 'var(--ok-soft)', padding: '0.55rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem' }}>
                    <strong>2. Priority Tip (to Validator):</strong> Incentivizes inclusion ordering (usually 0.1–2 Gwei when blocks aren&apos;t pinned at the 30M ceiling). User also caps total payment via <code>maxFeePerGas</code>.
                  </div>
                </div>
              </div>
              <Derivation
                title="EIP-1559 Base Fee Update Rule & Exponential Spike Speed"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Per-block multiplicative controller',
                    tex: 'b_{t+1} = b_t \\cdot \\left(1 + \\frac{1}{8} \\cdot \\frac{g_t - g^*}{g^*}\\right)',
                    note: 'g_t = gas used in block t, g* = target (15M). Max change per block is ±1/8 (±12.5%) when g_t = 30M (full) or g_t = 0 (empty).',
                  },
                  {
                    label: 'Full-block growth over k consecutive blocks',
                    tex: 'b_{t+k} = b_t \\cdot (1.125)^k',
                    note: 'Exponentially prices out spam! After k = 6 full blocks (72 s), base fee doubles (1.125⁶ = 2.027×). After 20 blocks (~4 min), it surges 10.5×.',
                  },
                  {
                    label: 'Asymmetry quirk (down vs. up)',
                    tex: '1.125 \\times 0.875 = 0.984375 < 1',
                    note: 'One completely full block followed by one completely empty block yields a slightly LOWER base fee (1.56% drift down).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              The brilliance of EIP-1559 is <strong>burning the base fee</strong>. If validators kept the base fee, a cartel could send zero-cost self-transactions to keep blocks 100% full and force every honest user to pay an inflated monopoly price. Burning eliminates that incentive completely — while smoothing wallet UX to &quot;pay market base fee + tiny tip.&quot;
            </p>
          ),
        },
        {
          id: 'eip4844-multidim',
          title: 'Multidimensional Fee Markets: EIP-4844 Blob Gas (2024–2026 SOTA)',
          subtitle: 'One scalar gas price misprices CPU, RAM, disk, and temporary bandwidth',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Separate Execution Gas from Blob Gas?</div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  Rollups post compressed batch data (~128 KB <strong>blobs</strong>) that validators prune after ~18 days — zero permanent state bloat! Pricing blobs in the same scalar gas bucket as permanent <code>SSTORE</code> writes meant an NFT mint spiked rollup fees, and vice versa. <strong>EIP-4844 (Dencun, 2024)</strong> created a <em>separate</em> fee dimension for blobs (target 3, max 6 per block; raised in Pectra 2025 to target 6 / max 9):
                </p>
                <MathFormula tex="p_{\text{blob}} = \text{fake\_exponential}\!\left(1,\; \text{excess\_blob\_gas},\; \text{UPDATE\_FRACTION}\right) \approx e^{\text{excess\_blob\_gas} / U}" display />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="\text{excess\_blob\_gas}" /> accumulates <MathFormula tex="\max(0, \text{excess} + \text{used} - \text{target})" /> and <MathFormula tex="U" /> controls max price step (~12.5% per max block). Notice that unlike scalar EIP-1559, an exponential curve preserves exact symmetry: +1 full block followed by −1 empty block returns to the <em>exact</em> same price!
                </p>
              </div>
              <Callout kind="research" title="Future: Full Multidimensional Gas (EIP-7706 / Resource Vectors)">
                Ethereum and Solana are both moving toward pricing distinct bottlenecks separately — <strong>CPU compute, state growth, calldata, and blob bandwidth</strong> — so saturating one hardware resource doesn&apos;t throttle unrelated transactions.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Multidimensional fee markets are pure systems engineering applied to economics: a server has independent ceilings for CPU, NVMe IOPS, RAM, and network egress. Pricing them with one knob leaves huge capacity unused on non-bottleneck resources during spikes.
            </p>
          ),
        },
        {
          id: 'eip1559-check',
          title: 'Checkpoint: Why EIP-1559 Burns the Base Fee',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does EIP-1559 burn the base fee rather than paying it directly to the block proposer?"
              options={[
                { id: 'a', label: 'To prevent proposers from artificially stuffing blocks with self-transactions at zero net cost to force future users to pay higher base fees.' },
                { id: 'b', label: 'Because the EVM cannot store balances larger than 100 ETH.' },
                { id: 'c', label: 'To make transaction hashes shorter inside the Merkle root.' },
                { id: 'd', label: 'Because Kademlia routing requires burning 1 Gwei per hop.' },
              ]}
              correctId="a"
              explanation="If proposers pocketed the base fee, they could fill their own blocks with dummy transactions for free (rebating themselves) and drive the base fee upward, or collude off-chain to dodge the minimum fee floor. Burning the base fee ensures the protocol’s minimum price rule is incentive-compatible."
            />
          ),
          notes: (
            <p>
              Burning also gives wallets a predictable fee-estimation contract: nobody can pay less than the burned base fee secretly via an off-chain kickback.
            </p>
          ),
        },
      ],
    },
    {
      id: 'compact-blocks-orphan-physics',
      number: '3.2.3',
      title: 'Compact Blocks (BIP-152), Erasure Relay & Orphan-Rate Delay Physics',
      depth: 'internals',
      summary:
        'Derive how network propagation delay directly turns into stale/orphan blocks that weaken PoW security, trace BIP-152 Compact Block reconstruction, and explore both EIP-1559 and orphan physics live in an interactive lab.',
      terms: ['BIP-152 Compact Blocks', 'SipHash Short ID', 'getblocktxn', 'Orphan / Stale Rate', 'FIBRE / Falcon'],
      slides: [
        {
          id: 'bip152-seq',
          title: 'BIP-152 Compact Blocks: Sending ~15 KB Instead of 1.5 MB',
          subtitle: 'Exploiting the fact that peers already hold 99%+ of block transactions in their mempool',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="Bitcoin Compact Block Relay (High-Bandwidth Mode)"
              actors={[
                { id: 'm', label: 'Miner / Peer A', sublabel: 'Found block' },
                { id: 'b', label: 'Peer B', sublabel: 'Has mempool' },
              ]}
              steps={[
                {
                  from: 'm',
                  to: 'b',
                  label: 'cmpctblock (hdr + nonce + 6B shortIDs)',
                  detail: 'Ships 80 B header, full coinbase tx, and a 6-byte SipHash-2-4 short ID for each of ~3,000 txns — total ~18 KB instead of 1.5 MB (~98% smaller!).',
                  cost: '~18 KB',
                },
                {
                  from: 'b',
                  to: 'b',
                  label: 'Reconstruct from local mempool',
                  detail: 'B looks up each 6-byte shortID in its mempool (collision probability negligible with per-message random nonce). Often 100% hit → zero extra RTT!',
                  cost: '< 2 ms',
                },
                {
                  from: 'b',
                  to: 'm',
                  label: 'getblocktxn [missing_indices]',
                  detail: 'If 2 transactions weren’t in B’s mempool yet, B requests ONLY those 2 missing indexes (differential encoding).',
                  cost: '~10 B',
                  kind: 'return',
                },
                {
                  from: 'm',
                  to: 'b',
                  label: 'blocktxn [tx_12, tx_944]',
                  detail: 'Returns just the missing raw txns. B validates and immediately forwards cmpctblock downstream!',
                  cost: '~600 B',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Before BIP-152 (2016), block propagation across the globe took seconds, driving stale/orphan rates higher and giving huge mining pools an unfair centralization advantage. Compact blocks shrink a 1.5 MB block down to ~18 KB by realizing both sides share nearly identical mempools. (If two peers run wildly incompatible mempool policies, <code>getblocktxn</code> extra round-trips fire — hurting relay speed!)
            </p>
          ),
        },
        {
          id: 'orphan-derivation',
          title: 'Orphan-Rate Delay Physics (Decker & Wattenhofer, 2013)',
          subtitle: 'Why fast block intervals cannot blindly pair with huge blocks',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Stale / Orphan Block Probability Under Propagation Delay d"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Poisson arrivals with mean block interval T',
                  tex: 'N(t) \\sim \\text{Poisson}\\!\\left(\\frac{t}{T}\\right), \\quad P(\\text{no block in } d) = e^{-d/T}',
                  note: 'Here T = expected time between blocks (e.g., 600 s in Bitcoin) and d = network propagation time for a new block to reach other miners.',
                },
                {
                  label: 'Probability a competing miner finds a block mid-flight',
                  tex: 'P_{\\text{orphan}} = 1 - e^{-d/T} \\approx \\frac{d}{T} \\quad (\\text{for } d \\ll T)',
                  note: 'During the d seconds while Miner A’s block is still flying across the internet, other miners unknowingly mine at the old height — creating a fork!',
                },
                {
                  label: 'Plug in Bitcoin (T = 600 s) vs. naive fast chain (T = 2 s)',
                  tex: 'd=1.5\\text{ s}, T=600\\text{ s} \\implies 0.25\\% \\quad|\\quad d=1.5\\text{ s}, T=2\\text{ s} \\implies 52.8\\%!',
                  note: 'When >50% of honest blocks are orphaned, an attacker needs FAR less than 50% hash power to take over the longest chain — motivating GHOST/BlockDAG (Chapter 4)!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              That single exponential equation <code>1 - exp(-d/T)</code> governs blockchain scalability physics. If you try to push 100 MB blocks every 2 seconds on a decentralized P2P network, propagation delay <code>d</code> approaches <code>T</code>, stale blocks explode, honest mining power gets wasted, and huge mining pools (who see their own blocks with <code>d = 0</code>!) crush smaller solo miners.
            </p>
          ),
        },
        {
          id: 'eip1559-lab-slide',
          title: 'Interactive Lab: EIP-1559 Base Fee & Orphan-Rate Delay Lab',
          subtitle: 'Simulate traffic bursts and watch propagation delay explode stale block rates',
          tag: 'Interactive Lab',
          visual: <Eip1559MempoolRelayLab />,
          notes: (
            <p>
              Try two sweeps: (1) drag <strong>Burst demand</strong> to <code>2.0×</code> (30M full blocks) and <strong>Burst length</strong> to 12 blocks — watch the base fee spike exponentially by ×1.125 per block until demand cools off. (2) Drop <strong>Mean block interval T</strong> down to 3 seconds while leaving full-block delay at 2.4 seconds and compare the catastrophic full-block orphan rate (~55%) against BIP-152 Compact Relay (~10%)!
            </p>
          ),
        },
        {
          id: 'compact-check',
          title: 'Checkpoint: Propagation Delay & Centralization',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A PoW chain reduces its target block interval T to 5 seconds while keeping unoptimized full-block propagation delay d = 5 seconds across honest peers. Approximately what fraction of honest blocks encounter a competing fork mid-propagation?"
              options={[
                { id: 'a', label: '0% — PoW timestamps prevent concurrent blocks.' },
                { id: 'b', label: '1% — miners wait for confirmation before hashing.' },
                { id: 'c', label: '20% — strictly d / (5T).' },
                { id: 'd', label: '~63.2% (1 − e⁻¹), severely degrading security and favoring large pools with zero self-propagation delay.' },
              ]}
              correctId="d"
              explanation="Using the Poisson arrival formula P_orphan = 1 − e^(−d/T), when d = T = 5 s we get 1 − e^(−1) ≈ 63.2%. Over half of honest work gets wasted on forks, slashing the effective hash power protecting the chain."
            />
          ),
          notes: (
            <p>
              This exact physical constraint explains why high-throughput systems use compact/erasure-coded relay (FIBRE, Turbine shreds on Solana, BlockDAG on Kaspa) rather than naive full-block flooding.
            </p>
          ),
        },
      ],
    },
  ],
};
