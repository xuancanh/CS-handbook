import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, MathFormula, SequenceDiagram } from '@/primitives';

export const dataAvailabilitySamplingTopic: Topic = {
  id: 'data-availability-sampling',
  number: '7.3',
  title: 'Data Availability Sampling: KZG, EIP-4844, PeerDAS & Alt-DA',
  summary:
    'Solving the data withholding problem so light nodes can confirm entire megabyte blocks are published without downloading them: Reed-Solomon erasure coding, KZG commitments, EIP-4844 blobs, PeerDAS, Celestia, and EigenDA.',
  status: 'ready',
  sections: [
    {
      id: 'das-erasure-coding',
      number: '7.3.1',
      title: 'The Data Availability Problem and Erasure Coding',
      depth: 'concept',
      summary:
        'Why a malicious block producer could hide a single byte of rollup data and how 2D Reed-Solomon coding amplifies even tiny hiding into massive detectable holes.',
      terms: ['Data Availability (DA)', 'Data Withholding', 'Reed-Solomon', 'KZG Commitment', '2D Erasure Coding'],
      slides: [
        {
          id: 'das-primer',
          title: 'The Data Withholding Attack & Why Naive Sampling Fails',
          subtitle: 'If a producer hides 1 byte out of 1,000,000, random sampling will almost never notice it!',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Without Erasure Coding</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Suppose a block has 1,000 chunks and the attacker hides <strong>1 chunk</strong> containing
                  a bad rollup tx. Even if a light node randomly downloads 50 chunks, it misses the hidden chunk
                  <strong> 95% of the time</strong> — yet nobody can reconstruct the full block!
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>With 2× Reed-Solomon Erasure Coding</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Expand <em>k</em> data chunks into <strong>2k chunks</strong> so <em>ANY</em> 50% of them
                  reconstruct the entire original block! Now to actually prevent reconstruction, the attacker
                  must hide <strong>&gt;50% of the extended data</strong> — getting caught exponentially fast!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Reed-Solomon erasure coding</strong> works by treating the <em>k</em> data chunks as
              values of a degree-(<em>k</em>−1) polynomial and evaluating that polynomial at <em>k</em> extra
              points. Just as any 2 points uniquely determine a line, any <em>k</em> points out of 2<em>k</em>
              uniquely recover the original polynomial!
            </p>
          ),
        },
        {
          id: 'das-math',
          title: 'Exact Sampling Soundness & KZG Commitments',
          subtitle: 'Why just 30 tiny random samples reduce withholding miss probability below one in a billion.',
          tag: 'Math',
          visual: (
            <Derivation
              title="Data Availability Sampling Detection Probability"
              revealAllByDefault
              steps={[
                {
                  label: '1. Attacker must hide >50% of extended chunks',
                  tex: 'f \\ge \\frac{1}{2} \\quad (\\text{for } 2\\times \\text{ RS rate } k \\to 2k)',
                  note: 'Where f is the fraction of chunks withheld. If f < 0.5, honest full nodes reconstruct the whole block.',
                },
                {
                  label: '2. Probability a single random sample misses a hidden chunk',
                  tex: 'P(\\text{miss } 1) = 1 - f \\le 0.5',
                  note: 'Each sample hits an unavailable chunk with probability at least 50%.',
                },
                {
                  label: '3. After k independent random samples',
                  tex: 'P(\\text{miss all } k) = (1 - f)^k \\le 2^{-k} \\xrightarrow{k=30} \\approx 9.3 \\times 10^{-10}',
                  note: 'Downloading just 30 tiny chunks gives 99.9999999% confidence that ALL data is recoverable!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                One subtle catch: what if the attacker computed the extra parity chunks <em>incorrectly</em>?
                <strong> KZG polynomial commitments</strong> solve this cleanly: the block header holds a single
                48-byte elliptic-curve commitment <code>C = [p(τ)]₁</code>, and every sampled chunk comes with
                a tiny 48-byte KZG opening proof proving that chunk genuinely lies on the low-degree polynomial
                <code>p(x)</code> — zero fraud proofs required!
              </p>
            </>
          ),
        },
        {
          id: 'das-q6',
          title: 'Check: Why 2× Erasure Coding Enables Light-Node Sampling',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="If a block uses 2× Reed-Solomon erasure coding (so any 50% of chunks recover 100% of data) and a light node draws 10 independent random samples, what is the upper bound on the probability that it misses an unrecoverable withholding attack?"
              options={[
                { id: 'a', label: '(1/2)¹⁰ = 1/1,024 ≈ 0.098%.' },
                { id: 'b', label: '1/10 = 10%.' },
                { id: 'c', label: '99% because the attacker only needs to hide 1 chunk.' },
                { id: 'd', label: '0% guaranteed deterministically after 2 samples.' },
              ]}
              correctId="a"
              explanation="To make the block unrecoverable, the attacker must withhold at least half of all extended chunks (f ≥ 0.5). Missing all 10 independent draws occurs with probability at most 0.5¹⁰ ≈ 0.098%."
            />
          ),
          notes: <p>In 2D Reed-Solomon (Celestia), hiding just 1 corner of a 2D square forces hiding &gt;25% of all cells, giving miss probability at most (3/4)^k while keeping fraud-proof size O(√N).</p>,
        },
      ],
    },
    {
      id: 'eip4844-peerdas-altda',
      number: '7.3.2',
      title: 'EIP-4844 Blobs, PeerDAS (Fusaka), Celestia & EigenDA',
      depth: 'sota',
      summary:
        'How Ethereum’s blob space cut L2 fees 10–50×, how PeerDAS scales blobs without overloading validators, and how modular DA layers compete.',
      terms: ['EIP-4844', 'Blob', 'PeerDAS', 'Celestia', 'NMT', 'EigenDA', 'DAC'],
      slides: [
        {
          id: 'eip4844-seq',
          title: 'EIP-4844 Blob Lifecycle & PeerDAS Column Subnets',
          subtitle: 'Blobs are 128 KiB sidecars pruned after ~18 days — giving rollups cheap temporary DA without bloating L1 state forever.',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="EIP-4844 → PeerDAS (Fusaka) Blob Propagation"
              actors={[
                { id: 'l2', label: 'L2 Batcher', sublabel: 'Posts blob tx' },
                { id: 'el', label: 'Execution (EL)', sublabel: 'Checks versionedHash' },
                { id: 'cl', label: 'Consensus (CL)', sublabel: 'Column subnets' },
                { id: 'light', label: 'Node / Sampler', sublabel: 'Subscribes to subset' },
              ]}
              steps={[
                { from: 'l2', to: 'el', label: 'Type-3 Blob Tx', detail: 'Includes 128 KiB blob(s) + 48B KZG commitment + proof. Separate EIP-4844 blob base fee!' },
                { from: 'el', to: 'cl', label: 'Store only SHA256(C)', detail: 'EVM never reads raw blob bytes; only BLOBHASH opcode exposes the versioned hash.' },
                { from: 'cl', to: 'cl', label: '1D RS extend → 128 cols', detail: 'PeerDAS splits extended blobs into 128 columns gossiped over dedicated P2P subnets.' },
                { from: 'cl', to: 'light', label: 'Sample few columns', detail: 'Regular nodes custody only a small slice of columns (e.g. 4–8 of 128), enabling higher blob targets!' },
              ]}
            />
          ),
          notes: (
            <p>
              Because L2s only need data available long enough for honest watchers to reconstruct state and
              challenge fraud (~18 days &gt; 7-day challenge window), pruning blobs breaks the link between
              rollup throughput and permanent Ethereum node disk growth.
            </p>
          ),
        },
        {
          id: 'da-comparison',
          title: 'Modular DA Landscape (2024–2026): Ethereum vs. Celestia vs. EigenDA',
          subtitle: 'Every DA layer makes a distinct security-vs-throughput trade-off.',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Ethereum Blobs + PeerDAS</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Security:</strong> Strongest (full ETH L1 consensus, zero bridge assumption).
                    <br /><strong>Tech:</strong> KZG 1D RS blobs, 128 KiB each, separate exponential base fee market.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Celestia (Modular DA)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Security:</strong> Sovereign CometBFT PoS validator set + 2D RS light-node DAS.
                    <br /><strong>Tech:</strong> Namespaced Merkle Trees (NMTs) so rollups read only their own namespace.
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">EigenDA (Restaked DAC)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Security:</strong> Restaked ETH operator quorum (DAC) attesting custody via BLS.
                    <br /><strong>Tech:</strong> Very high bandwidth (no P2P gossip broadcast); disperser unicasts chunks.
                  </div>
                </div>
              </div>
              <MathFormula
                display
                tex="\text{blobBaseFee} = \text{MIN\_FEE} \cdot e^{\,\text{excessBlobGas} \,/\, \text{TARGET\_FRACTION}}"
              />
              <Callout kind="production" title="Blob Fee Spike Triage">
                Because EIP-4844 targets a steady average (e.g. 3–6 blobs/block post-Pectra), sustained blob
                demand makes <code>blobBaseFee</code> rise exponentially every 12s slot. Production L2 batchers
                must dynamically buffer txs and tune compression ratios rather than blindly submitting blobs at any price.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>Bridge risk note:</strong> An Ethereum rollup settling on Ethereum L1 but posting data to
              an external DA layer (called a <em>Validium</em> or <em>Optimium</em>) relies on that external DA
              committee not withholding data — slightly weaker than pure L1 rollup security, but dramatically
              cheaper for gaming or high-frequency social apps.
            </p>
          ),
        },
        {
          id: 'das-q7',
          title: 'Check: Why Blobs Are Pruned After ~18 Days',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does Ethereum safely prune EIP-4844 blob payloads from consensus nodes after ~18 days instead of storing them forever like normal execution state?"
              options={[
                { id: 'a', label: 'Rollup users automatically delete their balances every 18 days.' },
                { id: 'b', label: 'Data only needs to stay available long enough for honest watchers, archive indexers, and fraud-proof challengers to read it (> 7-day challenge window); pruning bounds permanent node disk requirements.' },
                { id: 'c', label: 'KZG commitments become mathematically invalid after 18 days.' },
                { id: 'd', label: 'L1 smart contracts cannot read blobs only on weekends.' },
              ]}
              correctId="b"
              explanation="Rollups rely on transient data availability to survive the challenge window and let mirrors sync. Long-term history can be served out-of-protocol by archival nodes, keeping validator disk needs bounded."
            />
          ),
          notes: <p>This clean separation between transient DA and permanent state is why blobs cost a fraction of calldata.</p>,
        },
        {
          id: 'das-q8',
          title: 'Check: PeerDAS Column Sampling',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What core advantage does PeerDAS give Ethereum validators compared to original EIP-4844?"
              options={[
                { id: 'a', label: 'It eliminates the need for any KZG commitments.' },
                { id: 'b', label: 'It replaces proof-of-stake consensus with proof-of-work.' },
                { id: 'c', label: 'Nodes only download and custody a small subset of erasure-coded columns instead of every full blob, allowing the network to raise blob throughput safely.' },
                { id: 'd', label: 'It moves all blob payloads directly into the EVM persistent MPT trie.' },
              ]}
              correctId="c"
              explanation="By distributing 1D erasure-coded blob columns across P2P subnets and letting each node custody/sample only a slice, Ethereum increases aggregate blob capacity without proportionally raising validator bandwidth."
            />
          ),
          notes: <p>Next, in Chapter 8, we examine how independent blockchains verify one another&apos;s headers and move assets safely across chains.</p>,
        },
      ],
    },
  ],
};
