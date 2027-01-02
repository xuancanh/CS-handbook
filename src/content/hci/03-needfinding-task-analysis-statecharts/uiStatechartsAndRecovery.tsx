import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';
import { UiStatechartPrototypingLab } from './labs/UiStatechartPrototypingLab';

const STATECHART_PYTHON = `from dataclasses import dataclass

@dataclass(frozen=True)
class UiState:
    status: str          # "loading" | "ready" | "empty" | "optimistic" | "error"
    items: tuple[str, ...]
    pending_undo: str | None = None

def transition(state: UiState, event: str, payload: str = "") -> UiState:
    if state.status == "ready" and event == "DELETE":
        # Remove immediately, keep backup strictly for undo/rollback
        remaining = tuple(x for x in state.items if x != payload)
        return UiState("optimistic", remaining, pending_undo=payload)

    if state.status == "optimistic" and event == "UNDO":
        restored = (state.pending_undo,) + state.items if state.pending_undo else state.items
        return UiState("ready", restored, pending_undo=None)

    if state.status == "optimistic" and event == "SERVER_503":
        # Roll back atomically so UI never lies about persisted state
        restored = (state.pending_undo,) + state.items if state.pending_undo else state.items
        return UiState("error", restored, pending_undo=None)

    if state.status == "optimistic" and event == "SERVER_ACK":
        next_status = "empty" if len(state.items) == 0 else "ready"
        return UiState(next_status, state.items, pending_undo=None)

    return state  # Illegal event ignored deterministically`;

export const uiStatechartsAndRecoveryTopic: Topic = {
  id: '03-ui-statecharts-and-recovery',
  number: '3.3',
  title: 'Explicit UI Statecharts: Loading, Empty, Error & Optimistic Undo',
  summary:
    'Replace tangled boolean flags with mathematically closed statecharts so impossible UI states cannot render — and pair optimistic updates with guaranteed rollback.',
  status: 'ready',
  sections: [
    {
      id: 'sec-ui-statecharts',
      number: '3.3.1',
      title: 'Eliminating Impossible States with Finite Statecharts',
      depth: 'internals',
      summary:
        'See why 4 independent booleans explode into 16 states (mostly invalid), walk through an immutable reducer, and drive the interactive UI statechart lab.',
      terms: ['Impossible State', 'Statechart', 'Optimistic UI', 'Rollback', 'Empty State', 'Idempotency'],
      slides: [
        {
          id: 'hci-3-3-1-s1',
          title: 'The Boolean Explosion Bug: 2⁴ = 16 States (Only 5 Valid!)',
          subtitle: 'Every screen needs explicit design for Loading, Empty, Ready, Optimistic & Error',
          tag: 'Motivation & Invariant',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)' }}>Fragile Boolean Soup</div>
                    <div className="mono" style={{ fontSize: '0.76rem', margin: '0.45rem 0', lineHeight: 1.6 }}>
                      isLoading: true<br />
                      isError: true<br />
                      isEmpty: true<br />
                      isSaving: true
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Creates <strong>2⁴ = 16 combinations</strong> — allowing nonsensical screens like a spinner overlaid on “No items yet” AND an error banner at the same time!
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)' }}>Explicit Discriminated State</div>
                    <div className="mono" style={{ fontSize: '0.76rem', margin: '0.45rem 0', lineHeight: 1.6 }}>
                      status: &apos;loading&apos;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;| &apos;empty&apos;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;| &apos;ready&apos;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;| &apos;optimistic_delete&apos;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;| &apos;error_retry&apos;
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      <strong>Exactly 5 mutually exclusive states.</strong> Impossible combinations are unrepresentable in the type system!
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="The Five Essential States Every PM & Staff Engineer Audits">
                Before any PR merges, inspect: (1) <strong>Initial Loading</strong> (skeleton matching geometry → zero CLS),
                (2) <strong>Empty</strong> (explains value + first CTA), (3) <strong>Populated / Ready</strong>,
                (4) <strong>Partial / Error + Retry</strong> (preserves user input &amp; stale view), and (5) <strong>Optimistic / Undo</strong> (instant feel + clean rollback on 5xx).
              </Callout>
            </div>
          ),
          notes: (
            <p>
              David Harel introduced <strong>statecharts</strong> (1987) specifically for reactive human-facing systems where independent
              boolean flags silently drift out of sync. When you model a screen as one finite-state union plus explicit events and guards,
              every unexpected double-click, slow 503 response, or offline transition has one deterministic, reviewable outcome.
            </p>
          ),
        },
        {
          id: 'hci-3-3-1-s2',
          title: 'Code Walkthrough: Immutable Transition Function with Rollback',
          subtitle: 'Notice how every event from an unexpected state is ignored safely',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Deterministic UI Reducer (Optimistic Delete + Undo + Rollback)"
              filename="ui_statechart.py"
              language="python"
              code={STATECHART_PYTHON}
              steps={[
                {
                  title: 'Closed State Representation',
                  lines: [3, 4, 5, 6, 7],
                  tag: 'INVARIANT',
                  explanation: 'A frozen dataclass holds status, immutable items tuple, and pending_undo backup. No boolean soup exists anywhere.',
                },
                {
                  title: 'Optimistic Delete Transition',
                  lines: [10, 11, 12, 13],
                  tag: 'SPEED',
                  explanation: 'Updates the UI in <16 ms by removing the item locally while stashing it in pending_undo so Undo or rollback stays lossless.',
                },
                {
                  title: 'User Undo vs. Server 503 Rollback',
                  lines: [15, 16, 17, 19, 20, 21, 22],
                  tag: 'SAFETY',
                  explanation: 'Both paths atomically restore the deleted item. Only status differs: ready (expected cancel) vs. error (failed persistence, informs user).',
                },
                {
                  title: 'ACK Branches Cleanly to Empty or Ready',
                  lines: [24, 25, 26],
                  tag: 'BOUNDARY',
                  explanation: 'Deleting the final item transitions directly to empty so the UI shows a helpful onboarding CTA instead of a blank void.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through lines 1–28. Notice how clean optimistic UI becomes when modeled explicitly: the user feels <strong>instantaneous</strong>
              (&lt;16 ms) direct manipulation, while a network failure never silently loses data or leaves a ghost item deleted on screen.
              In real production apps, pair this with an idempotent mutation ID so retrying a timed-out request never deletes twice.
            </p>
          ),
        },
        {
          id: 'hci-3-3-1-s3',
          title: 'Interactive Lab: Drive Every Edge State Live',
          subtitle: 'Toggle 503 Faults & Offline Mode, trigger Optimistic Delete, Undo, and Reconnect',
          tag: 'Interactive Lab',
          visual: <UiStatechartPrototypingLab />,
          notes: (
            <p>
              Try breaking the app! Turn <strong>503 Fault: ON</strong>, delete an item (entering <code>OPTIMISTIC</code>), then click
              <strong> Commit Server ACK</strong> to watch the atomic rollback restore your item into <code>ERROR_RETRY</code>.
              Next turn <strong>Offline: ON</strong> to see how writes queue cleanly instead of crashing.
            </p>
          ),
        },
        {
          id: 'hci-3-3-1-s4',
          title: 'Retrieval Check: Statecharts & Optimistic Recovery',
          subtitle: 'Verify the structural benefit of discriminated state unions',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A team replaces 5 independent boolean flags (isLoading, isError, isEmpty, isSaving, isOffline) with a single discriminated union statechart. Beyond cleaner syntax, what quantitative bug class disappears immediately?"
              options={[
                { id: 'a', label: 'Users no longer need network connectivity to fetch data.' },
                { id: 'b', label: 'All 2⁵ = 32 contradictory flag combinations (e.g., isLoading && isError && isEmpty rendered simultaneously) become unrepresentable.' },
                { id: 'c', label: 'DNS resolution latency drops to zero milliseconds.' },
                { id: 'd', label: 'WCAG color contrast automatically passes 7:1.' },
              ]}
              correctId="b"
              explanation="With 5 independent booleans, there are 2⁵ = 32 runtime combinations even when only ~5–6 make sense. Modeling them as one mutually exclusive state union eliminates contradictory renderings by construction."
            />
          ),
          notes: (
            <p>
              Making invalid states unrepresentable protects users from baffling contradictory screens and turns QA checklists into
              exhaustively testable state transition tables.
            </p>
          ),
        },
      ],
    },
  ],
};
