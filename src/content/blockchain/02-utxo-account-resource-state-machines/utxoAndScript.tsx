import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function UtxoFlowSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="UTXO transaction consuming Alice's 1.0 BTC bill and creating two new bills: 0.6 BTC to Bob, 0.399 BTC change back to Alice, and 0.001 BTC implicit miner fee"
    >
      <defs>
        <marker id="utxoArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Old UTXO Input */}
      <rect x="20" y="64" width="195" height="82" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="117" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">Input UTXO (DESTROYED)</text>
      <text x="117" y="109" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">1.000 BTC → Alice</text>
      <text x="117" y="128" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">ref: txA:0 + Alice Sig</text>

      {/* Transaction Box */}
      <rect x="275" y="42" width="195" height="126" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="372" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Transaction txB</text>
      <text x="372" y="92" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">∑ In  = 1.000 BTC</text>
      <text x="372" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">∑ Out = 0.999 BTC</text>
      <line x1="295" y1="122" x2="450" y2="122" stroke="var(--accent-border)" strokeWidth="1" />
      <text x="372" y="142" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">Fee = 0.001 BTC</text>

      {/* Output 0: Bob */}
      <rect x="530" y="20" width="230" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="645" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">New UTXO txB:0 (Bob)</text>
      <text x="645" y="62" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">0.600 BTC · lock: Bob PK</text>

      {/* Output 1: Alice change */}
      <rect x="530" y="92" width="230" height="58" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="645" y="115" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">New UTXO txB:1 (Change)</text>
      <text x="645" y="134" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">0.399 BTC · lock: Alice PK2</text>

      {/* Implicit Fee */}
      <rect x="530" y="162" width="230" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="645" y="184" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">0.001 BTC → miner coinbase</text>

      {/* Arrows */}
      <line x1="215" y1="105" x2="271" y2="105" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#utxoArr)" />
      <line x1="470" y1="82" x2="526" y2="52" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#utxoArr)" />
      <line x1="470" y1="108" x2="526" y2="120" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#utxoArr)" />
      <line x1="470" y1="140" x2="526" y2="178" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="4 3" />
    </svg>
  );
}

function TaprootMastSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Taproot output combining a single Schnorr key-path spend with a hidden Merkleized Abstract Syntax Tree of backup script branches"
    >
      {/* Output Pubkey */}
      <rect x="235" y="14" width="310" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="390" y="33" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--purple)">Taproot Output Q = P + H(P || M)·G</text>
      <text x="390" y="49" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">On-chain looks like ONE normal 32-byte Schnorr key</text>

      {/* Split paths */}
      <line x1="310" y1="58" x2="180" y2="100" stroke="var(--ok)" strokeWidth="2" />
      <line x1="470" y1="58" x2="585" y2="100" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 3" />

      {/* Key Path */}
      <rect x="25" y="100" width="310" height="90" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="180" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Key Path (Cooperative Common Case)</text>
      <text x="180" y="146" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Witness: [64-byte Schnorr sig]</text>
      <text x="180" y="167" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Even 3-of-3 multisig aggregates into 1 key P!</text>
      <text x="180" y="182" textAnchor="middle" fontSize="9.5" fill="var(--ok)" fontWeight="600">Max privacy · Minimum fees</text>

      {/* Script Path MAST */}
      <rect x="415" y="100" width="340" height="90" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="585" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Script Path (MAST Root M — Fallback)</text>

      <rect x="435" y="136" width="140" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="505" y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--accent)">Leaf A (Revealed)</text>
      <text x="505" y="168" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Timelock recovery</text>

      <rect x="595" y="136" width="140" height="40" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="665" y="153" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">H(Leaf B) (Hidden)</text>
      <text x="665" y="168" textAnchor="middle" fontSize="9" fill="var(--text-faint)">Never hits chain!</text>
    </svg>
  );
}

const BITCOIN_SCRIPT_CODE = `# P2PKH-style locking/unlocking script (stack-based, NO loops = halting guaranteed)
# Witness/ScriptSig pushes: <sig> <pubKey>
# Locking script (ScriptPubKey):
OP_DUP          # Duplicate top item: [<sig>, <pubKey>, <pubKey>]
OP_HASH160      # SHA256 then RIPEMD160: [<sig>, <pubKey>, <pubKeyHash>]
<expectedHash>  # Push recipient hash:  [<sig>, <pubKey>, <pubKeyHash>, <expected>]
OP_EQUALVERIFY  # Pop top 2 & abort if unequal: [<sig>, <pubKey>]
OP_CHECKSIG     # Verify ECDSA/Schnorr sig over tx digest: [TRUE]`;

export const utxoAndScriptTopic: Topic = {
  id: 'utxo-and-script',
  number: '2.1',
  title: 'UTXO State Machines, Bitcoin Script, SegWit, Taproot & EUTXO',
  summary:
    'Digital cash bills instead of mutable balances: how Bitcoin’s UTXO set enforces parallel-friendly double-spend checks, how SegWit fixes malleability and introduces the witness discount, how Taproot hides complex scripts via MAST, and how Cardano’s EUTXO adds local state.',
  status: 'ready',
  sections: [
    {
      id: 'utxo-model-primer',
      number: '2.1.1',
      title: 'The UTXO Model: Digital Cash Bills, Ownership & Double-Spend Prevention',
      depth: 'concept',
      summary:
        'Master the UTXO mental model from scratch: there are no "balances" in Bitcoin — only immutable, individually spendable coins created and destroyed in full by transactions.',
      terms: ['UTXO (Unspent Transaction Output)', 'OutPoint (txid:vout)', 'Change Output', 'Implicit Fee', 'UTXO Set'],
      slides: [
        {
          id: 'utxo-primer',
          title: 'There Are No Account Balances in Bitcoin — Only Cash Bills',
          subtitle: 'Every coin is an immutable record consumed completely and melted into new outputs',
          tag: 'Problem + Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <div className="panel-box-title">The Physical Cash Analogy</div>
                  <p style={{ margin: 0, fontSize: '0.87rem', lineHeight: 1.55 }}>
                    You walk into a coffee shop holding a <strong>$20 bill</strong> to buy a <strong>$4 coffee</strong>. You cannot rip the bill into two pieces. You hand over the entire $20 bill and receive a new <strong>$16 bill</strong> back as change. Bitcoin works the exact same way — every &quot;bill&quot; is a <strong>UTXO</strong>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Vocabulary Primer (On-Canvas)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem 1rem', fontSize: '0.82rem' }}>
                    <div><strong>UTXO:</strong> <em>Unspent Transaction Output</em> — a record storing <code>(amount_sats, locking_script)</code> that has not been spent yet.</div>
                    <div><strong>OutPoint <code>(txid, vout)</code>:</strong> The unique address of a UTXO — transaction hash plus 0-based output index.</div>
                    <div><strong>Input:</strong> A reference to an existing OutPoint plus an unlocking proof (signature/witness) that satisfies its lock.</div>
                    <div><strong>Change Output:</strong> A new output paying the leftover value back to yourself (forget it and the miner keeps it as fee!).</div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="invariant" title="Value Conservation Rule">
                  For every non-coinbase transaction: <code>∑ Input Values ≥ ∑ Output Values</code>. The difference <code>(∑ In − ∑ Out)</code> is the <strong>implicit miner fee</strong>. Every referenced OutPoint must currently exist in the <strong>UTXO set</strong> and is removed atomically upon confirmation.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              First-time readers are often surprised to learn that Bitcoin nodes do <em>not</em> store a table mapping addresses to balances! Instead, every full node maintains the <strong>UTXO set</strong> (a ~5–12 GB database in RAM/SSD of currently unspent bills). Your wallet&apos;s &quot;balance&quot; is simply the sum of all UTXOs whose locking scripts match your keys. Checking for a double-spend is blindingly simple: is <code>(txid, vout)</code> still in the UTXO set? If yes, spend and delete it; if no, reject immediately.
            </p>
          ),
        },
        {
          id: 'utxo-diagram',
          title: 'Tracing One UTXO Spend End-to-End',
          subtitle: 'Old bill destroyed, two new bills minted, implicit fee routed to the miner',
          tag: 'Visual Walkthrough',
          visual: <UtxoFlowSvg />,
          notes: (
            <p>
              Look closely at Alice&apos;s transaction <code>txB</code>. She owns a single <code>1.000 BTC</code> bill at <code>txA:0</code>. She wants to pay Bob <code>0.600 BTC</code> and pay a <code>0.001 BTC</code> network fee. So <code>txB</code> consumes the <em>entire</em> <code>1.000 BTC</code> input, creates a <code>0.600 BTC</code> UTXO locked to Bob, and creates a <code>0.399 BTC</code> change UTXO locked back to a fresh address owned by Alice (for privacy). Notice the conservation equation: <code>1.000 = 0.600 + 0.399 + 0.001</code>.
            </p>
          ),
        },
        {
          id: 'utxo-trace',
          title: 'Worked Example: Double-Spend Rejection & Dust UTXO Bloat',
          subtitle: 'Watch the exact UTXO set across a valid payment and a conflicting spend',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="UTXO Set Transitions (Double-Spend Attempt on txA:0)"
              columns={['UTXO Key / Metric', 'Value', 'Note']}
              steps={[
                {
                  label: '1. Before txB',
                  summary: 'Alice holds 1.0 BTC in txA:0. Bob holds 0.',
                  status: 'normal',
                  state: {
                    'txA:0': '1.000 BTC (Alice)',
                    'UTXO Set Size': '1 entry',
                  },
                },
                {
                  label: '2. Apply txB (Alice→Bob)',
                  summary: 'txA:0 removed atomically; two fresh UTXOs inserted.',
                  status: 'ok',
                  state: {
                    'txA:0': 'DELETED (spent)',
                    'txB:0': '0.600 BTC (Bob)',
                    'txB:1': '0.399 BTC (Alice change)',
                    'UTXO Set Size': '2 entries (+1)',
                  },
                },
                {
                  label: '3. Attack txC (Alice→Mallory)',
                  summary: 'Tries to spend txA:0 again — lookup misses!',
                  status: 'fault',
                  state: {
                    'txA:0': 'NOT FOUND → REJECTED',
                    'txB:0': '0.600 BTC (Bob, intact)',
                    'txB:1': '0.399 BTC (Alice, intact)',
                    'Outcome': 'Double-spend prevented in O(1)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Also note the operational side effect of UTXOs: <strong>coin selection and dust</strong>. Sending 0.01 BTC to 500 people creates 500 tiny UTXOs that every full node must keep in its UTXO set forever until someone consolidates them. Conversely, if a wallet accumulates 500 tiny UTXOs, spending them later requires 500 signatures — making the fee exceed the value!
            </p>
          ),
        },
        {
          id: 'utxo-check',
          title: 'Checkpoint: Implicit Fees & Change Outputs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Alice owns a single 2.0 BTC UTXO and builds a raw Bitcoin transaction with one input (2.0 BTC) and one output paying Bob 0.25 BTC. She forgets to include a change output. What happens if a miner confirms it?"
              options={[
                { id: 'a', label: 'The network automatically sends 1.75 BTC back to Alice’s address.' },
                { id: 'b', label: 'Every node rejects the transaction because inputs must equal outputs.' },
                { id: 'c', label: 'Only 0.25 BTC is deducted from Alice’s account balance.' },
                { id: 'd', label: 'The entire leftover 1.75 BTC becomes the miner fee collected in the block’s coinbase transaction.' },
              ]}
              correctId="d"
              explanation="Bitcoin has no automatic change refund and no balance field. Any difference between ∑ inputs and ∑ outputs (here 2.0 − 0.25 = 1.75 BTC) is valid and legally claimed by the block miner as the transaction fee!"
            />
          ),
          notes: (
            <p>
              This exact mistake has cost developers millions of dollars in accidental fees when hand-crafting raw UTXO transactions.
            </p>
          ),
        },
      ],
    },
    {
      id: 'script-segwit-taproot',
      number: '2.1.2',
      title: 'Bitcoin Script, SegWit (BIP-141/143), Taproot (BIP-341) & MAST',
      depth: 'internals',
      summary:
        'How Bitcoin validates spending conditions on a bounded stack machine, why SegWit fixed txid malleability and introduced weight units, and how Taproot combines Schnorr key aggregation with hidden MAST script trees.',
      terms: ['Bitcoin Script', 'SegWit (BIP-141)', 'Transaction Malleability', 'Taproot (BIP-341)', 'MAST'],
      slides: [
        {
          id: 'script-walkthrough',
          title: 'Bitcoin Script: Intentionally Non-Turing-Complete',
          subtitle: 'No loops and no jumps mean every node knows worst-case validation cost up front',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Classic Bitcoin Locking & Unlocking Stack Execution"
              filename="p2pkh.script"
              language="bash"
              code={BITCOIN_SCRIPT_CODE}
              steps={[
                {
                  title: 'Duplicate public key',
                  lines: [4],
                  explanation: 'Stack starts with [<sig>, <pubKey>]. OP_DUP clones <pubKey> so we can both check its hash and later check the signature.',
                },
                {
                  title: 'Hash & verify address match',
                  lines: [5, 6, 7],
                  explanation: 'Computes HASH160(pubKey) and compares it against the recipient hash baked into the UTXO. Aborts immediately on mismatch.',
                },
                {
                  title: 'Cryptographic authorization',
                  lines: [8],
                  explanation: 'Checks that <sig> validly signs this transaction’s sighash digest under <pubKey>. If TRUE sits on top, the UTXO may be spent.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Unlike Ethereum&apos;s EVM, Bitcoin Script has <strong>no loops, no arbitrary mutable storage, and no gas metering</strong>. Because execution always flows forward and terminates in bounded steps, attackers cannot write infinite loops to stall nodes. Early protocols still needed multisig, timelocks (<code>OP_CHECKLOCKTIMEVERIFY</code>), and Lightning HTLCs — all built out of simple stack opcodes.
            </p>
          ),
        },
        {
          id: 'segwit-bitfield',
          title: 'SegWit (BIP-141/143): Fixing Malleability & Witness Weight',
          subtitle: 'Moving signatures out of the txid hash unblocked Lightning Network and boosted capacity',
          tag: 'Bit / Weight Layout',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <BitField
                title="SegWit Transaction Weight Formula (Max 4,000,000 Weight Units = 4 MWU)"
                wordWidthLabel="Weight = 4 × base_bytes + 1 × witness_bytes"
                segments={[
                  {
                    id: 'base',
                    bits: 'txid-hashed',
                    name: 'Base Data (Version, Inputs, Outputs, Locktime)',
                    value: '4 WU / byte',
                    widthWeight: 3,
                    tone: 'accent',
                    description: 'Determines the immutable txid! Because signatures are no longer here, no third party can flip signature encoding bytes to change txid before confirmation.',
                    hardwareEffect: 'Committed in header Merkle root (prevents malleability).',
                  },
                  {
                    id: 'witness',
                    bits: 'wtxid-only',
                    name: 'Segregated Witness (Signatures & Scripts)',
                    value: '1 WU / byte (75% discount)',
                    widthWeight: 2,
                    tone: 'ok',
                    description: 'Stored in a separate witness section committed via the coinbase wtxid root. Discounting witness bytes reduces the incentive to create bloaty UTXO outputs instead of spending existing ones.',
                    hardwareEffect: 'Enables ~1.7–2.2 MB real blocks (up to 4 MB theoretical max).',
                  },
                ]}
              />
              <Callout kind="invariant" title="Two Bugs SegWit Fixed Simultaneously">
                <strong>1. Txid Malleability:</strong> Before SegWit, ECDSA signatures lived inside the hashed txid, so a relay node could mutate a valid signature encoding, changing <code>txid</code> and breaking unconfirmed child transactions (fatal for Lightning!). <strong>2. Quadratic Sighash Bug (BIP-143):</strong> Legacy verification re-hashed the entire tx once per input (<MathFormula tex="O(n^2)" />). BIP-143 pre-hashes shared fields once (<MathFormula tex="O(n)" />).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              SegWit is a masterclass in backwards-compatible protocol upgrades (soft fork). Older nodes saw SegWit outputs as &quot;anyone-can-spend,&quot; while upgraded nodes enforced full signature checks on the witness stack. Notice why the <strong>witness discount (4× base vs 1× witness)</strong> is economically smart: spending inputs shrinks the UTXO set, while adding outputs grows it — so making witness bytes cheaper than output bytes fights UTXO bloat!
            </p>
          ),
        },
        {
          id: 'taproot-mast',
          title: 'Taproot (BIP-341) & MAST: Privacy + Smaller Scripts',
          subtitle: 'Hide unused spending branches inside a Merkle tree and collapse multisigs into 1 key',
          tag: 'Visual Walkthrough',
          visual: <TaprootMastSvg />,
          notes: (
            <p>
              Taproot (activated in 2021) upgrades Bitcoin from ECDSA to <strong>Schnorr signatures</strong> (BIP-340), which are <em>linear</em> — meaning N signers can aggregate their keys and signatures into a single 32-byte pubkey <code>P</code> and single 64-byte signature! On top of that, Taproot tweaks <code>P</code> with the Merkle root <code>M</code> of a <strong>MAST (Merkelized Abstract Syntax Tree)</strong> containing fallback scripts (timelocks, inheritance, disputes). If everyone cooperates, they spend via the <strong>Key Path</strong> — completely indistinguishable from a normal single-user payment. If someone disappears, only the <em>one</em> executed script leaf plus its short Merkle branch is revealed on-chain.
            </p>
          ),
        },
        {
          id: 'segwit-taproot-check',
          title: 'Checkpoint: Taproot & SegWit Guarantees',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You create a 3-of-3 cooperative multisig wallet with a 1-year timelock fallback using Taproot (BIP-341). During a normal cooperative spend, what do observers on the public blockchain actually see?"
              options={[
                { id: 'a', label: 'A single 64-byte Schnorr signature on the key path — identical to an ordinary single-signer payment, hiding both the multisig and the timelock.' },
                { id: 'b', label: 'All three public keys and the entire timelock script revealed in plaintext.' },
                { id: 'c', label: 'Three separate transactions stitched together by the miner.' },
                { id: 'd', label: 'A zero-knowledge Groth16 proof taking 128 KB of block space.' },
              ]}
              correctId="a"
              explanation="Taproot combines Schnorr key aggregation (3-of-3 becomes one pubkey P) with a tweaked MAST commitment Q = P + H(P || M)·G. A cooperative key-path spend reveals only a single signature proving knowledge of Q’s private key, concealing both the multisig structure and every fallback script branch."
            />
          ),
          notes: (
            <p>
              This &quot;pay-for-what-you-execute, hide-what-you-don&apos;t&quot; principle is why Taproot dramatically improved both privacy and fee efficiency for Lightning channels, vaults, and hardware wallets.
            </p>
          ),
        },
      ],
    },
    {
      id: 'eutxo-model',
      number: '2.1.3',
      title: 'Extended UTXO (EUTXO): Local Datum, Deterministic Validation & Contention',
      depth: 'mechanism',
      summary:
        'How Cardano extends Bitcoin’s UTXO model with arbitrary state (datum) and redeemers so smart contracts gain local, deterministic fee/outcome validation — and why single-UTXO DEX pools hit concurrency contention.',
      terms: ['EUTXO', 'Datum', 'Redeemer', 'Deterministic Validation', 'UTXO Contention'],
      slides: [
        {
          id: 'eutxo-primer',
          title: 'EUTXO: Adding Smart-Contract Memory to Cash Bills',
          subtitle: 'Every contract UTXO carries a typed state payload (Datum) alongside its BTC/ADA value',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Datum (State)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem' }}>Arbitrary JSON/CBOR state attached directly to a UTXO (e.g., auction high bid, AMM reserves).</p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>2. Redeemer (Input)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem' }}>User-supplied action argument when spending the UTXO (e.g., <code>Swap(100 USDC)</code>).</p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Script Context</div>
                  <p style={{ margin: 0, fontSize: '0.81rem' }}>Pure read-only view of the transaction&apos;s own inputs, outputs, and time range — <strong>no global state reads!</strong></p>
                </div>
              </div>
              <Callout kind="invariant" title="Local Determinism (Zero Surprise Gas Failures)">
                Because an EUTXO validator sees <em>only</em> its own inputs, datum, redeemer, and outputs — never global mutable contract storage — a wallet can execute validation <strong>100% locally before broadcasting</strong>. Either the transaction passes exactly as predicted, or its input UTXO was already spent (zero wasted fee!).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              In Ethereum, you might simulate a transaction off-chain and still have it revert on-chain (and charge you gas!) because another transaction modified the global contract state just before yours landed. <strong>EUTXO</strong> (used by Cardano, Ergo, Fuel) fixes this by making script validation a pure function over the inputs you explicitly consume.
            </p>
          ),
        },
        {
          id: 'eutxo-contention',
          title: 'The Hidden Catch: Single-UTXO Shared State Contention',
          subtitle: 'If 50 users want to swap on one AMM pool UTXO, only 1 succeeds per block unless you shard state',
          tag: 'Trade-Off',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Naive Single-UTXO AMM Pool</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.55 }}>
                    50 traders simultaneously build transactions consuming <code>pool_utxo_v1</code>. Because a UTXO can be spent <strong>only once</strong>, Trader #1 wins and Traders #2..#50 all fail and must rebuild against <code>pool_utxo_v2</code>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Production Mitigations</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.55 }}>
                    <li><strong>Batchers / Order Books:</strong> Users submit independent intent UTXOs; a batcher folds 50 intents into 1 pool-update tx.</li>
                    <li><strong>Sharded Pools:</strong> Split liquidity across multiple UTXOs per pair.</li>
                    <li><strong>Reference Inputs (CIP-31):</strong> Read-only oracle UTXOs shared by all transactions without consuming them!</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              That is the classic UTXO vs. Account pendulum: UTXOs give effortless parallelism for <em>independent</em> users (Bob and Carol never contend), plus deterministic local execution — while forcing DeFi designers to explicitly model shared liquidity as batchers or order-book UTXOs instead of one mutable global hash map.
            </p>
          ),
        },
        {
          id: 'eutxo-check',
          title: 'Checkpoint: EUTXO vs. EVM Trade-Offs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why can two users attempting to update the SAME single-UTXO liquidity pool in the same Cardano block NOT both succeed directly?"
              options={[
                { id: 'a', label: 'Because Cardano forbids smart contracts from reading balances.' },
                { id: 'b', label: 'Because each UTXO can be consumed only once; the second transaction references an OutPoint that is already spent by the first.' },
                { id: 'c', label: 'Because EUTXO blocks allow at most one transaction total per block.' },
                { id: 'd', label: 'Because Datum fields cannot exceed 16 bytes.' },
              ]}
              correctId="b"
              explanation="The core UTXO invariant is single-consumption. If 50 users all try to spend the exact same pool UTXO directly, only the first one confirmed succeeds; production DEXs solve this via user intent UTXOs + batchers or sharded UTXOs."
            />
          ),
          notes: (
            <p>
              Reference inputs (CIP-31) completely solve contention for <em>read-only</em> data like price oracles, while mutable shared state still needs batching or explicit partitioning.
            </p>
          ),
        },
      ],
    },
  ],
};
