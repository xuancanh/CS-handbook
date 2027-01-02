import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { LatinSquareSusTlxLab } from './labs/LatinSquareSusTlxLab';

function WithinVsBetweenSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of between-subjects design where separate groups test A and B versus within-subjects design where every participant tests both A and B in counterbalanced order"
    >
      {/* Left: Between-Subjects */}
      <rect x="24" y="20" width="372" height="165" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="210" y="45" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--accent)">Between-Subjects (Independent Groups)</text>
      <rect x="48" y="64" width="128" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="112" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Users 1–20</text>
      <line x1="178" y1="84" x2="226" y2="84" stroke="var(--accent)" strokeWidth="2" />
      <rect x="230" y="64" width="140" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="300" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Condition A Only</text>

      <rect x="48" y="114" width="128" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="112" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Users 21–40</text>
      <line x1="178" y1="134" x2="226" y2="134" stroke="var(--purple)" strokeWidth="2" />
      <rect x="230" y="114" width="140" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="300" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Condition B Only</text>
      <text x="210" y="173" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Zero carryover · High individual noise · Needs more users</text>

      {/* Right: Within-Subjects */}
      <rect x="424" y="20" width="372" height="165" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="610" y="45" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--ok)">Within-Subjects (Repeated Measures)</text>
      <rect x="448" y="64" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="503" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Users 1–10</text>
      <rect x="576" y="64" width="84" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="618" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">A</text>
      <text x="673" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">→</text>
      <rect x="686" y="64" width="84" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="728" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">B</text>

      <rect x="448" y="114" width="110" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="503" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Users 11–20</text>
      <rect x="576" y="114" width="84" height="40" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="618" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">B</text>
      <text x="673" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-muted)">→</text>
      <rect x="686" y="114" width="84" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="728" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">A</text>
      <text x="610" y="173" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Cancels skill variance · Risk: learning/fatigue order effects</text>
    </svg>
  );
}

export const controlledExperimentsSusTlxTopic: Topic = {
  id: 'controlled-experiments-sus-tlx',
  number: '6.2',
  title: 'Controlled Human Experiments, Latin Squares & SUS / NASA-TLX',
  summary:
    'Within- vs. between-subjects trade-offs, cyclic vs. Williams balanced Latin-square counterbalancing, exact SUS and NASA-TLX scoring, funnel triangulation, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'within-vs-between',
      number: '6.2.1',
      title: 'Within-Subjects vs. Between-Subjects Experimental Design',
      depth: 'concept',
      summary:
        'Control individual skill differences while protecting against learning, fatigue, and carryover order effects.',
      terms: ['Within-subjects', 'Between-subjects', 'Carryover effect', 'Learning effect', 'Fatigue effect', 'Statistical power'],
      slides: [
        {
          id: 'hci06-exp-primer',
          title: 'The Ordering Trap: Why Testing A Before B Corrupts Results',
          subtitle: 'Separating genuine UI improvement from human practice and tiredness',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">A Classic Lab Blunder</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  An engineer tests a new keyboard shortcut UI by having 12 teammates try the <em>old UI first</em>, then immediately try the <em>new UI second</em>. Everyone completes the task 25% faster on the new UI! Did the new UI win — or did teammates simply already understand the task by Trial 2? Without <strong>counterbalancing</strong>, you cannot tell.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Design Vocabulary</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Independent variable (IV):</strong> What you manipulate (e.g., Menu A vs. Menu B).</li>
                    <li><strong>Dependent variable (DV):</strong> What you measure (task time, errors, SUS, NASA-TLX).</li>
                    <li><strong>Confound:</strong> Uncontrolled factor (like practice!) that moves with the IV.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Order-Effect Vocabulary</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Learning effect:</strong> Later trials are faster because participants warmed up to the task.</li>
                    <li><strong>Fatigue effect:</strong> Later trials are slower/sloppier because eyes and focus wear down.</li>
                    <li><strong>Carryover effect:</strong> Habit learned in Condition A specifically leaks into Condition B.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Every controlled HCI study chooses between giving each participant <em>one</em> design (<strong>between-subjects</strong>) or having each participant try <em>all</em> designs (<strong>within-subjects</strong>).
              </p>
              <p>
                Human typing speed, reading speed, and tech familiarity vary by 3×–5× across individuals! Within-subjects removes that baseline noise because each person serves as their <em>own control</em> — often cutting required sample size by 2×–4×. The price you pay is managing <strong>order and carryover effects</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-exp-diagram',
          title: 'Between-Subjects vs. Within-Subjects Architecture',
          subtitle: 'Comparing sample size, variance, and order-effect risk side by side',
          tag: 'Core Diagram',
          visual: <WithinVsBetweenSvg />,
          notes: (
            <>
              <p>
                When must you choose <strong>between-subjects</strong> even though it needs more users? Whenever a condition causes an <em>irreversible</em> mental change — for example, teaching a secret onboarding tutorial, measuring brand-new first-impression surprise, or running an asymmetric safety test where Condition A exposes the answer to Condition B.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-exp-worked',
          title: 'Worked Example: Why Paired Variance Boosts Power',
          subtitle: 'Comparing unpaired vs. paired differences for 6 participants',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Hypothetical Task Time (seconds) — Same 6 People Try Both UIs</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.83rem', textAlign: 'center' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)' }}>
                    <th style={{ padding: 6, textAlign: 'left' }}>Participant</th>
                    <th style={{ padding: 6 }}>Old UI (A)</th>
                    <th style={{ padding: 6 }}>New UI (B)</th>
                    <th style={{ padding: 6 }}>Within-Pair Diff (A − B)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['P1 (expert)', 20, 15, '+5 s'],
                    ['P2 (fast)', 30, 24, '+6 s'],
                    ['P3 (average)', 45, 39, '+6 s'],
                    ['P4 (average)', 50, 45, '+5 s'],
                    ['P5 (careful)', 72, 66, '+6 s'],
                    ['P6 (novice)', 95, 90, '+5 s'],
                  ].map(([p, a, b, d]) => (
                    <tr key={String(p)} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: 6, textAlign: 'left', fontWeight: 600 }}>{p}</td>
                      <td style={{ padding: 6, fontFamily: 'var(--font-mono)' }}>{a} s</td>
                      <td style={{ padding: 6, fontFamily: 'var(--font-mono)' }}>{b} s</td>
                      <td style={{ padding: 6, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--ok)' }}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ margin: '8px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Raw participant spread spans <strong>20 s → 95 s</strong> (SD ≈ 27 s — swamps a 5.5 s improvement in a between-groups t-test!). Yet the within-person difference is rock-steady at <strong>+5 to +6 s</strong> (SD ≈ 0.55 s — crystal-clear signal!).
              </p>
            </div>
          ),
          notes: (
            <>
              <p>
                This tiny 6-row table reveals why HCI researchers love within-subjects designs. Between people, variance is gigantic (75 seconds from fastest expert to slowest novice). Within each person, the new UI consistently saves ~5.5 seconds with almost zero noise — turning an inconclusive study into an unmistakable result.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'latin-square-williams',
      number: '6.2.2',
      title: 'Latin-Square & Williams Balanced Counterbalancing',
      depth: 'mechanism',
      summary:
        'Why k! full counterbalancing explodes, how cyclic Latin squares fix position bias, and why Williams squares fix immediate carryover bias.',
      terms: ['Counterbalancing', 'Latin Square', 'Williams Balanced Latin Square', 'Carryover adjacency'],
      slides: [
        {
          id: 'hci06-latin-table',
          title: 'Why k! Full Permutations Explode — and Cyclic Squares Miss Carryover',
          subtitle: 'Balancing BOTH column position AND immediate previous condition (A → B)',
          tag: 'Algorithm',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Simple Cyclic Latin Square (k = 4)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                  <tbody>
                    {[
                      ['A', 'B', 'C', 'D'],
                      ['B', 'C', 'D', 'A'],
                      ['C', 'D', 'A', 'B'],
                      ['D', 'A', 'B', 'C'],
                    ].map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} style={{ padding: 7, border: '1px solid var(--border)', background: 'var(--bg-code)', fontWeight: 700 }}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ margin: '8px 0 0', fontSize: '0.79rem', color: 'var(--danger)' }}>
                  <strong>Flaw:</strong> <strong>A → B</strong> happens <strong>3 times</strong>, while <strong>B → A</strong> happens <strong>0 times</strong>! Position is balanced, carryover is NOT.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Williams Balanced Square (k = 4)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                  <tbody>
                    {[
                      ['A', 'B', 'D', 'C'],
                      ['B', 'C', 'A', 'D'],
                      ['C', 'D', 'B', 'A'],
                      ['D', 'A', 'C', 'B'],
                    ].map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} style={{ padding: 7, border: '1px solid var(--border)', background: 'var(--ok-soft)', color: 'var(--ok)', fontWeight: 700 }}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ margin: '8px 0 0', fontSize: '0.79rem', color: 'var(--ok)' }}>
                  <strong>Perfect!</strong> Every condition appears once per column AND every ordered pair (A→B, B→A, etc.) occurs <strong>exactly once</strong>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                With <MathFormula tex="k = 5" /> UI variants, full counterbalancing requires <MathFormula tex="5! = 120" /> sequences — far too expensive for a lab study. A <strong>Williams Balanced Latin Square</strong> (1949) achieves both <em>position balance</em> and <em>first-order immediate carryover balance</em> using only:
              </p>
              <ul>
                <li><strong>Even k:</strong> <MathFormula tex="k" /> rows (e.g., 4 rows for 4 conditions, so recruit multiples of 4: 8, 12, 16 participants).</li>
                <li><strong>Odd k:</strong> <MathFormula tex="2k" /> rows — the second half reverses every row of the first half (e.g., 10 rows for 5 conditions).</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci06-latin-check',
          title: 'Quick Check: Designing a 5-Condition Study',
          subtitle: 'Spot the exact Williams balance rule for odd k',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="You are running a within-subjects evaluation comparing k = 5 notification layouts (A, B, C, D, E) and want both position balance AND immediate carryover balance (every ordered pair X → Y occurring equally often)."
              prompt="How many distinct order sequences does a Williams Balanced Latin Square require?"
              options={[
                { id: 'a', label: '5 sequences (one cyclic rotation per condition)' },
                { id: 'b', label: '15 sequences (5 × 3)' },
                { id: 'c', label: '120 sequences (5!)' },
                { id: 'd', label: '10 sequences (2k: the 5 base rows plus their 5 reversals)' },
              ]}
              correctId="d"
              explanation="For odd k, a single k × k Williams square cannot balance all k(k−1) ordered immediate transitions evenly. Doubling it by appending the exact reverse of each row produces 2k = 10 sequences where every condition appears twice per column and every ordered pair X → Y appears exactly once."
            />
          ),
          notes: (
            <>
              <p>
                Always recruit participants in exact multiples of the square’s row count (e.g., 10, 20, or 30 for odd <MathFormula tex="k = 5" />). Missing one slot breaks balance!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'sus-nasatlx-triangulation',
      number: '6.2.3',
      title: 'SUS, NASA-TLX & Funnel Triangulation',
      depth: 'internals',
      summary:
        'Compute exact System Usability Scale (SUS) scores and NASA-TLX cognitive workload, and triangulate survey scores with behavioral funnels.',
      terms: ['SUS', 'NASA-TLX', 'Raw TLX', 'Alternating polarity', 'Acquiescence bias'],
      slides: [
        {
          id: 'hci06-sus-derivation',
          title: 'Exact SUS & NASA-TLX Formulas',
          subtitle: 'Standardized, benchmarkable instruments for usability and cognitive workload',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="System Usability Scale (Brooke, 1996) & NASA-TLX (Hart & Staveland, 1988)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. SUS odd vs. even item scoring (1–5 Likert scale)',
                  tex: 'c_i = \\begin{cases} x_i - 1 & i \\in \\{1,3,5,7,9\\}\\;(\\text{positive}) \\\\ 5 - x_i & i \\in \\{2,4,6,8,10\\}\\;(\\text{negative}) \\end{cases}',
                  note: 'Alternating positive/negative phrasing prevents acquiescence bias (mindlessly clicking "5" down every row).',
                },
                {
                  label: '2. Scale raw sum (0–40) up to 0–100',
                  tex: '\\mathrm{SUS} = 2.5 \\sum_{i=1}^{10} c_i',
                  note: 'CAUTION: SUS is NOT a percentage! 68.0 is the global average (~50th percentile). ≥ 80.3 is Grade A (top ~10%).',
                },
                {
                  label: '3. NASA-TLX 6 subscales (0–100 each)',
                  tex: '\\mathrm{TLX}_{\\text{weighted}} = \\frac{\\sum_{j=1}^{6} w_j s_j}{15}, \\qquad \\mathrm{RTLX} = \\frac{1}{6}\\sum_{j=1}^{6} s_j',
                  note: 'Subscales: Mental, Physical, Temporal demand, Performance, Effort, Frustration. Higher = MORE workload (worse).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the crucial warning on SUS: stakeholders constantly misread a SUS score of <strong>68</strong> as “68%, basically a D+!” In reality, across 5,000+ industry evaluations (Sauro &amp; Lewis), <strong>68.0 is the exact global median</strong>. Always present SUS alongside its <em>percentile rank or Bangor adjective grade</em>.
              </p>
              <p>
                <strong>NASA-TLX</strong> complements SUS when accuracy looks tied: two cockpit or IDE UIs may both achieve 98% task success, yet one quietly pushes Mental Demand + Frustration from 35 to 78 — a massive latent error risk under real stress.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-triangulation-matrix',
          title: 'Funnel Triangulation: Resolving Conflicting Signals',
          subtitle: 'When behavioral metrics, surveys, and lab observation disagree',
          tag: 'Diagnostic Matrix',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Reading Mixed-Method Patterns Like a Staff UXR / Engineer</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '6px 8px' }}>Funnel / Telemetry</th>
                    <th style={{ padding: '6px 8px' }}>SUS / Satisfaction</th>
                    <th style={{ padding: '6px 8px' }}>Likely Root Cause</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '6px 8px', color: 'var(--ok)', fontWeight: 650 }}>High completion, fast</td>
                    <td style={{ padding: '6px 8px', color: 'var(--danger)', fontWeight: 650 }}>Low SUS (&lt; 60)</td>
                    <td style={{ padding: '6px 8px' }}>Captive/mandatory workflow feels painful or stressful (check NASA-TLX frustration).</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '6px 8px', color: 'var(--danger)', fontWeight: 650 }}>High drop-off / errors</td>
                    <td style={{ padding: '6px 8px', color: 'var(--ok)', fontWeight: 650 }}>High SUS (&gt; 80)</td>
                    <td style={{ padding: '6px 8px' }}><strong>Overconfidence / invisible bug:</strong> users think they succeeded, or polite lab bias hid failure.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '6px 8px', color: 'var(--warn)', fontWeight: 650 }}>Sudden A/B metric dip</td>
                    <td style={{ padding: '6px 8px', color: 'var(--accent)', fontWeight: 650 }}>Steady / positive</td>
                    <td style={{ padding: '6px 8px' }}>Check <strong>novelty effect</strong> or <strong>Sample Ratio Mismatch (SRM)</strong> before rolling back!</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Humans often <em>say</em> they liked a clean, flashy interface while clicking the wrong button three times — or complain about a dense terminal UI where they finish 2× faster. Never trust surveys without behavior, and never trust raw click counts without knowing whether the user achieved their goal.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'latin-sus-tlx-lab-section',
      number: '6.2.4',
      title: 'Interactive Lab & 2024–2026 Experimentation SOTA',
      depth: 'sota',
      summary:
        'Generate balanced Williams Latin Squares, compute SUS & NASA-TLX scores live, and apply modern experimentation guardrails (CUPED, SRM checks).',
      terms: ['CUPED', 'Sample Ratio Mismatch', 'Novelty effect', 'Unmoderated remote study'],
      slides: [
        {
          id: 'hci06-lab-slide',
          title: 'Experiment: Balance Carryover & Score Real Instruments',
          subtitle: 'Switch between Cyclic vs. Williams squares, then compute SUS and NASA-TLX live',
          tag: 'Interactive Lab',
          visual: <LatinSquareSusTlxLab />,
          notes: (
            <>
              <p>Try these quick lab checks:</p>
              <ol>
                <li>Pick <strong>k = 4</strong> and toggle <strong>Simple Cyclic</strong> vs. <strong>Balanced Williams</strong>. Watch the red carryover cells (0 vs. 3) turn uniformly green (all 1s)!</li>
                <li>Switch to <strong>k = 5</strong> in Williams mode and verify why 10 rows (2k) are required.</li>
                <li>Open the <strong>SUS Calculator</strong> and drag one negative even item (e.g., Q4) from 1 to 5 to verify how the alternating scoring penalizes friction by 10 full SUS points.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'hci06-sota-triage',
          title: '2024–2026 Online Experimentation & Staff Triage',
          subtitle: 'Protecting A/B validity at scale with CUPED, SRM alarms, and hybrid qualitative loops',
          tag: 'SOTA & Triage',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Modern Scale Guardrails</div>
                    <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong>SRM Check (Sample Ratio Mismatch):</strong> Chi-square alarm if a 50/50 split delivers 50.8/49.2% — signals logging loss or broken redirect before trusting any p-value.</li>
                      <li><strong>CUPED variance reduction:</strong> Regresses out pre-experiment user behavior (like within-subjects does!) to shrink online sample sizes 20–50%.</li>
                      <li><strong>Guardrail metrics:</strong> Track latency (INP), error rate, and support tickets alongside conversion so dark patterns never “win.”</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Modern Qualitative + Quant Loops</div>
                    <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong>Unmoderated remote panels:</strong> Ship 20-participant tree tests &amp; prototype benchmarks in 24 hours.</li>
                      <li><strong>AI-assisted session tagging:</strong> Speeds transcript clustering — <em>never</em> replace watching raw clips of failure moments (hallucinated summaries hide tone and hesitation!).</li>
                      <li><strong>Holdout cohorts:</strong> Keep 2–5% on long-term holdout to separate novelty bursts from durable UX wins.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="research" title="Staff Principle: Match Method to Decision Reversibility">
                  Irreversible bet (replatforming checkout, new AI agent UX) → triangulate all 4 stages (heuristics + lab + SUS/TLX + guarded A/B). Low-risk copy tweak → quick inspection + live experiment with guardrail metrics.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the deep conceptual bridge: <strong>CUPED</strong> in massive online A/B tests plays the exact same statistical role as <strong>within-subjects pairing</strong> in a 20-person usability lab — subtracting each user’s baseline variance so the genuine design effect stands out cleanly!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
