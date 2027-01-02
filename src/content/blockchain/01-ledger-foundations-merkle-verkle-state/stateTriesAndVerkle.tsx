import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { MerkleMptVerkleProofLab } from './labs/MerkleMptVerkleProofLab';

function MptDiagramSvg() {
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Ethereum Modified Patricia Trie showing Extension node compressing shared nibble prefix a7 leading into a Branch node with 16 hex slots and Leaf nodes"
    >
      {/* Root -> Extension */}
      <line x1="390" y1="48" x2="390" y2="76" stroke="var(--accent)" strokeWidth="2" />
      {/* Extension -> Branch */}
      <line x1="390" y1="114" x2="390" y2="142" stroke="var(--purple)" strokeWidth="2" />
      {/* Branch -> Leaves */}
      <line x1="255" y1="184" x2="135" y2="212" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="390" y1="184" x2="390" y2="212" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="525" y1="184" x2="645" y2="212" stroke="var(--ok)" strokeWidth="1.8" />

      {/* Root */}
      <rect x="275" y="14" width="230" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="390" y="35" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">stateRoot (32 B Keccak-256)</text>

      {/* Extension Node */}
      <rect x="240" y="76" width="300" height="38" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="390" y="99" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">Extension: prefix = [a, 7] → H(branch)</text>

      {/* Branch Node */}
      <rect x="145" y="142" width="490" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="390" y="159" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Branch Node (16 hex nibble slots [0..f] + 1 optional value slot)</text>
      <text x="390" y="175" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">[1] → H(L1)   |   [7] → H(L2)   |   [f] → H(L3)   |   other 13 = empty</text>

      {/* Leaves */}
      <rect x="25" y="212" width="220" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="135" y="227" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Leaf (key tail: 1355)</text>
      <text x="135" y="241" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">key: a711355 · bal=45 ETH</text>

      <rect x="280" y="212" width="220" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="390" y="227" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Leaf (key tail: d3)</text>
      <text x="390" y="241" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">key: a77d3 · bal=12 ETH</text>

      <rect x="535" y="212" width="220" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="645" y="227" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Leaf (key tail: 97)</text>
      <text x="645" y="241" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">key: a7f97 · bal=0.8 ETH</text>
    </svg>
  );
}

function AccountsDbSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Solana AccountsDB separating in-memory Accounts Index from memory-mapped AppendVec flat files and asynchronous Accounts Lattice Hash"
    >
      <defs>
        <marker id="adbArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      {/* Column 1: Runtime */}
      <rect x="18" y="24" width="190" height="145" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="113" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Sealevel Parallel Threads</text>
      <rect x="34" y="60" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="113" y="78" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Worker 1 (tx A, B)</text>
      <rect x="34" y="96" width="158" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="113" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Worker 2 (tx C, D)</text>
      <rect x="34" y="132" width="158" height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="113" y="149" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Direct pubkey lookup</text>

      {/* Column 2: Accounts Index */}
      <rect x="248" y="24" width="225" height="145" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="360" y="46" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">RAM Accounts Index (BucketMap)</text>
      <text x="360" y="72" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">pubkey_A → (slot 910, file 4, off 128)</text>
      <text x="360" y="96" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">pubkey_B → (slot 912, file 7, off 640)</text>
      <text x="360" y="120" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">pubkey_C → (slot 904, file 2, off 512)</text>
      <text x="360" y="150" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">O(1) read — zero trie pointer chasing!</text>

      {/* Column 3: AppendVec + Lattice Hash */}
      <rect x="513" y="24" width="249" height="82" rx="9" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="637" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">NVMe AppendVec (mmap files)</text>
      <text x="637" y="67" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Slot 912: [acct B][acct D][...]</text>
      <text x="637" y="88" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Append-only · zero random disk writes</text>

      <rect x="513" y="118" width="249" height="51" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="637" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Accounts Lattice Hash (LtHash)</text>
      <text x="637" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">H_new = H_old − h(old) + h(new)  (homomorphic)</text>

      <line x1="208" y1="96" x2="245" y2="96" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#adbArrow)" />
      <line x1="473" y1="68" x2="510" y2="68" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#adbArrow)" />
      <line x1="473" y1="142" x2="510" y2="142" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#adbArrow)" />

      <text x="390" y="198" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Trade-off: Blazing local read/write throughput, but no compact single-account Merkle inclusion proofs for trustless browser light clients.
      </text>
    </svg>
  );
}

export const stateTriesAndVerkleTopic: Topic = {
  id: 'state-tries-and-verkle',
  number: '1.2',
  title: 'Authenticated State Tries, AccountsDB & Verkle / EIP-7864',
  summary:
    'From Bitcoin’s stateless transaction Merkle roots to global account state: Ethereum’s Modified Patricia Trie (MPT), Solana’s flat AppendVec AccountsDB, Verkle vector commitments, and EIP-7864 unified binary tries.',
  status: 'ready',
  sections: [
    {
      id: 'ethereum-mpt',
      number: '1.2.1',
      title: 'Ethereum Modified Patricia Trie (MPT): Nibbles, Extension & Branch Nodes',
      depth: 'mechanism',
      summary:
        'Why blockchains with smart-contract state need authenticated key-value dictionaries, how MPT merges radix compression with Merkle hashing, and how RLP hexary branch nodes create witness bloat.',
      terms: ['Modified Patricia Trie (MPT)', 'Nibble (4 bits)', 'Extension Node', 'Branch Node', 'RLP Encoding'],
      slides: [
        {
          id: 'mpt-primer',
          title: 'The Key-Value State Problem & MPT Vocabulary',
          subtitle: 'Bitcoin only commits a block’s tx list; Ethereum commits the entire world’s balances and storage slots',
          tag: 'Problem + Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why a Simple Merkle Tree Isn&apos;t Enough for Accounts</div>
                <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                  If Alice queries <em>&quot;What is Bob&apos;s balance right now?&quot;</em> against an arbitrary list of 280 million accounts, a plain binary Merkle tree gives you no fast way to look up Bob&apos;s key or prove a key <em>doesn&apos;t exist</em> (non-inclusion proof). You need a <strong>key-ordered radix trie</strong> combined with Merkle hashing.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem 1rem', fontSize: '0.82rem' }}>
                <div><strong>Nibble:</strong> Half a byte — <strong>4 bits</strong>, representing one hex digit (<code>0</code>–<code>f</code>). MPT branches <strong>16 ways</strong> per level.</div>
                <div><strong>Keccak-256 Key Hashing:</strong> Accounts are keyed by <code>keccak256(address)</code> so attackers cannot craft long shared prefixes to make the trie pathologically deep.</div>
                <div><strong>Extension Node:</strong> Compresses a shared prefix of nibbles into a single node (saves empty intermediate nodes).</div>
                <div><strong>Branch Node:</strong> Holds 16 child hashes (one per hex nibble <code>0..f</code>) plus 1 optional value slot if a key ends right here.</div>
                <div><strong>Leaf Node:</strong> Stores the remaining key suffix (compact-encoded with terminator bit) and RLP-encoded account tuple <code>[nonce, balance, storageRoot, codeHash]</code>.</div>
                <div><strong>Compact (Hex-Prefix) Encoding:</strong> A flag nibble distinguishing Leaf vs Extension and even vs odd remaining path length.</div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of the Ethereum MPT as a dictionary where every path from root to leaf spells out the 64-nibble hash of an Ethereum address. Hashing the address before inserting into the trie acts like a randomizer: with ~280 million accounts (<MathFormula tex="\approx 16^7" />), almost every lookup traverses only <strong>7 to 9 levels</strong> instead of 64. That makes updates fast — until you try to send a cryptographic proof of all those 16-wide branch nodes over the network.
            </p>
          ),
        },
        {
          id: 'mpt-diagram',
          title: 'Inside the Ethereum MPT Structure',
          subtitle: 'Shared prefix a7 compressed once, then split across hex slots 1, 7, and f',
          tag: 'Visual Walkthrough',
          visual: <MptDiagramSvg />,
          notes: (
            <p>
              Follow the three example keys: <code>a711355</code>, <code>a77d3</code>, and <code>a7f97</code>. All three begin with <code>a7</code>, so the trie stores a single <strong>Extension node</strong> with prefix <code>[a, 7]</code> pointing to one <strong>Branch node</strong>. Inside that branch node, only slots <code>1</code>, <code>7</code>, and <code>f</code> are populated — the other 13 slots are empty strings. Each populated slot stores the Keccak-256 hash of a <strong>Leaf node</strong> (or the inline RLP node itself if it is smaller than 32 bytes!). Notice the hidden cost: to prove <em>one</em> account, you must ship the entire RLP-encoded branch node — including all 15 sibling hashes you didn&apos;t even follow.
            </p>
          ),
        },
        {
          id: 'mpt-state-trace',
          title: 'Worked Example: Updating One Balance Rehashes the Path',
          subtitle: 'Watch exact copy-on-write state roots change across 3 transitions',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="MPT Update Trace: Modify account a77d3 (bal: 12 → 19 ETH)"
              columns={['Node', 'Contents / Hash', 'Status']}
              steps={[
                {
                  label: '1. Initial State',
                  summary: 'All three accounts committed under stateRoot R₀.',
                  status: 'normal',
                  state: {
                    'Leaf L1 (a711355)': 'bal=45 · H=0x11aa',
                    'Leaf L2 (a77d3)': 'bal=12 · H=0x22bb',
                    'Branch [1,7,f]': '[0x11aa, 0x22bb, 0x33cc] · H=0x77dd',
                    'Root (Ext a7)': 'R₀ = 0xaa00',
                  },
                },
                {
                  label: '2. Mutate Leaf L2',
                  summary: 'New leaf written copy-on-write (old L2 kept for historical blocks / reorgs).',
                  status: 'fault',
                  state: {
                    'Leaf L1 (a711355)': 'bal=45 · H=0x11aa (reused!)',
                    'Leaf L2 (a77d3)': 'bal=19 · H=0x99ee (CHANGED)',
                    'Branch [1,7,f]': '[0x11aa, 0x22bb, 0x33cc] · stale',
                    'Root (Ext a7)': 'R₀ = 0xaa00 (stale)',
                  },
                },
                {
                  label: '3. Rehash Branch + Ext',
                  summary: 'Only nodes on the root-to-L2 path are rewritten; L1 and L3 are structurally shared.',
                  status: 'ok',
                  state: {
                    'Leaf L1 (a711355)': 'bal=45 · H=0x11aa (shared)',
                    'Leaf L2 (a77d3)': 'bal=19 · H=0x99ee',
                    'Branch [1,7,f]': '[0x11aa, 0x99ee, 0x33cc] · H=0x88ff',
                    'Root (Ext a7)': 'R₁ = 0xcc44 (new stateRoot!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Because the MPT is persistent (copy-on-write), modifying 1 of 280 million accounts creates only ~8 new node objects (~4 KB) instead of cloning the whole database. Clients keep recent state roots in memory and archive or prune older nodes. Note the real disk bottleneck: because keys are Keccak-hashed, those 8 nodes are scattered randomly across RocksDB/Pebble B-trees/LSM-trees, turning one EVM <code>SLOAD</code> into multiple random NVMe page reads!
            </p>
          ),
        },
        {
          id: 'mpt-check',
          title: 'Checkpoint: Why MPT Proofs Are Bloated',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Ethereum’s MPT has branching factor b = 16, so its depth (~7–8 levels) is much shorter than a binary Merkle tree (~28 levels). Why is an MPT inclusion proof still MORE than 3× larger in bytes than a binary Merkle proof?"
              options={[
                { id: 'a', label: 'Because Keccak-256 produces 128-byte digests instead of 32-byte digests.' },
                { id: 'b', label: 'Because RLP forbids compressing identical zero balances.' },
                { id: 'c', label: 'Because Branch nodes store 16 child hashes, so proving 1 path requires sending 15 sibling hashes per level (8 × 15 = 120 hashes) vs. 1 sibling per level (28 hashes) in a binary tree.' },
                { id: 'd', label: 'Because Ethereum includes every contract’s full EVM bytecode inside every proof.' },
              ]}
              correctId="c"
              explanation="Proof size in a hash-based k-ary tree scales as (k − 1) × log_k(N). Growing k from 2 to 16 cuts depth by 4×, but increases siblings per node by 15× — making total witness size roughly 15 / 4 = 3.75× worse!"
            />
          ),
          notes: (
            <p>
              That formula <code>(b - 1) × log_b(N)</code> explains why wide hash trees hurt statelessness — and why Verkle trees replace hash branches with vector commitments!
            </p>
          ),
        },
      ],
    },
    {
      id: 'solana-accountsdb',
      number: '1.2.2',
      title: 'Solana AccountsDB: Parallel Memory-Mapped Flat Storage & Bank Hash',
      depth: 'internals',
      summary:
        'Why Solana dropped global Merkle Patricia Tries from its execution hot path, how AppendVec + BucketMap enable parallel NVMe throughput, and how Lattice Hashing fixes epoch-hash bottlenecks.',
      terms: ['AccountsDB', 'AppendVec', 'BucketMap', 'Bank Hash', 'Lattice Hash (LtHash)'],
      slides: [
        {
          id: 'adb-primer',
          title: 'The High-TPS Storage Trade-Off',
          subtitle: 'Every pointer chase in an MPT serializes execution behind disk latency and re-hashing',
          tag: 'Problem + Diagram',
          visual: <AccountsDbSvg />,
          notes: (
            <p>
              When you target 400 ms block times and thousands of transactions per second, walking an 8-level MPT on every account read and re-hashing random RocksDB SSTables after every block becomes the #1 bottleneck. Solana&apos;s <strong>AccountsDB</strong> breaks away completely: it stores accounts in flat, append-only memory-mapped files called <strong>AppendVecs</strong> (one or more per slot), paired with a sharded hash-table index (<strong>BucketMap</strong>) mapping <code>Pubkey → (slot, file_id, offset)</code>. Reads take a single O(1) lookup with zero trie traversal!
            </p>
          ),
        },
        {
          id: 'adb-lthash',
          title: 'Homomorphic Lattice Hash (LtHash): Removing the State-Root Cliff',
          subtitle: 'Update the global state hash incrementally using modular vector addition',
          tag: '2024–2025 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">How Accounts Lattice Hash Works (SIMD-0215)</div>
                <MathFormula
                  tex="\text{LtHash}_{\text{new}} = \text{LtHash}_{\text{old}} \;-\; \sum_{a \in \text{modified}} H(a_{\text{old}}) \;+\; \sum_{a \in \text{modified}} H(a_{\text{new}}) \pmod{2^{16}\text{ per lane}}"
                  display
                />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  Instead of sorting all 500M+ accounts once per epoch to compute a giant Merkle tree (which previously caused huge CPU/I/O spikes), <strong>LtHash</strong> represents the global state hash as a <strong>1024-element vector of 16-bit integers (2048 bytes)</strong> computed via BLAKE3 XOF. Because addition is commutative and associative, updating one account just subtracts its old vector and adds its new vector in <strong>O(1) time regardless of total state size</strong>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Callout kind="production" title="What You Gain">
                  Zero MPT write amplification, effortless multi-core reads across disjoint pubkeys, fast snapshots, and constant-time incremental bank-hash updates per slot.
                </Callout>
                <Callout kind="pitfall" title="What You Give Up">
                  <strong>No compact single-account inclusion proof.</strong> Unlike Ethereum&apos;s MPT/Verkle root, an LtHash proves two validators agree on the <em>entire</em> state — a thin mobile wallet cannot ask for a 1 KB proof of one balance against it.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <p>
              LtHash (originally from Meta/Libra research and adopted by Solana via SIMD-0215 in 2025) is a textbook systems trade-off. You get O(1) incremental global state commitments that never slow down as the state grows to terabytes — at the cost of losing sublinear Merkle inclusion proofs for individual accounts. That&apos;s why light-client bridges and stateless execution environments (like Ethereum rollups) still require tree-structured commitments.
            </p>
          ),
        },
        {
          id: 'adb-check',
          title: 'Checkpoint: AccountsDB vs. Merkle Patricia Trie',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which statement accurately describes the key architectural difference between Solana’s AccountsDB (with Accounts Lattice Hash) and Ethereum’s Modified Patricia Trie?"
              options={[
                { id: 'a', label: 'AccountsDB gives O(1) flat key lookups and O(1) incremental global state hashing, but cannot serve compact single-account inclusion proofs.' },
                { id: 'b', label: 'AccountsDB compresses 255 siblings per node using KZG polynomial commitments.' },
                { id: 'c', label: 'Ethereum’s MPT cannot support smart-contract storage slots.' },
                { id: 'd', label: 'AccountsDB stores all historical account versions inside a single 32-byte SHA-256 register.' },
              ]}
              correctId="a"
              explanation="AccountsDB optimizes for validator execution throughput (flat AppendVec + O(1) BucketMap index + homomorphic LtHash vector updates). The price paid is giving up succinct Merkle/Verkle inclusion proofs for trustless light clients."
            />
          ),
          notes: (
            <p>
              Always match your state-commitment data structure to your verifier model: light-client inclusion proofs demand trees/vector commitments; high-throughput homogeneous validator verification loves flat storage + homomorphic hashes.
            </p>
          ),
        },
      ],
    },
    {
      id: 'verkle-eip7864',
      number: '1.2.3',
      title: 'Verkle Trees, Vector Commitments & EIP-7864 Unified Binary Tree',
      depth: 'sota',
      summary:
        'How vector commitments eliminate the (b-1) sibling penalty for ~150-byte stateless Ethereum witnesses, why quantum-resistance and SNARK-friendliness pushed the 2025–2026 roadmap toward EIP-7864 unified binary tries, plus an interactive proof-scaling lab.',
      terms: ['Verkle Tree', 'Vector Commitment', 'IPA (Inner Product Argument)', 'Stateless Client', 'EIP-7864'],
      slides: [
        {
          id: 'verkle-primer',
          title: 'The Stateless Witness Problem & Verkle Vocabulary',
          subtitle: 'Replacing 15–255 sibling hashes with one constant-size polynomial/vector commitment opening',
          tag: 'Primer + Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Verkle Trees Exist (Stateless Ethereum)</div>
                <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                  If a block includes a self-contained cryptographic <strong>witness</strong> proving every account &amp; storage slot it touches, validators can verify blocks <em>without storing the ~200+ GB state database on disk</em>! Under Ethereum&apos;s MPT, a busy block&apos;s witness swells to <strong>~10+ MB</strong> — too big to gossip within a 12-second slot.
                </p>
              </div>
              <Derivation
                title="Proof-Size Scaling: Hash Trie vs. Verkle Tree (width b, N keys)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Hash-based Merkle/MPT proof size',
                    tex: '|\\pi_{\\text{MPT}}| = (b - 1) \\cdot \\lceil \\log_b N \\rceil \\cdot 32\\text{ B}',
                    note: 'b = 16 (hexary), N = 2²⁸ → 15 × 7 × 32 B = 3,360 B per single key (plus RLP overhead ≈ 3.7–4 KB).',
                  },
                  {
                    label: 'Vector-Commitment (Verkle) proof size',
                    tex: '|\\pi_{\\text{Verkle}}| = \\underbrace{1 \\cdot \\lceil \\log_b N \\rceil \\cdot 32\\text{ B}}_{\\text{path commitments}} + \\underbrace{c_{\\text{open}}}_{\\text{constant }\\approx 150\\text{ B}}',
                    note: 'Vector commitments (like KZG or IPA over elliptic curves) prove that child i equals value v WITHOUT sending the other b−1 siblings!',
                  },
                  {
                    label: 'Plug in b = 256 (byte-wide branching), N = 2²⁸',
                    tex: '\\lceil \\log_{256}(2^{28}) \\rceil = 4 \\implies |\\pi_{\\text{Verkle}}| \\approx 4 \\times 32 + 150 \\approx 278\\text{ B}',
                    note: 'A >12× reduction per key! Better yet, multi-proof aggregation merges dozens of paths in one block into ~150 KB total.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              &quot;Verkle&quot; blends <strong>Vector commitment</strong> + <strong>Merkle</strong>. Instead of hashing 256 children together, each internal node treats its 256 children as a polynomial evaluated at indices <code>0..255</code> and stores a tiny 32-byte elliptic-curve commitment (using <strong>IPA</strong> — Inner Product Argument — on the Bandersnatch/Banderwagon curve so <em>no trusted setup</em> is needed!). Proving one child costs a single constant-size opening rather than 255 siblings.
            </p>
          ),
        },
        {
          id: 'eip7864-sota',
          title: '2025–2026 SOTA: Verkle Trees vs. EIP-7864 Unified Binary Trie',
          subtitle: 'Why SNARK-proving breakthroughs shifted Ethereum’s long-term focus to binary hash tries',
          tag: '2025–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Approximate Single-Key Inclusion Witness Size at N = 2²⁸ (~268M Keys)"
                defaultScale="linear"
                items={[
                  { label: 'Ethereum MPT (b=16)', sublabel: 'Keccak-256 + RLP', value: 3724, displayValue: '~3.7 KB', tone: 'danger' },
                  { label: 'Binary Merkle (b=2)', sublabel: 'SHA-256 plain', value: 896, displayValue: '896 B', tone: 'warn' },
                  { label: 'EIP-7864 Binary Trie', sublabel: '31B stem + 256-slot group', value: 896, displayValue: '~896 B raw (~0.2 KB ZK)', tone: 'purple' },
                  { label: 'Verkle Tree (IPA, b=256)', sublabel: 'Bandersnatch curve', value: 278, displayValue: '~278 B', tone: 'ok' },
                ]}
              />
              <Callout kind="research" title="Why EIP-7864 Emerged Alongside Verkle (2024–2026)">
                In 2024–2026, STARK/SNARK provers became fast enough to prove <strong>thousands of BLAKE3 or Poseidon2 hashes per second</strong>! That reopened the door for <strong>EIP-7864</strong>: a <em>unified binary trie</em> that replaces both Ethereum&apos;s account trie and every contract&apos;s separate storage trie with one tree keyed by <code>(31-byte stem, 1-byte subindex)</code>. Compared to IPA Verkle trees, a binary hash trie is (1) <strong>post-quantum safe</strong> (no elliptic-curve discrete log assumption), (2) vastly <strong>simpler to implement &amp; audit</strong>, and (3) pairs seamlessly with ZK-EVM proofs that compress an entire block&apos;s witness into a tiny ~100 KB SNARK.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This is a great real-world architecture pivot to understand. Verkle trees beat hash trees on <em>raw</em> witness size without ZK proving, which is why they dominated 2021–2024 Ethereum roadmaps. Meanwhile, unified binary tries (<strong>EIP-7864</strong>) co-locate account metadata, code chunks, and adjacent storage slots under a shared 31-byte stem — improving cache locality <em>and</em> eliminating elliptic-curve quantum risk. With fast ZK proving, clients verify one compact proof instead of shipping raw Merkle branches.
            </p>
          ),
        },
        {
          id: 'verkle-lab-slide',
          title: 'Interactive Lab: Merkle, MPT, Verkle & EIP-7864 Proof Explorer',
          subtitle: 'Tamper leaves to watch avalanche invalidation and slide state size N from 2¹⁶ to 2³²',
          tag: 'Interactive Lab',
          visual: <MerkleMptVerkleProofLab />,
          notes: (
            <p>
              Try two experiments in the lab: (1) click any leaf <code>L0..L7</code> and verify that only 3 sibling hashes (amber) are needed to recompute the root; then click <strong>Tamper</strong> on a leaf and trace the red mismatch chain up to the root. (2) Drag the state size slider <code>N</code> up to <code>2³²</code> (4 billion keys) and compare how fast MPT witness bytes explode relative to Verkle and EIP-7864.
            </p>
          ),
        },
        {
          id: 'verkle-check',
          title: 'Checkpoint: Choosing Verkle vs. EIP-7864 Binary Trie',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which long-term advantage motivated Ethereum researchers to propose EIP-7864 (a BLAKE3/Poseidon2 unified binary trie) as a post-Verkle alternative once ZK proving matured?"
              options={[
                { id: 'a', label: 'Binary hash tries require a trusted ceremony run by 100+ validators.' },
                { id: 'b', label: 'Binary hash tries avoid elliptic-curve discrete-log assumptions (making them post-quantum safe) and integrate natively with fast ZK-SNARK/STARK provers.' },
                { id: 'c', label: 'Binary hash tries eliminate the need for gas metering on storage reads.' },
                { id: 'd', label: 'Verkle trees cannot represent smart-contract storage slots at all.' },
              ]}
              correctId="b"
              explanation="IPA-based Verkle trees rely on elliptic-curve discrete logarithm hardness (vulnerable to a future quantum computer running Shor’s algorithm) and involve complex MSM/curve arithmetic. Hash-based binary tries (EIP-7864) rely only on collision-resistant hashes (quantum-safe), simplify client code, and compress cleanly inside modern STARK/SNARK witnesses."
            />
          ),
          notes: (
            <p>
              Notice how engineering priorities shift when a neighboring primitive (fast ZK proving) drops in cost by 100×.
            </p>
          ),
        },
      ],
    },
  ],
};
