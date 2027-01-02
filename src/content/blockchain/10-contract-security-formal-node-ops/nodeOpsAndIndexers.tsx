import type { Topic } from '@/types/content';
import { CheckQuestion, MetricChart, StateTrace } from '@/primitives';

function StorageLayoutSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of classic nested Merkle Patricia Trie disk lookups vs Erigon and Reth flat-KV MDBX storage"
    >
      <rect x="20" y="24" width="360" height="170" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="200" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">Classic Trie-Over-KV (Naive Geth)</text>
      <text x="200" y="72" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">1 SLOAD → 6–10 random LevelDB hops!</text>
      <rect x="52" y="90" width="296" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
      <text x="200" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Root → Branch → Ext → Branch → Leaf</text>
      <text x="200" y="148" textAnchor="middle" fontSize="10" fill="var(--text-muted)">High write amplification on every block</text>
      <text x="200" y="168" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Archive node bloats to 12–18+ TB</text>

      <rect x="420" y="24" width="360" height="170" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="600" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Flat-KV + Staged Sync (Erigon / Reth)</text>
      <text x="600" y="72" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">1 SLOAD → 1 direct B-tree lookup in MDBX!</text>
      <rect x="452" y="90" width="296" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="600" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">PlainState[address || slot] → value</text>
      <text x="600" y="148" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Trie computed separately only for state root</text>
      <text x="600" y="168" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Full archive compresses to ~2–3 TB!</text>
    </svg>
  );
}

export const nodeOpsAndIndexersTopic: Topic = {
  id: 'node-ops-and-indexers',
  number: '10.3',
  title: 'Node Internals: Erigon/Reth Flat-KV, Snap Sync, Expiry & Reorgs',
  summary:
    'What actually runs on bare metal behind an RPC URL: eliminating MPT write amplification with flat-KV MDBX databases, Snap Sync healing, state expiry/statelessness, and building reorg-safe indexers.',
  status: 'ready',
  sections: [
    {
      id: 'flat-kv-snap-sync',
      number: '10.3.1',
      title: 'Archive Nodes, Flat-KV (Erigon / Reth) & Snap Sync',
      depth: 'internals',
      summary:
        'Why storing a Merkle trie inside a key/value store multiplies random disk I/O 10× — and how modern Rust/Go execution clients fix it.',
      terms: ['MPT', 'Write Amplification', 'MDBX', 'Flat-KV', 'Staged Sync', 'Snap Sync', 'Healing'],
      slides: [
        {
          id: 'flat-kv-diagram',
          title: 'Why Naive MPT Storage Hit a Wall (and How Reth / Erigon Fixed It)',
          subtitle: 'Separating flat key-value execution state from Merkle root hashing drops archive size ~5× and speeds RPC reads dramatically.',
          tag: 'Diagram',
          visual: <StorageLayoutSvg />,
          notes: (
            <p>
              Think of it like keeping a fast alphabetical phonebook (<code>PlainState</code> in memory-mapped
              <strong> MDBX</strong>) for executing transactions and serving <code>eth_getStorageAt</code>, while
              computing the Merkle trie incrementally in a separate pipeline stage purely to verify the header&apos;s
              <code>stateRoot</code>.
            </p>
          ),
        },
        {
          id: 'sync-metrics',
          title: 'Ethereum Node Storage Footprints (Illustrative 2025–2026)',
          subtitle: 'Choosing between full pruned, Snap Sync, and archive depends on whether you need historical eth_call queries.',
          tag: 'Metrics',
          visual: (
            <MetricChart
              title="Approximate Disk Footprint (NVMe SSD, TB)"
              defaultScale="linear"
              items={[
                { label: 'Pruned Full Node (Snap Sync)', sublabel: 'Latest state + recent 128 blocks', value: 1.1, displayValue: '~1.0–1.2 TB', tone: 'ok' },
                { label: 'Erigon / Reth Archive (Flat-KV)', sublabel: 'Full history back to genesis', value: 2.6, displayValue: '~2.2–3.0 TB', tone: 'accent' },
                { label: 'Legacy Geth Archive (MPT)', sublabel: 'Unpruned trie nodes per block', value: 15, displayValue: '~14–18 TB', tone: 'danger' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>How Snap Sync works:</strong> Instead of replaying 20+ million blocks from genesis, a new
              node downloads contiguous chunks of leaf accounts/storage directly over P2P (skipping intermediate
              trie nodes!), verifies them against a recent finalized <code>stateRoot</code>, and runs a quick
              <strong> state-healing</strong> phase to fetch any trie branches that changed while downloading.
            </p>
          ),
        },
        {
          id: 'ops-q6',
          title: 'Check: Why Flat-KV Beats Nested MPT Lookups',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do modern Ethereum clients like Erigon and Reth store current account balances and storage slots in a flat-KV table (`PlainState`) rather than looking them up by traversing a Merkle Patricia Trie inside the DB on every SLOAD?"
              options={[
                { id: 'a', label: 'Flat-KV tables disable Ethereum consensus state root checks completely.' },
                { id: 'b', label: 'Traversing a nested hash-keyed trie causes 6–10 random disk seeks per read and massive write amplification; flat-KV turns execution lookups into O(1) contiguous B-tree lookups and slashes archive size ~5×.' },
                { id: 'c', label: 'Flat-KV stores all history inside EIP-4844 blobs automatically.' },
                { id: 'd', label: 'MDBX only accepts keys shorter than 4 bytes.' },
              ]}
              correctId="b"
              explanation="Separating execution lookup (flat sorted keys) from cryptographic commitment (Merkle trie hashing) matches modern NVMe access patterns and cuts both IOPS and archive disk usage dramatically."
            />
          ),
          notes: <p>Always run execution clients on local PCIe Gen4/Gen5 NVMe SSDs — network block storage (like gp2/gp3 EBS at low IOPS) chokes state healing and tips over during bursts.</p>,
        },
      ],
    },
    {
      id: 'state-expiry-and-reorg-indexers',
      number: '10.3.2',
      title: 'State Expiry, Statelessness & Reorg-Safe Indexers',
      depth: 'sota',
      summary:
        'Bounding permanent blockchain state for future hardware, plus the mandatory production checklist for building indexers that survive chain reorgs without corrupting SQL balances.',
      terms: ['State Expiry', 'Verkle Tree', 'EIP-7864', 'Stateless Client', 'Chain Reorg', 'parentHash'],
      slides: [
        {
          id: 'stateless-expiry',
          title: 'Taming Unbounded State Growth: Binary/Verkle Trees & Statelessness',
          subtitle: 'Old dust accounts live on every validator’s SSD forever unless state proofs shrink enough for stateless verification.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Why Hexary MPT Blocks Stateless Clients</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Each hexary MPT branch has 16 children, so proving a single block&apos;s touched state as a
                  <strong> witness</strong> takes tens of megabytes — far too large to gossip every 12 seconds!
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Verkle / EIP-7864 Binary Trees</div>
                <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Replacing MPT with a compact vector-commitment <strong>Verkle tree</strong> or ZK-friendly
                  <strong> binary state tree (EIP-7864)</strong> shrinks witnesses below ~1 MB, letting validators
                  verify blocks <em>without storing full state on disk</em>!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Combined with <strong>state expiry</strong> (moving cold un-touched slots out of hot active state
              and reviving them with a small witness proof), Ethereum can safely raise throughput without pricing
              out solo home validators.
            </p>
          ),
        },
        {
          id: 'reorg-trace',
          title: 'Building a Reorg-Safe Event Indexer (PostgreSQL Pattern)',
          subtitle: 'Never blindly INSERT logs on newHeads — every block MUST carry (block_number, block_hash, parent_hash).',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Reorg Detection & Atomic Rollback Protocol"
              columns={['DB Table / Check', 'State', 'Indexer Action']}
              steps={[
                { label: '1. Steady Sync', summary: 'Indexed up to block #1003 (hash=0xcc33, parent=0xbb22).', status: 'normal', state: { indexedTip: '#1003 (0xcc33)', events: 'Tagged with block_number & block_hash', finalized: '#1000' } },
                { label: '2. Reorg Arrives', summary: 'RPC delivers new block #1004 (hash=0xff44, parent=0xff33).', status: 'fault', state: { expectedParent: '0xcc33 (local #1003)', actualParent: '0xff33 (NEW #1003!)', verdict: 'MISMATCH → REORG DETECTED!' } },
                { label: '3. Atomic Rollback', summary: 'Walk backward until local hash matches canonical hash (#1002 = 0xbb22).', status: 'ok', state: { sqlDelete: 'DELETE FROM events WHERE block_number >= 1003', replay: 'Fetch & apply #1003 (0xff33), #1004 (0xff44) inside ONE DB tx', invariant: 'DB matches canonical chain bit-for-bit!' } },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two golden rules for production indexers (and exchange deposit pipelines!):
              </p>
              <ol>
                <li><strong>Idempotency &amp; lineage:</strong> Key every row by <code>(block_hash, tx_index, log_index)</code> and wrap rollback + replay inside a single ACID SQL transaction so readers never see half-reorged balances.</li>
                <li><strong>Separate UX from irreversibility:</strong> Show pending UI updates instantly on <code>safe</code>/<code>latest</code>, but wait for <strong><code>finalized</code></strong> (~2 epochs / ~12.8 min on Ethereum) before releasing irreversible withdrawals!</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ops-q7',
          title: 'Check: Detecting a Shallow Chain Reorg in an Indexer',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your backend indexer tracks Ethereum blocks and processes ERC-20 deposits. Which check reliably detects a 2-block chain reorganization before inserting block N?"
              options={[
                { id: 'a', label: 'Checking whether `block.timestamp` increased by at least 12 seconds.' },
                { id: 'b', label: 'Comparing `block.gasUsed` against the previous block.' },
                { id: 'c', label: 'Verifying `newBlock.parentHash == localTip.blockHash`; if they differ, walk backward deleting events until hashes match again, then replay the canonical branch in one DB transaction.' },
                { id: 'd', label: 'Counting total transactions in the public mempool.' },
              ]}
              correctId="c"
              explanation="Every canonical block cryptographically commits to its predecessor via `parentHash`. A mismatch proves the local tip was orphaned; rolling back to the common ancestor and replaying atomically keeps the database exact."
            />
          ),
          notes: <p>Also handle RPC load-balancer stickiness: two behind-different-nodes RPCs can flicker between tips if your poller hits them round-robin without checking hashes!</p>,
        },
        {
          id: 'ops-q8',
          title: 'Check: Safe Withdrawal Finality Tag on Ethereum',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A crypto exchange lets users deposit ETH and immediately withdraw BTC off-chain. Which Ethereum RPC block tag should trigger crediting irreversible withdrawal-eligible funds?"
              options={[
                { id: 'a', label: '`pending` (as soon as the tx hits the public mempool).' },
                { id: 'b', label: '`latest` (1 block confirmation, still vulnerable to 1–3 block reorgs).' },
                { id: 'c', label: '`earliest` (genesis block only).' },
                { id: 'd', label: '`finalized` (justified & finalized under Casper FFG, requiring 1/3+ of staked ETH to be slashed to revert).' },
              ]}
              correctId="d"
              explanation="Only `finalized` blocks carry full Casper FFG economic finality (~12.8 min). Crediting irreversible cross-system payouts on `pending` or `latest` exposes exchanges to double-spend reorgs."
            />
          ),
          notes: <p>Congratulations on completing Chapters 6–10 of Book #48 Blockchain Systems — you now span from opcode gas metering and parallel VMs all the way through rollups, bridges, MEV economics, formal security, and production node operations!</p>,
        },
      ],
    },
  ],
};
