import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
} from '@/primitives';
import { CssBoxFlexGridDomLab } from './labs/CssBoxFlexGridDomLab';

function FlexboxAxesAndMinWidthSvg() {
  return (
    <svg
      viewBox="0 0 820 204"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Flexbox One-Dimensional axes showing Main Axis justify-content versus Cross Axis align-items and the min-width auto overflow trap"
    >
      {/* Left: Flex Axes */}
      <rect x="12" y="10" width="388" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--accent)">
        A. Flexbox One-Dimensional (1D) Axis Model
      </text>
      <text x="28" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        flex-direction: row → Main = Horizontal, Cross = Vertical
      </text>

      <rect x="34" y="64" width="344" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="5 3" />
      <rect x="52" y="84" width="84" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="94" y="110" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Item 1
      </text>
      <rect x="150" y="84" width="84" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="192" y="110" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Item 2
      </text>
      <rect x="248" y="84" width="110" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="303" y="110" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Item 3
      </text>

      <line x1="42" y1="142" x2="368" y2="142" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="205" y="176" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Main Axis: justify-content | Cross Axis: align-items
      </text>

      {/* Right: min-width: auto trap */}
      <rect x="420" y="10" width="388" height="184" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--danger)">
        B. The Classic min-width: auto Overflow Trap
      </text>
      <text x="436" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Flex items default to min-width: auto (min-content floor!)
      </text>

      <rect x="436" y="64" width="248" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <rect x="444" y="70" width="336" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="454" y="89" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;pre&gt;long_unbroken_token_overflows_parent!&lt;/pre&gt;
      </text>

      <rect x="436" y="120" width="356" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="138" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix: .flex-child {'{ min-width: 0; }'}
      </text>
      <text x="448" y="153" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Allows flex-shrink &amp; text-overflow: ellipsis to shrink!
      </text>

      <text x="614" y="180" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (Same rule applies in Grid: use minmax(0, 1fr)!)
      </text>
    </svg>
  );
}

function GridAndSubgridSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-Dimensional CSS Grid showing explicit repeat auto-fit minmax tracks and subgrid cross-card row alignment"
    >
      {/* Left: Explicit & Auto-fit */}
      <rect x="12" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="28" y="32" fontSize="11.3" fontWeight="700" fill="var(--purple)">
        A. Two-Dimensional (2D) Grid: minmax() &amp; auto-fit
      </text>
      <text x="28" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        grid-template-columns: repeat(auto-fit, minmax(110px, 1fr))
      </text>

      {[0, 1, 2].map((col) => (
        <g key={`c-${col}`}>
          <rect
            x={28 + col * 120}
            y="64"
            width="112"
            height="48"
            rx="6"
            fill="var(--purple-soft)"
            stroke="var(--purple)"
            strokeWidth="1.4"
          />
          <text x={84 + col * 120} y="92" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Track {col + 1} (1fr)
          </text>
        </g>
      ))}
      <rect x="28" y="120" width="232" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="144" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Implicit Row (grid-auto-rows)
      </text>
      <rect x="268" y="120" width="112" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="324" y="146" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gap: 8px
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        auto-fit collapses empty tracks; auto-fill preserves them
      </text>

      {/* Right: Subgrid */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        B. CSS Grid Level 2: subgrid Row Alignment
      </text>
      <text x="436" y="48" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        .card {'{ grid-row: span 3; display: grid; grid-template-rows: subgrid; }'}
      </text>

      {/* Card 1 & Card 2 aligned across horizontal guide lines */}
      <rect x="436" y="64" width="170" height="104" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <rect x="622" y="64" width="170" height="104" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />

      {/* Shared Row 1: Header */}
      <rect x="444" y="70" width="154" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="521" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">Short Title</text>
      <rect x="630" y="70" width="154" height="32" rx="4" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="707" y="90" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">2-Line Wrapped Title</text>

      {/* Shared Row 2: Body */}
      <rect x="444" y="106" width="154" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="521" y="125" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Body aligns</text>
      <rect x="630" y="106" width="154" height="30" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="707" y="125" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Body aligns</text>

      {/* Shared Row 3: Footer */}
      <rect x="444" y="140" width="154" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="521" y="155" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CTA Footer</text>
      <rect x="630" y="140" width="154" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="707" y="155" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">CTA Footer</text>

      <text x="614" y="184" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sibling cards share parent track sizing seamlessly!
      </text>
    </svg>
  );
}

function DomPropagationPathsSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three-phase Document Object Model event dispatch: Phase 1 Capture downward from window to target, Phase 2 Target, and Phase 3 Bubble upward"
    >
      <defs>
        <marker id="evt-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="evt-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="800" height="192" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Document Object Model (DOM) 3-Phase Dispatch: Phase 1 Capture → Phase 2 Target → Phase 3 Bubble
      </text>
      <text x="26" y="46" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        event.target = leaf clicked · event.currentTarget = element currently running listener
      </text>

      {/* Chain boxes */}
      {[
        { label: 'window / document', sub: 'Root ancestors', x: 26, tone: 'accent' as const },
        { label: 'ul#task-list', sub: 'Delegation host', x: 222, tone: 'teal' as const },
        { label: 'li[data-id="42"]', sub: 'Row item', x: 418, tone: 'purple' as const },
        { label: 'button[data-action]', sub: 'Phase 2: TARGET', x: 614, tone: 'ok' as const },
      ].map((n, idx) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y="70"
            width="176"
            height="58"
            rx="8"
            fill={n.tone === 'ok' ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={n.tone === 'ok' ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth={n.tone === 'ok' ? 2 : 1.5}
          />
          <text x={n.x + 88} y="95" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
          <text x={n.x + 88} y="114" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {n.sub}
          </text>

          {idx < 3 && (
            <>
              <line x1={n.x + 178} y1="86" x2={n.x + 194} y2="86" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#evt-down)" />
              <line x1={n.x + 194} y1="112" x2={n.x + 178} y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#evt-up)" />
            </>
          )}
        </g>
      ))}

      {/* Phase legends */}
      <rect x="26" y="144" width="374" height="42" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="40" y="162" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Phase 1 Capture → addEventListener(type, fn, {'{ capture: true }'})
      </text>
      <text x="40" y="177" fontSize="9" fill="var(--text-secondary)">
        Runs top-down; captures even non-bubbling events like focus/blur!
      </text>

      <rect x="420" y="144" width="374" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="434" y="162" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Phase 3 Bubble ← Default (capture: false)
      </text>
      <text x="434" y="177" fontSize="9" fill="var(--text-secondary)">
        Ascends back up if event.bubbles === true; powers O(1) delegation.
      </text>
    </svg>
  );
}

const EVENT_DELEGATION_JS = `// O(1) Event Delegation with AbortController & closest()
const controller = new AbortController();
const listEl = document.getElementById('task-list');

listEl.addEventListener('click', (event) => {
  // 1. Walk upward from leaf (<span>/<svg>) to button[data-action]
  const actionBtn = event.target.closest('button[data-action]');
  if (!actionBtn || !listEl.contains(actionBtn)) return;

  // 2. Read row identity & action in O(1) without per-row listeners
  const row = actionBtn.closest('li[data-id]');
  const action = actionBtn.dataset.action;
  if (row && action === 'delete') deleteRow(row.dataset.id);
}, { signal: controller.signal });

// 3. Teardown on component unmount (prevents detached DOM leaks):
// controller.abort();`;

export const layoutEnginesAndDomEventsTopic: Topic = {
  id: 'webdev-05-layout-dom-events',
  number: '1.2',
  title: 'Modern CSS Layout Engines (Flexbox, Grid, Container Queries) & DOM Events',
  summary:
    'Analyze Flexbox 1D constraint solving and CSS Grid 2D tracks/subgrid, adopt 2024–2026 Container Queries (@container) and :has(), trace 3-phase DOM Event propagation and passive scroll listeners, and apply O(1) Event Delegation and Staff diagnostics.',
  status: 'ready',
  sections: [
    {
      id: 'flexbox-grid-and-modern-css',
      number: '1.2.1',
      title: 'Flexbox Constraint Solving, CSS Grid & 2024–2026 SOTA CSS',
      depth: 'mechanism',
      summary:
        'Derive Flexbox flex-grow and flex-shrink distribution formulas, compare 1D Flexbox against 2D CSS Grid (minmax, auto-fit, subgrid), and leverage 2024–2026 State of the Art (SOTA) Container Queries (@container) and :has().',
      prerequisites: ['Section 1.1.2 (Box Model Sizing)'],
      terms: [
        'Flexbox (1D Layout)',
        'CSS Grid (2D Layout)',
        'subgrid',
        'Container Queries (@container)',
        ':has() Relational Pseudo-Class',
      ],
      slides: [
        {
          id: 'flexbox-constraint-resolution',
          title: 'Flexbox (1D): Axis Resolution & flex-grow / flex-shrink Math',
          subtitle: 'One-Dimensional (1D) constraint distribution along Main vs. Cross axes and the min-width: auto trap',
          tag: 'Mechanism · Flexbox 1D',
          fragments: 0,
          takeaway:
            'flex-grow splits positive free space proportionally by grow factor, whereas flex-shrink weights overflow by (flex-basis × flex-shrink); always set min-width: 0 on shrinking text/code flex children.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <FlexboxAxesAndMinWidthSvg />
              <Derivation
                title="Flexbox Main-Axis Constraint Resolution Equations"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Free Space Computation',
                    tex: '\\Delta_{\\text{free}} = W_{\\text{container}} - \\sum_{i=1}^{n} \\text{basis}_i',
                    note: 'Positive Δ_free triggers flex-grow; negative Δ_free (overflow) triggers flex-shrink.',
                  },
                  {
                    label: 'Positive Free Space (flex-grow)',
                    tex: 'W_i = \\text{basis}_i + \\Delta_{\\text{free}} \\cdot \\frac{g_i}{\\sum_{k} g_k}',
                    note: 'Note: flex: 1 sets (grow: 1, shrink: 1, basis: 0%), dividing total width evenly; flex: auto uses basis: auto, adding extra space on top of content width.',
                  },
                  {
                    label: 'Negative Overflow (Scaled flex-shrink)',
                    tex: 'w_i = \\text{basis}_i \\cdot s_i, \\qquad W_i = \\max\\!\\left(W_{\\min,i},\\; \\text{basis}_i - |\\Delta_{\\text{free}}| \\cdot \\frac{w_i}{\\sum_k w_k}\\right)',
                    note: 'Shrinkage is weighted by basis × shrink so larger items absorb proportionally more compression—clamped by min-width (default: auto!).',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>flex: 1</code> and <code>flex-grow: 1</code> behave differently:
              </p>
              <ul>
                <li>
                  Writing <code>flex-grow: 1</code> alone leaves <code>flex-basis: auto</code> intact, so a long title
                  card stays wider than a short badge card even when both have <code>flex-grow: 1</code>.
                </li>
                <li>
                  Writing shorthand <code>flex: 1</code> expands to <code>1 1 0%</code>, setting{' '}
                  <code>flex-basis: 0%</code> so the entire container width becomes &quot;free space&quot; and splits
                  into equal columns!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why text-overflow: ellipsis Fails Inside Flexbox">
                Because flex items default to <code>min-width: auto</code>, a flex item containing a long URL or{' '}
                <code>&lt;pre&gt;</code> refuses to shrink below its unbroken text width—causing horizontal overflow.
                Adding <code>min-width: 0</code> on the flex child unlocks <code>flex-shrink</code> and ellipsis!
              </Callout>
            </>
          ),
          terms: ['Flexbox (1D Layout)'],
          references: [
            {
              label: 'CSS Flexible Box Layout Module Level 1 (Section 9.7 Resolving Flexible Lengths)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-flexbox-1',
              year: 2018,
            },
          ],
        },
        {
          id: 'css-grid-tracks-minmax-subgrid',
          title: 'CSS Grid (2D): Tracks, minmax(0, 1fr), auto-fit vs. auto-fill & subgrid',
          subtitle: 'Two-Dimensional (2D) layout solving rows and columns simultaneously without media-query boilerplate',
          tag: 'Mechanism · CSS Grid 2D',
          fragments: 2,
          takeaway:
            'Use 2D CSS Grid for simultaneous row-and-column structure; remember 1fr means minmax(auto, 1fr) (use minmax(0, 1fr) to stop blowout) and subgrid aligns nested card rows.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <GridAndSubgridSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. 1fr Blowout &amp; auto-fit vs. auto-fill
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      In CSS Grid, <code>1fr</code> actually expands to <code>minmax(auto, 1fr)</code>—meaning wide
                      code blocks blow out column widths unless you write <code>minmax(0, 1fr)</code>! Meanwhile,{' '}
                      <code>auto-fit</code> collapses empty tracks so cards stretch full width, whereas{' '}
                      <code>auto-fill</code> keeps empty column slots open.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Flexbox vs. Grid Decision Rule
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Choose <strong>1D Flexbox</strong> for content-driven wrapping toolbars, button rows, and nav
                      bars; choose <strong>2D Grid</strong> for layout-driven page skeletons, responsive card matrices,
                      and cross-card alignment via <code>subgrid</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong><code>subgrid</code> (Baseline across Chrome/Edge/Firefox/Safari):</strong> Before{' '}
                <code>subgrid</code>, lining up card titles and footer buttons across a 3-column grid required brittle
                fixed heights or JavaScript height polling. Setting <code>grid-row: span 3; display: grid; grid-template-rows: subgrid;</code>{' '}
                lets each card participate directly in its parent’s row tracks!
              </p>
            </>
          ),
          terms: ['CSS Grid (2D Layout)', 'subgrid'],
          references: [
            {
              label: 'CSS Grid Layout Module Level 2 (Subgrids)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-grid-2',
              year: 2023,
            },
          ],
        },
        {
          id: 'container-queries-has-sota',
          title: '2024–2026 State of the Art (SOTA) CSS: @container, :has() & @scope',
          subtitle: 'Component-driven responsive layout without viewport @media coupling or JavaScript ResizeObserver hacks',
          tag: 'SOTA · Modern CSS 2024–2026',
          fragments: 3,
          takeaway:
            '@container adapts components to their own parent slot width rather than the global viewport, while :has() enables parent selection with O(1) Bloom-filter fast-reject in Blink.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. Container Queries (@container)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Mark a slot with <code>container-type: inline-size;</code> (adds inline-size + layout containment)
                    and query <code>@container (min-width: 420px)</code>. A reusable card automatically switches from
                    stacked to horizontal inside a wide hero—yet stays stacked inside a narrow <code>280px</code>{' '}
                    sidebar on a <code>1440px</code> monitor!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Relational :has() Selector
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Style a parent based on its descendants or state:{' '}
                    <code>.field:has(:invalid) {'{ border-color: red; }'}</code> or{' '}
                    <code>html:has(dialog[open]) {'{ overflow: hidden; }'}</code>. Zero JavaScript state syncing needed!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    3. @scope &amp; Anchor Positioning
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <code>@scope (.card) to (.nested-slot)</code> provides native &quot;donut scoping&quot; so styles
                    don’t leak into embedded widgets. Pair with CSS Anchor Positioning &amp; native{' '}
                    <code>popover</code> / <code>100dvh</code> dynamic viewport units for 2024–2026 UI primitives.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did browser engines resist implementing <code>:has()</code> for 20 years—and how did modern Blink,
                Gecko, and WebKit make it fast?
              </p>
              <Callout kind="research" title="Engine Internals: How Blink Bounds :has() Style Recalculation">
                Naively re-evaluating <code>:has()</code> on every DOM mutation would cause <code>O(N^2)</code> style
                invalidations. Blink attaches <strong>subject/descendant Bloom-filter invalidation flags</strong>{' '}
                (<code>AncestorsOrSiblingsAffectedByHas</code>) on DOM nodes, skipping subtrees that never participated
                in a <code>:has()</code> rule in <code>O(1)</code>! Still, avoid anchoring <code>:has()</code> on{' '}
                <code>:root</code> with broad universal selectors like <code>:root:has(*:hover)</code>.
              </Callout>
            </>
          ),
          terms: ['Container Queries (@container)', ':has() Relational Pseudo-Class'],
          references: [
            {
              label: 'CSS Containment Module Level 3 (Container Queries)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/css-contain-3',
              year: 2024,
            },
            {
              label: 'Selectors Level 4 (:has() Relational Pseudo-Class)',
              authors: 'W3C CSS Working Group',
              venue: 'w3.org/TR/selectors-4',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-flexbox-grid-container',
          title: 'Diagnostic Check: Flexbox Shrink, Grid 1fr Blowout & Container Queries',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'Weighted flex-shrink uses (basis × shrink), Grid 1fr blowout is fixed via minmax(0, 1fr), and @container responds to parent slot size rather than viewport width.',
          visual: (
            <CheckQuestion
              scenario="A 3-column CSS Grid uses grid-template-columns: 260px 1fr 1fr; on a 1440px viewport. Inside column 2, a reusable <PricingCard> contains a long unbroken API token inside <pre>, pushing column 2 wider than the viewport; meanwhile the same <PricingCard> inside column 1 (260px) renders in desktop horizontal layout because of @media (min-width: 768px)."
              prompt="Which pair of fixes resolves BOTH the horizontal Grid blowout AND the cramped sidebar card layout?"
              options={[
                {
                  id: 'a',
                  label: 'Change 1fr to auto and replace @media with flex-shrink: 0 on <PricingCard>',
                  detail: 'auto tracks cap child width at 50%, and flex-shrink: 0 disables mobile media rules.',
                },
                {
                  id: 'b',
                  label: 'Add box-sizing: content-box to column 2 and use @layer utilities on @media',
                  detail: 'Cascade layers isolate viewport breakpoints from grid column widths.',
                },
                {
                  id: 'c',
                  label: 'Replace 1fr with minmax(0, 1fr) (or min-width: 0) and replace @media with container-type: inline-size + @container',
                  detail: 'minmax(0, 1fr) drops the auto minimum floor; @container queries the 260px slot instead of 1440px viewport.',
                },
                {
                  id: 'd',
                  label: 'Switch the Grid to subgrid and set position: relative; z-index: 1 on column 2',
                  detail: 'Stacking contexts clip overflowing <pre> blocks and force @media to re-evaluate.',
                },
              ]}
              correctId="c"
              explanation="In CSS Grid, 1fr defaults to minmax(auto, 1fr), so an unbroken <pre> forces the column's minimum width to its min-content width—blowing out the grid. Changing 1fr to minmax(0, 1fr) allows the column to shrink cleanly. Simultaneously, @media (min-width: 768px) checks the 1440px viewport rather than the 260px column; marking the slot container-type: inline-size and querying @container lets <PricingCard> respond to its actual 260px container."
            />
          ),
          notes: (
            <>
              <p>
                Keep <code>minmax(0, 1fr)</code> for Grid and <code>min-width: 0</code> for Flexbox in your mental
                checklist whenever a layout unexpectedly overflows horizontally!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dom-events-passive-and-delegation',
      number: '1.2.2',
      title: 'DOM Event Propagation, Passive Listeners & O(1) Event Delegation',
      depth: 'internals',
      summary:
        'Trace the 3-phase Capture → Target → Bubble DOM event dispatch path, distinguish stopPropagation() from preventDefault(), eliminate main-thread scroll blocking with { passive: true }, and implement O(1) Event Delegation.',
      prerequisites: ['Section 1.1.1 (DOM Tree)'],
      terms: [
        'Event Capture & Bubbling',
        'stopPropagation() vs. preventDefault()',
        'Passive Event Listeners',
        'O(1) Event Delegation',
      ],
      slides: [
        {
          id: 'dom-event-3-phase-propagation',
          title: 'DOM Event Propagation: Capture → Target → Bubble Dispatch',
          subtitle: 'How the Document Object Model (DOM) EventDispatcher builds a static path and runs listeners in 3 phases',
          tag: 'Internals · DOM Event Dispatch',
          fragments: 2,
          takeaway:
            'Click dispatch computes the ancestor path once, runs Capture listeners top-down, invokes Target listeners, and bubbles upward—where event.target is the clicked leaf and event.currentTarget is the active listener host.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DomPropagationPathsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. target vs. currentTarget &amp; Path Freezing</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before calling the first handler, the engine freezes the ancestor propagation path (exposed via{' '}
                      <code>event.composedPath()</code> across Shadow DOM). Moving nodes during a handler does{' '}
                      <strong>not</strong> alter which ancestors fire for that event!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Non-Bubbling Events Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Not every event bubbles! <code>focus</code>, <code>blur</code>, <code>mouseenter</code>,{' '}
                      <code>mouseleave</code>, and <code>load</code> have <code>bubbles: false</code>. To delegate
                      focus/hover, use <code>focusin</code>/<code>focusout</code> or attach in the{' '}
                      <strong>Capture phase</strong> (<code>{'{ capture: true }'}</code>)!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle Phase 2 (Target) detail from the WHATWG DOM Standard: on the target element itself,
                capture and bubble listeners run in <strong>registration order</strong> (though modern engines preserve
                capture-before-bubble order for descendants). Also keep <code>event.target</code> vs.{' '}
                <code>event.currentTarget</code> crystal clear: clicking an SVG icon inside a button sets{' '}
                <code>event.target = &lt;svg&gt;</code> while <code>event.currentTarget = ul#task-list</code>.
              </p>
            </>
          ),
          terms: ['Event Capture & Bubbling'],
          references: [
            {
              label: 'WHATWG DOM Living Standard — Section 2.9 Dispatching Events',
              authors: 'WHATWG',
              venue: 'dom.spec.whatwg.org',
              year: 2025,
            },
          ],
        },
        {
          id: 'stoppropagation-preventdefault-passive',
          title: 'stopPropagation() vs. preventDefault() & Passive Scroll Listeners',
          subtitle: 'Why non-passive touch/wheel listeners stall the Graphics Processing Unit (GPU) Compositor thread and tank scroll latency',
          tag: 'Internals · Compositor Scroll Path',
          fragments: 3,
          takeaway:
            'preventDefault() cancels native browser actions (scroll, submit); stopPropagation() blocks ancestor bubble listeners; { passive: true } lets the GPU Compositor scroll at 120 Hz without waiting for JS.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    1. preventDefault()
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Cancels the browser’s built-in default behavior (following <code>&lt;a href&gt;</code>, submitting{' '}
                    <code>&lt;form&gt;</code>, scrolling on <code>wheel</code>) <em>without</em> stopping bubbling!
                    Parent listeners still run and can inspect <code>event.defaultPrevented</code>.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. stopPropagation() Hazard
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Halts remaining Capture/Bubble propagation (<code>stopImmediatePropagation()</code> also aborts
                    sibling listeners on the same node). Blindly calling <code>stopPropagation()</code> breaks global
                    analytics and click-outside dropdown closers!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    3. {'{ passive: true }'} &amp; GPU Scroll
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A non-passive <code>touchmove</code>/<code>wheel</code> listener forces the Graphics Processing Unit
                    (<code>GPU</code>) Compositor thread to pause scrolling until JavaScript finishes and confirms no{' '}
                    <code>preventDefault()</code> was called. Passing <code>{'{ passive: true }'}</code> promises never
                    to call <code>preventDefault()</code>, keeping scrolling off the Main Thread!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Modern browsers default <code>touchstart</code>, <code>touchmove</code>, and <code>wheel</code> to{' '}
                <code>passive: true</code> <em>only</em> when attached directly to <code>window</code>,{' '}
                <code>document</code>, or <code>document.body</code>. Attaching an unflagged <code>wheel</code>{' '}
                listener to a scrollable <code>&lt;div class=&quot;feed&quot;&gt;</code> STILL blocks the compositor
                and triggers Chrome’s console warning:{' '}
                <code>[Violation] Added non-passive event listener to a scroll-blocking &apos;wheel&apos; event</code>.
              </p>
              <Callout kind="production" title="CSS touch-action Alternative">
                If you only want to disable pinch-zoom or horizontal swipe on a custom canvas without blocking vertical
                scroll, declare <code>touch-action: pan-y;</code> in CSS so the Compositor knows upfront which gestures
                it owns!
              </Callout>
            </>
          ),
          terms: ['stopPropagation() vs. preventDefault()', 'Passive Event Listeners'],
        },
        {
          id: 'event-delegation-code-walkthrough',
          title: 'O(1) Event Delegation Pattern & Listener Heap Scaling',
          subtitle: 'Replacing N per-row listeners with 1 parent listener, closest(), and AbortController teardown',
          tag: 'Mechanism · Event Delegation',
          fragments: 0,
          takeaway:
            'Attaching 1 delegated listener on a common ancestor reduces listener memory from O(N) to O(1), automatically covers dynamically added rows, and avoids detached-DOM leaks via AbortController.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CodeWalkthrough
                title="O(1) Delegated Click Handler with closest() & AbortController"
                filename="event-delegation.js"
                language="c"
                code={EVENT_DELEGATION_JS}
                steps={[
                  {
                    title: '1. Register 1 Delegated Listener With AbortSignal',
                    lines: [1, 2, 3, 4, 5],
                    tag: 'O(1) Allocation',
                    explanation:
                      'One listener sits on #task-list instead of 10,000 individual row buttons, backed by an AbortController for single-call cleanup.',
                  },
                  {
                    title: '2. Resolve Target via closest() + Boundary Guard',
                    lines: [6, 7, 8],
                    tag: 'Nested Icon Safety',
                    explanation:
                      'Clicking a <span> or <svg> inside <button> sets event.target to the inner icon; closest() walks up to the button, and listEl.contains() prevents matching outside #task-list.',
                  },
                  {
                    title: '3. Dispatch Row Action Without Re-Binding',
                    lines: [10, 11, 12, 13],
                    tag: 'Dynamic Rows',
                    explanation:
                      'New <li> rows inserted via innerHTML or append() immediately work with zero extra addEventListener() calls.',
                  },
                  {
                    title: '4. Clean SPA Unmount via controller.abort()',
                    lines: [14, 16, 17],
                    tag: 'Zero Memory Leak',
                    explanation:
                      'Calling controller.abort() removes all listeners tied to that signal without keeping manual references to anonymous arrow functions.',
                  },
                ]}
              />
              <MetricChart
                title="Listener Memory Footprint: 10,000-Row Table (Per-Row Closures vs. O(1) Delegation)"
                defaultScale="log"
                items={[
                  {
                    label: '10,000 per-row closures',
                    sublabel: '20,000 listeners (click + hover)',
                    value: 20000,
                    displayValue: '20,000 closures (~4.8 MB)',
                    tone: 'danger',
                  },
                  {
                    label: 'Delegated ancestor (#table)',
                    sublabel: '1 listener + closest() lookup',
                    value: 1,
                    displayValue: '1 closure (~240 B)',
                    tone: 'ok',
                  },
                ]}
                footnote="Delegation also eliminates O(N) mount latency when rendering large virtualized or SSR-hydrated tables."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <code>listEl.contains(actionBtn)</code> matters in Step 2: if <code>#task-list</code> itself
                is nested inside a parent <code>&lt;button data-action&gt;</code> (rare, or a custom card wrapper),{' '}
                <code>event.target.closest(&apos;button[data-action]&apos;)</code> could walk <em>past</em>{' '}
                <code>listEl</code> unless you verify <code>listEl.contains(actionBtn)</code>!
              </p>
            </>
          ),
          terms: ['O(1) Event Delegation'],
        },
      ],
    },
    {
      id: 'staff-diagnostics-lab-and-synthesis',
      number: '1.2.3',
      title: 'Staff/Principal Diagnostics, Interactive Lab & Synthesis',
      depth: 'sota',
      summary:
        'Apply Staff-level browser diagnostics (getEventListeners, @layer revert-layer, 100dvh, scroll-blocking audits), verify predictions in CssBoxFlexGridDomLab, and pass the final retrieval check.',
      prerequisites: [
        'Section 1.1.2 (CSS Cascade & Box Model)',
        'Section 1.2.1 (Flexbox, Grid & @container)',
        'Section 1.2.2 (DOM Event Propagation & Delegation)',
      ],
      terms: [
        'Cascade Layer Architecture',
        'Dynamic Viewport Units (dvh)',
        'Detached DOM Listener Leaks',
      ],
      slides: [
        {
          id: 'staff-diagnostics-cascade-layout-events',
          title: 'Staff/Principal Playbook: Production Failure Modes & Command-Line Interface (CLI) / DevTools Audits',
          subtitle: 'Real-world specificity wars, mobile 100vh clipping, scroll-blocking handlers & detached DOM leaks',
          tag: 'SOTA · Staff Diagnostics',
          fragments: 2,
          takeaway:
            'Eliminate specificity wars with @layer + revert-layer, avoid mobile 100vh overflow using 100dvh, audit scroll-blocking listeners with DevTools getEventListeners(), and avoid blind stopPropagation().',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Cascade &amp; Layout Failure Modes</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Specificity Escalation:</strong> Third-party widget CSS clashes with app styles → import
                      vendor CSS into <code>@layer vendor;</code> and roll back with <code>all: revert-layer;</code>.
                    </div>
                    <div>
                      <strong>Mobile 100vh Cutoff:</strong> Classic <code>height: 100vh</code> ignores Safari/Chrome
                      dynamic URL bars → use <code>min-height: 100dvh</code> (dynamic viewport height, 2023–2026 baseline).
                    </div>
                    <div>
                      <strong>Flex/Grid Overflow:</strong> Long unbroken URLs or code blow out <code>1fr</code> / flex
                      tracks → apply <code>min-width: 0</code> or <code>minmax(0, 1fr)</code>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Event &amp; Memory Diagnostics
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>DevTools Listener Audit:</strong> Run <code>getEventListeners(document)</code> in Chrome
                      DevTools Console to spot leaked listeners after SPA route transitions.
                    </div>
                    <div>
                      <strong>Scroll Jank Violation:</strong> Inspect <code>wheel</code>/<code>touchmove</code> handlers
                      missing <code>{'{ passive: true }'}</code>—each stalls the GPU Compositor thread on touch devices.
                    </div>
                    <div>
                      <strong>Broken Click-Outside Menus:</strong> Replace <code>e.stopPropagation()</code> inside
                      buttons with <code>e.target.closest(&apos;[data-keep-open]&apos;)</code> checks on the backdrop.
                    </div>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff/Principal engineers prevent regressions structurally at the architecture boundary rather than
                patching symptoms leaf-by-leaf:
              </p>
              <ul>
                <li>
                  Establish a global <code>@layer reset, tokens, vendor, components, utilities;</code> declaration in
                  your root CSS entry so vendor upgrades can never accidentally override utility overrides.
                </li>
                <li>
                  Standardize UI component event cleanup on <code>AbortController</code> and delegated handlers at list
                  boundaries, preventing detached DOM subtrees from remaining pinned in the V8 heap across route
                  changes.
                </li>
              </ul>
            </>
          ),
          terms: [
            'Cascade Layer Architecture',
            'Dynamic Viewport Units (dvh)',
            'Detached DOM Listener Leaks',
          ],
        },
        {
          id: 'css-box-flex-grid-dom-lab',
          title: 'Interactive Lab: CSS @layer Cascade, Flexbox Solver & DOM Event Dispatch',
          subtitle: 'Predict at Step 0 before stepping through layer rank, weighted shrink/grow math, and Capture → Target → Bubble',
          tag: 'Interactive Lab · Foundations',
          fragments: 0,
          takeaway:
            '@layer rank outranks specificity tuples, Flexbox scales shrinkage by (basis × shrink) and growth by grow factor alone, and Capture handlers execute before Target stopPropagation().',
          visual: <CssBoxFlexGridDomLab />,
          notes: (
            <>
              <p>
                Work through all four presets from <strong>Step 0 (Inspect &amp; Predict)</strong> to{' '}
                <strong>Step 3 (Verdict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>@layer vs Specificity:</strong> See why <code>@layer utilities</code> (<code>0,1,0</code>)
                  beats <code>@layer base</code> (<code>1,2,1</code>).
                </li>
                <li>
                  <strong>Flexbox flex-shrink:</strong> Verify scaled shrink weights <code>300×1</code> vs.{' '}
                  <code>300×3</code> splitting a <code>100px</code> overflow into <code>-25px</code> and{' '}
                  <code>-75px</code>.
                </li>
                <li>
                  <strong>Flexbox flex-grow:</strong> Verify why <code>100px</code> bases with <code>1:3</code> grow
                  resolve to <code>200px : 400px</code> (1:2 total), not 1:3 total.
                </li>
                <li>
                  <strong>DOM Capture / Bubble:</strong> Trace why Capture listeners on <code>document</code> and{' '}
                  <code>ul#list</code> still execute even when Target calls <code>stopPropagation()</code>!
                </li>
              </ol>
            </>
          ),
          terms: ['@layer (Cascade Layers)', 'Flexbox (1D Layout)', 'Event Capture & Bubbling'],
        },
        {
          id: 'check-dom-events-and-delegation',
          title: 'Diagnostic Check: 3-Phase Dispatch, Passive Scroll & Delegation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'Target stopPropagation() blocks Bubble listeners while Capture listeners already ran; closest() handles nested icons in O(1) delegation; { passive: true } unblocks Compositor scrolling.',
          visual: (
            <CheckQuestion
              scenario="A scrollable container <div id='feed'> registers a non-passive wheel listener and a delegated bubble click listener on ul#list. Inside ul#list, a child <button class='del'><svg>...</svg></button> calls event.stopPropagation() on click, while document also has a { capture: true } click listener."
              prompt="When the user clicks the <svg> inside button.del and then scrolls #feed with a trackpad, what happens?"
              options={[
                {
                  id: 'a',
                  label: 'stopPropagation() blocks document capture; ul#list sees event.target === button.del; passive is irrelevant on div',
                  detail: 'Target stopPropagation() cancels Capture listeners retroactively, and click normalizes event.target.',
                },
                {
                  id: 'b',
                  label: 'Both document capture and ul#list bubble run; GPU Compositor scrolls #feed without waiting for wheel JS',
                  detail: 'stopPropagation() only blocks preventDefault(), and browsers force passive: true on all div elements.',
                },
                {
                  id: 'c',
                  label: 'ul#list bubble runs first, then document capture; wheel JS runs asynchronously after GPU scroll finishes',
                  detail: 'Bubbling always precedes Capture for delegated listeners on ul elements.',
                },
                {
                  id: 'd',
                  label: 'document capture runs first, button.del blocks ul#list bubble, event.target is <svg> (needs closest()), and non-passive wheel stalls GPU scroll',
                  detail: 'Capture executes top-down before Target; non-passive wheel on an inner div forces Compositor to wait for Main Thread.',
                },
              ]}
              correctId="d"
              explanation="1) Phase 1 Capture runs top-down on document before reaching Target, so document's capture listener runs first. 2) Calling stopPropagation() on button.del halts Phase 3 Bubble, skipping ul#list's delegated bubble listener. 3) Clicking the inner <svg> makes event.target the <svg>, which is why delegated handlers must use event.target.closest('button'). 4) Non-passive wheel listeners on inner scrollable elements force the GPU Compositor to wait for Main-Thread JavaScript before scrolling."
            />
          ),
          notes: (
            <>
              <p>
                With HTML5 semantics, HTTP encoding contracts, CSS Cascade/@layer/Box/Flex/Grid/@container, and 3-phase
                DOM Event mechanics mastered, you have the complete foundation for Chapter 2’s Browser Rendering Pipeline
                (DOM/CSSOM → Layout → Paint → GPU Compositor)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
