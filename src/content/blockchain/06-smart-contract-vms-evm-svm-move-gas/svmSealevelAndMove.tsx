import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';

function SealevelLocksSvg() {
  return (
    <svg
      viewBox="0 0 800 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Solana Sealevel parallel transaction execution showing declared read and write account locks across multiple CPU threads"
    >
      <rect x="20" y="20" width="210" height="210" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="125" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Transaction Header</text>
      <text x="125" y="64" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Upfront Account List</text>
      <rect x="36" y="78" width="178" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="125" y="100" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Tx1: W(Alice, Pool1)</text>
      <rect x="36" y="124" width="178" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="125" y="146" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">Tx2: W(Bob, Pool2)</text>
      <rect x="36" y="170" width="178" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="125" y="192" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">Tx3: W(Arb, Pool1)</text>

      <rect x="275" y="20" width="170" height="210" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="360" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Lock Scheduler</text>
      <text x="360" y="76" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Read/Read → OK</text>
      <text x="360" y="96" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Read/Write → WAIT</text>
      <text x="360" y="116" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Write/Write → WAIT</text>
      <rect x="293" y="138" width="134" height="68" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="360" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Conflict Check</text>
      <text x="360" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Tx1 ∩ Tx2 = ∅ (parallel!)</text>
      <text x="360" y="194" textAnchor="middle" fontSize="9.5" fill="var(--warn)">Tx1 ∩ Tx3 = &#123;Pool1&#125;</text>

      <rect x="490" y="20" width="290" height="96" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="635" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Wave 1 (Parallel eBPF Threads)</text>
      <rect x="508" y="58" width="120" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="568" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Core 0: Tx1</text>
      <text x="568" y="92" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Pool1 locked</text>
      <rect x="642" y="58" width="120" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="702" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Core 1: Tx2</text>
      <text x="702" y="92" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Pool2 locked</text>

      <rect x="490" y="134" width="290" height="96" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="635" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">Wave 2 (Waits for Pool1)</text>
      <rect x="508" y="172" width="150" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="583" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Core 0: Tx3</text>
      <text x="583" y="206" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Sees updated Pool1</text>

      <line x1="230" y1="125" x2="275" y2="125" stroke="var(--text-muted)" strokeWidth="2" />
      <line x1="445" y1="75" x2="490" y2="75" stroke="var(--ok)" strokeWidth="2" />
      <line x1="445" y1="180" x2="490" y2="180" stroke="var(--warn)" strokeWidth="2" />
    </svg>
  );
}

const MOVE_LINEAR_RUST = `// Move-inspired linear resource semantics modeled in Rust syntax
// Unlike Solidity integers in a HashMap, a Coin has NO Copy and NO Drop!
pub struct Coin {
    amount: u64,
}

// Compiling a function that ignores \`c\` is REJECTED by the Move verifier
pub fn transfer(mut c: Coin, amount: u64) -> (Coin, Coin) {
    assert!(c.amount >= amount, "insufficient balance");
    c.amount -= amount;
    let payment = Coin { amount };
    (c, payment) // Both input and split Coin MUST be returned/stored
}

// Double-spending \`payment\` fails at compile/verify time (ownership moved)
pub fn bad_double_spend(payment: Coin) {
    deposit_alice(payment);
    // deposit_bob(payment); // <-- REJECTED: value moved! Cannot duplicate.
}`;

export const svmSealevelAndMoveTopic: Topic = {
  id: 'svm-sealevel-and-move',
  number: '6.2',
  title: 'Solana Sealevel SVM, Move Linear Resources & Parallel EVMs',
  summary:
    'How Solana achieves parallel transaction execution via declared read/write account locks and eBPF, how Move eliminates whole classes of asset-duplication bugs with linear resources, and how Block-STM brings concurrency to the EVM.',
  status: 'ready',
  sections: [
    {
      id: 'solana-sealevel-svm',
      number: '6.2.1',
      title: 'Solana Sealevel SVM and Parallel Account Locks',
      depth: 'concept',
      summary:
        'Why separating code from state and forcing transactions to declare every touched account upfront unlocks multi-core execution.',
      terms: ['Sealevel', 'SVM', 'eBPF', 'SBF', 'Account Lock', 'Compute Unit (CU)'],
      slides: [
        {
          id: 'svm-primer',
          title: 'EVM vs. SVM: Why Transactions Cannot Easily Run in Parallel on EVM',
          subtitle: 'The EVM discovers which storage slots a transaction reads only while executing it.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>EVM Model (Hidden State Access)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Code and state live together inside a contract&apos;s storage trie. Until you execute
                  <code> SLOAD(keccak256(abi.encode(addr, slot)))</code>, the scheduler cannot tell whether
                  two transactions collide on the same balance.
                  <br /><br />
                  Default result: <strong>single-threaded sequential execution</strong>.
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>SVM / Sealevel Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Account</strong></span><span>Flat byte buffer storing code OR user state</span></div>
                  <div className="kv-row"><span><strong>R/W Lock List</strong></span><span>Every tx header declares every account read/written</span></div>
                  <div className="kv-row"><span><strong>SBF / eBPF</strong></span><span>Register-based bytecode compiled to native x86/ARM</span></div>
                  <div className="kv-row"><span><strong>CU (Compute Unit)</strong></span><span>Solana&apos;s gas analogue (default 200k CU/tx, 48M/block)</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Solana takes the opposite architectural bet from Ethereum: <strong>programs are stateless</strong>.
                A DEX program holds executable SBF (Solana Bytecode Format, derived from eBPF) code, while each
                pool and each user token balance lives in its own separate <strong>Account</strong>.
              </p>
              <p>
                Because every transaction must list every account it will touch — flagged <code>readonly</code> or
                <code>writable</code> — the <strong>Sealevel</strong> runtime knows the exact conflict graph
                <em> before running a single instruction</em>.
              </p>
            </>
          ),
        },
        {
          id: 'sealevel-diagram',
          title: 'How Sealevel Schedules Disjoint Account Locks',
          subtitle: 'Two swaps on different pools share ProgramDEX read-only and execute simultaneously on separate cores.',
          tag: 'Diagram',
          visual: <SealevelLocksSvg />,
          notes: (
            <>
              <p>
                Look at <code>Tx1</code> and <code>Tx2</code>: both read the same <code>ProgramDEX</code>
                executable account, which is safe because multiple readers never conflict. Their write sets
                (<code>&#123;Alice, Pool1&#125;</code> vs. <code>&#123;Bob, Pool2&#125;</code>) are completely disjoint,
                so Wave 1 runs both in parallel.
              </p>
              <p>
                <code>Tx3</code> also writes <code>Pool1</code>, so the scheduler holds it back until Wave 2 —
                guaranteeing deterministic serializable semantics matching the block&apos;s transaction order.
              </p>
            </>
          ),
        },
        {
          id: 'svm-worked-bottleneck',
          title: 'Worked Example: Local Fee Markets & Hot-Account Contention',
          subtitle: 'Calculate max throughput on a single hot memecoin pool versus 8 parallel pools.',
          tag: 'Worked Math',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Solana Block Limits (48M CU total, 12M CU max per single writable account)</div>
              <div className="lab-grid-2" style={{ marginTop: '0.4rem' }}>
                <div style={{ padding: '0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--danger-soft)', border: '1px solid var(--danger-border)' }}>
                  <strong style={{ color: 'var(--danger)' }}>Case A: 1 Hot AMM Pool</strong>
                  <div className="mono" style={{ fontSize: '0.82rem', marginTop: '0.35rem' }}>
                    Max CU on Pool1 = 12,000,000 CU<br />
                    Swap cost = 60,000 CU<br />
                    Max swaps/block = 12M / 60k = <strong>200 swaps</strong><br />
                    (400ms block → 500 TPS on one pool)
                  </div>
                </div>
                <div style={{ padding: '0.7rem', borderRadius: 'var(--radius-sm)', background: 'var(--ok-soft)', border: '1px solid var(--ok-border)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Case B: 8 Independent Pools</strong>
                  <div className="mono" style={{ fontSize: '0.82rem', marginTop: '0.35rem' }}>
                    48M CU shared across 8 pools<br />
                    6M CU per pool → 100 swaps each<br />
                    Total = <strong>800 swaps/block</strong><br />
                    (400ms block → 2,000 swaps/s!)
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              That <strong>12M CU per-account limit</strong> prevents one hyped NFT mint or arbitrage war from
              monopolizing all 48M CU in a block. Non-contended apps still land cheaply in the remaining capacity
              — Solana&apos;s version of <em>local fee markets</em>.
            </p>
          ),
        },
        {
          id: 'svm-q3',
          title: 'Check: Read-Only vs. Writable Conflicts',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Transaction A reads Account X and writes Account Y. Transaction B reads Account X and writes Account Z. Transaction C reads Account Y. Which pairs can run in parallel inside Sealevel?"
              options={[
                { id: 'a', label: 'None of them — any shared account forces strict serialization.' },
                { id: 'b', label: 'Only A and C, because C does not modify Y.' },
                { id: 'c', label: 'A and B can run in parallel; C can also run alongside B, but C must wait for A.' },
                { id: 'd', label: 'All three can run simultaneously because Account Y is only read by C.' },
              ]}
              correctId="c"
              explanation="Read/read sharing on X is conflict-free, so A and B run in parallel. B and C share no accounts. However, A writes Y while C reads Y (write/read conflict), so C must wait for A."
            />
          ),
          notes: <p>Classic reader-writer locking: concurrent readers are safe, but any writer excludes both readers and other writers on the same account.</p>,
        },
      ],
    },
    {
      id: 'move-linear-resources',
      number: '6.2.2',
      title: 'Move VM and Linear Resource Safety',
      depth: 'mechanism',
      summary:
        'Why representing coins as ordinary integers creates double-spend and lost-funds bugs, and how Move enforces conservation of assets in its bytecode verifier.',
      terms: ['Move VM', 'Linear Types', 'Abilities', 'key', 'store', 'copy', 'drop', 'Bytecode Verifier'],
      slides: [
        {
          id: 'move-primer',
          title: 'Move: Treating Digital Assets Like Physical Coins, Not Numbers',
          subtitle: 'In Solidity, tokens are just integer table entries. In Move, a Coin is an uncopyable, undroppable object.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">The 4 Move Abilities (Type-System Permissions)</div>
                <div className="kv-list">
                  <div className="kv-row"><span className="mono"><strong>copy</strong></span><span>Can be duplicated (omitted on Coins!)</span></div>
                  <div className="kv-row"><span className="mono"><strong>drop</strong></span><span>Can be silently discarded (omitted on Coins!)</span></div>
                  <div className="kv-row"><span className="mono"><strong>store</strong></span><span>Can be nested inside other structs in global state</span></div>
                  <div className="kv-row"><span className="mono"><strong>key</strong></span><span>Can serve as a top-level global storage object</span></div>
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Object Ownership Guarantee</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A <code>struct Coin has store</code> lacks both <code>copy</code> and <code>drop</code>.
                  Therefore, Move&apos;s on-chain <strong>bytecode verifier</strong> mathematically rejects any
                  module that tries to duplicate a coin, drop it on the floor, or forge a balance outside its
                  defining module.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Move enforces safety at the <strong>bytecode</strong> level, not just in a high-level
                compiler. Even if an attacker hand-crafts malicious Move bytecode and submits it directly to
                Aptos or Sui, the validator&apos;s bytecode verifier rejects it before publishing.
              </p>
              <p>
                Sui extends this further with an <strong>object-centric model</strong>: transactions touching only
                <em>owned objects</em> (like your own NFT or Coin) don&apos;t even need full consensus ordering —
                they finalize via Byzantine consistent broadcast in under half a second!
              </p>
            </>
          ),
        },
        {
          id: 'move-code',
          title: 'Walkthrough: Linear Resource Semantics vs. Integer Ledgers',
          subtitle: 'Modeled in Rust-like syntax showing Move ownership guarantees preventing silent loss and duplication.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Linear Resource Coin (Rust Model of Move Semantics)"
              filename="coin_linear.rs"
              language="rust"
              code={MOVE_LINEAR_RUST}
              steps={[
                { title: 'No Copy, no Drop', lines: [3, 5], explanation: 'Without copy/drop abilities, a Coin behaves like physical cash: every execution path must either transfer it, store it, or explicitly destroy it in its defining module.' },
                { title: 'Conservation on split', lines: [8, 13], explanation: 'Input Coin c is split and BOTH pieces are returned. Forgetting to return one triggers a verifier error — impossible to accidentally burn user funds!' },
                { title: 'Static double-spend ban', lines: [16, 19], explanation: 'Moving payment into deposit_alice consumes the variable. A second call using payment fails verification before the contract ever runs on-chain.' },
              ]}
            />
          ),
          notes: (
            <p>
              Compare this to Solidity, where accidentally overwriting a mapping entry or omitting an
              <code>approve</code>/<code>transferFrom</code> balance decrement compiles happily and loses millions.
              Linear types turn conservation laws into compiler-checked invariants.
            </p>
          ),
        },
        {
          id: 'move-q4',
          title: 'Check: Why Move Removes the drop Ability from Coin',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which failure mode is prevented specifically by omitting the `drop` ability on a Move `Coin` struct?"
              options={[
                { id: 'a', label: 'A malicious caller calling `transfer()` recursively via a fallback hook.' },
                { id: 'b', label: 'A transaction silently overwriting a shared AMM pool without a write lock.' },
                { id: 'c', label: 'A node skipping signature verification on cold accounts.' },
                { id: 'd', label: 'A contract accidentally discarding or ignoring a Coin value at the end of a function, permanently stranding or destroying user funds.' },
              ]}
              correctId="d"
              explanation="Omitting `copy` prevents duplicating coins (double-spending/inflation). Omitting `drop` prevents letting a coin go out of scope unused, guaranteeing it is explicitly stored, transferred, or burned."
            />
          ),
          notes: <p>Move also prevents arbitrary dynamic dispatch reentrancy by requiring statically known module dependencies at compile time.</p>,
        },
      ],
    },
    {
      id: 'parallel-evm-sota',
      number: '6.2.3',
      title: 'Cross-VM Trade-Offs & Parallel EVMs (Block-STM)',
      depth: 'sota',
      summary:
        'How optimistic concurrency control (Block-STM) parallelizes unmodified EVM bytecode without forcing upfront account declarations.',
      terms: ['Block-STM', 'OCC', 'Monad', 'Sei', 'Aptos', 'Pessimistic vs Optimistic'],
      slides: [
        {
          id: 'parallel-evm-chart',
          title: 'Comparing VM Execution Models (2024–2026)',
          subtitle: 'Declared locks (pessimistic) vs. Block-STM speculative execution (optimistic).',
          tag: 'SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">Sequential EVM (Geth/Reth)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    100% compatible with existing dApps. Zero abort overhead. Bottlenecked on single-core
                    execution + MPT disk I/O (~100–300 simple TPS on L1).
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Declared-Lock SVM (Solana)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Zero speculative aborts; maximizes CPU utilization for disjoint traffic. Requires developers
                    to declare accounts upfront (capped at 64/tx without ALTs).
                  </div>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">Optimistic Block-STM (Aptos / Monad / Sei)</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Runs txs optimistically in parallel using a multi-version memory (MVMemory), validates
                    read-sets afterward, and re-executes ONLY colliding txs.
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <MetricChart
                  title="Illustrative Single-Node Execution Throughput (Simple Transfers, Relative)"
                  defaultScale="linear"
                  items={[
                    { label: 'Classic Sequential EVM', sublabel: '1 thread + MPT random reads', value: 250, displayValue: '~250 TPS', tone: 'warn' },
                    { label: 'Parallel EVM (Block-STM)', sublabel: '16 threads + Flat-KV async I/O', value: 6000, displayValue: '~6,000+ TPS', tone: 'purple' },
                    { label: 'Sealevel SVM (eBPF/SBF)', sublabel: 'Disjoint locks + native JIT', value: 12000, displayValue: '~12,000+ TPS', tone: 'ok' },
                  ]}
                />
              </Fragment>
            </div>
          ),
          fragments: 1,
          notes: (
            <p>
              Note that Block-STM shines on mixed workloads and keeps full Solidity compatibility, but under
              extreme contention on one hot pool it wastes CPU re-executing aborted transactions — whereas
              Sealevel avoids wasted execution because conflicts are caught before running.
            </p>
          ),
        },
        {
          id: 'evm-q5',
          title: 'Check: Optimistic vs. Pessimistic Parallelism',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How does Block-STM parallelize EVM transactions that do NOT declare their read/write storage slots upfront?"
              options={[
                { id: 'a', label: 'It executes transactions speculatively in parallel, tracks read/write sets in multi-version memory, and re-executes only conflicting transactions.' },
                { id: 'b', label: 'It converts all Solidity contracts to Move bytecode automatically inside the mempool.' },
                { id: 'c', label: 'It drops conflicting transactions from the block and asks users to re-sign them.' },
                { id: 'd', label: 'It restricts every block to at most one transaction per smart contract.' },
              ]}
              correctId="a"
              explanation="Block-STM uses optimistic concurrency control (OCC) with a deterministic block order: threads execute concurrently against multi-version storage, detect stale reads after execution, and re-run only invalidated transactions."
            />
          ),
          notes: <p>Because it preserves exact serial order semantics, a Block-STM node produces the exact same state root as a sequential node.</p>,
        },
      ],
    },
  ],
};
