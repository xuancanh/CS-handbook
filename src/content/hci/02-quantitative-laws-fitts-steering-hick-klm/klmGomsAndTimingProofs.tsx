import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, MetricChart, StateTrace } from '@/primitives';

export const klmGomsAndTimingProofsTopic: Topic = {
  id: '03-klm-goms-and-timing-proofs',
  number: '2.3',
  title: 'KLM & GOMS Quantitative Timing Proofs',
  summary:
    'Predict expert error-free task completion times before writing a line of frontend code using Card–Moran–Newell’s Keystroke-Level Model and GOMS methods.',
  status: 'ready',
  sections: [
    {
      id: 'sec-klm-goms',
      number: '2.3.1',
      title: 'KLM Operators, Mental Prep Heuristics & GOMS Proofs',
      depth: 'internals',
      summary:
        'Master the six classic KLM timing operators (K, P, H, D, M, R), execute a complete side-by-side timing proof, and know when CPM-GOMS applies.',
      terms: ['KLM', 'GOMS', 'Selection Rule', 'CPM-GOMS', 'Mental Operator (M)', 'Homing (H)'],
      slides: [
        {
          id: 'hci-2-3-1-s1',
          title: 'The 6 Keystroke-Level Model (KLM) Operators',
          subtitle: 'Sum atomic operator durations to compare two designs objectively without guessing',
          tag: 'Reference Table',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Card, Moran &amp; Newell (1980) Standard Operator Durations
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Operator</th>
                    <th>Action</th>
                    <th>Typical Duration</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>K</td>
                    <td>Keystroke or mouse click</td>
                    <td className="mono">0.20 s (avg typist)</td>
                    <td>0.08 s fast, 0.28 s slow, 0.10 s button click</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>P</td>
                    <td>Point with mouse to target</td>
                    <td className="mono">1.10 s (avg)</td>
                    <td>Replace with exact Fitts T = a + b log₂(1+D/W) when known!</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--warn)' }}>H</td>
                    <td>Home hands keyboard ↔ mouse</td>
                    <td className="mono">0.40 s</td>
                    <td>Paid <strong>both</strong> ways if user switches back to typing!</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--teal)' }}>D(n, l)</td>
                    <td>Draw straight segments</td>
                    <td className="mono">0.9n + 0.16l s</td>
                    <td>n segments of total length l cm (rare in modern forms)</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>M</td>
                    <td>Mental preparation</td>
                    <td className="mono">1.35 s (1.2 s alt)</td>
                    <td>Recall command, verify target, decide next cognitive unit</td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--danger)' }}>R(t)</td>
                    <td>System response wait</td>
                    <td className="mono">t s</td>
                    <td>Only counted when user actually blocks waiting for UI</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              <strong>KLM</strong> is the simplest rigorous predictive model in engineering HCI. Given an <em>expert, error-free</em> task
              sequence (like deleting a line, archiving an email, or jumping to a file), you write out the physical actions — keystrokes
              (<code>K</code>), pointing (<code>P</code>), moving hands between devices (<code>H</code>), and brief mental pauses (<code>M</code>) —
              and sum their empirically calibrated constants. Notice <strong>H (0.40 s)</strong>: every keyboard→mouse→keyboard round-trip adds
              0.80 s of pure hand travel! That single fact explains why software engineers defend Vim, command palettes, and keyboard shortcuts.
            </p>
          ),
        },
        {
          id: 'hci-2-3-1-s2',
          title: 'Worked Proof: Archiving 1 Email — Toolbar Click vs. Shortcut',
          subtitle: 'Step-by-step KLM comparison assuming hands start on the keyboard',
          tag: 'Worked Proof',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="Side-by-Side KLM Trace: Method A (Mouse) vs. Method B (Keyboard 'e')"
                columns={['Step / Operator', 'Mouse Toolbar (s)', 'Shortcut Key (s)']}
                steps={[
                  {
                    label: 'Mental Plan',
                    summary: 'User decides to archive the currently focused message.',
                    state: { 'Method A (Mouse)': 'M = 1.35 s (start)', 'Method B (Key e)': 'M = 1.35 s (start)', 'Cumulative Δ': '0.00 s' },
                  },
                  {
                    label: 'Hand Homing',
                    summary: 'Mouse method must move right hand from keyboard home row to mouse (H = 0.40 s).',
                    state: { 'Method A (Mouse)': '1.35 + H(0.40) = 1.75 s', 'Method B (Key e)': '1.35 s (no H!)', 'Cumulative Δ': '+0.40 s faster (Key)' },
                  },
                  {
                    label: 'Point & Click vs. Keypress',
                    summary: 'Mouse aims at Archive icon (P=1.10s) and clicks (K=0.10s). Key method presses e (K=0.20s).',
                    status: 'ok',
                    state: { 'Method A (Mouse)': '1.75 + P(1.10) + K(0.10) = 2.95 s', 'Method B (Key e)': '1.35 + K(0.20) = 1.55 s', 'Cumulative Δ': '+1.40 s faster (Key)' },
                  },
                  {
                    label: 'Home Back to Keyboard',
                    summary: 'Mouse method returns hand to keyboard to keep typing replies (H = 0.40 s).',
                    status: 'ok',
                    state: { 'Method A (Mouse)': '2.95 + H(0.40) = 3.35 s TOTAL', 'Method B (Key e)': '1.55 s TOTAL', 'Cumulative Δ': '2.16× speedup (-1.80 s)' },
                  },
                ]}
              />
              <MetricChart
                title="Time per 100 Archived Emails (Total Saved = 3 Full Minutes!)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Toolbar Mouse Click', sublabel: 'M H P K H = 3.35 s/msg', value: 335, displayValue: '335 s (5m 35s)', tone: 'danger' },
                  { label: 'Keyboard Shortcut (e)', sublabel: 'M K = 1.55 s/msg', value: 155, displayValue: '155 s (2m 35s)', tone: 'ok' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Walk through the four trace steps carefully. Notice the classic <strong>KLM M-heuristic</strong>: place <code>M</code> before
              every string of actions forming a single cognitive chunk, then <em>delete</em> any <code>M</code> strictly anticipated by a previous
              decision (for example, between pressing Down and clicking once your eyes already sit on the button). Even with just one shared
              <code>M</code>, saving <code>H + P + H</code> cuts time from <strong>3.35 s</strong> to <strong>1.55 s</strong> — a 2.16× win!
            </p>
          ),
        },
        {
          id: 'hci-2-3-1-s3',
          title: 'GOMS & CPM-GOMS: Beyond Serial Keystrokes',
          subtitle: 'Modeling parallel eye-hand-mind pipelines in high-throughput apps',
          tag: 'Deep Internals & SOTA',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>GOMS Family Components</div>
                  <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                    <li><strong>G — Goals:</strong> What the user tries to achieve (e.g., “Rename variable”).</li>
                    <li><strong>O — Operators:</strong> Primitive perceptual, cognitive, or motor actions.</li>
                    <li><strong>M — Methods:</strong> Step-by-step recipes (e.g., <code>F2</code> vs. right-click Rename).</li>
                    <li><strong>S — Selection Rules:</strong> IF–THEN logic choosing which Method fires.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>When to Use CPM-GOMS</div>
                  <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    Serial KLM assumes humans do one thing at a time. Experts <strong>overlap</strong> vision, cognition, and hand travel
                    (e.g., moving the cursor while reading the next row). <strong>CPM-GOMS</strong> (Critical Path Method) maps those three tracks
                    as a DAG and predicts the bottleneck path — famously saving NYNEX telephone operators millions of dollars per year.
                  </p>
                </div>
              </div>
              <Callout kind="pitfall" title="Blind Spot of KLM / GOMS">
                KLM assumes <strong>zero learning time, zero errors, and zero fatigue</strong>. Never use a 1.8 s KLM victory to justify an
                undiscoverable shortcut-only workflow for casual consumers — pair fast expert paths (shortcuts) with visible signifiers (buttons)!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              <strong>GOMS</strong> generalizes KLM by adding branching <strong>Selection Rules</strong> (“if file is in top 5 visible rows,
              click directly; else press <code>Cmd+K</code>”). Meanwhile, 2024–2026 research uses computational RL/Bayesian user models
              (<strong>Computational Rationality</strong>, e.g., Oulasvirta &amp; Howes) to simulate error-prone novices and visually-guided
              searching directly in UI prototypes — extending classic KLM beyond perfect experts.
            </p>
          ),
        },
        {
          id: 'hci-2-3-1-s4',
          title: 'Retrieval Check: KLM Timing Analysis',
          subtitle: 'Check your hand calculation including homing cost',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="An expert's hands start on the keyboard. Using KLM (M = 1.35 s, H = 0.40 s, P = 1.10 s, click K = 0.10 s, key K = 0.20 s), which formula gives the total time to home to the mouse, point to a toolbar Save icon, click it, and return hands to the keyboard?"
              options={[
                { id: 'a', label: 'M + P + K = 2.55 s' },
                { id: 'b', label: 'H + K = 0.50 s' },
                { id: 'c', label: 'M + K + K = 1.75 s' },
                { id: 'd', label: 'M + H + P + K + H = 3.35 s' },
              ]}
              correctId="d"
              explanation="You must count the mental preparation (M=1.35), homing keyboard→mouse (H=0.40), pointing (P=1.10), mouse click (K=0.10), and homing mouse→keyboard (H=0.40): 1.35 + 0.40 + 1.10 + 0.10 + 0.40 = 3.35 s."
            />
          ),
          notes: (
            <p>
              Always double-check whether the task ends with hands back on the keyboard. Forgetting the second <code>H (0.40 s)</code> is the
              #1 mistake in KLM timing proofs!
            </p>
          ),
        },
      ],
    },
  ],
};
