import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, SequenceDiagram } from '@/primitives';

function LightClientSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="SPV header chain and Merkle inclusion branch verifying one deposit transaction without downloading the whole block"
    >
      {[
        { x: 30, label: 'Header #100', sub: 'prev: 0x8a..' },
        { x: 210, label: 'Header #101', sub: 'prev: H(100)' },
        { x: 390, label: 'Header #102', sub: 'txRoot: R' },
      ].map((b) => (
        <g key={b.label}>
          <rect x={b.x} y="24" width="142" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
          <text x={b.x + 71} y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">{b.label}</text>
          <text x={b.x + 71} y="67" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">{b.sub}</text>
        </g>
      ))}
      <line x1="172" y1="53" x2="210" y2="53" stroke="var(--accent)" strokeWidth="2" />
      <line x1="352" y1="53" x2="390" y2="53" stroke="var(--accent)" strokeWidth="2" />

      <rect x="406" y="106" width="110" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="461" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">H01 (calc)</text>
      <rect x="556" y="106" width="110" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="611" y="126" textAnchor="middle" fontSize="10" fill="var(--text-muted)">H23 (sibling)</text>

      <rect x="330" y="164" width="120" height="34" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="390" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Tx0: Deposit</text>
      <rect x="470" y="164" width="110" height="34" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="525" y="185" textAnchor="middle" fontSize="10" fill="var(--text-muted)">H1 (sibling)</text>

      <line x1="461" y1="82" x2="461" y2="106" stroke="var(--ok)" strokeWidth="1.5" />
      <line x1="461" y1="82" x2="611" y2="106" stroke="var(--text-muted)" strokeDasharray="4 3" />
      <line x1="461" y1="138" x2="390" y2="164" stroke="var(--purple)" strokeWidth="1.5" />
      <line x1="461" y1="138" x2="525" y2="164" stroke="var(--text-muted)" strokeDasharray="4 3" />

      <text x="690" y="126" fontSize="10.5" fill="var(--text-secondary)">Only log₂(N)</text>
      <text x="690" y="142" fontSize="10.5" fill="var(--text-secondary)">sibling hashes!</text>
    </svg>
  );
}

const SYNC_VERIFY_PYTHON = `SYNC_COMMITTEE_SIZE = 512
MIN_PARTICIPATION = (SYNC_COMMITTEE_SIZE * 2) // 3  # 342 validators

def verify_altair_update(update, trusted_committee_pubkeys):
    bits = update.sync_committee_bits
    signers = sum(bits)
    # 1. Require 2/3 supermajority of current 512-member committee
    if signers < MIN_PARTICIPATION:
        raise ValueError(f"insufficient participation: {signers} < {MIN_PARTICIPATION}")

    # 2. Aggregate only participating BLS public keys (O(512) EC adds)
    agg_pk = bls_aggregate_pubkeys(
        pk for pk, signed in zip(trusted_committee_pubkeys, bits) if signed
    )
    # 3. Verify ONE constant-size aggregate BLS signature over finalized header!
    if not bls_verify(agg_pk, update.attested_header_root, update.agg_signature):
        raise ValueError("invalid BLS sync committee signature")

    # 4. Advance light-client trusted header & rotate committee every 256 epochs (~27h)
    return update.finalized_header`;

export const lightClientsAndIbcTopic: Topic = {
  id: 'light-clients-and-ibc',
  number: '8.1',
  title: 'Light Clients: SPV, Altair Sync Committees, ZK & IBC',
  summary:
    'How one blockchain verifies events on another blockchain without running a full node: SPV Merkle proofs, Ethereum Altair BLS sync committees, SNARKified consensus proofs, and Cosmos IBC.',
  status: 'ready',
  sections: [
    {
      id: 'spv-headers-merkle',
      number: '8.1.1',
      title: 'SPV Headers and Merkle Inclusion Proofs',
      depth: 'concept',
      summary:
        'Download tiny block headers instead of terabytes of transactions, then verify any single event with log₂(N) sibling hashes.',
      terms: ['SPV', 'Light Client', 'Block Header', 'Merkle Proof', 'Finality'],
      slides: [
        {
          id: 'spv-primer',
          title: 'Full Node vs. Light Client: Why Bridges Need Light Clients',
          subtitle: 'Ethereum cannot run a full Solana node inside an EVM smart contract — it needs a tiny verifier.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Header</strong></span><span>~80–600B summary (prevHash, txRoot, stateRoot)</span></div>
                  <div className="kv-row"><span><strong>SPV</strong></span><span>Simplified Payment Verification (Satoshi, 2008)</span></div>
                  <div className="kv-row"><span><strong>Merkle Proof</strong></span><span>log₂(N) sibling hashes proving tx ∈ txRoot</span></div>
                  <div className="kv-row"><span><strong>Relayer</strong></span><span>Untrusted courier delivering headers &amp; proofs</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why a Relayer Can Be Completely Untrusted</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  If a light client cryptographically verifies consensus signatures on Header #102, any
                  untrusted courier can deliver the Merkle branch proving Alice deposited 100 ETH. Changing even
                  one bit breaks the root check. The relayer can only <em>delay</em> (liveness), never <em>forge</em> (safety).
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of a block header as a tamper-evident wax seal on a bank vault logbook. You don&apos;t need
              to haul the entire 10-ton logbook across chains — just the 32-byte seal plus 10 hashes proving your
              line item sits inside that page.
            </p>
          ),
        },
        {
          id: 'spv-diagram',
          title: 'Walking an SPV Inclusion Proof',
          subtitle: 'Verify 1 deposit out of 4,096 transactions using just 12 hashes (~384 bytes).',
          tag: 'Diagram',
          visual: <LightClientSvg />,
          notes: (
            <p>
              SPV proves <strong>inclusion</strong> in the heaviest/finalized chain, NOT full execution
              validity: a classic SPV client assumes the origin chain&apos;s miners/validators did not put an
              invalid transaction into the block. That is fine under honest-majority PoW/PoS finality, though
              stronger designs pair light clients with fraud or validity proofs.
            </p>
          ),
        },
        {
          id: 'spv-q1',
          title: 'Check: What SPV Proves (and What It Does Not)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A Bitcoin SPV light client verifies a valid Merkle branch for transaction T inside block header H that has 6 PoW confirmations. What guarantee does the light client get?"
              options={[
                { id: 'a', label: 'T was included in a block carrying significant proof-of-work, without downloading all other transactions in the block.' },
                { id: 'b', label: 'Every single other transaction in block H is guaranteed to have valid scripts without checking them.' },
                { id: 'c', label: 'Block H can never be orphaned even if a 51% miner mines a longer chain.' },
                { id: 'd', label: 'T is automatically decrypted from a zero-knowledge SNARK.' },
              ]}
              correctId="a"
              explanation="SPV proves Merkle inclusion in a PoW-backed header using O(log N) hashes, saving huge bandwidth. It trusts majority mining honesty regarding full block validity and can still be exposed to deep reorgs."
            />
          ),
          notes: <p>For PoS chains like Ethereum or Cosmos, economic finality replaces probabilistic PoW depth checks.</p>,
        },
      ],
    },
    {
      id: 'altair-sync-and-zk',
      number: '8.1.2',
      title: 'Ethereum Altair Sync Committees and ZK Light Clients',
      depth: 'mechanism',
      summary:
        'Why checking 1 million validator signatures on-chain is impossible, how Ethereum’s 512-member BLS sync committee makes light clients practical, and how ZK wraps shrink verification further.',
      terms: ['Altair Sync Committee', 'BLS Signature', 'Participation Bitvector', 'ZK Light Client', 'Succinct'],
      slides: [
        {
          id: 'altair-code',
          title: 'Walkthrough: Altair Sync Committee Verification',
          subtitle: '512 randomly selected validators rotate every 256 epochs (~27.3 hours), signing finalized headers with 1 aggregate BLS signature.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Altair Light Client Header Update (Python Model)"
              filename="altair_light_client.py"
              language="python"
              code={SYNC_VERIFY_PYTHON}
              steps={[
                { title: '2/3 supermajority gate', lines: [5, 8], explanation: 'Require at least 342 of the 512 sync committee members to sign the header update before accepting.' },
                { title: 'Aggregate public keys', lines: [10, 13], explanation: 'BLS signatures are algebraically additive: sum only the public keys corresponding to set bits in the 512-bit bitvector.' },
                { title: 'Single pairing check', lines: [15, 16], explanation: 'Verifies one 96-byte aggregate signature instead of 512 separate ECDSA checks — dramatically cheaper!' },
                { title: 'Rotate committee', lines: [18, 19], explanation: 'A Merkle branch inside the finalized state root binds the next 27-hour committee so the client stays synced indefinitely.' },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Key security nuance:</strong> Sync committee members are <em>not</em> slashed on Ethereum
                for signing a bad light-client header (unlike Casper FFG attestations)! Therefore, a pure Altair
                sync committee bridge has weaker crypto-economic security than full Ethereum finality — which is
                why teams like Succinct (SP1) wrap <strong>actual Casper FFG finality</strong> inside a ZK proof
                for constant ~250k gas on-chain verification!
              </p>
            </>
          ),
        },
        {
          id: 'altair-q2',
          title: 'Check: Sync Committee Rotation Security',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do modern high-value cross-chain bridges increasingly prefer ZK-proven consensus light clients over relying solely on Ethereum's 512-member Altair sync committee?"
              options={[
                { id: 'a', label: 'Altair sync committees only update once every 4 years.' },
                { id: 'b', label: 'A 512-member sync committee is a smaller subset with weaker slashing guarantees than full Ethereum Casper FFG finality; a ZK proof can verify the full validator set in O(1) gas.' },
                { id: 'c', label: 'BLS aggregate signatures cannot be verified off-chain.' },
                { id: 'd', label: 'Sync committees expose every validator’s private key publicly.' },
              ]}
              correctId="b"
              explanation="Bribing 342 of 512 sampled validators is far cheaper than attacking Ethereum's full staked validator set. Wrapping full consensus verification in a SNARK achieves full-chain finality security at constant L1 gas."
            />
          ),
          notes: <p>Even for Altair itself, wrapping the 512 BLS signature checks inside a ZK circuit drops Solidity verification gas dramatically.</p>,
        },
      ],
    },
    {
      id: 'ibc-architecture',
      number: '8.1.3',
      title: 'IBC Architecture and Permissionless Packet Relaying',
      depth: 'internals',
      summary:
        'Cosmos IBC standardized TCP/IP-style layered cross-chain messaging built directly on light clients, connections, ordered/unordered channels, and timeouts.',
      terms: ['IBC', 'Client', 'Connection', 'Channel', 'Packet', 'Acknowledgement', 'Timeout'],
      slides: [
        {
          id: 'ibc-seq',
          title: 'IBC Packet Lifecycle: Trust-Minimized Cross-Chain Messaging',
          subtitle: 'Just like TCP handles packets over IP, IBC handles ordered/unordered packets over on-chain light clients.',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="IBC Token Transfer (Chain A → Chain B)"
              actors={[
                { id: 'a', label: 'Chain A', sublabel: 'Holds LC of B' },
                { id: 'rel', label: 'Relayer', sublabel: 'Permissionless' },
                { id: 'b', label: 'Chain B', sublabel: 'Holds LC of A' },
              ]}
              steps={[
                { from: 'a', to: 'a', label: 'Escrow & commit packet', detail: 'Locks 100 ATOM on Chain A; writes packet commitment hash (seq=7, timeout=t) into A’s state.' },
                { from: 'rel', to: 'b', label: 'updateClient + recvPacket', detail: 'Relayer sends Chain A’s finalized header + Merkle proof of packet #7 to Chain B.' },
                { from: 'b', to: 'b', label: 'Verify proof & mint voucher', detail: 'Chain B checks Merkle proof against its light client of A, prevents replay, mints ibc/ATOM, writes ACK.' },
                { from: 'rel', to: 'a', label: 'acknowledgePacket', detail: 'Relayer delivers proof of Chain B’s ACK back to A. (If timed out, A refunds Alice instead!)', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              Because both chains run each other&apos;s light clients (CometBFT instant finality), IBC has
              <strong> zero multisig custodian</strong> — anyone can run a relayer for free or gas tips.
            </p>
          ),
        },
        {
          id: 'ibc-q3',
          title: 'Check: Light-Client Expiry Pitfall in IBC',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What happens to an IBC channel if NO relayer submits a single header update for longer than the origin chain's unbonding period (e.g., 21 days on Cosmos Hub)?"
              options={[
                { id: 'a', label: 'The bridge automatically switches to a 3-of-5 multisig.' },
                { id: 'b', label: 'Nothing — headers stay valid forever even after validators unbond.' },
                { id: 'c', label: 'The light client expires (freezes) to prevent long-range attacks by unbonded validators whose stake can no longer be slashed, halting the channel until governance updates it.' },
                { id: 'd', label: 'All escrowed funds are automatically burned on Chain A.' },
              ]}
              correctId="c"
              explanation="Once a PoS validator unbonds, they could sign a conflicting historical fork for free (nothing-at-stake / long-range attack). IBC light clients enforce a trusting period strictly shorter than the unbonding period."
            />
          ),
          notes: <p>Operational takeaway: always monitor IBC client trusting-period expiry alerts well before the unbonding window!</p>,
        },
      ],
    },
  ],
};
