import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment } from '@/primitives';
import { NormanGulfsSignifierLab } from './labs/NormanGulfsSignifierLab';

function SevenStageCycleSvg() {
  return (
    <svg
      viewBox="0 0 780 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Norman seven-stage action cycle showing the Gulf of Execution on the left and Gulf of Evaluation on the right"
    >
      <defs>
        <marker id="ncArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
        </marker>
      </defs>
      {/* Goal Box */}
      <rect x="275" y="10" width="230" height="44" rx="22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="390" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        1. Goal (What I want to happen)
      </text>

      {/* Gulf of Execution */}
      <rect x="24" y="68" width="330" height="124" rx="10" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeDasharray="5 3" />
      <text x="189" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Gulf of Execution — “How do I act on this?”
      </text>
      {[
        { y: 100, t: '2. Plan — formulate action strategy' },
        { y: 130, t: '3. Specify — pick exact control/gesture' },
        { y: 160, t: '4. Perform — click, tap, type, speak' },
      ].map((st) => (
        <g key={st.t}>
          <rect x="44" y={st.y} width="290" height="24" rx="6" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
          <text x="189" y={st.y + 16} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">{st.t}</text>
        </g>
      ))}

      {/* Gulf of Evaluation */}
      <rect x="426" y="68" width="330" height="124" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeDasharray="5 3" />
      <text x="591" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--teal)">
        Gulf of Evaluation — “What just happened?”
      </text>
      {[
        { y: 160, t: '5. Perceive — notice visual/audio change' },
        { y: 130, t: '6. Interpret — decode meaning of state' },
        { y: 100, t: '7. Compare — did it satisfy my Goal?' },
      ].map((st) => (
        <g key={st.t}>
          <rect x="446" y={st.y} width="290" height="24" rx="6" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
          <text x="591" y={st.y + 16} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">{st.t}</text>
        </g>
      ))}

      {/* Physical World */}
      <rect x="240" y="206" width="300" height="44" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <text x="390" y="232" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        The World / Software Interface
      </text>

      {/* Connecting arrows */}
      <line x1="305" y1="54" x2="215" y2="68" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#ncArrow)" />
      <line x1="215" y1="192" x2="295" y2="206" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#ncArrow)" />
      <line x1="485" y1="206" x2="565" y2="192" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#ncArrow)" />
      <line x1="565" y1="68" x2="475" y2="54" stroke="var(--text-muted)" strokeWidth="1.5" markerEnd="url(#ncArrow)" />
    </svg>
  );
}

export const normanActionCycleAndSignifiersTopic: Topic = {
  id: '03-norman-action-cycle-and-signifiers',
  number: '1.3',
  title: 'Affordances, Signifiers & Norman’s Seven-Stage Action Cycle',
  summary:
    'Separate real physical possibilities (affordances) from perceivable cues (signifiers), bridge the Gulfs of Execution and Evaluation, and diagnose broken UIs interactively.',
  status: 'ready',
  sections: [
    {
      id: 'sec-affordances-signifiers',
      number: '1.3.1',
      title: 'Affordances vs. Signifiers, Constraints & Natural Mapping',
      depth: 'mechanism',
      summary:
        'Why designers constantly confuse “what a thing can do” with “what tells the user it can do it” — and how to fix false signifiers.',
      terms: ['Affordance', 'Signifier', 'Anti-Affordance', 'Natural Mapping', 'Gulf of Execution', 'Gulf of Evaluation'],
      slides: [
        {
          id: 'hci-1-3-1-s1',
          title: 'Affordance vs. Signifier: The Most Misused Pair in Design',
          subtitle: 'Gibson’s relation (can I?) vs. Norman’s cue (how do I know?)',
          tag: 'Concept Primer',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--accent)' }}>Affordance (Relation)</div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                      The real relationship between an object’s properties and an agent’s capabilities. A glass window <em>affords</em> seeing
                      through and breaking — it does <strong>not</strong> afford walking through (that’s an <strong>anti-affordance</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ok)' }}>Signifier (Perceivable Cue)</div>
                    <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                      Any visible, audible, or tactile mark that communicates <em>where and how</em> to act: a painted “PUSH” plate,
                      an underlined link, a button drop-shadow, a hover cursor, or a drag handle (⋮⋮).
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Digital Rule of Thumb">
                Every pixel on a touch glass screen physically affords tapping equally. So when engineers say “this button has great affordance,”
                they almost always mean it has a clear <strong>signifier</strong>. Flat UI trends that erase button borders destroy signifiers
                and spike Gulf of Execution errors.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Don Norman himself revised his famous book in 2013 to separate these two ideas because software teams kept mixing them up.
              An <strong>affordance</strong> is simply what actions are physically or logically possible — for instance, a hidden gesture
              “swipe left to delete” <em>affords</em> deletion, even if nobody knows it exists! A <strong>signifier</strong> is the perceivable
              signal (a peeked red trash icon, chevron, or subtle label) that reveals the hidden affordance. Designing without signifiers forces
              users to guess.
            </p>
          ),
        },
        {
          id: 'hci-1-3-1-s2',
          title: 'Norman’s Seven-Stage Action Cycle & Two Gulfs',
          subtitle: 'Every failed interaction stalls in either Execution (left) or Evaluation (right)',
          tag: 'Visual Diagram',
          visual: <SevenStageCycleSvg />,
          notes: (
            <p>
              Trace a complete loop from top to bottom and back up. You start with a <strong>Goal</strong> (“delete this draft”).
              Descending the left side crosses the <strong>Gulf of Execution</strong>: formulate a plan, pick which UI control matches it,
              and physically click or tap. Ascending the right side crosses the <strong>Gulf of Evaluation</strong>: perceive that something
              changed on screen, interpret what the change means, and compare it against your original goal.
              When a user says “I didn’t know where to click,” the Gulf of Execution is too wide. When they say “Did my payment actually go through?”,
              the Gulf of Evaluation is too wide!
            </p>
          ),
        },
        {
          id: 'hci-1-3-1-s3',
          title: 'Interactive Lab: Diagnose & Bridge Both Gulfs',
          subtitle: 'Toggle Signifiers, Natural Mapping, Feedback & Undo across classic design failures',
          tag: 'Interactive Lab',
          visual: <NormanGulfsSignifierLab />,
          notes: (
            <p>
              Pick any of the four classic failures (Silent Auto-Save Icon, Flat Plate Glass Door, 4-Burner Inline Knobs, or Destructive Modal).
              Watch the live friction bars for both gulfs, click individual stages of the 7-stage cycle to see the exact breakdown, and toggle
              <strong> Clear Signifier</strong>, <strong>Natural Mapping</strong>, <strong>Immediate Feedback</strong>, and <strong>Undo</strong>
              to observe which interventions shrink which gulf!
            </p>
          ),
        },
        {
          id: 'hci-1-3-1-s4',
          title: 'Retrieval Check: Execution vs. Evaluation & Signifiers',
          subtitle: 'Pinpoint the exact gulf when feedback is silent',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A user presses a well-labeled 'Deploy to Production' button. The button stays visually identical for 14 seconds with no spinner, toast, or status change, so the user clicks it two more times. Which gulf failed?"
              options={[
                { id: 'a', label: 'Gulf of Execution — the user could not find the button.' },
                { id: 'b', label: 'Affordance failure — HTML buttons cannot trigger HTTP requests.' },
                { id: 'c', label: 'Gulf of Evaluation (Perceive/Interpret) — silent feedback prevented confirming the action started.' },
                { id: 'd', label: 'Gestalt Closure — the border radius hid the button label.' },
              ]}
              correctId="c"
              explanation="The user crossed the Gulf of Execution easily (found and clicked the labeled button). Without immediate feedback (<100 ms state change to 'Deploying…' plus idempotent button disable), the Gulf of Evaluation stays wide open, causing duplicate clicks."
            />
          ),
          notes: (
            <p>
              Notice how a pure HCI flaw (missing Gulf of Evaluation feedback) turns directly into a distributed-systems outage (triple production
              deploys). Good UI engineers always pair instant visual acknowledgement with backend idempotency keys.
            </p>
          ),
        },
      ],
    },
  ],
};
