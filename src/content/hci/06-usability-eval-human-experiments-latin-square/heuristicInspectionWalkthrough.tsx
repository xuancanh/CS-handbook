import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  MathFormula,
  MetricChart,
} from '@/primitives';

function EvaluationPyramidSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Usability evaluation triangulation showing fast low-cost inspection, moderated lab studies, surveys, and production telemetry funnels"
    >
      {/* Left: Fast / Early */}
      <rect x="28" y="34" width="176" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="116" y="60" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--ok)">1. Inspection</text>
      <text x="116" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Heuristic Evaluation</text>
      <text x="116" y="100" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Cognitive Walkthrough</text>
      <text x="116" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">No users · Hours</text>
      <text x="116" y="146" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Catches obvious flaws early</text>

      {/* Arrow */}
      <line x1="208" y1="98" x2="224" y2="98" stroke="var(--border-strong)" strokeWidth="2" />

      {/* 2: Empirical Qualitative */}
      <rect x="228" y="34" width="176" height="128" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="316" y="60" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--accent)">2. Lab Observation</text>
      <text x="316" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Think-Aloud Sessions</text>
      <text x="316" y="100" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Task Success &amp; Errors</text>
      <text x="316" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">5–12 users · Days</text>
      <text x="316" y="146" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Reveals “WHY” users fail</text>

      {/* Arrow */}
      <line x1="408" y1="98" x2="424" y2="98" stroke="var(--border-strong)" strokeWidth="2" />

      {/* 3: Controlled Experiment */}
      <rect x="428" y="34" width="176" height="128" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="516" y="60" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--purple)">3. Controlled Study</text>
      <text x="516" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Within / Between A-B</text>
      <text x="516" y="100" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">SUS / NASA-TLX</text>
      <text x="516" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">20–60 users · Weeks</text>
      <text x="516" y="146" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Proves causal superiority</text>

      {/* Arrow */}
      <line x1="608" y1="98" x2="624" y2="98" stroke="var(--border-strong)" strokeWidth="2" />

      {/* 4: Production Telemetry */}
      <rect x="628" y="34" width="164" height="128" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="710" y="60" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--warn)">4. Live Funnels</text>
      <text x="710" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Online A/B Tests</text>
      <text x="710" y="100" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Drop-off &amp; Rage Clicks</text>
      <text x="710" y="128" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">10k+ users · Ongoing</text>
      <text x="710" y="146" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Shows “WHAT” at scale</text>

      <rect x="28" y="176" width="764" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="196" textAnchor="middle" fontSize="11" fontWeight="650" fill="var(--text)">
        Triangulation Rule: Telemetry locates the drop-off; inspection &amp; think-aloud explain why it happened.
      </text>
    </svg>
  );
}

export const heuristicInspectionWalkthroughTopic: Topic = {
  id: 'heuristic-inspection-walkthrough',
  number: '6.1',
  title: 'Usability Inspection, Heuristics & Think-Aloud',
  summary:
    'Discount usability math (Poisson discovery curve), Nielsen’s 10 heuristics with severity ratings, Cognitive Walkthroughs for first-time learnability, and Think-Aloud protocol reactivity bias.',
  status: 'ready',
  sections: [
    {
      id: 'inspection-vs-empirical',
      number: '6.1.1',
      title: 'Why We Evaluate Before Writing Surveys or A/B Tests',
      depth: 'concept',
      summary:
        'Contrast expert inspection against empirical testing and derive the classic 5-user problem-discovery curve.',
      terms: ['Heuristic evaluation', 'Cognitive walkthrough', 'Problem-discovery curve', 'Severity rating', 'Triangulation'],
      slides: [
        {
          id: 'hci06-eval-primer',
          title: 'The Costly Mistake of Shipping Straight to an A/B Test',
          subtitle: 'Why an online funnel can tell you THAT users quit — never WHY',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The Scenario</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  Your checkout A/B test runs on 50,000 visitors and reports a <strong>−14% drop</strong> in completed orders. The dashboard cannot tell you whether the discount code box looks like a phishing warning, the button is off-screen on iOS, or the shipping label confused buyers. A 20-minute inspection and 5 short user sessions would have caught all three before launch.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Vocabulary Primer</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Inspection method:</strong> Experts examine the UI directly against principles (no recruited participants yet).</li>
                    <li><strong>Empirical test:</strong> Real representative users attempt realistic tasks while you measure behavior.</li>
                    <li><strong>Formative eval:</strong> Fast discovery of <em>what to fix</em> during design.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">More Key Terms</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Summative eval:</strong> Benchmarking a finished build (e.g. SUS score, task time vs. competitor).</li>
                    <li><strong>Reactivity bias:</strong> Observing or asking users to narrate changes the very behavior you are measuring.</li>
                    <li><strong>Funnel triangulation:</strong> Combining analytics + lab observation + questionnaires to avoid blind spots.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Great usability engineering mixes cheap, fast <strong>formative</strong> methods (heuristics, walkthroughs, 5-user sessions) with rigorous <strong>summative</strong> evidence (controlled experiments, SUS/NASA-TLX, online A/B tests).
              </p>
              <p>
                Think of inspection methods as static type-checking for interfaces: they catch blatant bugs quickly and cheaply so you never waste expensive participant hours discovering a missing Cancel button.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-eval-diagram',
          title: 'The Four-Stage Usability Evaluation Pipeline',
          subtitle: 'Matching each question to the right sample size and timeline',
          tag: 'Core Diagram',
          visual: <EvaluationPyramidSvg />,
          notes: (
            <>
              <p>
                Reading left to right, sample size and statistical rigor increase while speed decreases:
              </p>
              <ul>
                <li><strong>Inspection (Hours):</strong> 3–5 independent evaluators catch ~75% of glaring violations before a single line of backend code ships.</li>
                <li><strong>Lab Observation (Days):</strong> Watching 5–8 users struggle in real time uncovers mental-model mismatches that experts themselves have grown blind to (“curse of knowledge”).</li>
                <li><strong>Controlled Study (Weeks):</strong> Formal comparison of Design A vs. B with counterbalancing to prove a real difference in task time, errors, or cognitive load.</li>
                <li><strong>Live Funnels (Ongoing):</strong> Production metrics verify business impact across diverse devices, locales, and real incentives.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci06-nielsen-5user',
          title: 'Worked Math: The Nielsen–Landauer 5-User Discovery Curve',
          subtitle: 'Why “test with 5 users” works for obvious bugs — and fails for rare edge cases',
          tag: 'Formal Math',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Expected Fraction of Usability Problems Found by n Evaluators / Users"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Assumption: independent discovery probability p per problem',
                    tex: 'P(\\text{missed by 1 user}) = 1 - p',
                    note: 'Nielsen & Landauer (1993) observed an average p ≈ 0.31 for moderate usability flaws in single-flow apps.',
                  },
                  {
                    label: '2. Found by at least 1 of n independent users',
                    tex: 'F(n) = 1 - (1 - p)^n',
                    note: 'F(n) grows fast at first, then flattens into diminishing returns.',
                  },
                  {
                    label: '3. Plug in p = 0.31 for n = 5 users',
                    tex: 'F(5) = 1 - (0.69)^5 = 1 - 0.156 = 0.844\\;(84.4\\%)',
                    note: 'Note: this holds ONLY for a single homogeneous user group and problems with p ≥ 0.31!',
                  },
                ]}
              />
              <MetricChart
                title="Discovery Fraction F(n) = 1 − (1 − p)ⁿ Comparing p = 0.31 vs. Subtle p = 0.10 Flaw"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'n = 1 (p = 0.31)', value: 31, displayValue: '31%', tone: 'accent' },
                  { label: 'n = 3 (p = 0.31)', value: 67, displayValue: '67%', tone: 'accent' },
                  { label: 'n = 5 (p = 0.31)', value: 84, displayValue: '84%', tone: 'ok' },
                  { label: 'n = 10 (p = 0.31)', value: 98, displayValue: '98%', tone: 'ok' },
                  { label: 'n = 5 (rare flaw p = 0.10)', value: 41, displayValue: '41%', tone: 'danger' },
                  { label: 'n = 15 (rare flaw p = 0.10)', value: 79, displayValue: '79%', tone: 'warn' },
                ]}
                footnote="Subtle domain flaws (p = 0.10) or multi-persona apps require far more than 5 participants."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                The famous “5 users catch 85% of bugs” slogan is frequently abused in industry. The math <MathFormula tex="1-(1-p)^n" /> strictly assumes: (1) one homogeneous task/persona, and (2) relatively common problems (<MathFormula tex="p \approx 0.31" />).
              </p>
              <p>
                If you are testing a medical device with a rare 10% failure mode (<MathFormula tex="p = 0.10" />), 5 users only give a 41% chance of seeing it once! And if you have 3 distinct personas (novice buyers, power admins, screen-reader users), you need 5+ <em>per persona</em>, not 5 total.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'nielsen-10-heuristics',
      number: '6.1.2',
      title: 'Nielsen’s 10 Heuristics & Severity Triage',
      depth: 'mechanism',
      summary:
        'Map all 10 classic heuristics to concrete engineering bugs and prioritize fixes using Nielsen’s 0–4 severity scale.',
      terms: ['Visibility of system status', 'Error prevention', 'Recognition over recall', 'Nielsen severity scale'],
      slides: [
        {
          id: 'hci06-h10-table',
          title: 'Nielsen’s 10 Heuristics Translated to Real UI Bugs',
          subtitle: 'Checklist rules for auditing web apps, CLI tools, and mobile flows',
          tag: 'Reference Matrix',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">The 10 Heuristics (Grouped for Memory)</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.79rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                    <th style={{ padding: '4px 6px' }}>#</th>
                    <th style={{ padding: '4px 6px' }}>Heuristic</th>
                    <th style={{ padding: '4px 6px' }}>Concrete Violation Example</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['H1', 'Visibility of system status', 'Save button sends a 4 s API call with zero spinner or checkmark.'],
                    ['H2', 'Match between system & real world', 'Checkout says “SKU_LOCK_TIMEOUT 409” instead of “Item sold out.”'],
                    ['H3', 'User control and freedom', 'Multi-step wizard traps user with no Back button or Undo toast.'],
                    ['H4', 'Consistency and standards', '“Save” is blue on page 1, red on page 2, and named “Commit” on page 3.'],
                    ['H5', 'Error prevention', 'Allowing “Delete Prod DB” with a single click next to “Rename.”'],
                    ['H6', 'Recognition rather than recall', 'Requiring user to memorize a 12-char Project ID across tabs.'],
                    ['H7', 'Flexibility and efficiency of use', 'No keyboard shortcut (Cmd+K) for power users doing 200 ops/day.'],
                    ['H8', 'Aesthetic & minimalist design', 'Modal packs 18 secondary debug fields above the primary CTA.'],
                    ['H9', 'Diagnose & recover from errors', 'Form clears all 12 inputs and says only “Invalid field.”'],
                    ['H10', 'Help and documentation', 'Complex regex filter offers zero inline example or cheat tooltip.'],
                  ].map(([num, name, ex]) => (
                    <tr key={num} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '4px 6px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>{num}</td>
                      <td style={{ padding: '4px 6px', fontWeight: 650 }}>{name}</td>
                      <td style={{ padding: '4px 6px', color: 'var(--text-secondary)' }}>{ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                In a formal Heuristic Evaluation, <strong>3–5 evaluators inspect independently first</strong> before sharing notes. Why? Group discussion before independent review introduces <em>anchoring bias</em> — once a senior designer speaks first, everyone agrees instead of finding different issues.
              </p>
              <p>
                Note also the subtle pairing of <strong>H5 (Error Prevention)</strong> and <strong>H9 (Error Recovery)</strong>: preventing a mistake (disabling invalid dates in a picker) beats writing a poetic error message after the user submits.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-severity-worked',
          title: 'Prioritizing Bugs: Nielsen’s 0–4 Severity Scale',
          subtitle: 'Combining Frequency × Impact × Persistence into one triage decision',
          tag: 'Triage Scale',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">0–4 Severity Levels</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>0 — Not a problem:</strong> Evaluator disagreement.</li>
                    <li><strong>1 — Cosmetic:</strong> Fix only if extra time exists (e.g., 2 px alignment jitter).</li>
                    <li><strong>2 — Minor:</strong> Low priority (e.g., unclear secondary icon tooltip).</li>
                    <li><strong>3 — Major:</strong> High priority (e.g., form clears password + email on typo).</li>
                    <li><strong>4 — Catastrophe:</strong> Ship blocker (e.g., silent data loss or blocked checkout).</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Worked Checkout Audit (3 Evaluators)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.55 }}>
                    • <strong>Bug A:</strong> Promo box says “ERR_CODE_17” when expired (H9, H2). Seen by 80% of promo users → <strong>Severity 3 (Fix before GA)</strong>.<br />
                    • <strong>Bug B:</strong> Clicking “Back” loses entire shipping address (H3). Blocks repeat attempts → <strong>Severity 4 (Blocker)</strong>.<br />
                    • <strong>Bug C:</strong> Footer copyright year is 2025 → <strong>Severity 1 (Backlog)</strong>.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Avoid Single-Evaluator Tunnel Vision">
                Empirical studies show a single usability expert catches only <strong>35%</strong> of known problems on average. Combining <strong>5 independent evaluators</strong> raises coverage to ~75% because each notices different heuristics and flows.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Never hand an engineering manager an unprioritized list of 40 heuristic violations. Scoring each finding on <strong>Frequency</strong> (how many users hit it), <strong>Impact</strong> (annoying vs. blocking), and <strong>Persistence</strong> (once-ever vs. every visit) maps cleanly onto Nielsen’s 0–4 scale and earns engineering credibility.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cognitive-walkthrough-think-aloud',
      number: '6.1.3',
      title: 'Cognitive Walkthroughs & Think-Aloud Bias',
      depth: 'internals',
      summary:
        'Step-by-step first-time learnability auditing (4 Cognitive Walkthrough questions) and mitigating Think-Aloud reactivity in empirical studies.',
      terms: ['Cognitive walkthrough', 'Label following', 'Concurrent think-aloud', 'Retrospective think-aloud', 'Reactivity bias'],
      slides: [
        {
          id: 'hci06-cw-4q',
          title: 'Cognitive Walkthrough: Auditing Step-by-Step Learnability',
          subtitle: 'Simulating a brand-new user with zero training on every single click',
          tag: 'Protocol',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Ask These 4 Questions at EVERY Action Step (Wharton et al., 1994)</div>
                <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  <li><strong>Goal Alignment:</strong> Will the user try to achieve the right effect right now? (Do they even know they need to create an API token before clicking Run?)</li>
                  <li><strong>Discoverability:</strong> Will the user notice the correct control is available? (Is it hidden inside a tiny ⋯ menu?)</li>
                  <li><strong>Association:</strong> Will the user associate the control’s label/icon with their goal? (Does a gear icon clearly mean “Billing”?)</li>
                  <li><strong>Feedback:</strong> If they click correctly, will they see clear progress toward the goal? (Did clicking “Apply” visibly change the state?)</li>
                </ol>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Heuristic Eval vs. Cognitive Walkthrough</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    • <strong>Heuristic Eval:</strong> Broad sweep across the whole app for general usability violations.<br />
                    • <strong>Cognitive Walkthrough:</strong> Narrow, laser-focused simulation of <strong>one exact task path</strong> for <strong>first-time novice learnability</strong>.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Concurrent vs. Retrospective Think-Aloud</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    • <strong>Concurrent (CTA):</strong> User talks <em>while</em> clicking — rich insights, but slows task time by 15–30%!<br />
                    • <strong>Retrospective (RTA):</strong> User works silently, then narrates while watching their own screen replay — preserves accurate timing!
                  </p>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think-Aloud is the single most common usability lab protocol, yet it carries a serious trap called <strong>reactivity bias</strong> (Ericsson &amp; Simon, 1993). Asking a participant “Explain <em>why</em> you clicked that” forces high-level rationalization that changes their problem-solving behavior and inflates task completion time!
              </p>
              <p>
                Rule of thumb: (1) For <strong>pure verbalization</strong> during CTA, only prompt “Keep talking,” never “Why are you doing that?” (2) Whenever you need clean <strong>benchmark timings or error rates</strong>, run silent tasks first and use <strong>Retrospective Think-Aloud (RTA)</strong> over the recording.
              </p>
            </>
          ),
        },
        {
          id: 'hci06-thinkaloud-check',
          title: 'Quick Check: Choosing a Non-Biased Think-Aloud Protocol',
          subtitle: 'Separate rich qualitative insight from valid task-completion timings',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="Your team needs BOTH valid median task-completion times (to compare Version A vs. Version B against a 60-second SLA) AND qualitative insights into why participants got confused."
              prompt="Which protocol minimizes reactivity bias in the timing measurements?"
              options={[
                { id: 'a', label: 'Have participants complete tasks silently while timed, then play back their screen recording for Retrospective Think-Aloud.' },
                { id: 'b', label: 'Ask participants to explain their reasoning out loud before every single click during the timed run.' },
                { id: 'c', label: 'Interrupt participants mid-task whenever they pause for 3 seconds to ask what they expected.' },
                { id: 'd', label: 'Run the session with 2 developers in the room answering questions to speed up the task.' },
              ]}
              correctId="a"
              explanation="Concurrent narration and moderator probing significantly slow participants down and alter strategy (reactivity bias), invalidating a 60-second SLA timing comparison. Silent timed execution followed by Retrospective Think-Aloud (RTA) over screen replay preserves clean timings while still capturing rich mental-model feedback."
            />
          ),
          notes: (
            <>
              <p>
                Notice how cleanly this connects qualitative debugging and quantitative benchmarking without letting one corrupt the other.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
