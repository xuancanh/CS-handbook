import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function ParallelVsSequentialScalingSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between Parallel Test-Time Compute Scaling via Best-of-N sampling and Majority Voting versus Sequential Test-Time Scaling via Long Chain-of-Thought RL self-verification"
    >
      <defs>
        <marker id="ttcArrowBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ttcArrowOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Parallel Scaling (Width) */}
      <rect x="12" y="10" width="388" height="198" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        1. Parallel Scaling (Search Width — Best-of-N)
      </text>
      <text x="206" y="46" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        N independent trajectories · High GPU throughput · Low wall latency
      </text>

      {/* Prompt node */}
      <rect x="26" y="96" width="60" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="56" y="120" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Prompt x
      </text>

      {/* 3 parallel traces */}
      <line x1="86" y1="106" x2="128" y2="75" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ttcArrowBlue)" />
      <line x1="86" y1="116" x2="128" y2="116" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ttcArrowBlue)" />
      <line x1="86" y1="126" x2="128" y2="157" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#ttcArrowBlue)" />

      <rect x="132" y="58" width="128" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="196" y="73" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Trace y₁ → ans = 42</text>
      <text x="196" y="85" textAnchor="middle" fontSize="7.4" fill="var(--ok)">PRM score: 0.94</text>

      <rect x="132" y="100" width="128" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="196" y="115" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Trace y₂ → ans = 17</text>
      <text x="196" y="127" textAnchor="middle" fontSize="7.4" fill="var(--danger)">PRM score: 0.21</text>

      <rect x="132" y="142" width="128" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="196" y="157" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">Trace yₙ → ans = 42</text>
      <text x="196" y="169" textAnchor="middle" fontSize="7.4" fill="var(--ok)">PRM score: 0.89</text>

      {/* Aggregator */}
      <line x1="260" y1="74" x2="294" y2="108" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ttcArrowBlue)" />
      <line x1="260" y1="116" x2="294" y2="116" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ttcArrowBlue)" />
      <line x1="260" y1="158" x2="294" y2="124" stroke="var(--accent)" strokeWidth="1.4" markerEnd="url(#ttcArrowBlue)" />

      <rect x="298" y="88" width="88" height="58" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="342" y="106" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">Majority Vote</text>
      <text x="342" y="119" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">or PRM / Verifier</text>
      <text x="342" y="135" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Pick: 42</text>

      <text x="206" y="196" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Shares prompt KV prefix; bounded if model never hits right path in 1 shot.
      </text>

      {/* Right: Sequential Scaling (Depth) */}
      <rect x="420" y="10" width="388" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        2. Sequential Scaling (Search Depth — Long-CoT RL)
      </text>
      <text x="614" y="46" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Single deep &lt;think&gt; trace (4K–64K tok) · Self-corrects mid-stream!
      </text>

      {/* Step Chain */}
      <rect x="434" y="64" width="104" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="486" y="82" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">Draft Attempt 1</text>
      <text x="486" y="96" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Try substitution...</text>

      <line x1="538" y1="86" x2="560" y2="86" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ttcArrowOk)" />

      <rect x="564" y="64" width="110" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="619" y="82" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--warn)">&quot;Wait — check!&quot;</text>
      <text x="619" y="96" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Edge case x=0 fails</text>

      <line x1="674" y1="86" x2="696" y2="86" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ttcArrowOk)" />

      <rect x="700" y="64" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="748" y="82" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Backtrack</text>
      <text x="748" y="96" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Try factor path</text>

      {/* Loop down to verified final answer */}
      <path d="M 748 108 L 748 130 L 520 130 L 520 144" fill="none" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#ttcArrowOk)" />

      <rect x="434" y="148" width="362" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="615" y="168" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Verify invariant ✓ → &lt;/think&gt; Final Verified Answer: 42
      </text>

      <text x="614" y="196" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Builds linearly on prior mistakes; higher sequential decode latency &amp; KV pressure.
      </text>
    </svg>
  );
}

function OrmVsPrmSvg() {
  const steps = [
    { id: 'Step 1', line1: 'Expand (x−3)² =', line2: 'x² − 6x + 9', ok: true, prm: '+0.96' },
    { id: 'Step 2', line1: 'Move 4: x²−6x+13 = 0', line2: '(SIGN BUG!)', ok: false, prm: '0.08 ✗' },
    { id: 'Step 3', line1: 'Slip again:', line2: 'Δ = 36 − 20 = 16', ok: false, prm: '0.11 ✗' },
    { id: 'Step 4', line1: 'Final: x = 5 or x = 1', line2: '(Coincidentally right!)', ok: true, prm: '0.15' },
  ];

  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Diagram comparing an Outcome Reward Model scoring only the final answer versus a Process Reward Model catching a sign error at Step 2"
    >
      <text x="18" y="20" fontSize="9.6" fontWeight="700" fill="var(--text-muted)">
        EXAMPLE REASONING TRACE: Solve (x − 3)² = 4 (Two Bugs Cancel Out to Lucky Final Answer!)
      </text>

      {steps.map((s, idx) => {
        const x = 16 + idx * 198;
        const border = s.ok ? 'var(--ok-border)' : 'var(--danger)';
        const bg = s.ok ? 'var(--bg-elevated)' : 'var(--danger-soft)';
        return (
          <g key={s.id}>
            <rect x={x} y="30" width="188" height="60" rx="7" fill={bg} stroke={border} strokeWidth="1.5" />
            <text x={x + 10} y="48" fontSize="8.8" fontWeight="700" fill={s.ok ? 'var(--accent)' : 'var(--danger)'}>
              {s.id}
            </text>
            <text x={x + 10} y="65" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
              {s.line1}
            </text>
            <text x={x + 10} y="79" fontSize="8.1" fontFamily="var(--font-mono)" fill={s.ok ? 'var(--text-secondary)' : 'var(--danger)'}>
              {s.line2}
            </text>

            {/* PRM Badge */}
            <rect
              x={x}
              y="102"
              width="188"
              height="34"
              rx="6"
              fill={s.ok && idx === 0 ? 'var(--ok-soft)' : 'var(--danger-soft)'}
              stroke={s.ok && idx === 0 ? 'var(--ok)' : 'var(--danger)'}
            />
            <text
              x={x + 94}
              y="123"
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={s.ok && idx === 0 ? 'var(--ok)' : 'var(--danger)'}
            >
              PRM: {s.prm}
            </text>
          </g>
        );
      })}

      {/* ORM Bar spanning only final step */}
      <rect x="16" y="148" width="584" height="42" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" strokeDasharray="4 3" />
      <text x="308" y="173" textAnchor="middle" fontSize="8.9" fill="var(--text-muted)">
        ORM (Outcome Reward Model) is BLIND to Steps 1–3 — assigns zero intermediate feedback
      </text>

      <rect x="610" y="148" width="188" height="42" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="704" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        ORM Score: +1.0 (PASS!)
      </text>
      <text x="704" y="182" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Rewards lucky broken logic!
      </text>
    </svg>
  );
}

function ModelCollapseVsVerifiedSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Comparison between recursive unfiltered synthetic training causing Model Collapse and tail erasure versus verifier-filtered Rejection Sampling improving model distributions"
    >
      <defs>
        <marker id="mcArrowRed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="mcArrowGreen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left Panel: Model Collapse */}
      <rect x="12" y="10" width="388" height="188" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="206" y="31" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Unfiltered Recursive Training → Model Collapse
      </text>
      <text x="206" y="46" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Shumailov et al., Nature 2024 · Gen 0 → Gen 1 → Gen 5
      </text>

      {/* Distribution Curves */}
      <rect x="28" y="56" width="356" height="92" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      {/* Axis */}
      <line x1="46" y1="136" x2="366" y2="136" stroke="var(--border-strong)" strokeWidth="1.2" />
      {/* Gen 0: broad real distribution with rich tails */}
      <path
        d="M 52 135 C 96 134, 134 86, 206 86 C 278 86, 316 134, 360 135"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
      />
      <text x="86" y="120" fontSize="7.8" fontWeight="700" fill="var(--accent)">Gen 0 (Real tails)</text>

      {/* Gen 2: narrowed */}
      <path
        d="M 108 135 C 145 134, 170 74, 206 74 C 242 74, 267 134, 304 135"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      <text x="278" y="104" fontSize="7.8" fontWeight="700" fill="var(--warn)">Gen 2 (Tails lost)</text>

      {/* Gen 5: collapsed spike */}
      <path
        d="M 170 135 C 188 134, 196 63, 206 63 C 216 63, 224 134, 242 135"
        fill="var(--danger-soft)"
        stroke="var(--danger)"
        strokeWidth="2.4"
      />
      <text x="206" y="75" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--danger)">Gen 5: Collapsed!</text>

      <text x="206" y="167" textAnchor="middle" fontSize="8.2" fontWeight="650" fill="var(--danger)">
        Rare tail facts &amp; edge cases disappear first; variance collapses!
      </text>
      <text x="206" y="183" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Finite sampling + approximation errors compound each generation.
      </text>

      {/* Right Panel: Verified Synthetic Data */}
      <rect x="420" y="10" width="388" height="188" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="614" y="31" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Verified Synthetic Data (Rejection Sampling / RFT)
      </text>
      <text x="614" y="46" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        External Oracle Injects Ground-Truth Signal + Preserves Real Data
      </text>

      <rect x="434" y="64" width="84" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="476" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--accent)">Sample K</text>
      <text x="476" y="98" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">Diverse CoT</text>
      <text x="476" y="111" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">candidates</text>

      <line x1="518" y1="93" x2="544" y2="93" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mcArrowGreen)" />

      <rect x="548" y="64" width="114" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="605" y="83" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">Oracle Filter</text>
      <text x="605" y="98" textAnchor="middle" fontSize="7.7" fontFamily="var(--font-mono)" fill="var(--text)">pytest / Lean 4</text>
      <text x="605" y="111" textAnchor="middle" fontSize="7.6" fill="var(--danger)">Drop all failures!</text>

      <line x1="662" y1="93" x2="688" y2="93" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#mcArrowGreen)" />

      <rect x="692" y="64" width="102" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="743" y="84" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--ok)">Retrain SFT</text>
      <text x="743" y="98" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">Verified traces</text>
      <text x="743" y="111" textAnchor="middle" fontSize="7.7" fill="var(--accent)">+ Real Data Mix</text>

      <rect x="434" y="132" width="360" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="614" y="149" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--ok)">
        Why Verification Breaks Model Collapse:
      </text>
      <text x="614" y="163" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        Compilers &amp; provers inject external ground truth,
      </text>
      <text x="614" y="176" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        shifting probability mass UP onto hard solutions!
      </text>
    </svg>
  );
}

export const testTimeComputeAndSyntheticDataTopic: Topic = {
  id: 'test-time-compute-synthetic-data',
  number: '13.2',
  title: 'Test-Time Compute Scaling & Synthetic Data Dynamics',
  summary:
    'Shifting AI scaling from pre-training FLOPs to inference-time reasoning tokens (Parallel Best-of-N vs. Sequential Long-CoT), Outcome vs. Process Reward Models, Model Collapse vs. Verified Synthetic Data, and how 16K–64K thinking chains reshape inference clusters.',
  status: 'ready',
  sections: [
    // =========================================================================
    // SECTION 13.2.1 — SOTA (5 SLIDES)
    // =========================================================================
    {
      id: 'test-time-compute-and-collapse',
      number: '13.2.1',
      title: 'Test-Time Compute Scaling, PRMs & Synthetic Data Collapse',
      depth: 'sota',
      summary:
        'Compute-optimal inference scaling (Parallel vs. Sequential), step-level Process Reward Models vs. Outcome Reward Models, recursive Model Collapse vs. Rejection-Sampled Verified Synthetic Data, and inference cluster bottlenecks for reasoning models.',
      prerequisites: [
        'Topic 13.1 (RLHF, GRPO, RLVR)',
        'Ch 4 (KV-Cache Physics), Ch 9 (MLA), Ch 10 (Disaggregated Prefill/Decode) & Ch 11 (Speculative Decoding)',
      ],
      terms: [
        'Test-Time Compute Scaling',
        'Parallel Scaling (Best-of-N)',
        'Majority Voting (Self-Consistency)',
        'Sequential Scaling (Long-CoT)',
        'Outcome Reward Model (ORM)',
        'Process Reward Model (PRM)',
        'Model Collapse',
        'Rejection Sampling Fine-Tuning (RFT)',
      ],
      slides: [
        {
          id: 'test-time-compute-new-scaling-axis',
          title: 'A New Scaling Axis: Test-Time Compute Scaling',
          subtitle: 'Instead of only making weights bigger at train time, let a smaller model spend extra inference tokens thinking.',
          tag: 'New Scaling Law',
          fragments: 2,
          takeaway:
            'Test-Time Compute trades inference FLOPs for accuracy via Parallel Search (Best-of-N / Majority Vote) or Sequential Depth (Long-CoT RL) — often beating a 10× larger model answering in one shot.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ParallelVsSequentialScalingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Compute-Optimal Test-Time Allocation (Snell et al., 2024)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Scaling test-time compute is <strong>difficulty-dependent</strong>: on easy/medium prompts, iterative <strong>sequential revision</strong> beats a 14× larger one-shot model; on the hardest competition problems, combining <strong>sequential thinking + parallel verification/beam search</strong> is compute-optimal.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why This Changes Serving Economics</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Pre-training FLOPs are fixed once per release. Test-time compute is <strong>elastic per request</strong>: route simple lookups to 0 thinking tokens (50 ms), and dynamically allocate 16K–32K thinking tokens to high-stakes debugging, architecture design, or math proofs!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                For five years after Chinchilla (Ch 4), AI scaling meant one thing: more parameters <MathFormula tex="N" /> and more pre-training tokens <MathFormula tex="D" />. As high-quality public web text becomes scarce, <strong>Test-Time Compute Scaling</strong> (Snell et al., 2024; OpenAI o1; DeepSeek-R1) unlocks a second orthogonal scaling axis: spending extra compute <em>per query at inference time</em>.
              </p>
              <p>
                The two fundamental modes complement each other:
              </p>
              <ul>
                <li>
                  <strong>Parallel Scaling (Best-of-<MathFormula tex="N" /> / Majority Voting):</strong> Sample <MathFormula tex="N" /> independent solutions concurrently (great GPU batching and prefix KV sharing!). Aggregate with Majority Voting (Self-Consistency — pick the most frequent final answer) or select the top-scoring trace via a verifier/reward model.
                </li>
                <li>
                  <strong>Sequential Scaling (Long Chain-of-Thought RL):</strong> Train a single policy via RLVR (Section 13.1.3) to emit an extended internal reasoning chain (<code>&lt;think&gt;...&lt;/think&gt;</code>) that decomposes problems, tests edge cases, spots contradictions, and backtracks — leveraging prior context rather than restarting blindly from scratch.
                </li>
              </ul>
              <Callout kind="invariant" title="Parallel vs. Sequential Trade-Off">
                Here <MathFormula tex="\text{pass@}k" /> denotes the probability that at least 1 of <MathFormula tex="k" /> independent samples passes verification (<MathFormula tex="\text{pass@}1" /> = single-attempt pass rate). Parallel sampling reduces variance and keeps wall-clock latency low (all <MathFormula tex="N" /> samples decode simultaneously), but wastes compute if <MathFormula tex="\text{pass@}1 \approx 0" />. Sequential CoT solves deeper multi-hop problems by conditioning on failed attempts, at the cost of linear wall-clock latency!
              </Callout>
            </>
          ),
          terms: ['Test-Time Compute Scaling', 'Parallel Scaling (Best-of-N)', 'Majority Voting (Self-Consistency)', 'Sequential Scaling (Long-CoT)'],
          references: [
            {
              label: 'Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters',
              authors: 'Snell et al.',
              venue: 'arXiv:2408.03314 (ICLR 2025)',
              year: 2024,
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
          ],
        },
        {
          id: 'orm-vs-prm-step-verification',
          title: 'Outcome Reward Models (ORM) vs. Process Reward Models (PRM)',
          subtitle: 'Should a verifier grade only the final boxed answer — or score every single intermediate reasoning step?',
          tag: 'Verification',
          fragments: 2,
          takeaway:
            'PRMs pinpoint the exact step where logic breaks and power step-level tree search, while verifiable ORMs avoid costly step labeling and neural PRM reward hacking during RL training.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
                <OrmVsPrmSvg />
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Why PRMs Win at Test-Time Search (Lightman et al., ICLR 2024)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Dense Credit Assignment:</strong> Tells you <em>exactly</em> that Step 2 had a sign slip instead of blaming all 4 steps equally.
                      </li>
                      <li>
                        <strong>Early Pruning (Beam / MCTS Search):</strong> Drops low-scoring branches mid-generation via Beam Search or <strong>Monte Carlo Tree Search (MCTS)</strong> (tree-guided lookahead balancing exploration and high-PRM paths) without finishing doomed traces.
                      </li>
                      <li>
                        On MATH Best-of-<MathFormula tex="N" />, PRM significantly beats ORM and Majority Voting!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Why DeepSeek-R1 Still Used Verifiable ORMs for RL Training
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.05rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <li>
                        <strong>Labeling Cost:</strong> Defining clean step boundaries and labeling 800K steps (PRM800K) is vastly harder than checking a final answer.
                      </li>
                      <li>
                        <strong>PRM Reward Hacking:</strong> A learned neural PRM inside an RL loop gets hacked just like an RLHF RM — whereas a deterministic outcome oracle (unit tests / SymPy) cannot be fooled!
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In <em>Let&apos;s Verify Step by Step</em> (Lightman et al., ICLR 2024), OpenAI researchers systematically compared <strong>Outcome Reward Models (ORMs)</strong> — trained solely on whether the final answer is right — against <strong>Process Reward Models (PRMs)</strong> — trained on step-by-step correctness labels (the 800,000-label PRM800K dataset).
              </p>
              <p>
                At test time, a PRM scores each intermediate step <MathFormula tex="s_k" /> with probability <MathFormula tex="p_k \in [0, 1]" /> and aggregates across a trajectory (e.g., product <MathFormula tex="\prod_k p_k" /> or minimum <MathFormula tex="\min_k p_k" /> — &quot;a proof is only as strong as its weakest step&quot;). Because the PRM catches false-positive lucky answers and enables <strong>Lookahead / Beam Search</strong>, it dramatically improves Best-of-<MathFormula tex="N" /> accuracy.
              </p>
              <Callout kind="research" title="The Modern Division of Labor (ORM for RL Training, PRM for Search)">
                In DeepSeek-R1 (2025), the authors reported that using neural PRMs directly inside online RL training suffered from reward hacking and high retraining overhead as the policy evolved. Thus, frontier stacks often use <strong>deterministic verifiable ORMs</strong> for large-scale RLVR training, and reserve <strong>PRMs</strong> (or automated <strong>Monte Carlo step scorers</strong>, which estimate a step&apos;s correctness empirically by rolling out multiple completions from that prefix and measuring final pass rate) for test-time reranking and tree search!
              </Callout>
            </>
          ),
          terms: ['Outcome Reward Model (ORM)', 'Process Reward Model (PRM)'],
          references: [
            {
              label: "Let's Verify Step by Step",
              authors: 'Lightman et al.',
              venue: 'ICLR',
              year: 2024,
              note: 'Demonstrates PRMs outperforming ORMs on MATH Best-of-N and releases PRM800K.',
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
            },
          ],
        },
        {
          id: 'test-time-compute-decision-matrix',
          title: 'Test-Time Compute Architecture Matrix',
          subtitle: 'Choosing between Majority Vote, Best-of-N ORM, Beam/MCTS PRM, and Sequential Long-CoT.',
          tag: 'Decision Matrix',
          takeaway:
            'Match test-time search strategy to task structure and latency SLAs: Majority Vote for cheap parallel consensus, PRM tree search when intermediate steps are ratable, and Long-CoT when self-backtracking is required.',
          visual: (
            <div className="panel-box" style={{ padding: '0.75rem 0.9rem', overflowX: 'auto' }}>
              <div className="panel-box-title">Inference-Time Scaling Methods Compared</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', lineHeight: 1.45 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Strategy</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Extra Model Needed</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Wall Latency</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>KV-Cache Sharing</th>
                    <th style={{ padding: '0.45rem 0.5rem' }}>Strengths &amp; Failure Mode</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 700, color: 'var(--accent)' }}>Majority Vote (Self-Consistency)</td>
                    <td style={{ padding: '0.5rem' }}>None</td>
                    <td style={{ padding: '0.5rem' }} className="mono">Low (1× parallel)</td>
                    <td style={{ padding: '0.5rem', color: 'var(--ok)' }}>Prompt prefix shared N×</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Needs exact extractable final answer; fails if most samples share a common misconception.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 700, color: 'var(--purple)' }}>Best-of-N + ORM / Verifier</td>
                    <td style={{ padding: '0.5rem' }}>Outcome RM or CPU oracle</td>
                    <td style={{ padding: '0.5rem' }} className="mono">Low (+1 prefill score)</td>
                    <td style={{ padding: '0.5rem', color: 'var(--ok)' }}>Prompt prefix shared N×</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Works on open-ended tasks too; blind to lucky errors and bounded by pass@N.</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.5rem', fontWeight: 700, color: 'var(--warn)' }}>Beam / MCTS + PRM</td>
                    <td style={{ padding: '0.5rem' }}>Step-level PRM</td>
                    <td style={{ padding: '0.5rem' }} className="mono">Medium (step barriers)</td>
                    <td style={{ padding: '0.5rem', color: 'var(--ok)' }}>Tree / Radix KV sharing</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Prunes bad reasoning early; hard to define clean step boundaries in arbitrary code/prose.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.5rem', fontWeight: 700, color: 'var(--ok)' }}>Sequential Long-CoT (RLVR)</td>
                    <td style={{ padding: '0.5rem' }}>None at serve time</td>
                    <td style={{ padding: '0.5rem' }} className="mono">High (4K–64K serial)</td>
                    <td style={{ padding: '0.5rem', color: 'var(--danger)' }}>Linear KV growth (1 req)</td>
                    <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Self-corrects &amp; backtracks beyond 1-shot pass@1; needs MLA/FP8 KV + Speculative Decode.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Match the strategy in the matrix to three real-world constraints: <strong>extra verifier availability</strong>, <strong>wall-clock latency SLA</strong>, and <strong>KV-cache sharing</strong>. Start with <strong>Majority Vote (Self-Consistency)</strong> when an exact final answer is extractable and you can afford parallel batch width: prompt KV prefixes are shared <MathFormula tex="N\times" />, keeping latency near 1× single decode. Move to <strong>Best-of-<MathFormula tex="N" /> + ORM/Verifier</strong> for open-ended tasks or when a deterministic unit test can pick the winner cleanly.
              </p>
              <p>
                <strong>Beam / MCTS + PRM</strong> adds step-level barriers to prune dead-end math derivations early using Radix/tree KV sharing, though defining clean step boundaries in arbitrary code or prose remains brittle. <strong>Sequential Long-CoT (RLVR)</strong> flips the trade-off: zero extra verifier model at serve time and true backtracking beyond 1-shot <MathFormula tex="\text{pass@}1" />, at the cost of high serial latency (4K–64K tokens) and linear KV growth. In production, frontier stacks routinely <em>compose</em> these axes — generating <strong>K = 4–8 parallel Long-CoT traces</strong> and reranking with a unit-test runner or verifier on hard queries, while routing trivial lookups to 0-thinking-token fast replies.
              </p>
            </>
          ),
          terms: ['Parallel Scaling (Best-of-N)', 'Majority Voting (Self-Consistency)', 'Process Reward Model (PRM)', 'Sequential Scaling (Long-CoT)'],
        },
        {
          id: 'synthetic-data-and-model-collapse',
          title: 'Synthetic Data Pipelines & Model Collapse',
          subtitle: 'Why blindly training models on their own outputs destroys them — while verified synthetic data makes them superhuman.',
          tag: 'Data Dynamics',
          fragments: 2,
          takeaway:
            'Recursive training on unfiltered synthetic outputs causes Model Collapse (permanent tail erasure), whereas oracle-verified Rejection Sampling injects external ground truth and improves capability.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <ModelCollapseVsVerifiedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Two Stages of Model Collapse (Shumailov et al., Nature 2024)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>1) Early Collapse:</strong> Rare events in the tails of the real distribution (obscure APIs, niche math tricks, minority facts) are undersampled in finite synthetic dumps and <strong>permanently forgotten</strong>.<br />
                      <strong>2) Late Collapse:</strong> Distribution variance shrinks toward a single repetitive mode; model loses generalization and emits degenerated loops.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Verified Synthetic Data Works (RFT / Distillation)</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Sampling <MathFormula tex="K = 16" /> traces and keeping <strong>only outputs that pass compilers, unit tests, or formal provers</strong> (<strong>Rejection Sampling Fine-Tuning [RFT]</strong>) + mixing with fresh human data breaks the closed feedback loop — also powering <strong>distillation</strong> of 671B DeepSeek-R1 reasoning traces into fast 7B–32B models!
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A frequent engineering paradox in 2024–2026: <em>&quot;If Shumailov et al. (Nature, 2024) proved that training on model-generated data causes Model Collapse, why do Llama 3, Qwen, and DeepSeek-R1 all train heavily on synthetic data and get dramatically better?&quot;</em>
              </p>
              <p>
                The answer is <strong>information injection via external filtering + data accumulation (never pure replacement)</strong>:
              </p>
              <ol>
                <li>
                  <strong>Unfiltered Replacement = Information Loss:</strong> By the <strong>Data Processing Inequality</strong> (no post-processing or resampling of a dataset can create new information that was not already present in the source distribution — it can only preserve or lose information), recursively resampling a model&apos;s own outputs without external feedback loses tail entropy and compounds approximation error across generations.
                </li>
                <li>
                  <strong>Oracle Filtering = External Ground Truth:</strong> When a model generates 32 candidate algorithms and a deterministic unit-test harness discards 30 broken ones and retains the 2 passing traces, the <em>verifier injected external ground-truth bits</em>!
                </li>
                <li>
                  <strong>Accumulate, Don&apos;t Replace:</strong> Always mix verified synthetic data alongside real human corpora rather than overwriting real data with synthetic-only datasets.
                </li>
              </ol>
              <Callout kind="production" title="Canonical 2025–2026 Multi-Stage Reasoning Pipeline & Distillation">
                Frontier reasoning models close Topics 13.1 and 13.2 in four steps: (1) <strong>Cold-Start SFT</strong> on a few thousand clean long-CoT examples for format stability; (2) large-scale <strong>RLVR (GRPO)</strong> to discover backtracking and deep reasoning; (3) <strong>Rejection-Sampled SFT</strong> mixing verified RL traces with general-domain data; and (4) <strong>General RLHF / Rubric alignment</strong> + <strong>Distillation</strong> of 800K verified traces into 7B–32B models (outperforming RLVR from scratch on small dense checkpoints!).
              </Callout>
            </>
          ),
          terms: ['Model Collapse', 'Rejection Sampling Fine-Tuning (RFT)'],
          references: [
            {
              label: 'AI models collapse when trained on recursively generated data',
              authors: 'Shumailov et al.',
              venue: 'Nature (Vol. 631, pp. 755–759)',
              year: 2024,
            },
            {
              label: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
              authors: 'DeepSeek-AI',
              venue: 'arXiv:2501.12948',
              year: 2025,
              note: 'Shows Rejection Sampling + Distillation of verified reasoning traces into 1.5B–70B models.',
            },
          ],
        },
        {
          id: 'reasoning-models-inference-systems-impact',
          title: 'Inference-Systems Impact of Long-CoT Reasoning Models',
          subtitle: 'When average output length jumps from 256 tokens to 16K–64K thinking tokens, every serving bottleneck flips.',
          tag: 'Systems Loop Closure',
          fragments: 3,
          takeaway:
            'Long-CoT reasoning flips disaggregated clusters to ~90% Decode GPUs, explodes per-request KV-cache pressure 26–60×, and makes MLA/FP8 KV quantization and Speculative Decoding mandatory.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Per-Request Inference Profile: Standard Chat vs. Long-CoT Reasoning (70B GQA-8 / FP16 KV · TP=4)"
                defaultScale="log"
                items={[
                  {
                    label: 'Standard Chat Output',
                    sublabel: '256 output tokens · ~4:1 Prefill:Decode ratio',
                    value: 256,
                    displayValue: '256 tok',
                    tone: 'accent',
                  },
                  {
                    label: 'Reasoning Medium CoT',
                    sublabel: '8,192 thinking + answer tokens (~32× decode work!)',
                    value: 8192,
                    displayValue: '8,192 tok',
                    tone: 'warn',
                  },
                  {
                    label: 'Reasoning Deep CoT',
                    sublabel: '32,768 thinking tokens (~128× decode work & KV blocks!)',
                    value: 32768,
                    displayValue: '32,768 tok',
                    tone: 'danger',
                  },
                  {
                    label: 'Standard KV / Request',
                    sublabel: '1,280 tok × 320 KiB/tok (Ch 4) ≈ 0.39 GiB (70B GQA-8)',
                    value: 390,
                    displayValue: '0.39 GiB',
                    tone: 'ok',
                  },
                  {
                    label: 'Deep CoT KV / Request',
                    sublabel: '33,792 tok × 320 KiB/tok ≈ 10.3 GiB/req (26× KV wall!)',
                    value: 10300,
                    displayValue: '10.3 GiB',
                    tone: 'purple',
                  },
                ]}
                footnote="70B BF16 weights alone are 140 GB (130.4 GiB) and require TP=4 across 4× 80 GB H100s (320 GB HBM → ~180 GB free for KV/activations). At 10.3 GiB KV/req, even a 4-GPU node can batch only ~16 concurrent deep thinkers!"
              />

              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>1. Disaggregated Pool Flip (Ch 10)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      Chat fleets run ~35% Prefill / 65% Decode GPUs. Long-CoT flips workloads to <strong>~10% Prefill / ~90% Decode GPUs</strong> — otherwise Decode queues explode while Prefill GPUs idle!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>2. KV-Cache Compression (Ch 6 &amp; 8)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      32K-token thinking traces crush batch size <MathFormula tex="B" />. <strong>DeepSeek MLA (Ch 9)</strong> and <strong>FP8 KV quantization (Ch 6)</strong> become essential to fit high-concurrency Decode batches in HBM.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>3. Speculative Decoding &amp; UX (Ch 11)</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                      At 60 tok/s, 12K thinking tokens take <strong>200 seconds</strong>! Lossless <strong>EAGLE / MTP speculative decoding</strong> cuts wall-clock thinking latency 2–3× while streaming live <code>&lt;think&gt;</code> progress prevents timeouts.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Everything you built across Chapters 4, 6, 8, 9, and 10 converges right here in production serving for reasoning models:
              </p>
              <ul>
                <li>
                  <strong>Compute-to-Memory Inversion:</strong> Because a 1,000-token prompt triggers 16,000–64,000 sequential autoregressive decode tokens, total request cost is overwhelmingly <strong>HBM-bandwidth-bound Decode</strong> (Ch 4 Roofline). Prefill compute becomes a rounding error!
                </li>
                <li>
                  <strong>KV-Cache Preemption Storms:</strong> Under vLLM PagedAttention (Ch 10), if 64 users simultaneously embark on 32K thinking chains, KV blocks fill HBM rapidly, forcing costly recomputation/swap preemptions unless admission control accounts for expected CoT length and uses MLA or FP8 KV cache.
                </li>
                <li>
                  <strong>Speculative Decoding Payoff:</strong> Chain-of-thought reasoning contains high local predictability (algebraic steps, boilerplate self-checks like <code>&quot;Let me verify this step...&quot;</code>), giving EAGLE-2/3 and Multi-Token Prediction (Ch 9 &amp; Ch 11) high acceptance lengths and 2–3× end-to-end latency reductions with zero mathematical distortion!
                </li>
              </ul>
              <Callout kind="production" title="Thinking Budget Controls in Production APIs">
                Production reasoning APIs expose explicit <code>reasoning_effort</code> / <code>max_thinking_tokens</code> budgets so latency-sensitive paths cap CoT depth (e.g., 1K tokens for autocomplete vs. 32K tokens for asynchronous PR code review), preventing runaway &quot;overthinking loops&quot; on trivial prompts.
              </Callout>
            </>
          ),
          terms: ['Disaggregated Prefill/Decode', 'KV-Cache Capacity Wall', 'Speculative Decoding'],
        },
        {
          id: 'test-time-synthetic-sota-check',
          title: 'Retrieval Check: Reviewing a Reasoning Serving & Retraining Plan',
          subtitle: 'Spot two fatal Staff-level architecture flaws before deployment.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A platform team plans two changes: (1) Migrate an existing disaggregated cluster (40% Prefill GPUs / 60% Decode GPUs tuned for 400-token chat) as-is to serve a new RLVR reasoning model averaging 14,000 thinking tokens/request; (2) Log 100% of raw user-facing outputs nightly and recursively train the next base model purely on those logs."
              prompt="Which diagnosis correctly identifies BOTH fatal production flaws?"
              options={[
                {
                  id: 'a',
                  label: '1) Decode pool will saturate & trigger KV-cache preemption while Prefill GPUs sit idle (rebalance toward ~85–90% Decode + KV compression/speculative decoding); 2) Unfiltered recursive self-training causes Model Collapse (filter via verifiable oracles and preserve real data).',
                  detail: 'Captures both the Prefill:Decode ratio inversion and Shumailov et al. tail erasure.',
                },
                {
                  id: 'b',
                  label: '1) Prefill GPUs will OOM & stall because 14,000 generated thinking tokens trigger quadratic attention in the Prefill cluster; 2) Recursive self-training degrades only because Bradley–Terry Reward Models require human pairwise labels rather than scalar logs.',
                  detail: 'Output thinking tokens execute in Decode (not Prefill), and Model Collapse occurs even in pure language modeling.',
                },
                {
                  id: 'c',
                  label: '1) Speculative decoding must be disabled across the Decode pool because draft rejections alter exact reasoning accuracy; 2) Training purely on unfiltered production logs boosts tail diversity via implicit self-consistency and larger synthetic sample counts.',
                  detail: 'Speculative decoding rejection sampling is mathematically lossless (Ch 11), and unfiltered recursion erases tails.',
                },
                {
                  id: 'd',
                  label: '1) Keeping a 40% Prefill / 60% Decode split stays near-optimal because long outputs amortize prefill KV transfers cleanly; 2) Model Collapse strikes only step-level Process Reward Models and cannot harm base next-token pre-training distributions.',
                  detail: '14K output tokens invert the cluster ratio sharply toward Decode, and Model Collapse affects any unfiltered recursive loop.',
                },
              ]}
              correctId="a"
              explanation="Both architectural mistakes are classic production failures! First, moving from 400-token replies to 14,000-token CoT increases Decode work and per-request KV-cache blocks by ~35× while leaving Prefill unchanged — starving the 60% Decode pool and idling the 40% Prefill pool (rebalance toward ~85–90% Decode + FP8/MLA KV cache + lossless speculative decoding). Second, recursively training on unfiltered model outputs triggers Model Collapse (Shumailov et al., Nature 2024), permanently erasing rare distribution tails — synthetic pipelines MUST filter through external verifiable oracles (compilers/tests/provers) and preserve real human corpora."
            />
          ),
          notes: (
            <>
              <p>
                This review question pairs the two highest-impact production pitfalls of reasoning-model deployment. First, scaling average output length from <strong>400 tokens → 14,000 thinking tokens</strong> multiplies Decode FLOPs/bandwidth and per-request KV-cache blocks by <MathFormula tex="14{,}000 / 400 = 35\times" /> while leaving Prefill unchanged. On a 40% Prefill / 60% Decode split, Decode queues saturate and trigger KV-cache preemptions while Prefill GPUs sit idle — you must rebalance toward <strong>~85–90% Decode</strong> and pair it with MLA/FP8 KV compression plus lossless speculative decoding.
              </p>
              <p>
                Second, blindly retraining on 100% unfiltered raw production logs executes textbook <strong>Model Collapse</strong> (Shumailov et al., Nature 2024): finite sampling and approximation errors permanently erase rare tail facts and edge cases with every generation. Synthetic retraining pipelines must always filter candidates through external verifiable oracles (compilers, unit tests, symbolic provers) and mix verified traces alongside real human corpora. Notice why the distractors fail: thinking tokens run in Decode (not Prefill), and speculative decoding rejection sampling is mathematically lossless (Ch 11). With Chapter 13 complete, Chapter 14 wraps these reasoning LLMs inside <strong>Agentic Infrastructure</strong> (RAG, MCP, sandboxes, security, and online evals).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
