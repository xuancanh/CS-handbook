import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, StateTrace } from '@/primitives';

function ZkRollupSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="ZK-Rollup architecture: L2 batch executed off-chain, prover generates succinct SNARK/STARK validity proof, L1 verifies proof in constant time"
    >
      <rect x="20" y="30" width="180" height="160" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="110" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">L2 Sequencer</text>
      <text x="110" y="84" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Runs 1,000+ L2 txs</text>
      <text x="110" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Old root: R₀</text>
      <text x="110" y="126" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">New root: R₁</text>
      <text x="110" y="152" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Computes state diffs</text>

      <rect x="260" y="30" width="220" height="160" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="370" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">Off-Chain Prover (GPU)</text>
      <text x="370" y="86" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Executes witness inside</text>
      <text x="370" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">zkEVM / RISC-V zkVM</text>
      <rect x="290" y="124" width="160" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="370" y="143" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Proof π (~256 bytes)</text>
      <text x="370" y="159" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">proves R₀ + batch → R₁</text>

      <rect x="540" y="30" width="240" height="160" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="660" y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Ethereum L1 Verifier</text>
      <text x="660" y="86" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Checks π in ~250k gas</text>
      <text x="660" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">(O(1) verify time!)</text>
      <text x="660" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Instant Finality on L1!</text>
      <text x="660" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">No 7-day challenge wait</text>

      <line x1="200" y1="110" x2="260" y2="110" stroke="var(--accent)" strokeWidth="2" />
      <line x1="480" y1="110" x2="540" y2="110" stroke="var(--purple)" strokeWidth="2" />
    </svg>
  );
}

export const zkRollupsAndZkVmsTopic: Topic = {
  id: 'zk-rollups-and-zkvms',
  number: '7.2',
  title: 'ZK-Rollups, zkEVMs & RISC-V zkVMs (SP1 / RISC Zero)',
  summary:
    'Cryptographic validity proofs that replace 7-day dispute windows with instant mathematical verification, state-diff compression, zkEVM types 1–4, and modern recursive zkVMs.',
  status: 'ready',
  sections: [
    {
      id: 'zk-rollups-validity',
      number: '7.2.1',
      title: 'ZK-Rollups and Validity Proofs',
      depth: 'concept',
      summary:
        'Instead of waiting to see if anyone cries foul, submit a tiny cryptographic certificate proving the batch executed validly.',
      terms: ['ZK-Rollup', 'Validity Proof', 'SNARK', 'STARK', 'State Diff', 'Soundness'],
      slides: [
        {
          id: 'zk-primer',
          title: 'Validity Proofs: Math Instead of Optimism',
          subtitle: 'If a sequencer cheats inside a ZK-Rollup, it is mathematically impossible to generate a passing proof π.',
          tag: 'Primer',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Core ZK-Rollup Vocabulary</div>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Prover</strong></span><span>Heavy GPU cluster generating proof π off-chain</span></div>
                  <div className="kv-row"><span><strong>Verifier</strong></span><span>Tiny L1 contract checking π in ~200k–400k gas</span></div>
                  <div className="kv-row"><span><strong>SNARK</strong></span><span>Tiny proof (~256B), fast L1 verify (needs trusted setup)</span></div>
                  <div className="kv-row"><span><strong>STARK</strong></span><span>Larger proof, transparent (no setup), fast proving</span></div>
                </div>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">Why State-Diff Compression Saves Extra Blob Space</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  An Optimistic Rollup must post <strong>every raw transaction</strong> so watchers can replay
                  it. A ZK-Rollup already proved execution — so it only needs to post <strong>final net state
                  diffs</strong> (e.g. 500 trades touching the same ETH/USDC pool collapse into <em>1 single
                  net reserve update</em>!).
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note that &ldquo;zero-knowledge&rdquo; in ZK-Rollups usually refers to <strong>succinctness /
              validity</strong> rather than user privacy — all balances and state diffs posted to L1 remain
              public so anyone can reconstruct the chain if the operator disappears.
            </p>
          ),
        },
        {
          id: 'zk-diagram',
          title: 'ZK-Rollup Pipeline: Expensive Prove, Tiny Verify',
          subtitle: 'The core asymmetry: proving takes seconds–minutes on GPUs; verifying takes milliseconds on L1.',
          tag: 'Diagram',
          visual: <ZkRollupSvg />,
          notes: (
            <p>
              Because the L1 contract rejects any state root transition without a valid proof <code>π</code>,
              L2→L1 withdrawals finalize as soon as the L1 block containing the proof is finalized (~12–15 minutes
              on Ethereum) — eliminating the 7-day liquidity lockup of optimistic rollups.
            </p>
          ),
        },
        {
          id: 'zk-q4',
          title: 'Check: State Diffs vs. Full Transaction Calldata',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why can a ZK-Rollup post ONLY net state diffs to L1 (compressing 500 swaps on one pool into a single reserve update), whereas an Optimistic Rollup must post every individual signed transaction?"
              options={[
                { id: 'a', label: 'Optimistic Rollups run inside Move VM which cannot compress integers.' },
                { id: 'b', label: 'ZK-Rollups delete user balances after every block.' },
                { id: 'c', label: 'In a ZK-Rollup, the validity proof already guarantees signatures and execution were valid; watchers only need the resulting state diffs to reconstruct current state.' },
                { id: 'd', label: 'EIP-4844 blobs forbid storing ECDSA signatures.' },
              ]}
              correctId="c"
              explanation="Watchers in an Optimistic Rollup must replay every tx from scratch to verify signatures and state transitions. A ZK-Rollup proves validity upfront, so L1 DA only needs enough data to reconstruct the latest state tree."
            />
          ),
          notes: <p>However, posting full tx inputs is still useful for fast indexer UX and easier auditability — some ZK-Rollups offer a configurable choice.</p>,
        },
      ],
    },
    {
      id: 'zkevms-vs-zkvms',
      number: '7.2.2',
      title: 'zkEVMs (Types 1–4) vs. RISC-V zkVMs (SP1 & RISC Zero)',
      depth: 'sota',
      summary:
        'Vitalik’s zkEVM equivalence spectrum versus the 2024–2026 breakout architecture: writing ordinary Rust execution clients compiled to RISC-V and proven via recursive STARK-to-SNARK pipelines.',
      terms: ['zkEVM', 'Type 1–4', 'zkVM', 'SP1', 'RISC Zero', 'STARK-to-SNARK Wrapping'],
      slides: [
        {
          id: 'zkvm-pipeline',
          title: 'How Modern zkVMs (SP1 / RISC Zero) Prove Arbitrary Rust Code',
          subtitle: 'Instead of hand-crafting brittle custom EVM circuits for years, prove a standard RISC-V CPU executing Reth!',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Recursive STARK → Groth16 Pipeline (SP1 / RISC Zero Style)"
              columns={['Stage', 'Artifact', 'Why It Exists']}
              steps={[
                { label: '1. Compile', summary: 'Compile standard Rust execution client (e.g. Reth STF) to RISC-V ELF.', status: 'normal', state: { code: 'Reth / Alloy Rust', target: 'rv32im / rv64im ELF', advantage: 'Full ecosystem reuse & rapid hard-fork updates' } },
                { label: '2. Shard', summary: 'Split long execution trace into fixed-size CPU cycle shards.', status: 'normal', state: { shards: 'e.g. 64 parallel chunks', prover: 'Distributed GPU workers', time: 'Sub-minute wall clock via parallelism' } },
                { label: '3. STARK', summary: 'Prove each shard with fast transparent Plonky3 / STARK prover & recurse.', status: 'ok', state: { proof: 'Recursive STARK (~1–2 MB)', setup: 'None (transparent)', speed: 'Fast on CPUs/GPUs, too big for direct L1 gas' } },
                { label: '4. Wrap', summary: 'Wrap final STARK verifier inside a tiny BN254 Groth16 SNARK for L1.', status: 'ok', state: { proof: 'Groth16 proof (~256 bytes)', l1Gas: '~250,000 gas', finality: 'Constant-size check on Ethereum!' } },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Historically, teams spent years writing hand-tuned arithmetic circuits for every EVM opcode
                (creating Vitalik&apos;s Type 1–4 spectrum trading Ethereum equivalence against prover speed).
              </p>
              <p>
                In 2024–2026, general-purpose <strong>RISC-V zkVMs</strong> (<strong>SP1</strong>,
                <strong> RISC Zero</strong>, Jolt) flipped the script: write ordinary audited Rust, add
                accelerated <em>precompiles</em> for Keccak/SHA-256/secp256k1/BN254, prove shards in parallel
                with STARKs, and wrap into one tiny Groth16 proof for L1.
              </p>
            </>
          ),
        },
        {
          id: 'zkevm-tradeoffs',
          title: 'Trade-Offs & Staff Production Triage',
          subtitle: 'Proving bugs are catastrophic — an under-constrained circuit allows minting infinite tokens.',
          tag: 'Production',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <MetricChart
                  title="Illustrative Proving vs. Compatibility Profile"
                  defaultScale="linear"
                  items={[
                    { label: 'Custom Type-2/4 zkEVM', sublabel: 'Optimized circuits, minor opcode divergences', value: 85, displayValue: 'Fast prove / Mod compat', tone: 'teal' },
                    { label: 'Type-1 zkEVM (Custom)', sublabel: 'Exact Keccak/MPT, complex circuits', value: 55, displayValue: 'Slow prove / Exact compat', tone: 'warn' },
                    { label: 'RISC-V zkVM + Precompiles', sublabel: 'Rust Reth ELF + STARK→SNARK', value: 78, displayValue: 'Fast iter / Exact compat', tone: 'purple' },
                  ]}
                />
              </Fragment>
              <Callout kind="pitfall" title="Under-Constrained Circuits (Soundness Bug)">
                If a circuit author forgets a single polynomial constraint (e.g., forgetting to range-check a
                16-bit limb), a malicious prover can satisfy the verifier with a <strong>forged proof</strong> and
                drain the entire bridge. Always pair ZK proofs with multi-prover stacks (e.g. 2-of-3 across
                two independent zkVMs + optimistic/TEE fallback) and formal circuit audits!
              </Callout>
            </div>
          ),
          fragments: 1,
          notes: (
            <p>
              Defense in depth matters: just as Ethereum runs multiple independent consensus clients
              (Lighthouse, Prysm, Teku), high-TVL rollups are moving toward <strong>multi-proof systems</strong>
              so a bug in a single prover cannot drain funds.
            </p>
          ),
        },
        {
          id: 'zk-q5',
          title: 'Check: Why zkVMs Wrap STARKs Inside Groth16 SNARKs',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why do SP1 and RISC Zero generate a fast STARK proof first and then wrap that proof inside a Groth16 SNARK before submitting it to Ethereum L1?"
              options={[
                { id: 'a', label: 'STARKs cannot verify elliptic-curve signatures.' },
                { id: 'b', label: 'Ethereum L1 only permits STARKs inside blob transactions.' },
                { id: 'c', label: 'Groth16 removes the need to post state diffs to L1.' },
                { id: 'd', label: 'Groth16 is slower to prove directly on big traces, so proving in STARK shards gives fast parallel proving, while wrapping yields a tiny ~256-byte proof cheap to verify on L1.' },
              ]}
              correctId="d"
              explanation="Combining STARKs (fast recursive parallel proving, no setup for inner trace) with a final Groth16 wrapper (~256B, ~250k gas on Ethereum BN254 precompiles) captures the best of both worlds."
            />
          ),
          notes: <p>Long term, post-quantum L1 precompiles or Circle STARK verification gas cuts may remove the BN254 Groth16 wrapper entirely.</p>,
        },
      ],
    },
  ],
};
