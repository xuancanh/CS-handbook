import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart } from '@/primitives';
import { EvmGasOpcodeSvmLab } from './labs/EvmGasOpcodeSvmLab';

function EvmArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 800 280"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Ethereum Virtual Machine runtime architecture showing calldata, stack, memory, transient storage, and persistent MPT storage"
    >
      <rect x="20" y="18" width="150" height="236" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="95" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Transaction Input</text>
      <rect x="34" y="58" width="122" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="95" y="77" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">calldata (RO)</text>
      <text x="95" y="93" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">4B selector + args</text>
      <rect x="34" y="114" width="122" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="95" y="133" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">gasLimit</text>
      <text x="95" y="149" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">fuel budget (u64)</text>
      <rect x="34" y="170" width="122" height="62" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="95" y="191" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">Contract Code</text>
      <text x="95" y="207" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">immutable bytecode</text>
      <text x="95" y="221" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">pc advances byte/byte</text>

      <rect x="200" y="18" width="320" height="236" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="360" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Volatile Call Frame (Cleared on Return)</text>
      <rect x="218" y="60" width="134" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="285" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">256-bit Stack</text>
      <text x="285" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">LIFO · max 1024 items</text>
      <text x="285" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">32-byte words</text>
      <text x="285" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">PUSH / DUP / SWAP</text>
      <text x="285" y="148" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">ADD, MUL, SLOAD</text>

      <rect x="368" y="60" width="134" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="435" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Linear Memory</text>
      <text x="435" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">byte-addressed array</text>
      <text x="435" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">expands in 32B words</text>
      <text x="435" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">quadratic gas growth</text>
      <text x="435" y="148" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">MLOAD / MSTORE</text>

      <rect x="218" y="182" width="284" height="54" rx="6" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="360" y="204" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">Transient Storage (EIP-1153)</text>
      <text x="360" y="221" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">key/value per tx · TLOAD/TSTORE = 100 gas · wiped at end of tx</text>

      <rect x="550" y="18" width="230" height="236" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="665" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">World State (Persistent)</text>
      <rect x="568" y="60" width="194" height="90" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" />
      <text x="665" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">Account Storage Trie</text>
      <text x="665" y="100" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">256b key → 256b value</text>
      <text x="665" y="116" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Lives on disk across blocks</text>
      <text x="665" y="132" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">SLOAD / SSTORE (expensive)</text>

      <rect x="568" y="166" width="194" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="665" y="189" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Receipt Logs (LOG0–4)</text>
      <text x="665" y="207" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">append-only events for indexers</text>
      <text x="665" y="221" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">unreadable by contracts</text>

      <line x1="170" y1="130" x2="200" y2="130" stroke="var(--text-muted)" strokeWidth="2" />
      <line x1="520" y1="108" x2="550" y2="108" stroke="var(--warn)" strokeWidth="2" />
    </svg>
  );
}

const GAS_SIM_PYTHON = `COLD_SLOAD = 2100
WARM_SLOAD = 100
REFUND_DIVISOR = 5  # EIP-3529: max 20% refund

def memory_cost(num_bytes: int) -> int:
    words = (num_bytes + 31) // 32
    return (words * words) // 512 + 3 * words

class MiniEvmGas:
    def __init__(self, gas_limit: int):
        self.gas_limit = gas_limit
        self.gas_used = 0
        self.refund = 0
        self.warm_slots = set()
        self.mem_bytes = 0

    def sload(self, slot: int) -> int:
        cost = WARM_SLOAD if slot in self.warm_slots else COLD_SLOAD
        self.warm_slots.add(slot)
        self.gas_used += cost
        return cost

    def expand_memory(self, end_byte: int) -> int:
        if end_byte <= self.mem_bytes:
            return 0
        old = memory_cost(self.mem_bytes)
        new = memory_cost(end_byte)
        self.mem_bytes = end_byte
        self.gas_used += new - old
        return new - old

    def finalize(self) -> int:
        capped = min(self.refund, self.gas_used // REFUND_DIVISOR)
        return self.gas_used - capped`;

export const evmArchitectureAndGasTopic: Topic = {
  id: 'evm-architecture-and-gas',
  number: '6.1',
  title: 'Deterministic VMs, EVM Opcodes & Gas Metering',
  summary:
    'Why blockchains need deterministic execution and gas metering against the halting problem, EVM stack/memory/storage/transient layout, EIP-2929 cold vs. warm access costs, EIP-150 63/64 forwarding, and gas-griefing defenses.',
  status: 'ready',
  sections: [
    {
      id: 'deterministic-vms-gas-bounding',
      number: '6.1.1',
      title: 'Deterministic VMs and Gas DoS Bounding',
      depth: 'concept',
      summary:
        'Start from the core paradox of replicated smart contracts: every validator must compute identical outputs from untrusted code that might loop forever.',
      terms: ['Determinism', 'Gas Metering', 'Halting Problem', 'Block Gas Limit', 'World State'],
      slides: [
        {
          id: 'vm-primer',
          title: 'Why Smart Contracts Need a Deterministic, Metered VM',
          subtitle: 'Two rules separate blockchain VMs from ordinary servers: exact agreement and bounded runtime.',
          tag: 'Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Core Vocabulary</div>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>VM (Virtual Machine)</strong></span><span>Sandboxed CPU running contract bytecode</span></div>
                    <div className="kv-row"><span><strong>Determinism</strong></span><span>Same input + state → exact same output on every node</span></div>
                    <div className="kv-row"><span><strong>Gas</strong></span><span>Unit measuring CPU, memory, and disk work per opcode</span></div>
                    <div className="kv-row"><span><strong>Gas Limit</strong></span><span>Pre-paid max gas allowed for a tx or entire block</span></div>
                  </div>
                </div>
                <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Forbidden Inside a Consensus VM</div>
                  <div className="kv-list">
                    <div className="kv-row"><span>Wall-clock time</span><span>Nodes disagree by milliseconds</span></div>
                    <div className="kv-row"><span>Randomness / PRNG</span><span>Every validator would roll differently</span></div>
                    <div className="kv-row"><span>Floating-point math</span><span>Subtle NaN/rounding differences across CPUs</span></div>
                    <div className="kv-row"><span>Network / disk syscalls</span><span>External APIs return stale/divergent data</span></div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Defeating the Halting Problem">
                  Alan Turing proved no static analyzer can decide whether an arbitrary program halts.
                  A blockchain cannot reject <code>while (true) &#123;&#125;</code> before running it —
                  instead, it charges <strong>gas</strong> before each opcode and immediately aborts with an
                  <strong> Out-Of-Gas (OOG)</strong> revert the instant <code>gasRemaining &lt; opcodeCost</code>.
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Gas Pricing Must Match Real Hardware Bottlenecks</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    If a disk read costs 20 gas while CPU addition costs 3 gas, an attacker fills a block with
                    thousands of random disk reads and stalls every validator (as happened during the 2016
                    Shanghai DoS attacks, fixed by EIP-150). Gas schedules are effectively <strong>hardware price tables</strong>.
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine ten thousand independent computers around the world executing the same smart contract
                transaction to verify a block. If even one bit of the resulting balance sheet differs between
                two nodes, the network splits into incompatible chains.
              </p>
              <p>
                That gives us two hard rules. First, <strong>determinism</strong>: no clocks, no HTTP calls, no
                hardware floats, and no local randomness. Second, <strong>DoS bounding</strong>: anyone can
                deploy arbitrary code, so every single step must burn pre-paid gas. Even if a transaction runs
                out of gas and rolls back its state changes, the sender still pays for the work validators spent
                executing it.
              </p>
            </>
          ),
          takeaway: 'Determinism prevents state divergence; prepaid gas metering solves the halting problem for untrusted code.',
        },
        {
          id: 'evm-layout',
          title: 'Inside the EVM: Four Data Locations',
          subtitle: 'Every opcode interacts with calldata, the 256-bit stack, linear memory, transient storage, or persistent world state.',
          tag: 'Diagram',
          visual: <EvmArchitectureSvg />,
          notes: (
            <>
              <p>
                Walk left to right through the diagram. On the left, a transaction delivers immutable
                <strong> calldata</strong> (the function selector and encoded arguments), a <strong>gasLimit</strong>,
                and the contract&apos;s bytecode.
              </p>
              <p>
                In the center sits the <strong>volatile call frame</strong>, wiped clean when a call finishes.
                The EVM is a <em>stack machine</em> rather than a register machine: instructions pop operands from
                and push results onto a LIFO stack of 256-bit words (chosen to fit cryptographic hashes and token
                amounts naturally). Linear <strong>memory</strong> holds temporary byte arrays like ABI-encoded
                return values, while <strong>transient storage (EIP-1153)</strong> acts like a cheap per-transaction
                scratchpad shared across re-entrant calls.
              </p>
              <p>
                On the right lies <strong>persistent world state</strong>: a sparse 2<sup>256</sup>-slot key/value
                store backed by disk. Reading or writing it is orders of magnitude slower than touching the CPU stack,
                which is why it dominates transaction fees.
              </p>
            </>
          ),
        },
        {
          id: 'worked-gas-transfer',
          title: 'Worked Example: Hand-Calculating Gas for a Minimal Transfer',
          subtitle: 'Trace every unit of gas from intrinsic transaction fee to state updates.',
          tag: 'Worked Math',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">ERC-20-Style Balance Move (Alice → Bob, Existing Non-Zero Balances)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Step</th>
                    <th style={{ padding: '0.45rem' }}>Operation</th>
                    <th style={{ padding: '0.45rem' }}>Why This Price?</th>
                    <th style={{ padding: '0.45rem', textAlign: 'right' }}>Gas</th>
                  </tr>
                </thead>
                <tbody className="mono">
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>1</td><td style={{ padding: '0.45rem' }}>Intrinsic tx base</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>Signature check + nonce update</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>21,000</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>2</td><td style={{ padding: '0.45rem' }}>Calldata (68 bytes)</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>20 zero bytes × 4 + 48 non-zero × 16</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>848</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>3</td><td style={{ padding: '0.45rem' }}>SLOAD Alice (cold)</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>First touch of slot in this tx (EIP-2929)</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>2,100</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>4</td><td style={{ padding: '0.45rem' }}>SSTORE Alice (warm)</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>Modify non-zero → non-zero (already warm)</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>2,900</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>5</td><td style={{ padding: '0.45rem' }}>SLOAD Bob (cold)</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>First touch of Bob slot in this tx</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>2,100</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>6</td><td style={{ padding: '0.45rem' }}>SSTORE Bob (warm)</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>Modify non-zero → non-zero</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>2,900</td></tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}><td style={{ padding: '0.45rem' }}>7</td><td style={{ padding: '0.45rem' }}>LOG3 Transfer + glue</td><td style={{ padding: '0.45rem', fontFamily: 'var(--font-sans)' }}>Event log (1,756) + stack ops (~400)</td><td style={{ padding: '0.45rem', textAlign: 'right' }}>2,156</td></tr>
                  <tr style={{ background: 'var(--accent-soft)' }}><td colSpan={3} style={{ padding: '0.5rem', fontWeight: 700, fontFamily: 'var(--font-sans)' }}>Total Gas Consumed</td><td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 700, color: 'var(--accent)' }}>34,004</td></tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how arithmetic (<code>SUB</code>, <code>ADD</code>) is practically free noise (~400 gas total)
                while just <strong>two storage updates</strong> cost 10,000 gas combined — nearly 30% of the whole
                transaction! If Bob&apos;s balance started at zero, writing a brand-new non-zero slot would jump from
                2,900 gas to <strong>20,000 gas</strong> because every node must allocate and maintain a new Merkle trie leaf.
              </p>
              <p>
                At a base fee of 15 gwei and ETH = $3,000, 34,004 gas costs <code>34,004 × 15e-9 × 3000 ≈ $1.53</code>.
              </p>
            </>
          ),
        },
        {
          id: 'vm-q1',
          title: 'Check: Why Gas Cannot Be Replaced by Static Loop Detection',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does Ethereum charge gas dynamically during execution instead of statically rejecting contracts with infinite loops at deploy time?"
              options={[
                { id: 'a', label: 'Deciding whether arbitrary bytecode terminates is undecidable (the Halting Problem), and gas also prices disk/memory resources.' },
                { id: 'b', label: 'Bytecode is encrypted on-chain so validators cannot inspect loops before running transactions.' },
                { id: 'c', label: 'Static analysis would require floating-point registers that the EVM removes for determinism.' },
                { id: 'd', label: 'Gas refunds only work when loops are allowed to run indefinitely inside a single block.' },
              ]}
              correctId="a"
              explanation="Because the EVM is Turing-complete, halting is undecidable in general. Dynamic gas metering guarantees termination within a finite budget and simultaneously prices CPU, memory, and disk I/O."
            />
          ),
          notes: <p>Even bounded loops over dynamic storage arrays can become prohibitively expensive as state grows, so runtime metering is indispensable.</p>,
        },
      ],
    },
    {
      id: 'eip-2929-cold-warm-opcodes',
      number: '6.1.2',
      title: 'EIP-2929 Cold/Warm Access and Quadratic Memory Pricing',
      depth: 'mechanism',
      summary:
        'How Ethereum caches accessed slots per transaction, penalizes random disk reads, prices linear memory quadratically, and caps gas refunds under EIP-3529.',
      terms: ['EIP-2929', 'Cold vs Warm', 'Access List (EIP-2930)', 'EIP-3529', 'Quadratic Memory Expansion'],
      slides: [
        {
          id: 'eip2929-table',
          title: 'Cold vs. Warm State Access (EIP-2929)',
          subtitle: 'Once a transaction pays to load an address or storage slot from disk, re-accessing it inside the same tx is 21× cheaper.',
          tag: 'Cost Model',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="EVM State & Storage Access Gas Costs (Log Scale)"
                defaultScale="log"
                items={[
                  { label: 'ADD / SUB / MUL', sublabel: 'Pure 256-bit ALU op', value: 5, displayValue: '3–5 gas', tone: 'ok' },
                  { label: 'TLOAD / TSTORE', sublabel: 'EIP-1153 transient slot', value: 100, displayValue: '100 gas', tone: 'teal' },
                  { label: 'Warm SLOAD', sublabel: 'Already in accessed_storage_keys', value: 100, displayValue: '100 gas', tone: 'ok' },
                  { label: 'Cold SLOAD', sublabel: 'First touch -> disk trie lookup', value: 2100, displayValue: '2,100 gas', tone: 'warn' },
                  { label: 'Cold CALL / BALANCE', sublabel: 'First touch of account', value: 2600, displayValue: '2,600 gas', tone: 'warn' },
                  { label: 'SSTORE (0 → non-0)', sublabel: 'New persistent slot allocation', value: 20000, displayValue: '20,000 gas', tone: 'danger' },
                ]}
              />
              <div className="panel-box">
                <div className="panel-box-title">Memory Expansion Formula (Charged on Incremental Word High-Water Mark)</div>
                <MathFormula
                  display
                  tex="C_{\text{mem}}(w) = \left\lfloor \frac{w^2}{512} \right\rfloor + 3w \quad \text{where } w = \left\lceil \frac{\text{maxByteOffset}}{32} \right\rceil"
                />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                  <strong>w</strong> = number of 32-byte words touched since the start of the call frame.
                  The linear term (<code>3w</code>) covers copying small buffers; the quadratic term (<code>w²/512</code>)
                  prevents a single transaction from forcing validators to allocate gigabytes of RAM.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Under EIP-2929, the EVM maintains two per-transaction sets: <code>accessed_addresses</code> and
                <code>accessed_storage_keys</code>. Your very first <code>SLOAD</code> of a slot hits cold disk
                and costs <strong>2,100 gas</strong>; every subsequent read of that same slot in the same transaction
                hits RAM cache and costs just <strong>100 gas</strong>.
              </p>
              <p>
                Meanwhile, memory expansion is priced quadratically. Touching 1 KiB (32 words) costs only
                <code>32²/512 + 96 = 98 gas</code>. Touching 1 MiB (32,768 words) jumps to over
                <strong>2.19 million gas</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'eip2929-code',
          title: 'Walkthrough: Cold/Warm Accounting & EIP-3529 Refund Cap',
          subtitle: 'Step through a minimal Python simulator implementing EIP-2929 slot caching, memory expansion, and the 20% refund cap.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Minimal EVM Gas Meter (Python Model)"
              filename="mini_evm_gas.py"
              language="python"
              code={GAS_SIM_PYTHON}
              steps={[
                { title: 'Constants & EIP-3529 cap', lines: [1, 2, 3], explanation: 'Cold storage reads cost 2,100 gas vs 100 warm. EIP-3529 caps total gas refunds at gas_used // 5 (20%) to kill gas-token arbitrage like CHI/GST2.' },
                { title: 'Quadratic memory function', lines: [5, 6, 7], explanation: 'Rounds byte offset up to 32-byte words, then returns floor(w²/512) + 3w. Only the delta above the previous high-water mark is billed.' },
                { title: 'Cold/warm slot cache', lines: [17, 21], explanation: 'First access inserts the slot into self.warm_slots and bills 2,100 gas; repeat touches inside the same tx hit the set and pay only 100 gas.' },
                { title: 'Incremental memory delta', lines: [23, 29], explanation: 'Never re-bills bytes below self.mem_bytes. Accessing offset 16 KiB once spikes the high-water mark immediately.' },
                { title: 'Capped final refund', lines: [31, 33], explanation: 'Clearing slots earns refunds, but the sender still pays at least 80% of gross gas_used so block space cannot be abused for free.' },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Prior to the London hard fork (EIP-3529), clearing a storage slot gave a massive 15,000-gas refund
                capped at 50% of tx gas. Traders minted &ldquo;gas tokens&rdquo; when gas was cheap and burned them
                during NFT spikes, bloating state for zero net benefit.
              </p>
              <p>
                Cutting the refund to 4,800 gas and capping it at <strong>1/5 (20%)</strong> eliminated gas tokens
                while still rewarding honest contracts that clean up expired slots.
              </p>
            </>
          ),
        },
        {
          id: 'evm-q2',
          title: 'Check: Quadratic Memory Expansion',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A contract writes a single 32-byte word to memory offset 0x400 (1024 bytes, so end byte is 1056 → 33 words) starting from 0 allocated memory. Roughly how much memory expansion gas is charged?"
              options={[
                { id: 'a', label: '3 gas (only the single MSTORE opcode is billed).' },
                { id: 'b', label: '101 gas: floor(33² / 512) + 3 × 33 = 2 + 99 = 101 gas (plus the 3-gas MSTORE base).' },
                { id: 'c', label: '2,100 gas because it is a cold memory slot.' },
                { id: 'd', label: '33,792 gas because EVM bills 32 gas per byte.' },
              ]}
              correctId="b"
              explanation="Memory is zero-initialized on demand up to the highest accessed 32-byte word. For 33 words, floor(1089/512) + 99 = 2 + 99 = 101 gas, even though only one 32-byte slot at offset 1024 was written!"
            />
          ),
          notes: <p>Sparse writes at huge offsets still bill every intermediate word so validators cannot be tricked into allocating unbounded sparse buffers.</p>,
        },
      ],
    },
    {
      id: 'gas-griefing-and-eof',
      number: '6.1.3',
      title: 'Gas Griefing, EIP-150 (63/64) and Interactive Gas Lab',
      depth: 'internals',
      summary:
        'Attack vectors around sub-call gas forwarding, return-data memory bombs, transient storage savings, and hands-on experimentation with EVM gas and Sealevel parallel locks.',
      terms: ['EIP-150', '63/64 Rule', 'Gas Griefing', 'Returnbomb', 'EIP-1153', 'MCOPY'],
      slides: [
        {
          id: 'gas-griefing-theory',
          title: 'Gas Griefing, the 63/64 Rule & Returnbombs',
          subtitle: 'Why innocent relayers and bridges can lose funds even when a sub-call reverts cleanly.',
          tag: 'Security',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>EIP-150: The 63/64 Forwarding Rule</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  When contract A calls contract B, A keeps <strong>at least 1/64</strong> of remaining gas in reserve
                  and forwards at most <strong>63/64</strong> to B.
                  <br /><br />
                  <em>Attack:</em> A malicious relayer sends just enough gas so the inner call hits OOG while the
                  outer wrapper still has 1/64 left to mark a meta-tx &ldquo;executed (failed)&rdquo;, censoring the user
                  while consuming their nonce!
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Returnbomb (Sub-Call Memory Attack)</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In Solidity, a normal high-level external call automatically copies <strong>all returned bytes</strong>
                  into the caller&apos;s memory.
                  <br /><br />
                  <em>Attack:</em> An untrusted callee returns 1 MiB of zeros before reverting. Even if the outer
                  caller ignores the result, Solidity&apos;s automatic <code>RETURNDATACOPY</code> charges the
                  <strong>caller&apos;s 1/64 gas</strong> quadratically and forces an outer OOG revert.
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Always remember: <code>gasleft()</code> inside a relayer does <em>not</em> guarantee the sub-call
                had enough gas. Relayers should verify the EIP-150 rule explicitly — requiring
                <code>gasleft() &gt; targetGas * 64 / 63</code> before making the call — and use low-level assembly
                calls that cap copied return bytes when invoking untrusted addresses.
              </p>
              <p>
                Also note Cancun&apos;s <strong>EIP-1153 (<code>TSTORE</code>/<code>TLOAD</code>)</strong> and
                <strong> EIP-5656 (<code>MCOPY</code>)</strong>: transient reentrancy locks drop from ~2,200–5,000 gas
                down to 200 gas round-trip, and memory copies avoid Solidity loops.
              </p>
            </>
          ),
        },
        {
          id: 'evm-svm-lab-slide',
          title: 'Interactive Lab: EVM Gas Tracer & Sealevel Parallel Locks',
          subtitle: 'Compare EIP-2929 cold/warm hits, 63/64 gas griefing, and Solana parallel account scheduling.',
          tag: 'Interactive Lab',
          visual: <EvmGasOpcodeSvmLab />,
          notes: (
            <>
              <p>
                Try both tabs in the lab:
              </p>
              <ul>
                <li>In <strong>EVM Gas &amp; EIP-2929</strong>, toggle <em>Access List Warm slot[0]</em> to watch cold 2,100 gas turn into warm 100 gas, then switch to <em>63/64 Gas-Griefing Bomb</em> and watch memory expansion + <code>INVALID</code> consume the forwarded sub-call cap.</li>
                <li>In <strong>Sealevel Parallel Locks</strong>, turn <em>Hot Account Contention</em> ON to see why a single shared write-locked AMM pool collapses a parallel multi-core runtime back into sequential waves.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'evm-eof-sota',
          title: '2024–2026 SOTA: EIP-1153, EOF & Pectra Gas Repricing',
          subtitle: 'Where EVM execution is heading next: static bytecode validation, calldata floor pricing, and higher gas limits.',
          tag: 'SOTA',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Cancun (2024)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>EIP-1153</strong> transient storage (<code>TLOAD</code>/<code>TSTORE</code>),
                  <strong> EIP-5656</strong> <code>MCOPY</code>, and <strong>EIP-4844</strong> blob gas market.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Pectra (2025)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>EIP-7623</strong> raises calldata cost floor for data-heavy txs (shrinking worst-case
                  block size from ~3 MB to ~1 MB), unlocking safer L1 gas-limit increases.
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">EOF &amp; Beyond</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>EOF</strong> separates code from data, bans dynamic <code>JUMP</code>s, and enables
                  ahead-of-time validation and faster JIT/ZK proving.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Removing dynamic jumps makes bytecode a clean control-flow graph. That cuts runtime validator
              overhead, simplifies compilers, and slashes the constraint cost of proving EVM execution inside
              zero-knowledge rollups.
            </p>
          ),
        },
      ],
    },
  ],
};
