import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment } from '@/primitives';

function HtaTreeSvg() {
  return (
    <svg
      viewBox="0 0 780 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hierarchical Task Analysis tree for refunding a duplicate invoice with Goals, sub-goals, and Plan rules"
    >
      {/* Root Goal */}
      <rect x="255" y="12" width="270" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="390" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">0. Issue Duplicate-Charge Refund</text>
      <text x="390" y="47" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Plan 0: Do 1 → 2 → (3 if &gt;$500) → 4</text>

      {/* Connector lines */}
      <line x1="390" y1="56" x2="390" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="95" y1="76" x2="685" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" />
      {[95, 290, 490, 685].map((x) => (
        <line key={x} x1={x} y1="76" x2={x} y2="92" stroke="var(--border-strong)" strokeWidth="1.5" />
      ))}

      {/* Level 1 */}
      {[
        { x: 15, w: 160, title: '1. Verify Duplicate', sub: 'Match txn ID & amount', c: 'var(--teal)' },
        { x: 210, w: 160, title: '2. Select Refund Mode', sub: 'Full vs. partial credit', c: 'var(--purple)' },
        { x: 410, w: 160, title: '3. Manager Approval', sub: 'Only when total > $500', c: 'var(--warn)' },
        { x: 605, w: 160, title: '4. Confirm & Notify', sub: 'Send receipt + undo window', c: 'var(--ok)' },
      ].map((n) => (
        <g key={n.title}>
          <rect x={n.x} y="92" width={n.w} height="52" rx="7" fill="var(--bg-elevated)" stroke={n.c} strokeWidth="1.8" />
          <text x={n.x + n.w / 2} y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={n.c}>{n.title}</text>
          <text x={n.x + n.w / 2} y="131" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">{n.sub}</text>
        </g>
      ))}

      {/* Sub-operations under 1 */}
      <line x1="95" y1="144" x2="95" y2="168" stroke="var(--teal)" strokeWidth="1.5" />
      <line x1="50" y1="168" x2="145" y2="168" stroke="var(--teal)" strokeWidth="1.5" />
      <line x1="50" y1="168" x2="50" y2="180" stroke="var(--teal)" strokeWidth="1.5" />
      <line x1="145" y1="168" x2="145" y2="180" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="10" y="180" width="80" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="50" y="199" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">1.1 Search</text>
      <text x="50" y="213" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">by customer</text>
      <rect x="100" y="180" width="90" height="44" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
      <text x="145" y="199" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--teal)">1.2 Compare</text>
      <text x="145" y="213" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">timestamps</text>

      {/* Bottleneck callout under 3 */}
      <rect x="400" y="166" width="180" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeDasharray="4 2" />
      <text x="490" y="187" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">Bottleneck Found by HTA!</text>
      <text x="490" y="202" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">Support copies ID into Slack</text>
      <text x="490" y="215" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">and waits ~4 h for approval.</text>
    </svg>
  );
}

export const needfindingAndTaskAnalysisTopic: Topic = {
  id: '01-needfinding-and-task-analysis',
  number: '3.1',
  title: 'Contextual Inquiry & Hierarchical Task Analysis (HTA)',
  summary:
    'Discover what users actually do instead of what they claim in surveys, then decompose real goals, conditions, and plans into a clear task hierarchy.',
  status: 'ready',
  sections: [
    {
      id: 'sec-contextual-inquiry',
      number: '3.1.1',
      title: 'Contextual Inquiry & Breaking the Self-Report Fallacy',
      depth: 'concept',
      summary:
        'Why asking “what feature do you want?” fails — and how the 4 principles of Contextual Inquiry uncover hidden workarounds.',
      terms: ['Needfinding', 'Contextual Inquiry', 'Master–Apprentice Model', 'Tacit Knowledge', 'HTA', 'Plan Rule'],
      slides: [
        {
          id: 'hci-3-1-1-s1',
          title: 'The Problem: Why Feature Surveys Lie (Politely)',
          subtitle: 'People are experts at doing work, not at recalling every step aloud',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Why Observation Beats Interviews Alone
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', lineHeight: 1.55 }}>
                  Ask nurses or SREs in a conference room how they handle alerts and they describe the <em>ideal textbook checklist</em>.
                  Sit beside them at 2:00 PM during real work and you see sticky notes taped to monitors, dual spreadsheets, and Slack backchannels.
                  That invisible gap between “official process” and “actual work” is called <strong>tacit knowledge</strong>.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                {[
                  { t: '1. Context', d: 'Observe in the real environment (desk, clinic, factory floor) while live work happens — never just a sterile lab script.' },
                  { t: '2. Partnership', d: 'Adopt the Master–Apprentice stance: the user is the master doing work; you interrupt gently to ask “why did you check that tab?”' },
                  { t: '3. Interpretation', d: 'Share your hypothesis live (“Sounds like you export CSV just to filter duplicates?”) so the user can correct you immediately.' },
                  { t: '4. Focus', d: 'Keep a clear research question (e.g., refund approvals) so conversations stay sharp without forcing a rigid questionnaire.' },
                ].map((x) => (
                  <div key={x.t} className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.83rem', color: 'var(--text)' }}>{x.t}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.45 }}>{x.d}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              <strong>Contextual Inquiry</strong> (Beyer &amp; Holtzblatt) is the gold-standard needfinding method for complex software.
              Memorize the four principles shown on canvas: <strong>Context, Partnership, Interpretation, Focus</strong>. Unlike passive
              ethnography (silently watching), you behave like an eager apprentice: when the expert clicks a weird shortcut or pastes data into
              a second monitor, you immediately ask why and verify your mental model right then and there.
            </p>
          ),
        },
        {
          id: 'hci-3-1-1-s2',
          title: 'Hierarchical Task Analysis (HTA): Goals, Operations & Plans',
          subtitle: 'Turn messy field notes into a structured decomposition of real work',
          tag: 'Visual Diagram',
          visual: <HtaTreeSvg />,
          notes: (
            <p>
              Once you observe 5–8 sessions, <strong>Hierarchical Task Analysis (HTA)</strong> turns raw anecdotes into an engineering artifact.
              Notice three parts: (1) <strong>Goals</strong> (numbered boxes — what must be true, NOT which button is clicked!);
              (2) <strong>Sub-goals / Operations</strong> (stopping when further breakdown no longer helps design decisions — the <em>P × C rule</em>,
              Probability of error × Cost of error); and (3) <strong>Plans</strong> (explicit branching/ordering logic: “Do 1 → 2 → 3 if &gt;$500 → 4”).
              Look at Box 3: HTA immediately revealed a 4-hour Slack copy-paste bottleneck that a simple feature list would have buried!
            </p>
          ),
        },
        {
          id: 'hci-3-1-1-s3',
          title: 'Worked Contrast: Feature Request vs. Needfinding Insight',
          subtitle: 'Always separate the user’s proposed solution from the underlying goal',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)' }}>Literal Quote (Trap)</div>
                  <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                    “Please add a <strong>faster CSV export button</strong> on the Billing page so I can open Excel faster.”
                  </p>
                  <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    If you obey literally, you shave 3 seconds off an awkward 10-minute workaround.
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)' }}>Contextual Inquiry Finding (Goal)</div>
                  <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', margin: '0.35rem 0 0', lineHeight: 1.5 }}>
                    Users only exported to Excel because the Billing UI lacked a <strong>“Same-amount within 24h” duplicate filter</strong>!
                  </p>
                  <div style={{ fontSize: '0.77rem', color: 'var(--ok)', marginTop: 6 }}>
                    One native filter eliminates the entire export-to-Excel detour (90% time reduction).
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              This is Henry Ford’s aphorism made operational: users report symptoms accurately, yet prescribe solutions constrained by today’s
              broken UI. Watching <em>why</em> they export CSV uncovers the real missing primitive (duplicate detection).
            </p>
          ),
        },
        {
          id: 'hci-3-1-1-s4',
          title: 'Retrieval Check: Contextual Inquiry & HTA',
          subtitle: 'Spot the core difference between passive surveys and Master–Apprentice inquiry',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which action best illustrates the Interpretation principle of Contextual Inquiry?"
              options={[
                { id: 'a', label: 'Refusing to speak for the entire 60-minute observation session.' },
                { id: 'b', label: 'Immediately paraphrasing what you just saw (“It looks like you copied the invoice ID into Slack to get a threshold sign-off — is that right?”) so the user can confirm or correct it live.' },
                { id: 'c', label: 'Sending a 25-question multiple-choice survey two weeks after the interview.' },
                { id: 'd', label: 'Removing Plan rules from an HTA tree to focus only on button pixel colors.' },
              ]}
              correctId="b"
              explanation="Interpretation means checking your hypotheses directly with the user during the session, turning raw observation into validated shared understanding before leaving the room."
            />
          ),
          notes: (
            <p>
              Checking your interpretation <em>on the spot</em> prevents researcher confirmation bias from poisoning the synthesis deck days later.
            </p>
          ),
        },
      ],
    },
  ],
};
