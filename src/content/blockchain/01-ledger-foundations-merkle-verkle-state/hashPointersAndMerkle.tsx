import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function HashChainSvg() {
  return (
    <svg
      viewBox="0 0 780 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Three blocks linked by cryptographic hash pointers where tampering with Block 1 invalidates Block 2 and Block 3"
    >
      <defs>
        <marker id="bcHpArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
        <marker id="bcHpRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Block 0 */}
      <rect x="20" y="24" width="210" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <rect x="20" y="24" width="210" height="28" rx="10" fill="var(--ok-soft)" />
      <text x="125" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Block 0 (Genesis)</text>
      <text x="34" y="72" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">prev: 0x0000...0000</text>
      <text x="34" y="92" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">tx: Mint 10 → Alice</text>
      <rect x="32" y="106" width="186" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="125" y="124" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">H₀ = 0x7a3f...c12e</text>

      {/* Block 1 (Tampered) */}
      <rect x="285" y="24" width="210" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <rect x="285" y="24" width="210" height="28" rx="10" fill="var(--danger-soft)" />
      <text x="390" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Block 1 (Tampered!)</text>
      <text x="299" y="72" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">prev: 0x7a3f...c12e</text>
      <text x="299" y="92" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">tx: Alice → Mallory 9</text>
      <rect x="297" y="106" width="186" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="390" y="124" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">H₁' = 0x99d1... ≠ 0x4b08</text>

      {/* Block 2 */}
      <rect x="550" y="24" width="210" height="122" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="5 3" />
      <rect x="550" y="24" width="210" height="28" rx="10" fill="var(--warn-soft)" />
      <text x="655" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">Block 2 (Invalidated)</text>
      <text x="564" y="72" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)">prev: 0x4b08... (broken!)</text>
      <text x="564" y="92" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">tx: Bob → Carol 3</text>
      <rect x="562" y="106" width="186" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="655" y="124" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">H₂ breaks vs head pin</text>

      {/* Arrows */}
      <line x1="285" y1="68" x2="235" y2="118" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#bcHpArrow)" />
      <line x1="550" y1="68" x2="500" y2="118" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#bcHpRed)" />

      {/* Caption bar */}
      <rect x="20" y="162" width="740" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="390" y="181" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        Flipping 1 bit in Block 1 cascades through H₁ → Block 2.prev → H₂. Only one trusted 32-byte Head Hash protects the entire history.
      </text>
    </svg>
  );
}

function MerkleSpvSvg() {
  return (
    <svg
      viewBox="0 0 760 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="4-transaction binary Merkle tree proving inclusion of tx2 using only 2 sibling hashes"
    >
      {/* Edges */}
      <line x1="380" y1="44" x2="220" y2="96" stroke="var(--warn)" strokeWidth="2" />
      <line x1="380" y1="44" x2="540" y2="96" stroke="var(--accent)" strokeWidth="2" />
      <line x1="220" y1="120" x2="120" y2="172" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="220" y1="120" x2="320" y2="172" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="540" y1="120" x2="450" y2="172" stroke="var(--accent)" strokeWidth="2" />
      <line x1="540" y1="120" x2="640" y2="172" stroke="var(--warn)" strokeWidth="2" />

      {/* Root */}
      <rect x="275" y="16" width="210" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="380" y="37" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Merkle Root = H(H01 || H23)</text>

      {/* Level 1 */}
      <rect x="130" y="96" width="180" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="220" y="115" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">H01  [PROOF #2 (L)]</text>

      <rect x="450" y="96" width="180" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="540" y="115" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">H23 = H(H2 || H3)</text>

      {/* Level 0 */}
      <rect x="45" y="172" width="145" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="117" y="191" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">H0 = H(0x00||tx0)</text>

      <rect x="240" y="172" width="145" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="312" y="191" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">H1 = H(0x00||tx1)</text>

      <rect x="400" y="172" width="140" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="470" y="191" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">tx2 (TARGET)</text>

      <rect x="560" y="172" width="165" height="30" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="642" y="191" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">H3  [PROOF #1 (R)]</text>

      <text x="380" y="226" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
        To verify tx2, an SPV light client downloads only the 80-byte block header + 2 amber hashes (64 B) — never tx0 or tx1.
      </text>
    </svg>
  );
}

const MERKLE_RUST_CODE = `use sha2::{Digest, Sha256};

const LEAF_PREFIX: u8 = 0x00;
const NODE_PREFIX: u8 = 0x01;

pub fn hash_leaf(data: &[u8]) -> [u8; 32] {
    let mut hasher = Sha256::new();
    hasher.update([LEAF_PREFIX]);
    hasher.update(data);
    hasher.finalize().into()
}

pub fn hash_internal(left: &[u8; 32], right: &[u8; 32]) -> [u8; 32] {
    let mut hasher = Sha256::new();
    hasher.update([NODE_PREFIX]);
    hasher.update(left);
    hasher.update(right);
    hasher.finalize().into()
}

pub fn verify_spv_proof(
    root: &[u8; 32],
    leaf_data: &[u8],
    proof: &[([u8; 32], bool)], // (sibling_hash, sibling_is_left)
) -> bool {
    let mut acc = hash_leaf(leaf_data);
    for (sibling, is_left) in proof {
        acc = if *is_left {
            hash_internal(sibling, &acc)
        } else {
            hash_internal(&acc, sibling)
        };
    }
    &acc == root
}`;

export const hashPointersAndMerkleTopic: Topic = {
  id: 'hash-pointers-and-merkle',
  number: '1.1',
  title: 'Hash Pointers, Cryptographic Invariants & SPV Merkle Trees',
  summary:
    'How append-only ledgers prevent silent tampering and double-spending, the exact cryptographic security properties required of hashes, and domain-separated Merkle proofs for light clients.',
  status: 'ready',
  sections: [
    {
      id: 'hash-pointers-double-spend',
      number: '1.1.1',
      title: 'Hash Pointers, Append-Only Chains & Double-Spending',
      depth: 'concept',
      summary:
        'Start from first principles: why digital money can be copied trivially, what a hash pointer guarantees, and how chaining blocks turns one trusted 32-byte digest into tamper-evidence for an entire history.',
      terms: ['Hash Pointer', 'Double-Spending', 'Genesis Block', 'Tamper-Evident Ledger', 'Avalanche Effect'],
      slides: [
        {
          id: 'hp-problem-primer',
          title: 'Why Digital Money Breaks — And the Vocabulary Primer',
          subtitle: 'Copying a file is free; agreeing on which payment came first is the hard problem',
          tag: 'Problem + Primer',
          fragments: 2,
          takeaway: 'A blockchain is an authenticated append-only log whose ordering prevents spending the same coin twice.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">The Core Problem: Double-Spending</div>
                    <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                      Alice has <strong>1 digital coin</strong> (a signed file). She sends a copy to <strong>Bob</strong> for a laptop and simultaneously sends an identical copy to <strong>Carol</strong> for a bike. Both signatures are cryptographically valid! Without a shared, tamper-proof ordering of transactions, neither Bob nor Carol knows which payment counts.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Databases Alone Aren&apos;t Enough</div>
                    <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                      A bank solves double-spending with one central SQL ledger. If you distrust a single operator (censoring, rewriting past rows, or getting hacked), you need a <strong>replicated ledger</strong> where <em>every reader can mathematically verify</em> no historical row was altered.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">On-Canvas Vocabulary Primer (Zero Prior Knowledge Needed)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem 1rem', fontSize: '0.83rem' }}>
                    <div><strong>Cryptographic Hash H(x):</strong> A one-way fingerprint mapping any byte string to a fixed-size output (e.g., 256 bits / 32 bytes for SHA-256).</div>
                    <div><strong>Avalanche Effect:</strong> Flipping just 1 bit of input changes ~50% of the output hash bits unpredictably.</div>
                    <div><strong>Hash Pointer:</strong> A normal memory/disk pointer <em>plus</em> the cryptographic hash of the data it points to — it tells you both <em>where</em> data lives and <em>whether it changed</em>.</div>
                    <div><strong>Genesis Block (Block 0):</strong> The hardcoded root block that starts a chain; its previous-hash field is all zeros.</div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Two Problems Every Blockchain Separates">
                  <strong>1. Tamper-Evidence (this chapter):</strong> Hash pointers and Merkle trees detect any edit to past records. <strong>2. Consensus (Chapters 4–5):</strong> Decides which valid block wins when two competing blocks point to the same parent.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of physical cash: if you hand someone a $20 bill, you no longer hold it. Digital bits have no built-in scarcity, so a naive digital payment system collapses under <strong>double-spending</strong>. Central banks fix this by acting as a trusted referee who stamps an authoritative order on transactions. Decentralized blockchains replace that referee with two ideas: cryptographic tamper-evidence (so no one can rewrite history silently) and distributed consensus (so independent nodes agree on the single canonical tip).
            </p>
          ),
        },
        {
          id: 'hp-chain-diagram',
          title: 'Visualizing the Hash-Pointer Chain',
          subtitle: 'One pinned 32-byte head hash authenticates arbitrarily many historical blocks',
          tag: 'Visual Walkthrough',
          visual: <HashChainSvg />,
          notes: (
            <p>
              Walk from left to right across the diagram. Block 0 (Genesis) commits its contents into <code>H₀</code>. Block 1 stores <code>H₀</code> inside its header field <code>prev</code>, so Block 1&apos;s own hash <code>H₁</code> depends on Block 0 too. Now watch what happens when an attacker edits Alice&apos;s payment in Block 1: because of the avalanche effect, <code>H₁</code> mutates to a completely unrelated digest <code>H₁&apos;</code>. Block 2 still stores the old <code>prev = 0x4b08...</code>, so Block 2&apos;s link immediately breaks. Even if the attacker rewrites Block 2&apos;s <code>prev</code> to hide the break, <code>H₂</code> changes — which fails to match the head hash held by honest peers.
            </p>
          ),
        },
        {
          id: 'hp-worked-example',
          title: 'Worked Example: Hand-Checking a 3-Block Tamper Cascade',
          subtitle: 'Concrete toy hash arithmetic showing why silent edits fail',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Use a tiny readable toy hash just to trace the math by hand: <code>h(x) = (sum of ASCII codes) mod 997</code>. Real blockchains use SHA-256 (256-bit output), never mod 997.
              </p>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Block</th>
                    <th style={{ padding: '0.45rem' }}>Header Input</th>
                    <th style={{ padding: '0.45rem' }}>Honest Hash</th>
                    <th style={{ padding: '0.45rem' }}>After +1 Edit in B1</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>B0 (Genesis)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">prev=0 | Mint:10</td>
                    <td style={{ padding: '0.45rem' }} className="mono">h = 412</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)' }} className="mono">412 (unchanged)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>B1</td>
                    <td style={{ padding: '0.45rem' }} className="mono">prev=412 | A→B:5</td>
                    <td style={{ padding: '0.45rem' }} className="mono">h = 689</td>
                    <td style={{ padding: '0.45rem', color: 'var(--danger)' }} className="mono">690 (A→B:6) ✗</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>B2 (Tip)</td>
                    <td style={{ padding: '0.45rem' }} className="mono">prev=689 | B→C:2</td>
                    <td style={{ padding: '0.45rem' }} className="mono">h = 205</td>
                    <td style={{ padding: '0.45rem', color: 'var(--danger)' }} className="mono">prev 689 ≠ 690! ✗</td>
                  </tr>
                </tbody>
              </table>
              <Callout kind="pitfall" title="Does This Prevent Forking?">
                No! An attacker cannot secretly mutate <strong>B1</strong> if you keep <code>h(B2) = 205</code>, because the math catches it immediately. However, a hash chain alone does <em>not</em> stop an attacker from computing a brand-new alternative chain B0 → B1&apos; → B2&apos;. Preventing competing histories requires Proof-of-Work (Chapter 4) or Proof-of-Stake finality (Chapter 5).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Read the rightmost column row by row. Changing just the amount in B1 from 5 to 6 shifts B1&apos;s hash from 689 to 690. Anyone checking B2 immediately sees <code>B2.prev = 689 ≠ 690</code>. Even if the attacker also recomputes B2 with <code>prev=690</code>, B2&apos;s hash becomes 206 instead of 205 — contradicting the pinned head hash 205 that every honest node already saved. Notice the exact boundary of what hash pointers give us: <em>tamper-evidence</em>, not yet <em>sybil-resistant ordering</em>.
            </p>
          ),
        },
        {
          id: 'hp-check',
          title: 'Checkpoint: Tamper-Evidence vs. Double-Spending',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You store only the 32-byte hash H₂₀₀ of Block 200 obtained from a trusted friend. An untrusted server sends you Blocks 0..200 where Block 42 was secretly modified to redirect a payment (and the server did NOT change H₂₀₀). What happens when you verify?"
              options={[
                { id: 'a', label: 'You accept Block 42 unless you also stored H₄₂ separately.' },
                { id: 'b', label: 'Only Blocks 42 and 43 fail; Block 200 stays valid.' },
                { id: 'c', label: 'Hash pointers only protect transactions in the Genesis block.' },
                { id: 'd', label: 'Verification rejects the chain because changing Block 42 alters H₄₂, cascading all the way to H₂₀₀.' },
              ]}
              correctId="d"
              explanation="Every block header embeds the hash of the preceding block header. Under collision resistance, an attacker cannot find a modified Block 42 that keeps H₄₂ identical, nor can they alter H₄₂..H₁₉₉ without changing H₂₀₀. Therefore pinning the single tip hash H₂₀₀ authenticates the entire ancestry."
            />
          ),
          notes: (
            <p>
              This inductive property is the foundation of every blockchain client: verifying a single tip hash binds the entire history backwards through the chain.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hash-security-invariants',
      number: '1.1.2',
      title: 'Cryptographic Hash Invariants: Preimage, Second-Preimage & Collision Binding',
      depth: 'mechanism',
      summary:
        'Precisely define the three security guarantees ledger cryptography relies on, derive the birthday bound that sets hash bit-length (256 bits for 128-bit collision security), and spot real attack vectors.',
      terms: ['Preimage Resistance', 'Second-Preimage Resistance', 'Collision Resistance', 'Birthday Bound', 'Binding Commitment'],
      slides: [
        {
          id: 'hash-inv-primer',
          title: 'Three Distinct Security Properties (And Why You Need All Three)',
          subtitle: 'Confusing second-preimage resistance with collision resistance leads to 2x weaker bit lengths',
          tag: 'Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Preimage (One-Way)</div>
                  <MathFormula tex="\text{Given } y,\ \text{hard to find } x : H(x)=y" display />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0' }}>
                    Cost for <MathFormula tex="n" />-bit hash: <MathFormula tex="2^n" /> queries. Protects committed secrets (e.g. HTLC hashlocks, commit-reveal).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>2. Second-Preimage</div>
                  <MathFormula tex="\text{Given } x_1,\ \text{hard to find } x_2\neq x_1 : H(x_1)=H(x_2)" display />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0' }}>
                    Cost: <MathFormula tex="2^n" /> queries. Stops rewriting a <em>specific</em> honest block to keep its hash identical.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Collision Resistance</div>
                  <MathFormula tex="\text{Hard to find ANY } x_1 \neq x_2 : H(x_1)=H(x_2)" display />
                  <p style={{ fontSize: '0.8rem', margin: '0.4rem 0 0' }}>
                    Cost: <MathFormula tex="\mathbf{2^{n/2}}" /> (birthday bound!). Required when the attacker crafts <em>both</em> competing messages (e.g. a benign vs. malicious tx).
                  </p>
                </div>
              </div>
              <Callout kind="invariant" title="Implication Hierarchy">
                Collision resistance <strong>strictly implies</strong> second-preimage resistance (if you can find a second preimage for any given <MathFormula tex="x_1" />, you immediately have a collision). It is the strongest of the three — and sets the minimum digest width to <strong>256 bits</strong> (128-bit classical security against birthday attacks).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In a blockchain, an attacker might write <em>both</em> an innocent contract/transaction <code>x₁</code> and an evil one <code>x₂</code> ahead of time, get everyone to sign or hash-commit <code>H(x₁)</code>, and later reveal <code>x₂</code>. Because the attacker controls both inputs, they only need <em>collision resistance</em> to break — which is quadratically easier than preimage resistance! That is why SHA-1 (160-bit → 80-bit collision cost) and MD5 (128-bit → 64-bit) are broken and retired from ledgers.
            </p>
          ),
        },
        {
          id: 'hash-birthday-derivation',
          title: 'Deriving the Birthday Bound (Why 256 Bits Gives 128-Bit Security)',
          subtitle: 'Pairwise collisions explode quadratically as the number of samples k grows',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Birthday Attack Collision Probability on an n-bit Hash (N = 2ⁿ buckets)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'No-collision probability after k random hashes',
                  tex: 'P(\\text{no collision}) = \\prod_{i=0}^{k-1} \\left(1 - \\frac{i}{N}\\right)',
                  note: 'Here N = 2ⁿ is the total number of distinct n-bit outputs, and k is how many distinct inputs the attacker hashes.',
                },
                {
                  label: 'Apply inequality 1 - u ≤ exp(-u)',
                  tex: 'P(\\text{no collision}) \\le \\prod_{i=0}^{k-1} e^{-i/N} = e^{-\\sum_{i=0}^{k-1} i / N} = e^{-k(k-1)/(2N)}',
                  note: 'Using the exact sum of the first k-1 integers: 0 + 1 + ... + (k-1) = k(k-1)/2.',
                },
                {
                  label: 'Set collision probability ≥ 50%',
                  tex: 'e^{-k^2/(2N)} \\le \\frac{1}{2} \\iff \\frac{k^2}{2N} \\ge \\ln 2 \\implies k \\ge \\sqrt{2N \\ln 2} \\approx 1.177\\sqrt{N}',
                  note: 'Solving for k gives ~1.18 × 2^(n/2) hashes to achieve a 50% chance of finding a collision.',
                },
                {
                  label: 'Plug in SHA-256 (n = 256) vs. RIPEMD-160 (n = 160)',
                  tex: 'n=256 \\implies k \\approx 2^{128} \\quad|\\quad n=160 \\implies k \\approx 2^{80}',
                  note: '2¹²⁸ is physically infeasible with known computing. Bitcoin uses double-SHA256 (256-bit) for block headers and Merkle trees, and only uses HASH160 (160-bit) for short address encodings (though P2WSH uses SHA-256).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the derivation slowly. Notice why the exponent grows with <code>k²</code> rather than <code>k</code>: every new hash you compute compares against <em>all</em> previous hashes in your table, producing roughly <code>k²/2</code> pairs. With 23 people in a room (<code>N = 365</code>), <code>1.18 × √365 ≈ 22.5</code> gives a 50% birthday match. The exact same formula tells us an 80-bit collision is only <code>2⁸⁰</code> work for RIPEMD-160 — which is why Taproot and modern Bitcoin script hashes (P2WSH) standardize on 256 bits.
            </p>
          ),
        },
        {
          id: 'hash-worked-collision',
          title: 'Worked Example: Small-Table Collision & Length Extension',
          subtitle: 'Real Merkle-Damgård quirks that trip up blockchain engineers',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Tiny-Hash Birthday Check (n = 12 bits)</div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.83rem' }}>
                    Suppose a toy hash outputs <strong>12 bits</strong> (<MathFormula tex="N = 2^{12} = 4{,}096" /> possible values).
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', lineHeight: 1.6 }}>
                    <li>Preimage brute force: ~<strong>4,096</strong> tries (<MathFormula tex="2^{12}" />).</li>
                    <li>Collision attack: <MathFormula tex="1.177 \times \sqrt{4096} = 1.177 \times 64 \approx" /> <strong>75 tries!</strong></li>
                    <li>Check: <MathFormula tex="75 \times 74 / 2 = 2{,}775" /> pairs vs 4,096 buckets.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Quantum Grover &amp; BHT Caveat</div>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', lineHeight: 1.6 }}>
                    <li><strong>Grover&apos;s algorithm</strong> reduces preimage cost from <MathFormula tex="2^{256}" /> to <MathFormula tex="2^{128}" />.</li>
                    <li><strong>Collision resistance</strong> under realistic quantum memory models drops modestly (still ~<MathFormula tex="2^{85}" />–<MathFormula tex="2^{128}" />).</li>
                    <li>Conclusion: 256-bit hashes like SHA-256, Keccak-256, and BLAKE3 remain <strong>quantum-resistant</strong> — unlike ECDSA/BLS signatures (which Shor&apos;s algorithm breaks!).</li>
                  </ul>
                </div>
              </div>
              <Callout kind="production" title="Why Bitcoin Uses SHA256d and Ethereum Uses Keccak-256">
                Single SHA-256 uses the Merkle–Damgård construction, which allows <strong>length-extension attacks</strong> (computing <code>H(m || pad || extra)</code> from <code>H(m)</code> without knowing <code>m</code>). Bitcoin neutralizes this via double-SHA-256 (<code>SHA256(SHA256(x))</code>). Ethereum uses <strong>Keccak-256</strong> (sponge construction), which is immune to length extension natively. Modern chains (Solana, Sui, EIP-7864 drafts) increasingly adopt <strong>BLAKE3</strong> for SIMD speed.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This contrast matters in production audits: whenever a smart contract or protocol hashes concatenated messages like <code>H(a || b)</code> using SHA-256 without fixed lengths or domain separators, check for both length-extension and boundary-ambiguity bugs (e.g., <code>&quot;ab&quot; || &quot;c&quot;</code> vs <code>&quot;a&quot; || &quot;bc&quot;</code>). Sponge hashes like SHA-3/Keccak and tree-based hashes like BLAKE3 avoid length extension by construction.
            </p>
          ),
        },
        {
          id: 'hash-inv-check',
          title: 'Checkpoint: Choosing the Right Security Bound',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An engineer proposes truncating transaction commitment hashes from 256 bits down to 128 bits to cut block header sizes in half. Assume an attacker can choose both a benign and a malicious transaction offline before submitting one. What is the security level?"
              options={[
                { id: 'a', label: '128 bits of security — still totally safe for decades.' },
                { id: 'b', label: '256 bits because the underlying SHA-256 state is 256 bits wide.' },
                { id: 'c', label: '64 bits of collision security (2⁶⁴ work via the birthday bound) — dangerously breakable by a well-funded attacker.' },
                { id: 'd', label: '32 bits because block headers contain two Merkle roots.' },
              ]}
              correctId="c"
              explanation="When an attacker controls both inputs, security depends on collision resistance. Truncating a hash to n = 128 bits shrinks the output space to 2¹²⁸, so the birthday bound drops collision work to ~1.18 × 2⁶⁴ hashes — easily within reach of modern GPU/ASIC clusters."
            />
          ),
          notes: (
            <p>
              Remember the rule of thumb: if an adversary picks both sides of an equality check, divide the digest bit-length by 2 to get classical security bits.
            </p>
          ),
        },
      ],
    },
    {
      id: 'merkle-spv-domain-separation',
      number: '1.1.3',
      title: 'Binary Merkle Trees, Bitcoin SPV Proofs & Domain Separation',
      depth: 'internals',
      summary:
        'How a flat list of transactions compresses into a 32-byte Merkle root with O(log n) inclusion proofs, why missing 0x00/0x01 prefixes enable second-preimage forgery, and Bitcoin’s CVE-2012-2459 duplicate-tx bug.',
      terms: ['Merkle Tree', 'SPV (Simplified Payment Verification)', 'Domain Separation', 'CVE-2012-2459', 'Inclusion Proof'],
      slides: [
        {
          id: 'merkle-primer',
          title: 'Merkle Trees & SPV Light Clients: Vocabulary & Architecture',
          subtitle: 'Proving one transaction inside a 4,000-tx block takes just 12 hashes (384 bytes)',
          tag: 'Visual + Primer',
          visual: <MerkleSpvSvg />,
          notes: (
            <p>
              A <strong>Merkle tree</strong> hashes every transaction at the bottom (leaves) and repeatedly hashes adjacent pairs until one 32-byte <strong>Merkle root</strong> sits in the block header. An <strong>SPV (Simplified Payment Verification)</strong> light client — such as a mobile wallet — downloads only the tiny 80-byte block headers (not full 1–4 MB blocks). To verify that <code>tx2</code> was included in the block, a full node sends just the sibling hash at each level along the path to the root (<code>H3</code> and <code>H01</code>). The wallet hashes up from <code>tx2</code> and checks equality with the block header&apos;s root. Cost drops from <code>O(N)</code> to <code>O(log₂ N)</code>!
            </p>
          ),
        },
        {
          id: 'merkle-code-domain-sep',
          title: 'Production Implementation: Domain Separation in Rust',
          subtitle: 'Prefixing leaves with 0x00 and internal nodes with 0x01 defeats tree-confusion attacks',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Domain-Separated Binary Merkle Proof Verifier"
              filename="merkle.rs"
              language="rust"
              code={MERKLE_RUST_CODE}
              steps={[
                {
                  title: 'Domain separator bytes',
                  lines: [3, 4],
                  tag: 'RFC 6962',
                  explanation: 'Distinct 1-byte prefixes guarantee no leaf input can ever collide with an internal node input — even if an attacker submits a 64-byte raw transaction equal to (L || R).',
                },
                {
                  title: 'Leaf hashing',
                  lines: [6, 7, 8, 9, 10, 11],
                  explanation: 'Prepends 0x00 before raw leaf bytes. Without this, an attacker could pass two 32-byte internal hashes concatenated as a fake 64-byte "transaction" and claim the tree is shorter than it really is.',
                },
                {
                  title: 'Internal node hashing',
                  lines: [13, 14, 15, 16, 17, 18, 19],
                  explanation: 'Prepends 0x01 before concatenating left and right 32-byte digests. Preserves left/right order so swapping children changes the hash (prevents positional forgery).',
                },
                {
                  title: 'O(log N) SPV proof walk',
                  lines: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
                  explanation: 'Hashes leaf once, then folds each (sibling, is_left) tuple up the tree. Finally checks exact equality against the trusted header root.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Without <code>0x00</code> vs <code>0x01</code> domain separation (standardized in Certificate Transparency RFC 6962), a Merkle tree has a famous <strong>second-preimage attack</strong>: take any internal node <code>P = H(L || R)</code> in a valid block, and claim that the 64-byte byte string <code>(L || R)</code> is itself a valid leaf transaction! Because Bitcoin did <em>not</em> include a <code>0x00</code>/<code>0x01</code> prefix in 2009, validators must enforce that leaf transactions are valid serialized transactions (never raw 64-byte digests) — in fact, Bitcoin Core enforces a minimum tx size/format and banned 64-byte txns in consensus proposals (the Great Consensus Cleanup).
            </p>
          ),
        },
        {
          id: 'merkle-cve-2012-2459',
          title: 'Worked Pitfall: CVE-2012-2459 Duplicate-Tx Malleability',
          subtitle: 'When padding an odd row by duplicating the last hash breaks consensus',
          tag: 'Post-Mortem',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Honest Block (3 transactions)</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                    Leaves: [T1, T2, T3]<br />
                    Odd pad: [T1, T2, T3, <strong>T3</strong>]<br />
                    Level 1: [H(T1||T2), H(T3||T3)]<br />
                    Root: <strong>R</strong>
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Mutated Block (6 transactions!)</div>
                  <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.7 }}>
                    Leaves: [T1, T2, T3, <strong>T3</strong>]<br />
                    Wait — same Level 1 &amp; same Root <strong>R</strong>!<br />
                    Even worse: [T1..T4, T3, T4] can match<br />
                    [T1..T4] if padded identically!
                  </div>
                </div>
              </div>
              <Callout kind="pitfall" title="Why Nodes Permanently Banned Valid Blocks in 2012">
                In Bitcoin&apos;s naive Merkle padding (duplicate last element when row length is odd), two <em>different</em> transaction lists can hash to the <strong>exact same Merkle root R</strong>. An attacker mutates a valid block by appending duplicate trailing transactions, sends it to a victim node, the node marks <code>block_hash</code> as <strong>INVALID</strong> (duplicate tx), and caches the rejection permanently by hash — refusing the real honest block later! Bitcoin Core fixed this by checking for mutated Merkle roots before caching invalid blocks.
              </Callout>
              <MetricChart
                title="Proof Bandwidth to Verify 1 Transaction Inside a 4,096-Tx Block"
                defaultScale="log"
                items={[
                  { label: 'Full Block Download', sublabel: 'No Merkle tree', value: 1600000, displayValue: '~1.6 MB', tone: 'danger' },
                  { label: 'SPV Merkle Proof', sublabel: '12 hashes × 32 B + 80 B hdr', value: 464, displayValue: '464 B', tone: 'ok' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              CVE-2012-2459 is one of the most instructive real-world blockchain bugs ever discovered. It was <em>not</em> a SHA-256 break — SHA-256 behaved perfectly. It was a structural ambiguity in how odd-length rows are padded into a Merkle tree. Modern designs either prohibit duplicating leaves (promoting the lone odd node directly, or encoding leaf count explicitly inside the root) and track Merkle tree leaf depth so two distinct lists can never share a root.
            </p>
          ),
        },
        {
          id: 'merkle-check',
          title: 'Checkpoint: Merkle Tree Soundness',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A protocol hashes leaf nodes as H(data) and internal nodes as H(left || right) with NO domain-separator prefix byte. Which attack becomes possible against a naive SPV verifier that only checks the proof path without checking node depth or tx formatting?"
              options={[
                { id: 'a', label: 'Second-preimage leaf/node confusion: submitting a 64-byte concatenation (left || right) of an existing internal node as a forged leaf transaction.' },
                { id: 'b', label: 'Breaking SHA-256 preimage resistance in O(log N) steps.' },
                { id: 'c', label: 'Stealing the miner’s private key from the coinbase hash.' },
                { id: 'd', label: 'Increasing the block size limit automatically.' },
              ]}
              correctId="a"
              explanation="Without 0x00/0x01 prefixes (RFC 6962 domain separation), an internal node digest H(L || R) is indistinguishable from a leaf digest H(data) when data is the 64-byte concatenation L || R. Prefixing leaves with 0x00 and internal nodes with 0x01 makes the two input domains completely disjoint."
            />
          ),
          notes: (
            <p>
              Always check domain separation and leaf-count binding in any custom Merkle tree implementation you review.
            </p>
          ),
        },
      ],
    },
  ],
};
