import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  BitField,
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

export const powAndBackboneTopic: Topic = {
  id: 'pow-and-backbone',
  number: '4.1',
  title: 'Hashcash PoW, Retargeting & the Nakamoto Backbone Model',
  summary:
    'How Proof-of-Work turns electricity into unforgeable Sybil-resistant voting power, why Poisson block arrivals are memoryless, how Bitcoin retargets difficulty (plus time-warp bugs & ASERT/LWMA), and the Garay–Kiayias–Leonard backbone security properties.',
  status: 'ready',
  sections: [
    {
      id: 'hashcash-pow-poisson',
      number: '4.1.1',
      title: 'Hashcash Proof-of-Work, Nonce Search & Poisson Block Arrivals',
      depth: 'concept',
      summary:
        'Start from zero: why "one IP = one vote" dies instantly under Sybil attacks, how a partial hash-inversion puzzle replaces identity with physical work, and why block times follow an exponential (memoryless) distribution.',
      terms: ['Proof-of-Work (PoW)', 'Target (T)', 'Difficulty (D)', 'Block Header (80 B)', 'Memoryless Poisson Process'],
      slides: [
        {
          id: 'pow-primer',
          title: 'Why PoW Exists: Replacing "1 IP = 1 Vote" With Physical Work',
          subtitle: 'Making block creation expensive to forge — yet trivial to verify in 1 microsecond',
          tag: 'Problem + Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Fragment index={0}>
                <div className="panel-box">
                  <div className="panel-box-title">The Sybil Voting Paradox</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', lineHeight: 1.55 }}>
                    If a blockchain chooses the next block leader by <em>&quot;one account = one vote,&quot;</em> one attacker generates 10 million free accounts in a second and wins every vote! <strong>Proof-of-Work (Hashcash, Back 1997; Nakamoto 2008)</strong> ties voting weight to real-world computation: you must find a <strong>nonce</strong> such that the double-SHA256 hash of your 80-byte block header falls <strong>below a numeric target</strong> <MathFormula tex="T" />:
                  </p>
                  <MathFormula tex="\text{SHA256}\!\bigl(\text{SHA256}(\text{header} \parallel \text{nonce})\bigr) \;<\; T" display />
                </div>
              </Fragment>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem 1rem', fontSize: '0.82rem' }}>
                  <div><strong>Difficulty D:</strong> <MathFormula tex="D = T_{\max} / T" /> — higher difficulty shrinks the valid hash zone, demanding more guesses.</div>
                  <div><strong>Asymmetric Cost:</strong> Finding a winning nonce takes ~<MathFormula tex="10^{23}" /> hashes worldwide; verifying it takes <strong>2 SHA-256 calls</strong>!</div>
                  <div><strong>Progress-Free (Memoryless):</strong> Every hash is an independent coin flip. Being 9 minutes into mining gives you <em>no</em> head start on minute 10.</div>
                  <div><strong>Chain Work (Not Height!):</strong> Nodes follow the valid chain with the <strong>highest cumulative PoW</strong> — never merely the most blocks (an attacker could mine low-difficulty blocks faster!).</div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              The &quot;longest chain&quot; phrasing in the Bitcoin whitepaper actually means <strong>heaviest cumulative work chain</strong> (`nChainWork`). Why must PoW be <em>memoryless</em>? If mining were deterministic (like running a 10-minute progress bar), a pool with 30% hashpower would finish first 100% of the time — crushing smaller miners to 0% revenue! Because independent random hashes follow a <strong>Poisson process</strong>, a miner with 1% hashpower wins exactly ~1% of blocks.
            </p>
          ),
        },
        {
          id: 'pow-header-bitfield',
          title: 'Inside Bitcoin’s 80-Byte Block Header',
          subtitle: 'Every field miners hash ~600+ exahashes per second to find one winning digest',
          tag: 'Byte Layout',
          visual: (
            <BitField
              title="Bitcoin 80-Byte Block Header (Hashed Twice with SHA-256)"
              wordWidthLabel="80 bytes total"
              segments={[
                { id: 'ver', bits: '0..3', name: 'version', value: '4 B', widthWeight: 1, tone: 'default', description: 'Protocol/soft-fork signaling bits (BIP-9) plus AsicBoost version-rolling bits (BIP-320).' },
                { id: 'prev', bits: '4..35', name: 'prevBlockHash', value: '32 B', widthWeight: 3, tone: 'accent', description: 'SHA256d hash pointer committing to the parent block header.' },
                { id: 'merkle', bits: '36..67', name: 'merkleRoot', value: '32 B', widthWeight: 3, tone: 'ok', description: 'Root of the transaction Merkle tree (binds all txs and coinbase extraNonce).' },
                { id: 'time', bits: '68..71', name: 'nTime', value: '4 B', widthWeight: 1, tone: 'warn', description: 'Unix timestamp (validated against median-time-past of last 11 blocks and +2h max drift).' },
                { id: 'bits', bits: '72..75', name: 'nBits', value: '4 B', widthWeight: 1, tone: 'purple', description: 'Compact floating-point encoding of the current difficulty Target T.' },
                { id: 'nonce', bits: '76..79', name: 'nNonce', value: '4 B', widthWeight: 1, tone: 'teal', description: '32-bit counter (4.29B values — exhausted in <1 ms on a modern ASIC, so miners also roll extraNonce inside coinbase!).' },
              ]}
            />
          ),
          notes: (
            <p>
              Look at the 4-byte <code>nNonce</code> field: it only holds <code>2³² ≈ 4.3 billion</code> values. A single modern ASIC computes ~200+ trillion hashes per second — exhausting the entire nonce space 50,000 times per second! So miners roll <code>extraNonce</code> inside the coinbase transaction (updating <code>merkleRoot</code>) and roll permitted bits of <code>version</code> (BIP-320).
            </p>
          ),
        },
        {
          id: 'pow-worked-poisson',
          title: 'Worked Example: Memoryless Wait Times & Small-Target Hash Math',
          subtitle: 'Why waiting 30 minutes for a Bitcoin block is totally normal',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Exponential Inter-Arrival Times (Mean T = 10 min)</div>
                <MathFormula tex="P(\text{gap} > t) = e^{-t / 10\text{ min}}" display />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', marginTop: '0.5rem', fontSize: '0.82rem' }}>
                  <div style={{ border: '1px solid var(--border)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                    <strong>Gap &gt; 10 min:</strong> <span className="mono">e⁻¹ = 36.8%</span><br />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Over 1/3 of blocks take longer than the average!</span>
                  </div>
                  <div style={{ border: '1px solid var(--border)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                    <strong>Gap &gt; 30 min:</strong> <span className="mono">e⁻³ = 4.98%</span><br />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Happens ~7 times every single day.</span>
                  </div>
                  <div style={{ border: '1px solid var(--border)', padding: '0.5rem', borderRadius: 'var(--radius-sm)' }}>
                    <strong>Gap &gt; 60 min:</strong> <span className="mono">e⁻⁶ = 0.25%</span><br />
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Roughly once every 3 days.</span>
                  </div>
                </div>
              </div>
              <Callout kind="invariant" title="Expectation for Target T">
                If a hash spans <MathFormula tex="2^{256}" /> possible integers and the target requires <MathFormula tex="k" /> leading zero bits (<MathFormula tex="T = 2^{256 - k}" />), each hash succeeds with probability <MathFormula tex="p = 2^{-k}" />, so the expected hashes per block is <MathFormula tex="1/p = 2^k" />. At <MathFormula tex="k = 80" />, expect <MathFormula tex="2^{80}" /> hashes.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This memoryless law also explains why a pool can never claim &quot;we are due for a block soon.&quot; If 20 minutes have already passed with no block, the expected remaining wait time is <em>still</em> 10 minutes!
            </p>
          ),
        },
        {
          id: 'pow-check',
          title: 'Checkpoint: Fork Choice Rule in PoW',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Suppose two valid Bitcoin-style chains start from the same genesis block: Chain A has 100 blocks mined at high difficulty, and Chain B has 150 blocks mined at very low difficulty. Which chain does an honest node select?"
              options={[
                { id: 'a', label: 'Chain B, because 150 blocks > 100 blocks.' },
                { id: 'b', label: 'Whichever chain arrived on an inbound peer socket first.' },
                { id: 'c', label: 'Chain A, provided its cumulative proof-of-work (sum of 2²⁵⁶ / (T+1) across headers) exceeds Chain B’s.' },
                { id: 'd', label: 'Nodes reject both and halt permanently.' },
              ]}
              correctId="c"
              explanation="Consensus follows the most-work (heaviest cumulative PoW) chain — never raw block count! Otherwise an attacker could fork back to an older low-difficulty epoch, forge thousands of cheap blocks quickly, and overtake the honest tip."
            />
          ),
          notes: (
            <p>
              Saying &quot;longest chain&quot; is shorthand; in code (Bitcoin Core&apos;s <code>CChainState</code>), fork choice strictly compares <code>nChainWork</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'difficulty-retargeting',
      number: '4.1.2',
      title: 'Difficulty Retargeting, Timestamp Attacks & Smooth Estimators',
      depth: 'mechanism',
      summary:
        'Keep mean block intervals stable as miners join and leave, inspect Bitcoin’s famous 2016-block off-by-one bug and time-warp attack, and compare modern smooth algorithms (ASERT / LWMA).',
      terms: ['Difficulty Retargeting', 'Off-by-One (2015 vs 2016)', 'Time-Warp Attack', 'Median-Time-Past (MTP)', 'ASERT / LWMA'],
      slides: [
        {
          id: 'retarget-math',
          title: 'Bitcoin’s 2016-Block Retarget Formula & Clamp',
          subtitle: 'Adjusting target T every ~2 weeks (clamped to [0.25×, 4×] per epoch)',
          tag: 'Formula + Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Proportional Feedback Controller</div>
                <MathFormula tex="T_{\text{new}} = T_{\text{old}} \cdot \operatorname{clamp}\!\left(\frac{\Delta t_{\text{actual}}}{1{,}209{,}600\text{ s}},\; 0.25,\; 4\right)" display />
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.84rem' }}>
                  Target window = <MathFormula tex="2016 \times 600\text{ s} = 1{,}209{,}600\text{ s}" /> (14 days). If total hashrate <strong>doubles</strong>, miners solve 2016 blocks in <strong>7 days</strong> → <MathFormula tex="T_{\text{new}} = 0.5\,T_{\text{old}}" /> (difficulty doubles!).
                </p>
              </div>
              <div className="lab-grid-2">
                <Callout kind="pitfall" title="Classic Bug: 2015 Intervals &amp; Time-Warp">
                  Bitcoin measures elapsed time from block <code>0</code> to block <code>2015</code> — only <strong>2015 intervals</strong>, not 2016 (~0.05% bias). Worse, a 51% miner can stamp artificially high timestamps on epoch-boundary blocks (up to +2h allowed) while keeping other blocks at Median-Time-Past, making epochs look slow and dropping difficulty toward <strong>minimum</strong>!
                </Callout>
                <Callout kind="research" title="Modern Fixes: ASERT &amp; LWMA">
                  Bitcoin Cash, Monero, and Kaspa compute difficulty <strong>every single block</strong> using exponentially weighted moving averages (<strong>LWMA</strong>) or absolute schedule exponential decay (<strong>ASERT</strong>: <MathFormula tex="T = T_0 \cdot 2^{(t - t_0 - h \cdot T_{\text{target}})/\tau}" />), neutralizing sudden hashpower swings and time-warp manipulation.
                </Callout>
              </div>
            </div>
          ),
          notes: (
            <p>
              The <code>[0.25×, 4×]</code> clamp protects against extreme timestamp manipulation in a single epoch, but smooth per-block controllers like <strong>ASERT</strong> react within minutes if 40% of miners suddenly unplug — avoiding Bitcoin&apos;s multi-week slow-block stall.
            </p>
          ),
        },
        {
          id: 'retarget-check',
          title: 'Checkpoint: Direction of Target vs. Difficulty',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="During one Bitcoin difficulty epoch, 2016 blocks are mined in 10.5 days instead of the expected 14 days (ratio = 0.75). How do Target T and Difficulty D change?"
              options={[
                { id: 'a', label: 'Target T shrinks to 0.75 × T_old, so Difficulty D rises by 1 / 0.75 = 1.333× (+33.3%).' },
                { id: 'b', label: 'Target T grows to 1.33 × T_old, making blocks easier.' },
                { id: 'c', label: 'Difficulty drops by 25%.' },
                { id: 'd', label: 'Neither changes unless the ratio exceeds 4×.' },
              ]}
              correctId="a"
              explanation="Blocks arrived too fast (more hashpower joined), so mining must become harder. Shrinking Target T to 0.75× narrows the valid hash range, increasing Difficulty D = T_max / T by +33.3%."
            />
          ),
          notes: (
            <p>
              Always remember: <strong>smaller Target = harder puzzle = higher Difficulty</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'gkl-backbone-model',
      number: '4.1.3',
      title: 'Garay–Kiayias–Leonard Backbone Model: Prefix, Quality & Growth',
      depth: 'internals',
      summary:
        'The formal mathematical theorem proving when Nakamoto consensus works: Common Prefix, Chain Quality, Chain Growth, and the exact honest-majority advantage condition under network delay Δ.',
      terms: ['Backbone Protocol (GKL)', 'Common Prefix (CP)', 'Chain Quality (CQ)', 'Chain Growth (CG)', 'Synchronous Delay (Δ)'],
      slides: [
        {
          id: 'gkl-properties',
          title: 'The Three Formal Invariants of Nakamoto Consensus (GKL 2015)',
          subtitle: 'Proving safety and liveness mathematically instead of by hand-waving',
          tag: 'Formal Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Common Prefix (Safety)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Prune the last <MathFormula tex="k" /> blocks from any two honest nodes&apos; chains: the remaining prefixes are <strong>identical</strong> (except with probability <MathFormula tex="e^{-\Omega(k)}" />). Guarantees no deep reorgs!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>2. Chain Quality (Fairness)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    In any window of <MathFormula tex="l" /> consecutive blocks on an honest chain, at least fraction <MathFormula tex="\mu" /> were mined by <strong>honest</strong> miners — stopping censorship &amp; reward theft.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>3. Chain Growth (Liveness)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    After <MathFormula tex="s" /> rounds, an honest chain grows by at least <MathFormula tex="\tau \cdot s" /> new blocks. Ensures new valid transactions confirm steadily even under attack!
                  </p>
                </div>
              </div>
              <Derivation
                title="Honest-Majority Condition Under Network Delay Δ (Pass–Seeman–Shelat 2017)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define mining rates & delay',
                    tex: '\\alpha = \\text{honest block rate},\\quad \\beta = \\text{adversary block rate},\\quad \\Delta = \\text{max msg delay}',
                    note: 'In each Δ-second window, honest nodes might waste work on simultaneous competing blocks ("uniquely successful rounds").',
                  },
                  {
                    label: 'Discount honest effective rate by forks during Δ',
                    tex: '\\alpha_{\\text{eff}} \\approx \\alpha \\cdot e^{-\\alpha \\Delta} \\approx \\alpha(1 - \\alpha\\Delta)',
                    note: 'Because e^(−αΔ) is the probability NO second honest block arrives during propagation delay Δ!',
                  },
                  {
                    label: 'Security condition (strictly beat the adversary)',
                    tex: '\\alpha(1 - \\alpha\\Delta) > \\beta \\iff \\text{if } \\alpha\\Delta \\ll 1,\\; \\beta < \\tfrac{1}{2}(\\alpha + \\beta)',
                    note: 'Crucial result: if propagation delay Δ explodes so αΔ is large (e.g., 1-second blocks with 5-second delay), honest majority 51% is NO LONGER ENOUGH to guarantee security!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Garay, Kiayias, and Leonard (Eurocrypt 2015) and Pass–Seeman–Shelat (Eurocrypt 2017) gave Nakamoto consensus its first rigorous proofs. All three properties — <strong>Common Prefix, Chain Quality, Chain Growth</strong> — work together: Chain Growth ensures transactions enter; Chain Quality ensures honest blocks enter; Common Prefix ensures they stay permanently!
            </p>
          ),
        },
        {
          id: 'gkl-check',
          title: 'Checkpoint: GKL Backbone Security Properties',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which GKL backbone property is DIRECTLY violated if a selfish mining cartel forces out honest blocks so that a 30% pool captures 45% of consecutive blocks on the canonical chain?"
              options={[
                { id: 'a', label: 'Chain Growth only — blocks stop arriving.' },
                { id: 'b', label: 'Chain Quality (CQ) — the fraction of honest blocks in a window drops below the honest miner’s share.' },
                { id: 'c', label: 'Hash preimage resistance.' },
                { id: 'd', label: 'Kademlia XOR symmetry.' },
              ]}
              correctId="b"
              explanation="Chain Quality measures the minimum fraction μ of blocks in an honest chain contributed by honest miners. Selfish mining degrades Chain Quality (in fact, GKL proved honest Chain Quality can fall to 1 − q/(1−q) even without breaking Common Prefix!)."
            />
          ),
          notes: (
            <p>
              Next section (4.2) derives the exact Markov chains for both double-spending and Eyal–Sirer selfish mining!
            </p>
          ),
        },
      ],
    },
  ],
};
