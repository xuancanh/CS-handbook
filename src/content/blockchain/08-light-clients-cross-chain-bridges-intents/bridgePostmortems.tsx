import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, StateTrace } from '@/primitives';

const WORMHOLE_RUST_BUG = `// Simplified Solana Wormhole verify_signatures vulnerability (Feb 2022)
pub fn verify_signatures(ctx: Context<Verify>) -> Result<()> {
    // BUG: deprecated \`load_instruction_at\` did NOT check that the account
    // passed in was the real Solana Sysvar::Instructions program address!
    let ix = load_instruction_at(0, &ctx.accounts.instruction_sysvar)?;

    // Attacker passed a FAKE account containing forged secp256k1 check data!
    require!(ix.program_id == secp256k1_program::ID, ErrFakeProgram);
    // ... bridge trusts Guardian signatures & mints 120,000 wETH ($326M)!
    Ok(())
}

// FIX: use \`load_instruction_at_checked\` enforcing key == sysvar::instructions::ID
pub fn verify_signatures_fixed(ctx: Context<Verify>) -> Result<()> {
    let ix = load_instruction_at_checked(0, &ctx.accounts.instruction_sysvar)?;
    require!(ix.program_id == secp256k1_program::ID, ErrFakeProgram);
    Ok(())
}`;

export const bridgePostmortemsTopic: Topic = {
  id: 'bridge-postmortems',
  number: '8.3',
  title: 'Bridge Postmortems: Ronin, Wormhole & Nomad ($1.1B+)',
  summary:
    'Dissecting the three landmark 2022 bridge exploits — key management failure (Ronin), spoofed sysvar verification (Wormhole), and zero-root initialization (Nomad) — so you never repeat them.',
  status: 'ready',
  sections: [
    {
      id: 'ronin-wormhole-nomad',
      number: '8.3.1',
      title: 'Forensic Root-Cause Analysis of Three Landmark Exploits',
      depth: 'internals',
      summary:
        'Three different bridge architectures failed in three completely different ways — proving that both key custody and verification code require defense in depth.',
      terms: ['Ronin', 'Wormhole', 'Nomad', 'Sysvar Spoofing', 'Zero Hash Root', 'Rate Limiting'],
      slides: [
        {
          id: 'ronin-overview',
          title: 'Ronin ($625M, March 2022): Multisig Key & Stale Allowlist Failure',
          subtitle: 'Not a single line of Solidity was bugged — 5 of 9 validator keys were simply compromised.',
          tag: 'Postmortem',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--danger-border)', background: 'var(--danger-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Attack Chain (Undetected for 6 Days!)</div>
                <div className="kv-list">
                  <div className="kv-row"><span>1. Social engineering</span><span>Lazarus phished a Sky Mavis engineer via fake job PDF</span></div>
                  <div className="kv-row"><span>2. 4 of 9 keys captured</span><span>4 validator keys hosted inside Sky Mavis infrastructure</span></div>
                  <div className="kv-row"><span>3. Stale 5th key</span><span>Axie DAO had granted Sky Mavis temporary signing permission in Nov 2021 — <strong>never revoked!</strong></span></div>
                  <div className="kv-row"><span>4. Silent drain</span><span>Signed fake withdrawals: 173,600 ETH + 25.5M USDC ($625M). Not noticed until a user couldn&apos;t withdraw 6 days later!</span></div>
                </div>
              </div>
              <Callout kind="production" title="Defense Lessons">
                Rotate/revoke temporary allowlists immediately, distribute signers across truly independent
                organizations, enforce <strong>on-chain rate limits / circuit breakers</strong> (e.g. max 5% TVL
                outflow per hour), and page on-call within seconds on abnormal outflows.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Ronin illustrates why &ldquo;5-of-9 multisig&rdquo; means nothing if 4 keys live under one roof
              and a 5th forgotten RPC allowlist gives the same entity unilateral quorum.
            </p>
          ),
        },
        {
          id: 'wormhole-code',
          title: 'Wormhole ($326M, Feb 2022): Spoofed Solana Sysvar Account',
          subtitle: 'The attacker never forged a single Guardian signature — they forged the account claiming signatures were verified.',
          tag: 'Code',
          visual: (
            <CodeWalkthrough
              title="Wormhole Solana Sysvar Bug vs. Fix (Rust)"
              filename="wormhole_verify.rs"
              language="rust"
              code={WORMHOLE_RUST_BUG}
              steps={[
                { title: 'Deprecated unchecked call', lines: [3, 5], explanation: 'On Solana, the caller passes ALL accounts! Because load_instruction_at skipped verifying instruction_sysvar’s address, the attacker supplied a fake data account they owned.' },
                { title: 'Signature bypass', lines: [7, 9], explanation: 'The bridge read a forged "verified secp256k1" instruction out of the fake account and minted 120,000 wETH ($326M) on Solana with zero real Guardian signatures!' },
                { title: 'Checked sysvar fix', lines: [13, 17], explanation: 'load_instruction_at_checked asserts the account public key equals the real immutable Solana Instructions sysvar before reading instruction data.' },
              ]}
            />
          ),
          notes: (
            <p>
              Remember this golden rule for Solana Anchor/SBF programs: <strong>never trust any caller-supplied
              account</strong> without explicitly checking its owner, discriminator, and (for sysvars) its exact
              canonical public key!
            </p>
          ),
        },
        {
          id: 'nomad-trace',
          title: 'Nomad ($190M, Aug 2022): The Copy-Paste Free-for-All',
          subtitle: 'A single upgrade set the default zero hash 0x0000...0000 as a trusted root — letting anyone copy the tx, swap the address, and drain funds.',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Nomad Replica Contract Bug Trace"
              columns={['Contract Field', 'Value', 'Security Impact']}
              steps={[
                { label: '1. Upgrade Init', summary: 'Upgraded Replica contract initialized `committedRoot = 0x00`.', status: 'normal', state: { committedRoot: '0x0000...0000', 'confirmAt[0x00]': '1 (TRUSTED!)', note: 'Bug: 0x00 should mean UNINITIALIZED, not proven!' } },
                { label: '2. Lookup Default', summary: 'Solidity mapping lookup for ANY unproven message returns `0x00`.', status: 'fault', state: { 'messages[fakeTx]': '0x0000...0000', 'confirmAt[0x00]': '1 <= block.timestamp', check: 'PASSES acceptableRoot(0x00)!' } },
                { label: '3. Crowd Drain', summary: 'Anyone could copy the attacker tx, replace recipient with their own wallet, and drain $190M.', status: 'fault', state: { skillNeeded: 'Copy-paste + replace 20-byte address', totalDrained: '$190M across hundreds of copycats', fix: 'Reject bytes32(0) explicitly; revert uninitialized roots!' } },
              ]}
            />
          ),
          notes: (
            <p>
              Nomad was especially shocking because it was a <em>minimized-trust optimistic bridge</em>! Even the
              best trust model fails instantly if an initialization bug treats the default zero-value
              <code>bytes32(0)</code> as valid.
            </p>
          ),
        },
        {
          id: 'pm-q6',
          title: 'Check: Root Cause of Ronin ($625M)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="What directly enabled the attacker to forge valid withdrawals on the Ronin bridge in March 2022 without exploiting any Solidity bug?"
              options={[
                { id: 'a', label: 'A zero-hash initialization bug in the upgradeable proxy.' },
                { id: 'b', label: 'Compromising 4 Sky Mavis validator keys plus a forgotten stale signing allowlist for a 5th key (Axie DAO), reaching the 5-of-9 multisig threshold.' },
                { id: 'c', label: 'A KZG polynomial commitment collision on Ethereum L1.' },
                { id: 'd', label: 'An unchecked Solana sysvar account.' },
              ]}
              correctId="b"
              explanation="Ronin was a classic key-custody/access-control failure: 5 of 9 keys were effectively obtainable through one organization plus an unrevoked legacy permission, and lack of real-time outflow monitoring hid the drain for 6 days."
            />
          ),
          notes: <p>Even audited Solidity cannot protect funds when off-chain signer quorum falls below threshold.</p>,
        },
        {
          id: 'pm-q7',
          title: 'Check: Root Cause of Wormhole ($326M)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How did the Wormhole attacker mint 120,000 unbacked wETH on Solana in February 2022?"
              options={[
                { id: 'a', label: 'They bribed 13 of 19 Wormhole Guardians off-chain.' },
                { id: 'b', label: 'They executed a 51% reorg on Ethereum mainnet.' },
                { id: 'c', label: 'They passed a spoofed account to a deprecated `load_instruction_at` call that skipped checking the real Solana Instructions sysvar address, bypassing Guardian signature verification.' },
                { id: 'd', label: 'They exploited a Solidity reentrancy bug inside ERC-20.' },
              ]}
              correctId="c"
              explanation="Because Solana programs receive all accounts from the caller, failing to validate the sysvar account address allowed feeding fake verified-signature data to Wormhole."
            />
          ),
          notes: <p>Always audit cross-language boundary assumptions when porting security checks between EVM and SVM.</p>,
        },
        {
          id: 'pm-q8',
          title: 'Check: Root Cause of Nomad ($190M)',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why could completely unskilled copycats join the Nomad exploit simply by copying the attacker's calldata and swapping in their own wallet address?"
              options={[
                { id: 'a', label: 'Nomad disabled ECDSA signatures for all Ethereum transactions.' },
                { id: 'b', label: 'Nomad ran on a private testnet connected to mainnet.' },
                { id: 'c', label: 'The attacker publicly leaked Nomad’s 9-of-9 multisig seed phrases.' },
                { id: 'd', label: 'An upgrade initialized `confirmAt[0x00] = 1`, so every unproven message (whose default mapping value is `0x00`) passed `acceptableRoot(0x00)` automatically.' },
              ]}
              correctId="d"
              explanation="Treating Solidity's default zero value (`bytes32(0)`) as a valid trusted root broke the inclusion check for EVERY arbitrary forged message — turning one bug into a public copy-paste drain."
            />
          ),
          notes: <p>Invariant check: ALWAYS explicitly disallow sentinel/default zero values (<code>require(root != bytes32(0))</code>) and write Foundry invariant tests against upgraded storage states.</p>,
        },
      ],
    },
  ],
};
