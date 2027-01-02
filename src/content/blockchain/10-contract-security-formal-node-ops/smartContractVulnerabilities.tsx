import type { Topic } from '@/types/content';
import { CheckQuestion, CodeWalkthrough, SequenceDiagram, StateTrace } from '@/primitives';

const REENTRANCY_PYTHON = `class VulnerableBank:
    def __init__(self):
        self.balances = {"alice": 4, "attacker": 1}

    def withdraw(self, caller, send_eth_callback):
        # 1. CHECK
        bal = self.balances[caller]
        if bal <= 0:
            raise ValueError("insufficient")
        # 2. INTERACTION (BUG: external callback runs BEFORE updating state!)
        send_eth_callback(bal)
        # 3. EFFECT (Too late! Attacker already re-entered withdraw() 4 times!)
        self.balances[caller] = 0

class SafeBankCEI:
    def withdraw(self, caller, send_eth_callback):
        bal = self.balances[caller]      # 1. CHECK
        if bal <= 0:
            raise ValueError("insufficient")
        self.balances[caller] = 0        # 2. EFFECT FIRST!
        send_eth_callback(bal)           # 3. INTERACTION LAST!`;

export const smartContractVulnerabilitiesTopic: Topic = {
  id: 'smart-contract-vulnerabilities',
  number: '10.1',
  title: 'Smart Contract Vulnerabilities: Reentrancy, Oracles & Proxies',
  summary:
    'The top three multi-million-dollar DeFi exploit classes: reentrancy (single, cross-function, read-only), atomic flash-loan oracle skew & ERC-4626 inflation, and upgradeable proxy storage collisions.',
  status: 'ready',
  sections: [
    {
      id: 'reentrancy-patterns',
      number: '10.1.1',
      title: 'Reentrancy: Single, Cross-Function & Read-Only',
      depth: 'concept',
      summary:
        'Why transferring ETH or calling an ERC-777 hook hands temporary CPU control to untrusted code — and how Checks-Effects-Interactions (CEI) eliminates it.',
      terms: ['Reentrancy', 'CEI Pattern', 'ReentrancyGuard', 'Read-Only Reentrancy', 'The DAO'],
      slides: [
        {
          id: 'reen-primer',
          title: 'The Root Cause of Reentrancy: Control Flow Hijacking',
          subtitle: 'In Web2, HTTP APIs rarely call back into the sender mid-handler. In Ethereum, sending ETH DOES!',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Three Reentrancy Flavors</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Classic (Single-Fn)</strong></span><span>Callback re-enters <code>withdraw()</code> before balance=0</span></div>
                  <div className="kv-row"><span><strong>Cross-Function</strong></span><span>Callback calls <code>transfer()</code> using stale balance</span></div>
                  <div className="kv-row"><span><strong>Read-Only</strong></span><span>External protocol reads stale <code>view</code> price mid-withdraw!</span></div>
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--ok-border)', background: 'var(--ok-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Standard Defenses</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>CEI Pattern</strong></span><span>Checks → Effects (state writes) → Interactions (calls)</span></div>
                  <div className="kv-row"><span><strong>ReentrancyGuard</strong></span><span>Mutex lock (now just 100 gas via EIP-1153 <code>TSTORE</code>!)</span></div>
                  <div className="kv-row"><span><strong>Pull Payments</strong></span><span>Users claim credits separately rather than batch pushing</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Read-only reentrancy</strong> is notoriously sneaky: even if Contract A protects its own
              state-changing functions with a <code>nonReentrant</code> lock, Contract B calling A&apos;s
              <code>getSharePrice()</code> <em>view</em> function mid-callback sees a temporarily inflated price
              (because ETH already left A before A burned the LP shares)!
            </p>
          ),
        },
        {
          id: 'reen-code',
          title: 'Walkthrough: Vulnerable Bank vs. Checks-Effects-Interactions',
          subtitle: 'Modeled in Python to highlight the exact instruction ordering difference.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Reentrancy Bug vs. CEI Pattern (Python Model)"
              filename="reentrancy_cei.py"
              language="python"
              code={REENTRANCY_PYTHON}
              steps={[
                { title: 'Check passes', lines: [6, 9], explanation: 'Validates caller owns >= 1 ETH. So far so good.' },
                { title: 'External call before update!', lines: [10, 11], explanation: 'send_eth_callback hands execution to attacker’s receive() hook. Attacker calls withdraw() again while self.balances[caller] is STILL 1!' },
                { title: 'Effect runs too late', lines: [12, 13], explanation: 'Setting balance = 0 only executes after all recursive frames drain the vault.' },
                { title: 'CEI Fix: Effect before Interaction', lines: [16, 21], explanation: 'Zeroing self.balances[caller] BEFORE invoking the external callback ensures any re-entrant call immediately sees 0 and reverts.' },
              ]}
            />
          ),
          notes: (
            <p>
              Think of CEI as updating the bank ledger <em>before</em> sliding cash under the glass window —
              never after!
            </p>
          ),
        },
        {
          id: 'sec-q1',
          title: 'Check: Why Read-Only Reentrancy Bypasses Basic Mutexes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Vault A has a `nonReentrant` modifier on `withdraw()`, updates totalShares AFTER sending ETH, and Lending Protocol B queries `VaultA.getPricePerShare()` (a view function) to value collateral. How can an attacker exploit B?"
              options={[
                { id: 'a', label: 'Mid-callback inside `withdraw()`, ETH left Vault A before `totalShares` decreased (or vice versa), so B reads a temporarily skewed price from the unlocked `view` function and lets the attacker over-borrow.' },
                { id: 'b', label: 'View functions are able to mutate `totalShares` directly on-chain.' },
                { id: 'c', label: 'EIP-1153 automatically disables `nonReentrant` checks on Lending Protocol B.' },
                { id: 'd', label: 'Calling `getPricePerShare()` mines a conflicting fork on Ethereum L1.' },
              ]}
              correctId="a"
              explanation="Read-only reentrancy exploits cross-protocol invariants: even without mutating Vault A a second time, reading an inconsistent mid-execution view snapshot lets an attacker borrow against distorted collateral valuations."
            />
          ),
          notes: <p>Fix: either follow strict CEI before any callback or expose a lock-status check (like Balancer/Curve reentrancy locks) that downstream protocols assert.</p>,
        },
      ],
    },
    {
      id: 'oracle-flash-loans',
      number: '10.1.2',
      title: 'Flash-Loan Oracle Manipulation & ERC-4626 Inflation',
      depth: 'mechanism',
      summary:
        'Why spot AMM prices can be bent 90% for zero upfront capital inside one atomic transaction — and how TWAPs, Chainlink feeds, and virtual shares defeat it.',
      terms: ['Flash Loan', 'Spot Price Oracle', 'TWAP', 'Chainlink', 'Donation Attack'],
      slides: [
        {
          id: 'flash-seq',
          title: 'Anatomy of an Atomic Flash-Loan Oracle Attack',
          subtitle: 'Borrow $10M with ZERO collateral — if you repay inside the same transaction, the lender happily obliges!',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="5-Step Atomic Flash-Loan Exploit (Single Transaction)"
              actors={[
                { id: 'fl', label: 'Flash Lender', sublabel: 'Aave / Balancer' },
                { id: 'att', label: 'Attacker', sublabel: '$0 capital needed' },
                { id: 'amm', label: 'Thin AMM Pool', sublabel: 'Spot Oracle!' },
                { id: 'lend', label: 'Victim Lender', sublabel: 'Trusts AMM spot' },
              ]}
              steps={[
                { from: 'fl', to: 'att', label: '1. Flash-borrow $10M USDC', detail: 'Zero collateral; reverts atomically if not repaid + fee by end of tx.' },
                { from: 'att', to: 'amm', label: '2. Swap $10M USDC → ETH', detail: 'Temporarily spikes ETH spot price on the thin AMM pool from $3,000 → $9,000!' },
                { from: 'att', to: 'lend', label: '3. Deposit tiny ETH & borrow max', detail: 'Victim reads inflated $9,000 spot price and lends 3× more USDC than collateral is worth!', kind: 'fault' },
                { from: 'att', to: 'amm', label: '4. Swap ETH back → USDC', detail: 'Pool returns near fair price; attacker recovers almost full $10M.' },
                { from: 'att', to: 'fl', label: '5. Repay $10M + keep profit!', detail: 'Transaction succeeds atomically; victim lender is left with toxic bad debt.', kind: 'return' },
              ]}
            />
          ),
          notes: (
            <p>
              <strong>Core rule:</strong> <em>NEVER use an on-chain spot AMM reserve ratio as a lending price
              oracle!</em> Use decentralized off-chain medianized feeds (<strong>Chainlink / Pyth</strong> with
              heartbeat/staleness checks!) or multi-block <strong>TWAP</strong> (Time-Weighted Average Price)
              oracles that require holding the distorted price across many blocks.
            </p>
          ),
        },
        {
          id: 'sec-q2',
          title: 'Check: Defeating ERC-4626 First-Depositor Inflation Attacks',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In a naive ERC-4626 vault (`shares = assets * totalShares / totalAssets`), an attacker deposits 1 wei for 1 share, then directly donates 1,000 ETH to the vault. When Alice deposits 500 ETH, she receives `floor(500 * 1 / 1000) = 0` shares and loses her deposit! What fixes this cleanly?"
              options={[
                { id: 'a', label: 'Allowing users to set `block.timestamp` manually inside `deposit()`.' },
                { id: 'b', label: 'Adding virtual offset shares/assets (e.g., OpenZeppelin `_decimalsOffset()`), making the donation attack exponentially unprofitable for the attacker.' },
                { id: 'c', label: 'Using `tx.origin == msg.sender` on every deposit.' },
                { id: 'd', label: 'Converting all balances from uint256 to floating point.' },
              ]}
              correctId="b"
              explanation="Virtual shares/assets (e.g. +10^k virtual shares and +1 virtual asset) force the attacker to donate orders of magnitude more ETH than Alice deposits just to cause rounding to zero — making the attack uneconomical."
            />
          ),
          notes: <p>Also verify Chainlink responses for <code>price &gt; 0</code>, <code>updatedAt</code> staleness, and sequencer uptime flags on L2s!</p>,
        },
      ],
    },
    {
      id: 'proxy-storage-collisions',
      number: '10.1.3',
      title: 'Upgradeable Proxy Storage Collisions (EIP-1967)',
      depth: 'internals',
      summary:
        'How DELEGATECALL executes implementation logic over the proxy’s storage slots — and why EIP-1967 unstructured hash slots prevent catastrophic overwrites.',
      terms: ['DELEGATECALL', 'Proxy', 'Storage Collision', 'EIP-1967', 'UUPS', 'EIP-7201'],
      slides: [
        {
          id: 'proxy-trace',
          title: 'How a 1-Line Slot Mismatch Overwrites the Proxy Admin',
          subtitle: 'Under DELEGATECALL, variable names vanish — the EVM sees only integer slot indices 0, 1, 2…',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Naive Upgradeable Proxy Storage Collision"
              columns={['Slot', 'Proxy Expects', 'Impl V1 Writes']}
              steps={[
                { label: '1. Before Call', summary: 'Proxy stores `implementation` address in slot 0. Impl V1 declares `address public owner;` in slot 0!', status: 'normal', state: { 'slot[0]': '0xIMP1... (impl address)', 'slot[1]': '0xADM1... (admin)', bug: 'Both Proxy & Impl think they own slot 0!' } },
                { label: '2. Transfer Ownership', summary: 'User calls `impl.setOwner(0xATTACKER)` via proxy DELEGATECALL.', status: 'fault', state: { 'slot[0]': '0xATTA... (OVERWRITTEN!)', 'slot[1]': '0xADM1... (admin)', result: 'Proxy now DELEGATECALLs straight to attacker contract!' } },
                { label: '3. EIP-1967 Fix', summary: 'Store proxy metadata at `keccak256("eip1967.proxy.implementation") - 1`.', status: 'ok', state: { 'slot[0]': '0xOWNER... (Impl owns slot 0)', 'slot[0x360894a...]': '0xIMP1... (collision-free!)', note: 'Probability of accidental collision ≈ 2⁻²⁵⁶' } },
              ]}
            />
          ),
          notes: (
            <p>
              Also beware of <strong>uninitialized implementation contracts</strong>: if a UUPS implementation
              never calls <code>_disableInitializers()</code> in its constructor, an attacker can call
              <code>initialize()</code> directly on the implementation and <code>selfdestruct</code> or hijack it!
            </p>
          ),
        },
        {
          id: 'sec-q3',
          title: 'Check: Why EIP-1967 Subtracts 1 From the Keccak Hash',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="EIP-1967 stores the proxy implementation address at `bytes32(uint256(keccak256('eip1967.proxy.implementation')) - 1)`. Why is that slot safe from colliding with ordinary Solidity state variables?"
              options={[
                { id: 'a', label: 'Because slot 0 is reserved exclusively for ERC-20 names.' },
                { id: 'b', label: 'Because DELEGATECALL encrypts slots greater than 100.' },
                { id: 'c', label: 'Ordinary state sits at sequential slots 0, 1, 2… (or keccak hashes of mappings), so subtracting 1 places the slot at a pseudo-random index with no known hash preimage.' },
                { id: 'd', label: 'Because Solidity automatically makes negative slot numbers read-only.' },
              ]}
              correctId="c"
              explanation="Choosing a pseudo-random 256-bit index minus 1 avoids sequential layout slots (0, 1, 2…) AND ensures it cannot collide with a mapping slot whose exact keccak256 preimage someone knows."
            />
          ),
          notes: <p>For multi-version upgrade hygiene, always append new state variables at the end (or use EIP-7201 namespaced storage structs) and run <code>forge inspect --storage</code> diffs in CI.</p>,
        },
      ],
    },
  ],
};
