import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { AiTrustCalibrationHitlLab } from './labs/AiTrustCalibrationHitlLab';

function StreamingTimelineSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="LLM streaming timeline showing Time to First Token TTFT, inter-token latency ITL, stop-generation control, and total completion time"
    >
      <line x1="40" y1="68" x2="780" y2="68" stroke="var(--border-strong)" strokeWidth="2" />
      <circle cx="46" cy="68" r="5" fill="var(--text)" />
      <text x="46" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Send</text>

      {/* TTFT phase */}
      <rect x="52" y="54" width="166" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="135" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">TTFT (target ≤ 0.8 s)</text>

      {/* Token streaming phase */}
      <rect x="224" y="54" width="490" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="469" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Streaming tokens (ITL ~20–40 ms/token ≈ natural reading pace)</text>

      <circle cx="720" cy="68" r="5" fill="var(--accent)" />
      <text x="720" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Done</text>

      {/* Annotation boxes */}
      <rect x="40" y="102" width="232" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="156" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">During TTFT Wait</text>
      <text x="156" y="140" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Show concrete stage: “Searching 4 docs…”</text>
      <text x="156" y="156" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">(not a frozen blank box)</text>

      <rect x="294" y="102" width="232" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">During Token Stream</text>
      <text x="410" y="140" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Lock scroll if user scrolled UP to read!</text>
      <text x="410" y="156" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Avoid jittery Markdown re-layout</text>

      <rect x="548" y="102" width="232" height="68" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="664" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Always-On Steering</text>
      <text x="664" y="140" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Expose “Stop” + AbortController</text>
      <text x="664" y="156" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">Keep partial output editable</text>
    </svg>
  );
}

export const streamingGenUiHitlTopic: Topic = {
  id: 'streaming-genui-hitl',
  number: '8.2',
  title: 'Streaming UX, Generative UI & HITL Agent Approvals',
  summary:
    'TTFT & streaming scroll invariants, bounded schema-validated Generative UI (GenUI), risk-tiered Human-in-the-Loop (HITL) approval UX for autonomous agents, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'streaming-ux-ttft',
      number: '8.2.1',
      title: 'Streaming UX, TTFT & Progressive Disclosure',
      depth: 'concept',
      summary:
        'Apply Chapter 5’s perceptual latency thresholds to LLM token streaming, stage indicators, auto-scroll etiquette, and instant cancellation.',
      terms: ['TTFT', 'ITL', 'Auto-scroll lock', 'AbortController', 'Progressive disclosure'],
      slides: [
        {
          id: 'hci08-stream-diagram',
          title: 'Token Streaming Timeline: Making a 12-Second Generation Feel Alive',
          subtitle: 'Connecting LLM serving metrics directly to Miller/Card perception bands',
          tag: 'Core Diagram',
          visual: <StreamingTimelineSvg />,
          notes: (
            <>
              <p>
                A non-streaming 12-second LLM response drops straight into the <strong>&gt; 10 s abandonment zone</strong> from Chapter 5! Streaming slices that wait into two human-friendly pieces:
              </p>
              <ul>
                <li><strong>TTFT (Time to First Token):</strong> Keep ≤ 800 ms so thought remains unbroken. For reasoning models or RAG pipelines that take 2–8 s before output begins, stream <em>honest progress steps</em> (“Reading 3 invoices → Verifying tax rules”).</li>
                <li><strong>ITL (Inter-Token Latency):</strong> 20–40 ms/token matches comfortable human reading speed (~300–500 words/min) so users can begin absorbing and even stop a wrong answer after sentence 1!</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci08-stream-triage',
          title: 'Three Classic Streaming Bugs That Infuriate Users',
          subtitle: 'Scroll hijacking, broken Markdown flicker, and un-cancellable runs',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Auto-Scroll Hijack</div>
                <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                  User scrolls up to read paragraph 2; every new token yanks the viewport back to the bottom! <strong>Fix:</strong> Track bottom proximity; pause auto-scroll the instant the user scrolls up, show a subtle “Jump to latest ↓” pill.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Table / Code Flicker</div>
                <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                  Partial Markdown blocks (<code>**bold</code> or half-built tables) flash raw asterisks and shift height violently. <strong>Fix:</strong> Buffer incomplete tokens per AST block or use streaming-safe parsers + reserved min-heights.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">3. Phantom Stop Button</div>
                <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                  UI hides the spinner but server keeps executing tool calls and billing tokens! <strong>Fix:</strong> Wire <code>AbortController</code> end-to-end so Stop cancels upstream inference AND preserves partial text so users can steer from it.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how streaming shifts power back to the user: reading paragraph 1 while paragraph 3 generates lets a sharp user spot a misunderstood constraint in 2 seconds and hit <strong>Stop &amp; Steer</strong> instead of waiting 15 seconds for a wall of wasted text.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'generative-ui-patterns',
      number: '8.2.2',
      title: 'Generative UI (GenUI) & Bounded Component Schemas',
      depth: 'mechanism',
      summary:
        'Why chat text is a poor container for structured decisions, and how constrained schema-validated component rendering beats raw generated HTML.',
      terms: ['Generative UI', 'Tool-call UI', 'Schema validation', 'Direct editability', 'Sandboxed iframe'],
      slides: [
        {
          id: 'hci08-genui-trace',
          title: 'State Trace: Safe Tool-Driven Generative UI',
          subtitle: 'Composing trusted design-system components from validated JSON — never arbitrary untrusted markup',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Booking Comparison Rendered via Schema-Validated GenUI"
              columns={['Stage', 'State', 'Safety / UX Property']}
              steps={[
                {
                  label: '1. User Prompt',
                  summary: '“Find nonstop flights to Tokyo under $900 next Friday.”',
                  status: 'normal',
                  state: { mode: 'text → structured intent', uiRendered: 'progress chip (“Searching flights…”)', security: 'read-only query' },
                },
                {
                  label: '2. Typed Tool Output',
                  summary: 'Model emits structured JSON validated against Zod/JSON Schema — NOT raw HTML/JS.',
                  status: 'ok',
                  state: { schemaCheck: 'PASS (3 items, ISO dates, price ≥ 0)', fallback: 'graceful text summary if invalid', xssRisk: 'zero (React allow-list)' },
                },
                {
                  label: '3. Design-System Card',
                  summary: 'App renders native sortable FlightCard list with accessible contrast & tokens (Ch. 7!).',
                  status: 'ok',
                  state: { interaction: 'filter, sort, compare side-by-side', provenance: 'carrier link + timestamp per price', keyboardNav: 'full ARIA support' },
                },
                {
                  label: '4. User Direct Edit',
                  summary: 'User tweaks return date directly on the date-picker widget — no verbose re-prompting!',
                  status: 'ok',
                  state: { control: 'hybrid chat + direct manipulation', agentSync: 'state synced back into conversation context', undo: '1-click revert' },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                <strong>Text chat is a terrible UI for comparison, spatial editing, and precision filtering.</strong> Generative UI (GenUI) bridges conversational AI with the Direct Manipulation strengths from Chapter 5.
              </p>
              <p>
                Crucial security &amp; design-system boundary: 2024–2026 production teams prefer <strong>bounded component catalogs</strong> (AI selects from pre-audited, token-compliant, accessible React/SwiftUI components via typed JSON schemas) over executing arbitrary LLM-generated HTML/JS. Whenever open-ended artifact rendering is needed, isolate it inside a strict cross-origin sandboxed iframe with zero cookie/auth access.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'hitl-approval-ux',
      number: '8.2.3',
      title: 'HITL Approval UX for Autonomous Agents (2024–2026)',
      depth: 'sota',
      summary:
        'Design risk-tiered approval gates that prevent approval fatigue, expose exact diffs and blast radius, and enforce reversible capability scoping.',
      terms: ['HITL', 'Approval fatigue', 'Diff preview', 'Capability scoping', 'Blast radius'],
      slides: [
        {
          id: 'hci08-hitl-seq',
          title: 'Anatomy of a High-Signal HITL Agent Approval Checkpoint',
          subtitle: 'Preventing rubber-stamping via diff previews, scoped permissions, and dry-run plans',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="Risk-Tiered Autonomous Agent Execution & Approval Loop"
              actors={[
                { id: 'agent', label: 'AI Agent', sublabel: 'Planner' },
                { id: 'policy', label: 'Policy Gate', sublabel: 'Risk Classifier' },
                { id: 'human', label: 'Human Reviewer', sublabel: 'HITL Checkpoint' },
                { id: 'tool', label: 'External System', sublabel: 'DB / Email / Git' },
              ]}
              steps={[
                {
                  from: 'agent',
                  to: 'policy',
                  label: 'Propose tool call: refund_charge($450, order_891)',
                  detail: 'Policy engine classifies blast radius = External Financial, reversible = false → Risk Tier: HIGH.',
                  cost: '0 ms local rule',
                },
                {
                  from: 'policy',
                  to: 'human',
                  label: 'Pause & render minimal diff card',
                  detail: 'Shows exact recipient, dollar amount, policy reason citation, and 3 explicit choices: Approve Once / Edit / Deny.',
                  cost: 'No raw JSON wall!',
                  kind: 'fault',
                },
                {
                  from: 'human',
                  to: 'policy',
                  label: 'Approve Once (scoped capability token)',
                  detail: 'Token permits ONLY refund_charge on order_891 ≤ $450 for 60 s — never grants blank “allow all refunds.”',
                  cost: 'Least privilege',
                  kind: 'return',
                },
                {
                  from: 'policy',
                  to: 'tool',
                  label: 'Execute & log immutable audit trail',
                  detail: 'Records actor, agent proposal, diff approved, timestamp, and reversal handle (if any) for post-hoc inspection.',
                  cost: 'Auditable',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                The #1 failure mode of agentic HITL in 2024–2026 is <strong>Approval Fatigue</strong>: if your coding or workflow agent asks “Allow read file? Allow ls? Allow grep?” 40 times in a row, humans blindly mash Enter — and accidentally approve <code>rm -rf</code> or a production DB drop on popup #41!
              </p>
              <p>
                Fix: <strong>Auto-execute low-risk reversible reads</strong>, batch/summarize routine drafts, and reserve prominent high-friction HITL cards strictly for <em>external, irreversible, or high-blast-radius</em> mutations — always rendered as a human-readable <strong>before/after diff</strong> instead of a raw escaped JSON blob.
              </p>
            </>
          ),
        },
        {
          id: 'hci08-hitl-check',
          title: 'Quick Check: Preventing Agent Approval Fatigue',
          subtitle: 'Design risk-tiered gates that keep human vigilance sharp where it counts',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="An internal DevOps AI agent prompts engineers with an identical modal dialog ('Approve / Cancel') for EVERY step: reading logs, running git status, creating a local branch, AND executing a DROP TABLE on production."
              prompt="What is the biggest UX security flaw in this design, and what fixes it?"
              options={[
                { id: 'a', label: 'Add a bright animated countdown timer forcing engineers to approve within 5 seconds.' },
                { id: 'b', label: 'Remove all confirmation dialogs so engineers stop getting annoyed.' },
                { id: 'c', label: 'Uniform friction causes approval fatigue and blind rubber-stamping; auto-run safe reads, notify+undo reversible edits, and reserve diff-based / dual-approval gates strictly for irreversible high-blast-radius actions.' },
                { id: 'd', label: 'Display the full raw base64-encoded SQL payload so reviewers can inspect every byte.' },
              ]}
              correctId="c"
              explanation="When trivial reads trigger the same modal as irreversible production drops, users habituate into clicking Approve reflexively (approval fatigue). Tiering friction by blast radius and reversibility keeps human attention focused on the few actions that truly warrant scrutiny."
            />
          ),
          notes: (
            <>
              <p>
                Pair this with <strong>scoped, expiring approval tokens</strong> (“Allow this single refund once”) rather than permanent global permissions, and always maintain a global <strong>Pause / Kill Switch</strong> for autonomous multi-step loops.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ai-trust-hitl-lab-section',
      number: '8.2.4',
      title: 'Interactive Lab: Horvitz Utility, Trust Calibration & HITL Tiers',
      depth: 'mechanism',
      summary:
        'Explore live expected-utility thresholds, watch overconfidence inflate Automation Bias, and inspect risk-tiered agent approval patterns.',
      terms: ['Overconfidence', 'Underconfidence', 'Blast-radius tiering', 'Appropriate reliance'],
      slides: [
        {
          id: 'hci08-lab-slide',
          title: 'Experiment: Calibrate Trust & Inspect HITL Escalation Rules',
          subtitle: 'Adjust error costs, dialog friction, and UI confidence shift in real time',
          tag: 'Interactive Lab',
          visual: <AiTrustCalibrationHitlLab />,
          notes: (
            <>
              <p>Try these three quick experiments in the lab above:</p>
              <ol>
                <li>Drag <strong>U(Wrong Act)</strong> from −85 to −150 (high-risk irreversible action) and watch the <strong>Auto threshold (p₂)</strong> climb toward 0.91+.</li>
                <li>Increase <strong>UI Confidence Shift</strong> to <strong>+20%</strong> (overconfident LLM!) and watch <strong>Automation Bias</strong> spike while <strong>Correct Rejection</strong> falls.</li>
                <li>Step through all four agent actions (<code>read</code> → <code>draft</code> → <code>send</code> → <code>drop</code>) to contrast silent execution, undoable notify, explicit diff approval, and dual-approval gates.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'hci08-wrap-triage',
          title: 'Staff Production Checklist for Human–AI Products',
          subtitle: 'Five invariants tying Chapters 5–8 together',
          tag: 'Synthesis',
          visual: (
            <Callout kind="invariant" title="Five Production Invariants Before Shipping Any AI Agent">
              <ol style={{ margin: '6px 0 0', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
                <li><strong>Perceived latency (Ch. 5):</strong> Stream honest stage labels during TTFT; preserve partial text and wire real <code>AbortController</code> cancellation.</li>
                <li><strong>Measured evaluation (Ch. 6):</strong> Track Appropriate Reliance (accepted-when-right vs. rejected-when-wrong) in counterbalanced studies — never just thumbs-up rates.</li>
                <li><strong>Accessible design tokens (Ch. 7):</strong> Render bounded schema-validated components obeying contrast and redundant non-color coding.</li>
                <li><strong>Calibrated trust (Ch. 8):</strong> Show inspectable verbatim citations and honest missing-evidence warnings — never uncalibrated precision percentages.</li>
                <li><strong>Risk-tiered HITL (Ch. 8):</strong> Match friction to blast radius × reversibility with diff previews, least-privilege tokens, and immutable audit logs.</li>
              </ol>
            </Callout>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly every concept from Chapters 5–8 interlocks in real-world 2026 software engineering: perceptual latency makes streaming feel responsive, rigorous human experimentation proves whether your AI truly helps, design tokens keep Generative UI accessible across devices, and calibrated HITL gates keep autonomous agents safe.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
