import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, SequenceDiagram, StateTrace } from '@/primitives';

export const accountAbstractionTopic: Topic = {
  id: 'account-abstraction',
  number: '6.3',
  title: 'Account Abstraction: EIP-4337 & EIP-7702',
  summary:
    'Moving beyond brittle single-key EOAs to programmable smart accounts: EIP-4337 UserOperations, Bundlers, EntryPoint, Paymasters, and Pectra EIP-7702 EOA delegation.',
  status: 'ready',
  sections: [
    {
      id: 'eip-4337-architecture',
      number: '6.3.1',
      title: 'EOAs vs. Smart Accounts and EIP-4337',
      depth: 'concept',
      summary:
        'Why Ethereum traditionally hard-coded ECDSA signatures and gas payment into EOAs, and how EIP-4337 adds programmable accounts without touching L1 consensus.',
      terms: ['EOA', 'Account Abstraction', 'EIP-4337', 'UserOperation', 'Bundler', 'EntryPoint', 'Paymaster'],
      slides: [
        {
          id: 'aa-primer',
          title: 'Why Plain EOAs Break Production UX & Security',
          subtitle: 'Externally Owned Accounts (EOAs) fuse identity, signature math, and gas billing into one fragile private key.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Problems With Plain EOAs</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Single Key Risk</strong></span><span>Lose seed phrase → funds gone forever</span></div>
                  <div className="kv-row"><span><strong>Fixed Signature</strong></span><span>Hard-coded secp256k1; no Passkeys/multisig</span></div>
                  <div className="kv-row"><span><strong>No Batching</strong></span><span>Approve + Swap needs 2 separate clicks/txs</span></div>
                  <div className="kv-row"><span><strong>ETH-Only Gas</strong></span><span>Cannot pay fees in USDC or sponsor new users</span></div>
                </div>
              </div>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>EIP-4337 Vocabulary (Zero Consensus Change)</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>UserOperation</strong></span><span>Signed intent object sent to an alt-mempool</span></div>
                  <div className="kv-row"><span><strong>Bundler</strong></span><span>Packs many UserOps into 1 normal L1 tx</span></div>
                  <div className="kv-row"><span><strong>EntryPoint</strong></span><span>Singleton contract validating &amp; executing ops</span></div>
                  <div className="kv-row"><span><strong>Paymaster</strong></span><span>Optional sponsor paying gas (e.g. for USDC)</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, only an EOA could initiate a transaction on Ethereum. EIP-4337 cleverly bypassed
                changing L1 consensus by building a parallel mempool of <strong>UserOperations</strong>. A
                <strong> Bundler</strong> wraps a batch of UserOperations into one ordinary EOA transaction calling
                the singleton <strong>EntryPoint</strong> contract.
              </p>
              <p>
                Inside the smart account&apos;s <code>validateUserOp</code> function, developers can enforce
                Apple FaceID / WebAuthn passkeys, 2-of-3 social recovery, daily spend limits, or session keys
                for games.
              </p>
            </>
          ),
        },
        {
          id: 'eip4337-seq',
          title: 'EIP-4337 Execution & Paymaster Sequence',
          subtitle: 'Validation runs strictly BEFORE execution so bundlers are never stiffed for gas.',
          tag: 'Flow',
          visual: (
            <SequenceDiagram
              title="EIP-4337 handleOps() Two-Phase Flow"
              actors={[
                { id: 'user', label: 'User', sublabel: 'Smart Account owner' },
                { id: 'bundler', label: 'Bundler', sublabel: 'Alt-mempool node' },
                { id: 'ep', label: 'EntryPoint', sublabel: 'Singleton L1' },
                { id: 'pm', label: 'Paymaster', sublabel: 'Gas sponsor' },
                { id: 'sa', label: 'Smart Account', sublabel: 'Wallet contract' },
              ]}
              steps={[
                { from: 'user', to: 'bundler', label: 'sendUserOperation', detail: 'Submits signed intent (callData, nonce, maxFee, optional paymasterData).' },
                { from: 'bundler', to: 'ep', label: 'handleOps([op])', detail: 'Bundler submits normal L1 tx, advancing its own ETH for gas.', cost: 'L1 tx' },
                { from: 'ep', to: 'sa', label: '1. validateUserOp()', detail: 'Verifies signature (e.g. WebAuthn/multisig) & increments nonce. Restricted storage access!' },
                { from: 'ep', to: 'pm', label: '2. validatePaymasterUserOp()', detail: 'Paymaster agrees to front gas from its EntryPoint ETH deposit.' },
                { from: 'ep', to: 'sa', label: '3. execute(callData)', detail: 'Runs batched calls (e.g. approve + swap) even if inner call reverts — gas still settled!', kind: 'return' },
                { from: 'ep', to: 'pm', label: '4. postOp() & refund', detail: 'Charges actual gas used from Paymaster deposit; refunds Bundler in ETH.' },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the strict separation between the <strong>validation loop</strong> and the
                <strong> execution loop</strong>. If a malicious user could sneak a reverting condition into
                <code>execute()</code> that undoes <code>validateUserOp()</code>, bundlers would waste CPU
                simulating and submitting free failed transactions.
              </p>
              <p>
                Because gas payment is guaranteed at the end of Step 1–2, bundlers always recover their ETH even
                if the user&apos;s DEX swap reverts in Step 3.
              </p>
            </>
          ),
        },
        {
          id: 'eip4337-q6',
          title: 'Check: Why Bundlers Simulate With Storage Restrictions',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does the ERC-7562 / EIP-4337 bundler spec forbid `validateUserOp()` from reading arbitrary external state like `block.timestamp` or an external contract's balance?"
              options={[
                { id: 'a', label: 'Smart contracts cannot read `block.timestamp` inside Ethereum mainnet.' },
                { id: 'b', label: 'Otherwise an attacker could make validation pass during bundler simulation and fail on-chain later (griefing bundlers into paying gas for nothing).' },
                { id: 'c', label: 'Reading `block.timestamp` permanently locks the Paymaster deposit inside EntryPoint.' },
                { id: 'd', label: 'EIP-4337 requires all UserOperations to be executed without a nonce.' },
              ]}
              correctId="b"
              explanation="If validation depended on changing external state (like TIMESTAMP or another account's slot), a malicious tx could invalidate hundreds of queued UserOps in the same block, DoS-ing bundlers."
            />
          ),
          notes: <p>Restricting validation to the sender&apos;s own associated storage slots keeps UserOp validity independent of unrelated transactions in the same block.</p>,
        },
      ],
    },
    {
      id: 'eip-7702-and-triage',
      number: '6.3.2',
      title: 'EIP-7702 EOA Delegation and Production AA Triage',
      depth: 'sota',
      summary:
        'How Pectra EIP-7702 upgrades existing EOAs into temporary or persistent smart accounts in a single transaction, plus critical AA security failure modes.',
      terms: ['EIP-7702', 'Pectra', '0xef0100', 'Delegation Designator', 'Session Key', 'Paymaster Drain'],
      slides: [
        {
          id: 'eip7702-trace',
          title: 'EIP-7702 (Pectra, 2025): Smart Features for Every Existing EOA',
          subtitle: 'An EOA signs a type-0x04 authorization setting its code to the 23-byte prefix 0xef0100 || implementationAddress.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="EOA Lifecycle Under EIP-7702 (Set-Code Tx Type 0x04)"
              columns={['EOA Field', 'Value', 'Change']}
              steps={[
                {
                  label: '1. Plain EOA',
                  summary: 'Alice has an existing MetaMask address holding tokens and ENS; code is empty.',
                  status: 'normal',
                  state: { address: '0xAL1C...E', nonce: '42', code: '0x (empty)', capabilities: 'Single tx, ETH gas only' },
                },
                {
                  label: '2. Auth 0x04',
                  summary: 'Alice signs (chain_id, delegate=BatchWallet, nonce=42). Anyone may broadcast it (gas sponsorship!).',
                  status: 'normal',
                  state: { address: '0xAL1C...E', nonce: '43', code: '0xef0100 || 0xBA7C...H', capabilities: 'Delegates execution to audited BatchWallet' },
                },
                {
                  label: '3. Batched Call',
                  summary: 'Calling 0xAL1C...E executes BatchWallet code in Alice’s storage/address context (approve + swap atomically).',
                  status: 'ok',
                  state: { address: '0xAL1C...E', nonce: '44', code: '0xef0100 || 0xBA7C...H', capabilities: '1-click ERC-20 gas + batched DeFi + session keys' },
                },
                {
                  label: '4. Revoke',
                  summary: 'Alice signs authorization pointing to 0x0000...0000, clearing her code back to a plain EOA.',
                  status: 'normal',
                  state: { address: '0xAL1C...E', nonce: '45', code: '0x (cleared)', capabilities: 'Delegation removed; storage stays until wiped' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Before EIP-7702, upgrading to Account Abstraction forced users to abandon their old EOA and
                migrate every token, NFT, and DeFi position to a brand-new contract address.
              </p>
              <p>
                EIP-7702 lets an existing EOA attach a lightweight 23-byte <strong>delegation designator</strong>
                (<code>0xef0100 || target</code>) to its own address. Because it preserves <code>address</code>
                and reuses audited wallet implementations, EIP-7702 pairs seamlessly with EIP-4337 EntryPoints
                and Paymasters!
              </p>
            </>
          ),
        },
        {
          id: 'aa-pitfalls',
          title: 'Staff Production Triage: Real-World AA & EIP-7702 Pitfalls',
          subtitle: 'Three subtle footguns every wallet and protocol engineer must catch before mainnet.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="pitfall" title="1. Chain-ID = 0 Cross-Chain Replay (EIP-7702)">
                EIP-7702 allows signing with <code>chain_id = 0</code> so one signature works on all chains.
                If the delegate contract is uninitialized or maliciously deployed at the same address on another
                L2, an attacker can hijack the EOA there. Wallets must bind exact <code>chain_id</code> or verify
                deterministic CREATE2 bytecode across networks.
              </Callout>
              <Callout kind="pitfall" title="2. tx.origin == msg.sender No Longer Guarantees an EOA">
                Legacy Solidity checks like <code>require(tx.origin == msg.sender)</code> to block flash-loan
                contracts silently break under EIP-7702: a delegated EOA <em>is</em> both <code>tx.origin</code>
                and a smart contract capable of atomic flash-loan batching!
              </Callout>
              <Callout kind="production" title="3. Paymaster Rate-Limiting & ERC-20 Slippage">
                Off-chain sponsoring paymasters must verify per-user quotas, simulate gas with worst-case
                storage states, and check EIP-2929 cold costs; otherwise attackers drain the EntryPoint deposit
                with spam UserOps that revert in <code>execute()</code>.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Also watch out for <strong>storage collisions</strong> when switching an EOA from one EIP-7702
              delegate implementation to another: Alice&apos;s storage slots persist across re-delegations unless
              every delegate namespaces its state using EIP-7201!
            </p>
          ),
        },
        {
          id: 'aa-q7',
          title: 'Check: Legacy EOA Guards Under EIP-7702',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="After Pectra activates EIP-7702, a DeFi protocol still relies on `require(msg.sender == tx.origin)` to prevent a single user from batching multiple contract calls atomically in one transaction. Why does this guard fail?"
              options={[
                { id: 'a', label: 'EIP-7702 sets `tx.origin` to the EntryPoint singleton address for all transactions.' },
                { id: 'b', label: 'EIP-7702 disables `msg.sender` inside all external contract calls.' },
                { id: 'c', label: 'An EOA can delegate itself to a batch-execution contract and invoke the protocol directly inside a self-initiated transaction, making `msg.sender == tx.origin` true while still executing contract code.' },
                { id: 'd', label: 'The EVM now forbids comparing two addresses inside `require()`.' },
              ]}
              correctId="c"
              explanation="With EIP-7702, an EOA retains its EOA status (it can be tx.origin) while executing arbitrary delegated bytecode. Protocols should rely on proper reentrancy guards and economic invariants rather than blocking contracts."
            />
          ),
          notes: <p>Security-conscious protocols stopped trusting <code>tx.origin</code> years ago; EIP-7702 makes that anti-pattern officially obsolete.</p>,
        },
        {
          id: 'aa-q8',
          title: 'Check: EIP-7702 Re-Delegation Storage Risk',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Alice delegates her EOA to WalletImplA (storing its admin address in slot 0), then later re-delegates to WalletImplB (which stores a boolean `initialized` flag in slot 0). What happens?"
              options={[
                { id: 'a', label: 'The EVM automatically wipes slot 0 whenever `0xef0100` code changes.' },
                { id: 'b', label: 'Ethereum rejects any EIP-7702 transaction if the EOA has non-zero storage.' },
                { id: 'c', label: 'WalletImplB runs inside its own separate contract storage so slot 0 never overlaps.' },
                { id: 'd', label: 'Slot 0 collides: WalletImplB reads WalletImplA’s admin address as its own slot 0 value, risking corrupted state or broken access control unless namespaced storage (e.g. EIP-7201) is used.' },
              ]}
              correctId="d"
              explanation="An EOA keeps its single persistent storage trie across delegations. Re-delegating to a contract with an incompatible slot layout causes classic storage collisions unless implementations use EIP-7201 namespaced slots."
            />
          ),
          notes: <p>We will revisit storage collisions in depth when studying upgradeable proxies in Chapter 10.</p>,
        },
      ],
    },
  ],
};
