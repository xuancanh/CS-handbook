import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { UtxoAccountParallelLockLab } from './labs/UtxoAccountParallelLockLab';

const MOVE_RESOURCE_CODE = `module bank::coin {
    // 'key' = top-level global storage; 'store' = nestable inside structs.
    // Deliberately NO 'copy' (cannot duplicate!) and NO 'drop' (cannot lose!).
    struct Coin has key, store {
        id: u64,
        value: u64,
    }

    public fun transfer_value(c: Coin, to: address): Coin {
        // Linear typing enforced by the Move bytecode verifier:
        // 'c' MUST be moved out or unpacked — it cannot be silently dropped
        // or cloned, even inside untrusted third-party modules!
        let Coin { id, value } = c;
        Coin { id, value }
    }
}`;

function ModelCompareSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three blockchain state models: UTXO independent coins, Account global balance map with nonce, and Object/Resource ownership"
    >
      {/* UTXO */}
      <rect x="16" y="18" width="236" height="174" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="134" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">UTXO (Bitcoin / EUTXO)</text>
      <rect x="34" y="58" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="78" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">txA:0 → 1.0 BTC (Alice)</text>
      <rect x="34" y="98" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="134" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">txC:1 → 0.5 BTC (Bob)</text>
      <text x="134" y="156" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Replay protection: spend once</text>
      <text x="134" y="174" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="600">Parallel-friendly · stateless tx</text>

      {/* Account */}
      <rect x="272" y="18" width="236" height="174" rx="9" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="390" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">Account (Ethereum EVM)</text>
      <rect x="290" y="58" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="390" y="78" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Alice: 14.2 ETH, nonce=7</text>
      <rect x="290" y="98" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
      <text x="390" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Contract: storage[k]=v</text>
      <text x="390" y="156" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Replay protection: nonce++</text>
      <text x="390" y="174" textAnchor="middle" fontSize="10" fill="var(--warn)" fontWeight="600">Simple UX · global state bloat</text>

      {/* Object / Resource */}
      <rect x="528" y="18" width="236" height="174" rx="9" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="646" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">Object / Resource (Sui/Move)</text>
      <rect x="546" y="58" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="646" y="78" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Obj#9 (owned: Alice, v=3)</text>
      <rect x="546" y="98" width="200" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
      <text x="646" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">Pool#4 (shared object)</text>
      <text x="646" y="156" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">No copy/drop linear assets</text>
      <text x="646" y="174" textAnchor="middle" fontSize="10" fill="var(--ok)" fontWeight="600">Owned fast-path + safe composability</text>
    </svg>
  );
}

export const accountsAndParallelStateTopic: Topic = {
  id: 'accounts-and-parallel-state',
  number: '2.2',
  title: 'Account Nonces, State Bloat, Move Resources & Parallel Execution',
  summary:
    'Compare Ethereum’s global Account model (and its replay nonces, reentrancy risks, and state-bloat problem) against Move’s linear resource types, Sui’s owned-object fast path, Solana’s Sealevel RW account locks, and Block-STM.',
  status: 'ready',
  sections: [
    {
      id: 'account-model-nonces',
      number: '2.2.1',
      title: 'Account-Based State Machines: Nonces, Reentrancy & State Bloat',
      depth: 'mechanism',
      summary:
        'Why Ethereum chose a mutable key-value account table, how sequential nonces stop replay attacks (at the cost of head-of-line blocking), and why state grows monotonically without rent or expiry.',
      terms: ['EOA (Externally Owned Account)', 'Contract Account', 'Nonce', 'Replay Attack', 'State Bloat'],
      slides: [
        {
          id: 'acct-primer',
          title: 'Account State Model: Familiarity Meets Global Mutable State',
          subtitle: 'Every address maps directly to a tuple (nonce, balance, storageRoot, codeHash)',
          tag: 'Visual + Primer',
          visual: <ModelCompareSvg />,
          notes: (
            <p>
              Compare the three columns left to right. In the <strong>Account model</strong> (Ethereum, Cosmos, Polkadot), your balance is a single integer mutated in place — just like a bank database row! That makes smart contracts like AMMs, lending pools, and ERC-20 tokens wildly easier to write because you don&apos;t need to split balances into coins and change outputs. The hidden cost appears under concurrency and storage growth: every account shares one global mutable state trie.
            </p>
          ),
        },
        {
          id: 'acct-nonces',
          title: 'Sequential Nonces & Replay Protection',
          subtitle: 'One integer stops stolen signatures from draining your balance twice — but blocks parallel sends',
          tag: 'Mechanism',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Why Nonces Are Mandatory</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                    Without a nonce, if Alice signs <em>&quot;Pay Bob 1 ETH&quot;</em>, Bob could rebroadcast that exact signed message 10 times until Alice hits 0 ETH! Requiring <code>tx.nonce == account.nonce</code> and incrementing <code>account.nonce += 1</code> makes every signature valid <strong>at most once</strong>. (EIP-155 also embeds <code>chainId</code> to block cross-chain replay!)
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Head-of-Line Nonce Blocking</div>
                  <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                    Suppose Alice submits <code>nonce=10</code> (low fee, stuck) and <code>nonce=11</code> (high fee). <code>nonce=11</code> <strong>cannot execute</strong> until <code>nonce=10</code> confirms or is replaced! Solana sidesteps this with short-lived <code>recent_blockhash</code> deduplication (~1 min TTL), while Account Abstraction (ERC-4337) adds 2D parallel nonces <code>(key, seq)</code>.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Classic Account-Model Smart Contract Bug: Reentrancy">
                Because Account contracts mutate shared storage across external calls (<code>call</code>), sending ETH <em>before</em> zeroing <code>balances[msg.sender]</code> lets a malicious receiver re-enter <code>withdraw()</code> repeatedly. Always follow <strong>Checks–Effects–Interactions</strong> or use a reentrancy lock.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how nonces trade off UX vs. concurrency: one sender&apos;s nonce counter enforces strict sequential ordering on all their transactions, which hurts high-frequency bots and relayers unless they manage multiple wallets or use ERC-4337 2D nonce keys.
            </p>
          ),
        },
        {
          id: 'acct-state-bloat',
          title: 'State Bloat & State Rent: The Forever-Storage Externality',
          subtitle: 'Users pay gas once to write 32 bytes; every future validator stores it forever',
          tag: 'Production Reality',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MetricChart
                title="Approximate Active State Footprint Growth Dynamics"
                defaultScale="linear"
                items={[
                  { label: 'Bitcoin UTXO Set', sublabel: 'Prunable spent outputs', value: 11, displayValue: '~11 GB', tone: 'ok' },
                  { label: 'Ethereum Execution State', sublabel: 'Accounts + contract storage slots', value: 260, displayValue: '~260 GB+ (Trie)', tone: 'warn' },
                  { label: 'Ethereum Archive Node', sublabel: 'All historical state roots', value: 1800, displayValue: '~1.8+ TB (Reth/Erigon)', tone: 'danger' },
                ]}
              />
              <Callout kind="production" title="How Modern Chains Fight State Bloat">
                <strong>Solana:</strong> Rent-exempt minimum deposit (e.g., ~0.002 SOL per account) refunded if you close the account (zero out bytes). <strong>Ethereum:</strong> High <code>SSTORE</code> cost (20,000 gas for zero→nonzero), EIP-4444 (history expiry after ~1 year), and research into <strong>State Expiry</strong> (inactive subtrees archived; resurrected with a Merkle/Verkle witness).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              A one-time write fee underprices permanent storage: SSD IOPS and RAM requirements grow for every validator every year, centralizing node operation. Refundable deposits (Solana rent-exemption, Sui storage rebates) give users a financial incentive to delete dead state.
            </p>
          ),
        },
        {
          id: 'acct-check',
          title: 'Checkpoint: Account Nonce Semantics',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Alice’s on-chain Ethereum nonce is 5. She broadcasts transaction A (nonce=5, very low tip) and transaction B (nonce=6, huge tip). How do validators process B?"
              options={[
                { id: 'a', label: 'Validators execute B immediately because its fee tip is higher, then skip A.' },
                { id: 'b', label: 'Validators permanently burn B and slash Alice’s balance.' },
                { id: 'c', label: 'Validators hold B in a queued pool; it cannot be included until a valid nonce=5 transaction (A or a replacement) executes first.' },
                { id: 'd', label: 'Validators merge A and B into one transaction automatically.' },
              ]}
              correctId="c"
              explanation="Ethereum enforces strict per-account sequential nonces (tx.nonce === account.nonce). A transaction with nonce 6 is un-executable until nonce 5 executes and advances the state nonce to 6 — classic head-of-line blocking."
            />
          ),
          notes: (
            <p>
              That is why wallets implement &quot;Speed Up&quot; by rebroadcasting a higher-fee transaction with the <em>same</em> nonce=5 rather than a new nonce=6.
            </p>
          ),
        },
      ],
    },
    {
      id: 'move-object-resources',
      number: '2.2.2',
      title: 'Linear Resource Types & Object Models: Move, Sui & Ownership Semantics',
      depth: 'internals',
      summary:
        'How Move embeds asset-safety invariants directly into the type system (no copy, no drop), preventing accidental duplication or loss of tokens — and how Sui bypasses full consensus for owned objects.',
      terms: ['Move Language', 'Linear Type', 'Abilities (key/store/copy/drop)', 'Owned Object', 'Fast-Path Broadcast'],
      slides: [
        {
          id: 'move-code-walkthrough',
          title: 'Move Linear Resources: Tokens That Cannot Be Copied or Dropped',
          subtitle: 'Asset bugs caught at bytecode-verification time instead of via $100M post-mortems',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Move Linear Coin Resource (key + store, NO copy / NO drop)"
              filename="coin.move"
              language="rust"
              code={MOVE_RESOURCE_CODE}
              steps={[
                {
                  title: 'Abilities restrict asset physics',
                  lines: [2, 3, 4],
                  tag: 'Linearity',
                  explanation: 'In Solidity, tokens are just integer rows in a mapping — easy to forget to decrement or double-credit. In Move, omitting copy and drop makes the VM reject any code that duplicates or discards a Coin value.',
                },
                {
                  title: 'Explicit unpack or move',
                  lines: [9, 13, 14],
                  explanation: 'Every Coin value entering a function must exit into another binding, return value, or global storage. Even an untrusted library cannot silently swallow your coin.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Move (created for Meta&apos;s Libra/Diem, now powering <strong>Aptos</strong> and <strong>Sui</strong>) encodes financial conservation directly inside the bytecode verifier using <strong>linear/affine types</strong> inspired by Rust ownership. Before a module is published, the Move prover/bytecode verifier guarantees no code path can forge a coin (<code>copy</code>) or accidentally burn it (<code>drop</code>) without explicit authorized unpacking inside its defining module.
            </p>
          ),
        },
        {
          id: 'sui-owned-fastpath',
          title: 'Sui Object Model: Owned Objects Bypass Consensus Completely',
          subtitle: 'Simple peer-to-peer payments settle in ~390 ms via Byzantine Consistent Broadcast',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Owned Objects (Fast Path — No Consensus!)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Only Alice can sign to mutate her NFT or Coin object. Because no other user can conflict with her, validators don&apos;t need to agree on a global total order! A single round-trip of <strong>Byzantine Consistent Broadcast</strong> locks the object version and finalizes in <strong>&lt; 400 ms</strong>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Shared Objects (DAG-BFT Consensus Path)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Objects writable by anyone (DEX pools, auctions, governance) <em>must</em> be ordered consistently across honest validators. Sui routes only those transactions through <strong>Mysticeti</strong> (Chapter 5), running disjoint pools in parallel.
                  </p>
                </div>
              </div>
              <Callout kind="research" title="No Reentrancy &amp; Explicit Causal Dependencies">
                Because Move has no dynamic arbitrary dispatch (no runtime <code>call(addr)</code> to unknown bytecode) and every object carries a unique <code>ObjectID</code> + Lamport version number, Sui knows the exact read/write object set <em>before</em> executing a transaction.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This insight generalizes beautifully beyond blockchains: total-order consensus is expensive, so only apply it to <em>conflicting shared state</em>. Independent owned assets need only reliable equivocation-free broadcast (quorum certificates signing <code>(object_id, version) → tx_digest</code>).
            </p>
          ),
        },
        {
          id: 'move-check',
          title: 'Checkpoint: Move Abilities & Sui Consensus Bypass',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which pair of Move abilities must a fungible Coin struct OMIT to ensure the bytecode verifier forbids duplicating or silently discarding coins?"
              options={[
                { id: 'a', label: 'Omit key and store.' },
                { id: 'b', label: 'Omit key and copy.' },
                { id: 'c', label: 'Omit copy and drop.' },
                { id: 'd', label: 'Omit store and drop.' },
              ]}
              correctId="c"
              explanation="In Move, 'copy' allows cloning a value and 'drop' allows discarding it at scope exit. Omitting both makes the Coin a true linear resource: it must be explicitly moved or unpacked inside its defining module."
            />
          ),
          notes: (
            <p>
              Note that <code>key</code> lets an object live at top-level global storage, and <code>store</code> allows embedding it inside other structs or wrapping it in escrows.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sealevel-blockstm-parallel',
      number: '2.2.3',
      title: 'Solana Sealevel RW Account Locks, Block-STM & Parallel Execution',
      depth: 'sota',
      summary:
        'Static upfront Read/Write lock declarations (Solana Sealevel) vs. optimistic Software Transactional Memory (Aptos Block-STM), Amdahl’s Law contention ceilings, and an interactive parallel lane scheduler lab.',
      terms: ['Sealevel', 'Read/Write Account Locks', 'Block-STM', 'Optimistic Concurrency', 'Amdahl’s Law'],
      slides: [
        {
          id: 'parallel-static-vs-optimistic',
          title: 'Two Ways to Parallelize a Blockchain VM',
          subtitle: 'Upfront static lock declarations vs. optimistic execute-and-retry (Block-STM)',
          tag: '2024–2026 SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Static Locks (Solana Sealevel)</div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.83rem' }}>
                    Every transaction <strong>explicitly lists</strong> all accounts it will read (<code>RO</code>) and write (<code>RW</code>) inside the signed header.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                    <li><strong>Pro:</strong> Zero aborts/retries; scheduler packs non-overlapping lanes before execution starts.</li>
                    <li><strong>Con:</strong> Hard for dynamic smart contracts (can&apos;t branch to an unknown account mid-tx); over-declaring <code>RW</code> kills parallelism.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Optimistic MVCC (Block-STM: Aptos, Monad, Sei)</div>
                  <p style={{ margin: '0 0 0.4rem', fontSize: '0.83rem' }}>
                    No upfront lock declarations! Execute transactions in parallel against a multi-version memory table, validate read-sets afterward, and <strong>re-execute only conflicting txs</strong> in preset tx order.
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                    <li><strong>Pro:</strong> Works cleanly on unmodified dynamic EVM/Move bytecode.</li>
                    <li><strong>Con:</strong> Hot-key workloads trigger cascading abort/retry overhead.</li>
                  </ul>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Amdahl&apos;s Law Contention Ceiling</div>
                <MathFormula tex="\text{Speedup}(P) = \frac{1}{(1 - f) + \frac{f}{P}}" display />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Here <MathFormula tex="f" /> is the parallelizable fraction of a block and <MathFormula tex="P" /> is CPU core count. If a hot memecoin/DEX pool forces <MathFormula tex="1 - f = 50\%" /> of transactions to serialize on one write lock, even <strong>1,000 cores</strong> cap speedup at <MathFormula tex="1 / 0.5 = 2\times" />! That is why Solana introduced <strong>local fee markets</strong> (per-account priority fees).
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Every high-throughput blockchain built in 2023–2026 uses one of these two strategies (or a hybrid with static access lists like Ethereum EIP-2930). Notice why <strong>local fee markets</strong> matter so much in parallel runtimes: if one popular DEX pool saturates its single write lock, only traders competing for <em>that</em> account pay high priority fees — normal peer-to-peer transfers on disjoint accounts stay cheap and fast.
            </p>
          ),
        },
        {
          id: 'parallel-lab-slide',
          title: 'Interactive Lab: UTXO, Account & Sealevel RW Lock Scheduler',
          subtitle: 'Compare disjoint payments vs. hot DEX pools and watch over-locking break parallelism',
          tag: 'Interactive Lab',
          visual: <UtxoAccountParallelLockLab />,
          notes: (
            <p>
              Switch between <strong>Disjoint Payments</strong> and <strong>Hot DEX Pool</strong> while dragging the CPU cores slider from 1 to 8. Notice how disjoint payments scale linearly to 8× while the hot pool hits a hard wall from <code>W:[Pool]</code>. Then check the box to simulate an <em>over-locking bug</em> (marking read-only quotes as writable) and watch parallelism collapse immediately!
            </p>
          ),
        },
        {
          id: 'parallel-check',
          title: 'Checkpoint: Static vs. Optimistic Parallelism',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In Solana’s Sealevel runtime, a developer writes a read-only price-quote instruction but accidentally marks the shared Pool account as WRITABLE in the transaction header. What is the production consequence during high traffic?"
              options={[
                { id: 'a', label: 'The quote fails cryptographically because read-only instructions cannot pass the validator.' },
                { id: 'b', label: 'Every quote now acquires an exclusive write lock on the Pool account, unnecessarily serializing against all swaps and other quotes on that pool.' },
                { id: 'c', label: 'Validators automatically downgrade the lock to read-only before scheduling.' },
                { id: 'd', label: 'It doubles the pool’s swap liquidity automatically.' },
              ]}
              correctId="b"
              explanation="Sealevel schedules strictly from the declared upfront lock flags (never inspecting bytecode first). Marking a read-only account as writable turns a concurrent shared-read lock into an exclusive write lock, collapsing throughput and triggering unnecessary local fee-market congestion."
            />
          ),
          notes: (
            <p>
              This is one of the most common real-world Solana performance bugs — always audit <code>isWritable</code> flags in client SDKs and Anchor macros!
            </p>
          ),
        },
      ],
    },
  ],
};
