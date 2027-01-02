import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
} from '@/primitives';

function CasperSlashingSvg() {
  return (
    <svg
      viewBox="0 0 780 195"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Two Casper FFG slashing conditions: Double Vote targeting two checkpoints at the same height, and Surround Vote where one attestation spans strictly inside another"
    >
      {/* Condition 1: Double Vote */}
      <rect x="20" y="18" width="355" height="156" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="197" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">Rule 1: No Double Vote  (h(t₁) = h(t₂))</text>
      <circle cx="80" cy="108" r="18" fill="var(--bg-elevated)" stroke="var(--text-secondary)" strokeWidth="1.6" />
      <text x="80" y="112" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fontWeight="700">s</text>

      <circle cx="290" cy="76" r="18" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="290" y="80" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">t₁</text>
      <circle cx="290" cy="134" r="18" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="290" y="138" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--danger)">t₂</text>

      <line x1="98" y1="103" x2="270" y2="79" stroke="var(--danger)" strokeWidth="2" />
      <line x1="98" y1="113" x2="270" y2="131" stroke="var(--danger)" strokeWidth="2" />
      <text x="197" y="160" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Two distinct targets at the same epoch height → SLASHED</text>

      {/* Condition 2: Surround Vote */}
      <rect x="405" y="18" width="355" height="156" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="582" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">Rule 2: No Surround Vote  (h(s₁) &lt; h(s₂) &lt; h(t₂) &lt; h(t₁))</text>

      <line x1="450" y1="112" x2="715" y2="112" stroke="var(--border-strong)" strokeWidth="1.5" />
      <circle cx="470" cy="112" r="15" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="470" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">s₁</text>
      <circle cx="535" cy="112" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="535" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">s₂</text>
      <circle cx="625" cy="112" r="15" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="625" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">t₂</text>
      <circle cx="695" cy="112" r="15" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="695" y="116" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">t₁</text>

      <path d="M 470 97 Q 582 44 695 97" fill="none" stroke="var(--warn)" strokeWidth="2.2" />
      <path d="M 535 97 Q 580 68 625 97" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="582" y="160" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Outer vote (s₁ → t₁) strictly surrounds inner vote (s₂ → t₂) → SLASHED</text>
    </svg>
  );
}

export const posFoundationsAndGasperTopic: Topic = {
  id: 'pos-foundations-and-gasper',
  number: '5.1',
  title: 'PoS Fundamentals, Casper FFG & Ethereum Gasper',
  summary:
    'Why replacing electricity with virtual stake introduces Nothing-at-Stake and Long-Range attacks, how Weak Subjectivity solves them, how Casper FFG achieves accountable finality, and how Gasper combines LMD-GHOST with Casper FFG.',
  status: 'ready',
  sections: [
    {
      id: 'pos-nas-weak-subjectivity',
      number: '5.1.1',
      title: 'From PoW to PoS: Nothing-at-Stake, Long-Range Attacks & Weak Subjectivity',
      depth: 'concept',
      summary:
        'Start from first principles: signing two competing blocks costs virtually zero electricity — learn how bonding, slashing, and weak subjectivity checkpoints make PoS secure.',
      terms: ['Proof-of-Stake (PoS)', 'Nothing-at-Stake', 'Long-Range Attack', 'Weak Subjectivity', 'Unbonding Period'],
      slides: [
        {
          id: 'pos-primer',
          title: 'Two Fundamental Problems Created When Signing Replaces Hashing',
          subtitle: 'In PoW you can only point your ASIC at one fork; in PoS you can sign BOTH forks for free',
          tag: 'Problem + Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div className="lab-grid-2">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>1. Nothing-at-Stake Problem</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                      If a fork appears, a PoW miner must split physical electricity between Fork A and Fork B. A naive PoS validator can sign <strong>both</strong> Fork A and Fork B simultaneously for zero CPU cost — collecting rewards regardless of who wins, so forks never converge!
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>2. Long-Range (Costless Simulation) Attack</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                      Attackers buy <strong>old private keys</strong> from validators who already withdrew their stake 2 years ago! With zero stake left to slash, they rewrite history from Genesis up to today in minutes, handing a brand-new syncing node a totally valid-looking fake chain!
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="invariant" title="How Modern PoS Solves Both Problems">
                  <strong>Slashing (beats Nothing-at-Stake):</strong> Validators lock refundable collateral (e.g., 32 ETH) with an <strong>unbonding delay</strong> (days–weeks); signing two conflicting blocks/checkpoints burns their stake cryptographically! <strong>Weak Subjectivity (beats Long-Range):</strong> A brand-new node joining after months offline downloads one recent trusted checkpoint hash (within the unbonding window) from social/peer consensus so old withdrawn keys cannot rewrite it.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Unlike PoW (where an offline node can objectively pick the heaviest energy chain from Genesis alone), PoS relies on <strong>Weak Subjectivity</strong>: while online nodes never need external trust once synced, a cold node booting after the validator exit period must obtain a recent finalized checkpoint hash from a trusted source (block explorer, friend, client release). In practice, that&apos;s no stronger an assumption than downloading the Genesis hash inside your client binary!
            </p>
          ),
        },
        {
          id: 'pos-pow-vs-pos',
          title: 'PoW vs. PoS Security Economics Side-by-Side',
          subtitle: 'Energy cost outside the protocol vs. slashing penalties inside the protocol',
          tag: 'Comparison',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Fundamental Structural Differences</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '0.45rem' }}>Property</th>
                    <th style={{ padding: '0.45rem' }}>Proof-of-Work (Bitcoin)</th>
                    <th style={{ padding: '0.45rem' }}>Proof-of-Stake (Ethereum / Cosmos)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Penalty for 51% attack</td>
                    <td style={{ padding: '0.45rem' }}>Hardware survives (can attack again!)</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)' }}>Attackers&apos; bonded stake is <strong>destroyed in-protocol</strong></td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Finality type</td>
                    <td style={{ padding: '0.45rem' }}>Probabilistic (exponential decay)</td>
                    <td style={{ padding: '0.45rem', color: 'var(--accent)' }}><strong>Economic / Deterministic</strong> (≥ 1/3 slashable)</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>New node sync from Genesis</td>
                    <td style={{ padding: '0.45rem' }}>Objective (most cumulative work)</td>
                    <td style={{ padding: '0.45rem' }}>Weakly subjective (needs recent checkpoint)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.45rem', fontWeight: 700 }}>Annual energy footprint</td>
                    <td style={{ padding: '0.45rem', color: 'var(--warn)' }}>~100+ TWh/yr (country-scale)</td>
                    <td style={{ padding: '0.45rem', color: 'var(--ok)' }}>~99.95% lower (standard servers)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Look at row 1 — Vitalik Buterin&apos;s famous &quot;recoverability&quot; insight: if a rogue actor somehow executes a 51% attack on a PoS chain, the community can hard-fork out (or in-protocol slash) their stake, forcing them to buy a fresh 1/3+ of the token supply to try again. In PoW, the attacker still owns the exact same warehouse of ASICs afterward.
            </p>
          ),
        },
        {
          id: 'pos-check',
          title: 'Checkpoint: Long-Range Attacks & Weak Subjectivity',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why can a brand-new Proof-of-Stake node syncing from Genesis NOT always reject a fake alternative chain built using old private keys from validators who withdrew their stake two years ago?"
              options={[
                { id: 'a', label: 'Because ECDSA and BLS signatures cannot verify dates older than 30 days.' },
                { id: 'b', label: 'Because once those validators withdrew their stake, forging historical signatures costs zero money and carries zero slashable risk — requiring a recent weak-subjectivity checkpoint.' },
                { id: 'c', label: 'Because PoS blocks do not contain hash pointers.' },
                { id: 'd', label: 'Because Bitcoin miners rewrite PoS Genesis blocks automatically.' },
              ]}
              correctId="b"
              explanation="Withdrawn validators have nothing left at stake to slash, so an attacker who acquires old keys can costlessly simulate an alternate history from Genesis. Weak subjectivity checks anchor syncing nodes to a recent finalized checkpoint within the unbonding window."
            />
          ),
          notes: (
            <p>
              This is the single biggest conceptual difference between PoW and PoS security models — know it cold for distributed systems interviews!
            </p>
          ),
        },
      ],
    },
    {
      id: 'casper-ffg',
      number: '5.1.2',
      title: 'Casper FFG: Supermajority Links, Accountable Safety & Slashing Rules',
      depth: 'mechanism',
      summary:
        'How a BFT finality gadget layers deterministic checkpoints onto any block tree using two simple slashing conditions and proves mathematically that two conflicting finalized blocks burn ≥ 1/3 of all stake.',
      terms: ['Casper FFG', 'Supermajority Link', 'Justified Checkpoint', 'Finalized Checkpoint', 'Accountable Safety'],
      slides: [
        {
          id: 'casper-slashing-svg',
          title: 'The Two Casper FFG Slashing Conditions',
          subtitle: 'Just two lines of math catch every possible finality equivocation',
          tag: 'Visual + Primer',
          visual: <CasperSlashingSvg />,
          notes: (
            <p>
              In <strong>Casper the Friendly Finality Gadget (FFG)</strong>, validators vote on checkpoint links <code>s → t</code> (from a <em>source</em> epoch checkpoint <code>s</code> to a <em>target</em> epoch checkpoint <code>t</code>). A checkpoint becomes <strong>Justified</strong> once ≥ <strong>2/3</strong> of total stake signs a supermajority link into it from an already justified source. A justified checkpoint <code>c</code> becomes <strong>Finalized</strong> once its direct child epoch <code>c+1</code> is also justified! Every validator runs a local slashing DB checking two rules: never sign two different targets at the same epoch (<strong>Double Vote</strong>), and never sign an outer link wrapping around one of your own inner links (<strong>Surround Vote</strong>).
            </p>
          ),
        },
        {
          id: 'casper-safety-proof',
          title: 'Deriving Accountable Safety (≥ 1/3 Stake Guaranteed Slashable)',
          subtitle: 'Pigeonhole intersection theorem applied to conflicting finalized checkpoints',
          tag: 'Derivation',
          visual: (
            <Derivation
              title="Why Finalizing Two Conflicting Checkpoints Burns ≥ 1/3 of Total Stake"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Suppose conflicting checkpoints a and b are BOTH finalized',
                  tex: 'h(a) \\neq h(b) \\quad (\\text{or } h(a) = h(b),\\; a \\neq b)',
                  note: 'Without loss of generality, let h(a) < h(b). Because a is finalized, a → a+1 is a supermajority link (≥ 2/3 stake).',
                },
                {
                  label: 'Case 1: Same height conflict (double vote)',
                  tex: '|V_1| \\ge \\frac{2}{3}N,\\; |V_2| \\ge \\frac{2}{3}N \\implies |V_1 \\cap V_2| \\ge \\frac{2}{3}N + \\frac{2}{3}N - N = \\frac{1}{3}N',
                  note: 'Every validator in the intersection V₁ ∩ V₂ broke Slashing Rule 1 (Double Vote)!',
                },
                {
                  label: 'Case 2: Different heights (surround vote)',
                  tex: '\\text{Chain of links to } b \\text{ must cross } h(a),\\; h(a)+1 \\implies \\exists\\; (s_1 \\to t_1) \\text{ surrounding } (a \\to a+1)',
                  note: 'Again, the ≥ 2/3 set voting (a → a+1) and the ≥ 2/3 set voting (s₁ → t₁) intersect on at least 1/3 of ALL validators — who ALL broke Rule 2 (Surround Vote)!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              That pigeonhole intersection proof (<code>2/3 + 2/3 − 1 = 1/3</code>) is the beating heart of BFT consensus and Casper FFG. Notice the difference from classical BFT: Casper assumes nothing about how honest attackers behave — it guarantees <strong>Accountable Safety</strong>: <em>if</em> safety ever fails, mathematical evidence exists on-chain to identify and slash at least 1/3 of total stake!
            </p>
          ),
        },
        {
          id: 'casper-check',
          title: 'Checkpoint: Casper FFG Surround Votes',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A validator signs an attestation linking source epoch 10 → target epoch 14. Later it signs another attestation linking source epoch 11 → target epoch 13. Which rule did it violate?"
              options={[
                { id: 'a', label: 'Rule 1: Double Vote (same target epoch).' },
                { id: 'b', label: 'Neither — both votes are completely legal.' },
                { id: 'c', label: 'Nothing-at-Stake timeout.' },
                { id: 'd', label: 'Rule 2: Surround Vote, because 10 < 11 < 13 < 14 (the first vote strictly wraps the second).' },
              ]}
              correctId="d"
              explanation="Checking the exact inequality h(s₁) < h(s₂) < h(t₂) < h(t₁): 10 < 11 < 13 < 14 holds! Both attestations together form self-contained cryptographic slash proof submitted by any whistleblower for a reward."
            />
          ),
          notes: (
            <p>
              That&apos;s why every production validator client persists an EIP-3076 slashing-protection SQLite DB across restarts and migrations!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ethereum-gasper',
      number: '5.1.3',
      title: 'Ethereum Gasper: LMD-GHOST + Casper FFG, Propose-Boost & Reorg Attacks',
      depth: 'internals',
      summary:
        'How Ethereum combines a live block-by-block fork choice (LMD-GHOST) with a finality gadget (Casper FFG) to get both liveness during partitions and deterministic finality — plus real balancing/ex-ante reorg fixes.',
      terms: ['Gasper', 'LMD-GHOST', 'Slot (12 s) / Epoch (32 slots)', 'Proposer Boost (40%)', 'Ex-Ante Reorg'],
      slides: [
        {
          id: 'gasper-architecture',
          title: 'Hybrid Design: LMD-GHOST (Available) + Casper FFG (Finalized)',
          subtitle: 'Balancing the CAP theorem: stay live during 50/50 partitions AND finalize when healthy',
          tag: 'Architecture',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>LMD-GHOST (Fork Choice — Every 12s Slot)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    <strong>Latest Message Driven GHOST:</strong> Walk down from the latest justified checkpoint; at each fork, pick the subtree carrying the highest sum of <em>each validator&apos;s most recent attestation</em>. Never halts even if &gt;1/3 of validators go offline!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Casper FFG (Finality — Every 32 Slots / 6.4m)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    Freezes epoch checkpoints once ≥ 2/3 stake attests to two consecutive epochs (<strong>~12.8 minutes</strong> to finalization). Once finalized, a checkpoint is <em>never</em> reverted unless ≥ 1/3 of all ETH is slashed!
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Real Attack &amp; Fix: Balancing / Ex-Ante Reorgs &amp; Proposer Boost">
                In early Gasper, a malicious proposer could withhold their block and selectively release attestations to split honest validators 50/50 (a <strong>balancing attack</strong>) or hijack the previous slot&apos;s honest block (<strong>ex-ante reorg</strong>). Ethereum fixed this with <strong>Proposer Boost</strong>: a timely block arriving within the first <strong>4 seconds</strong> of its 12s slot gets a temporary <strong>+40% committee weight bonus</strong> during that slot — forcing honest nodes onto one decisive winner!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Think of Gasper as two engines running on the same attestations: <strong>LMD-GHOST</strong> acts like a dynamic, always-live Nakamoto chain that keeps ticking every 12 seconds even if half the internet disconnects; <strong>Casper FFG</strong> acts like a BFT concrete stamp locking the prefix permanently once 2/3+ agrees. (In 2024–2026 research, Ethereum also developed <em>Goldfish</em> and <em>RLMD-GHOST</em> to eliminate balancing attacks cleanly by construction.)
            </p>
          ),
        },
        {
          id: 'gasper-check',
          title: 'Checkpoint: Why Gasper Uses Proposer Boost',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="How does Ethereum’s Proposer Boost (a temporary 40% weight bonus for blocks arriving within the first 4 seconds of a slot) defend against ex-ante reorg attacks?"
              options={[
                { id: 'a', label: 'It doubles the block reward ETH paid to late proposers.' },
                { id: 'b', label: 'It stops Casper FFG from finalizing checkpoints during healthy epochs.' },
                { id: 'c', label: 'It disables BLS signature verification for committee members.' },
                { id: 'd', label: 'It forces honest attesters to prefer a timely newly proposed block over a small batch of withheld adversarial attestations attempting to reorg it.' },
              ]}
              correctId="d"
              explanation="With Proposer Boost, a timely block wins an immediate 40%-of-committee weight head start for that slot. An attacker must now control far more stake (not just a small split of equivocating attestations) to knock a timely honest block off the LMD-GHOST tip."
            />
          ),
          notes: (
            <p>
              Timing assumptions matter deeply in PoS fork choice — which is also why proposer timing games (delaying block publication slightly to capture extra MEV) remain an active engineering battleground.
            </p>
          ),
        },
      ],
    },
  ],
};
