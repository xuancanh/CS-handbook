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
      <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
      <text x="436" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        min-width: auto = min-content (narrowest unbroken word width)
      </text>

      <rect x="436" y="64" width="248" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeDasharray="4 3" />
      <rect x="444" y="70" width="336" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="454" y="89" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        &lt;pre&gt;long_unbroken_token_overflows_parent!&lt;/pre&gt;
      </text>

      <rect x="436" y="120" width="356" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="448" y="138" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Fix: .flex-child {'{ min-width: 0; }'}
      </text>
      <text x="448" y="153" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Allows flex-shrink &amp; text-overflow: ellipsis to shrink!
      </text>

      <text x="614" y="180" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
      <text x="28" y="48" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
          <text x={84 + col * 120} y="92" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Track {col + 1} (1fr)
          </text>
        </g>
      ))}
      <rect x="28" y="120" width="232" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="144" y="146" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Implicit Row (grid-auto-rows)
      </text>
      <rect x="268" y="120" width="112" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="324" y="146" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        gap: 8px
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        auto-fit collapses empty tracks; auto-fill preserves them
      </text>

      {/* Right: Subgrid */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="436" y="32" fontSize="11.3" fontWeight="700" fill="var(--ok)">
        B. CSS Grid Level 2: subgrid Row Alignment
      </text>
      <text x="436" y="48" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        .card {'{ grid-row: span 3; grid-template-rows: subgrid; }'}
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
      <text x="521" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Action (CTA) Footer</text>
      <rect x="630" y="140" width="154" height="22" rx="4" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="707" y="155" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Action (CTA) Footer</text>

      <text x="614" y="184" textAnchor="middle" fontSize="9.0" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sibling cards share parent row track sizing seamlessly!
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
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Document Object Model (DOM) 3-Phase Dispatch: Phase 1 Capture → Phase 2 Target → Phase 3 Bubble
      </text>
      <text x="26" y="46" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
          <text x={n.x + 88} y="95" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            {n.label}
          </text>
          <text x={n.x + 88} y="114" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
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
      <text x="38" y="162" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Phase 1 Capture → addEventListener(t, fn, {'{ capture: true }'})
      </text>
      <text x="38" y="177" fontSize="8.9" fill="var(--text-secondary)">
        Runs top-down; captures even non-bubbling events like focus/blur!
      </text>

      <rect x="420" y="144" width="374" height="42" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="434" y="162" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Phase 3 Bubble ← Default (capture: false)
      </text>
      <text x="434" y="177" fontSize="8.9" fill="var(--text-secondary)">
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
        'Derive and hand-trace Flexbox flex-grow and flex-shrink distribution formulas, compare 1D Flexbox against 2D CSS Grid (minmax, auto-fit, subgrid), and leverage 2024–2026 State of the Art (SOTA) Container Queries (@container) and :has().',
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
            'flex-grow splits positive free space proportionally by grow factor, whereas flex-shrink weights overflow by (flex-basis × flex-shrink); always set min-width: 0 on shrinking text or code flex children.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <FlexboxAxesAndMinWidthSvg />
              <Derivation
                title="Flexbox Main-Axis Constraint Resolution Equations"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Starting Size (flex-basis) & Free Space',
                    tex: '\\Delta_{\\text{free}} = W_{\\text{container}} - \\sum_{i=1}^{n} \\text{basis}_i',
                    note: 'flex-basis is an item’s starting main-axis size before distributing or shrinking space. Positive Δ_free triggers flex-grow; negative Δ_free triggers flex-shrink.',
                  },
                  {
                    label: '2. Positive Free Space (flex-grow)',
                    tex: 'W_i = \\text{basis}_i + \\Delta_{\\text{free}} \\cdot \\frac{g_i}{\\sum_{k} g_k}',
                    note: 'flex: 1 sets (grow: 1, shrink: 1, basis: 0%), splitting the whole container evenly; flex: auto keeps basis: auto and adds free space on top of content.',
                  },
                  {
                    label: '3. Negative Overflow (Scaled flex-shrink)',
                    tex: 'w_i = \\text{basis}_i \\cdot s_i, \\qquad W_i = \\max\\!\\left(W_{\\min,i},\\; \\text{basis}_i - |\\Delta_{\\text{free}}| \\cdot \\frac{w_i}{\\sum_k w_k}\\right)',
                    note: 'Shrinkage is weighted by basis × shrink and clamped by min-width (default: auto = min-content, the narrowest width without overflowing an unbroken word!).',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Worked Trace A: flex-grow (W_container = 400px)
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      fontSize: '0.74rem',
                      lineHeight: 1.45,
                      whiteSpace: 'pre-wrap',
                      color: 'var(--text-secondary)',
                    }}
                  >{`Item 1: basis = 100px, grow = 1
Item 2: basis = 100px, grow = 2
Δ_free = 400 - (100 + 100) = +200px
W_1 = 100 + 200 × (1 / 3) = 166.7px
W_2 = 100 + 200 × (2 / 3) = 233.3px`}</pre>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    Worked Trace B: flex-shrink (W_container = 400px)
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      fontSize: '0.74rem',
                      lineHeight: 1.45,
                      whiteSpace: 'pre-wrap',
                      color: 'var(--text-secondary)',
                    }}
                  >{`Item 1: basis = 200px, shrink = 1 → w_1 = 200
Item 2: basis = 300px, shrink = 2 → w_2 = 600
Δ_free = 400 - (200 + 300) = -100px (sum w = 800)
W_1 = 200 - 100 × (200 / 800) = 175px
W_2 = 300 - 100 × (600 / 800) = 225px`}</pre>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the diagram, the three Derivation steps, and both worked numerical traces together:
              </p>
              <ol>
                <li>
                  <strong>SVG Panel A (1D Axes):</strong> In <code>flex-direction: row</code>, <code>justify-content</code>{' '}
                  places items along the horizontal Main Axis, while <code>align-items</code> aligns them across the
                  vertical Cross Axis.
                </li>
                <li>
                  <strong>SVG Panel B (<code>min-content</code> Trap):</strong> Every flex child defaults to{' '}
                  <code>min-width: auto</code>, which acts as a <strong>min-content</strong> floor (the narrowest width
                  needed so an unbroken word or <code>&lt;pre&gt;</code> does not overflow). Set <code>min-width: 0</code>{' '}
                  so <code>flex-shrink</code> and <code>text-overflow: ellipsis</code> can actually compress the child.
                </li>
                <li>
                  <strong>Worked Trace A vs. Trace B:</strong> Notice in Trace A that <code>grow: 1</code> vs.{' '}
                  <code>grow: 2</code> splits only the <code>+200px</code> free space (yielding <code>166.7px</code> and{' '}
                  <code>233.3px</code>—not a 1:2 ratio of 400px!). Use <code>flex: 1</code> (which sets{' '}
                  <code>flex-basis: 0%</code>) when you want exact total-width ratios. In Trace B,{' '}
                  <code>flex-shrink</code> multiplies by <code>flex-basis</code> (<code>w_1 = 200</code> vs.{' '}
                  <code>w_2 = 600</code>) so the wider 300px item absorbs 75px of the 100px cut while the 200px item
                  loses only 25px.
                </li>
              </ol>
              <Callout kind="pitfall" title="Why text-overflow: ellipsis Fails Inside Flexbox">
                Because flex items default to <code>min-width: auto</code>, a flex item holding a long URL or{' '}
                <code>&lt;pre&gt;</code> refuses to shrink below its unbroken token width. Adding{' '}
                <code>min-width: 0</code> on the flex child unlocks <code>flex-shrink</code> and ellipsis!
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <GridAndSubgridSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. 1fr, Implicit Rows &amp; auto-fit vs. auto-fill
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>1fr</code> means <strong>one fraction of remaining free space</strong>—and defaults to{' '}
                      <code>minmax(auto, 1fr)</code>, so wide <code>&lt;pre&gt;</code> blocks blow out columns unless
                      you write <code>minmax(0, 1fr)</code>. An <strong>Implicit Row</strong> is an extra row track Grid
                      creates automatically (sized by <code>grid-auto-rows</code>). <code>auto-fit</code> collapses
                      empty columns so cards stretch; <code>auto-fill</code> keeps empty slots open.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Worked HTML + CSS Grid &amp; subgrid Snippet
                    </div>
                    <pre
                      style={{
                        margin: '0 0 0.35rem 0',
                        padding: '0.4rem 0.5rem',
                        fontSize: '0.73rem',
                        borderRadius: 6,
                        background: 'var(--bg-code)',
                        border: '1px solid var(--border)',
                        overflowX: 'auto',
                      }}
                    >{`<section class="grid">
  <article class="card"><h3>Plan</h3><p>...</p><button>Buy</button></article>
</section>
/* CSS */
.grid { display: grid; gap: 12px;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); }
.card { display: grid; grid-row: span 3;
  grid-template-rows: subgrid; }`}</pre>
                    <p style={{ margin: 0, fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      Rule of thumb: <strong>1D Flexbox</strong> for wrapping button/nav rows; <strong>2D Grid</strong>{' '}
                      for card matrices and aligned <strong>Call-to-Action (CTA)</strong> (primary action button) footers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through Panel A and Panel B of the diagram alongside the worked HTML + CSS snippet in Fragment 2:
              </p>
              <ol>
                <li>
                  <strong>SVG Panel A (<code>minmax()</code> &amp; Implicit Rows, Fragment 1):</strong>{' '}
                  <code>repeat(auto-fit, minmax(110px, 1fr))</code> packs as many <code>110px</code>+ columns as fit
                  and stretches them with <code>1fr</code> (one fraction of leftover free space). Any overflow items drop
                  into an <strong>Implicit Row</strong> controlled by <code>grid-auto-rows</code>. Use{' '}
                  <code>minmax(0, 1fr)</code> when columns hold unbroken tokens or <code>&lt;pre&gt;</code> blocks so
                  <code>min-content</code> never forces horizontal scroll.
                </li>
                <li>
                  <strong>SVG Panel B &amp; Worked Snippet (<code>subgrid</code>, Fragment 2):</strong> Look at the two
                  cards on the right of the SVG: Card 1 has a 1-line title and Card 2 wraps to 2 lines, yet their bodies
                  and <strong>Call-to-Action (CTA)</strong> footers line up horizontally. Why? Each <code>.card</code>{' '}
                  spans 3 parent rows (<code>grid-row: span 3</code>) and inherits the parent&apos;s row tracks via{' '}
                  <code>grid-template-rows: subgrid</code>!
                </li>
              </ol>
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
                    Mark a slot with <code>container-type: inline-size;</code> (adds inline-size plus{' '}
                    <strong>layout containment</strong>—isolating internal layout so child changes cannot resize the
                    slot!) and query <code>@container (min-width: 420px)</code>. Components adapt to their slot without
                    JavaScript <code>ResizeObserver</code> (an API firing callbacks when a box resizes) hacks!
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                    2. Relational :has() &amp; Bloom Filters
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Style a parent based on descendants:{' '}
                    <code>.field:has(:invalid) {'{ border-color: red; }'}</code> or{' '}
                    <code>html:has(dialog[open]) {'{ overflow: hidden; }'}</code>. Browser engines avoid{' '}
                    <code>O(N^2)</code> scans using a <strong>Bloom filter</strong> (compact bitset skipping subtrees
                    that definitely lack a matching tag or class in <code>O(1)</code> time).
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
                    don&apos;t leak into embedded widgets. Pair with CSS Anchor Positioning &amp; native{' '}
                    <code>popover</code> / <code>100dvh</code> dynamic viewport units for 2024–2026 UI primitives.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three modern CSS cards from left to right:
              </p>
              <ol>
                <li>
                  <strong>Card 1 (<code>@container</code>):</strong> Traditional <code>@media (min-width: 768px)</code>{' '}
                  checks the full browser window—so a card placed inside a <code>280px</code> sidebar on a{' '}
                  <code>1440px</code> monitor wrongly renders in wide horizontal mode. With{' '}
                  <code>container-type: inline-size</code>, layout containment breaks the circular dependency (child
                  size cannot alter parent width), letting <code>@container</code> replace fragile JS{' '}
                  <code>ResizeObserver</code> listeners cleanly.
                </li>
                <li>
                  <strong>Card 2 (<code>:has()</code>):</strong> Think of <code>:has()</code> as a native parent selector
                  backed by engine fast-rejection flags (see the Research callout below).
                </li>
                <li>
                  <strong>Card 3 (<code>@scope</code> &amp; Top Layer):</strong> <code>@scope (.card) to (.nested-slot)</code>{' '}
                  styles the card shell while stopping at nested child slots—ideal for component libraries and user
                  content embeds.
                </li>
              </ol>
              <Callout kind="research" title="Engine Internals: How Blink Bounds :has() Style Recalculation">
                Naively re-evaluating <code>:has()</code> on every DOM mutation would cause <code>O(N^2)</code> style
                invalidations. Blink attaches subject/descendant Bloom-filter invalidation flags (
                <code>AncestorsOrSiblingsAffectedByHas</code>) on DOM nodes, skipping subtrees that never participated in
                a <code>:has()</code> rule in <code>O(1)</code>! Still, avoid anchoring <code>:has()</code> on{' '}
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
          fragments: 0,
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
                Separate the two independent layout failures in the scenario:
              </p>
              <ol>
                <li>
                  <strong>Horizontal Grid Blowout:</strong> <code>1fr</code> expands to <code>minmax(auto, 1fr)</code>,
                  which inherits the <code>&lt;pre&gt;</code> token&apos;s <code>min-content</code> width. Changing to{' '}
                  <code>minmax(0, 1fr)</code> (or setting <code>min-width: 0</code> on the grid child) eliminates the
                  overflow.
                </li>
                <li>
                  <strong>Sidebar Card Breakpoint:</strong> <code>@media (min-width: 768px)</code> sees the{' '}
                  <code>1440px</code> viewport rather than the <code>260px</code> column; switching the slot to{' '}
                  <code>container-type: inline-size</code> + <code>@container</code> matches Option C.
                </li>
              </ol>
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
            'Click dispatch freezes the ancestor path once, runs Capture listeners top-down, invokes Target listeners, and bubbles upward—where event.target is the clicked leaf and event.currentTarget is the active listener host.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <DomPropagationPathsSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. target vs. currentTarget &amp; Shadow DOM</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Before calling the first handler, the engine freezes the ancestor path (exposed via{' '}
                      <code>event.composedPath()</code> across <strong>Shadow DOM</strong>—an encapsulated component DOM
                      subtree isolated from outer selectors). Moving nodes inside a handler does <strong>not</strong>{' '}
                      alter which ancestors fire for that event!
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
                Follow the two directional arrow tracks in the diagram above from left to right and back:
              </p>
              <ol>
                <li>
                  <strong>Top Blue Arrows (Phase 1 Capture):</strong> Dispatch begins at <code>window / document</code>,
                  walks down through <code>ul#task-list</code> and <code>li[data-id=&quot;42&quot;]</code>, and runs any
                  listener registered with <code>{'{ capture: true }'}</code> before the button ever hears about the click.
                </li>
                <li>
                  <strong>Rightmost Green Box (Phase 2 Target):</strong> When dispatch reaches{' '}
                  <code>button[data-action]</code> (or an icon inside it), listeners on the target run in registration
                  order. Keep <code>event.target</code> (clicked leaf) distinct from <code>event.currentTarget</code>{' '}
                  (the host running the current listener, such as <code>ul#task-list</code>).
                </li>
                <li>
                  <strong>Bottom Green Arrows (Phase 3 Bubble, Fragments 1 &amp; 2):</strong> If{' '}
                  <code>event.bubbles === true</code>, the event climbs back up the frozen path (inspectable via{' '}
                  <code>event.composedPath()</code> even across Shadow DOM boundaries). Non-bubbling events like{' '}
                  <code>focus</code> skip Phase 3—so delegate via <code>focusin</code> or Phase 1 Capture.
                </li>
              </ol>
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
            'preventDefault() cancels native browser actions (scroll, submit); stopPropagation() blocks ancestor bubble listeners; { passive: true } lets the GPU Compositor Thread scroll without waiting for Main Thread JS.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. preventDefault()
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Cancels the browser&apos;s built-in default action (following <code>&lt;a href&gt;</code>,
                      submitting <code>&lt;form&gt;</code>, scrolling on <code>wheel</code>) <em>without</em> stopping
                      bubbling! Parent listeners still run and can inspect <code>event.defaultPrevented</code>.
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
                      A non-passive <code>touchmove</code>/<code>wheel</code> listener forces the{' '}
                      <strong>Compositor Thread</strong> (the GPU thread driving 60–120 Hz scrolling) to pause until
                      the <strong>Main Thread</strong> (where HTML parsing, JS, and Layout run) finishes and confirms no{' '}
                      <code>preventDefault()</code> was called. Passing <code>{'{ passive: true }'}</code> promises not
                      to cancel scrolling!
                    </p>
                  </div>
                </Fragment>
              </div>
              <div className="panel-box" style={{ padding: '0.5rem 0.75rem' }}>
                <div className="panel-box-title">Preview: Main Thread vs. Compositor Thread (Chapter 2)</div>
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  Browsers split work across threads: the <strong>Main Thread</strong> runs JavaScript, style, and
                  layout sequentially, while the <strong>Compositor Thread</strong> shifts already-painted GPU layers on
                  scroll—explained in full in Chapter 2. Keeping scroll listeners <code>passive: true</code> keeps
                  scrolling off the Main Thread!
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the three cards left-to-right so you never confuse canceling an action with stopping propagation:
              </p>
              <ol>
                <li>
                  <strong>Card 1 (<code>preventDefault()</code>):</strong> Cancels the browser&apos;s native reaction
                  (like scrolling or navigating a link), while letting the event continue bubbling up the DOM tree.
                </li>
                <li>
                  <strong>Card 2 (<code>stopPropagation()</code>):</strong> Cuts off remaining Capture or Bubble hops
                  (and <code>stopImmediatePropagation()</code> cuts off sibling listeners on the same element), which
                  frequently breaks document-level click-outside listeners and telemetry.
                </li>
                <li>
                  <strong>Card 3 (<code>{'{ passive: true }'}</code> &amp; Thread Preview):</strong> Modern browsers
                  default <code>touchstart</code>, <code>touchmove</code>, and <code>wheel</code> to{' '}
                  <code>passive: true</code> <em>only</em> on <code>window</code>, <code>document</code>, or{' '}
                  <code>document.body</code>. Attaching an unflagged <code>wheel</code> listener to an inner{' '}
                  <code>&lt;div class=&quot;feed&quot;&gt;</code> forces the Compositor Thread to stall on the Main
                  Thread and logs a Chrome scroll-blocking violation!
                </li>
              </ol>
              <Callout kind="production" title="CSS touch-action Alternative">
                If you only want to disable pinch-zoom or horizontal swipe on a custom canvas without blocking vertical
                scroll, declare <code>touch-action: pan-y;</code> in CSS so the Compositor Thread knows upfront which
                gestures it owns!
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
                footnote="Delegation also eliminates O(N) mount latency during Server-Side Rendering (SSR) hydration (attaching client-side JS listeners onto server-rendered HTML)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Step through all four sections of <code>event-delegation.js</code> and verify the scaling payoff in the
                chart below it:
              </p>
              <ol>
                <li>
                  <strong>Lines 1–5 (Single Listener + Signal):</strong> Creating one <code>AbortController</code> and
                  attaching a single <code>click</code> listener on <code>#task-list</code> keeps listener count{' '}
                  <code>O(1)</code> even for 10,000 rows.
                </li>
                <li>
                  <strong>Lines 6–8 (<code>closest()</code> + Boundary Guard):</strong> When a user clicks an{' '}
                  <code>&lt;svg&gt;</code> icon inside a button, <code>event.target</code> is the <code>&lt;svg&gt;</code>.{' '}
                  <code>closest(&apos;button[data-action]&apos;)</code> climbs to the button, while{' '}
                  <code>listEl.contains(actionBtn)</code> stops the match from accidentally escaping above{' '}
                  <code>#task-list</code> if the list itself sits inside a clickable card.
                </li>
                <li>
                  <strong>Lines 10–17 (Dynamic Rows + Teardown):</strong> Newly appended rows work automatically, and{' '}
                  <code>controller.abort()</code> unsubscribes on unmount without saving function references.
                </li>
                <li>
                  <strong>MetricChart (Bottom):</strong> Look at the log-scale gap—20,000 per-row closures (~4.8 MB) vs.
                  1 delegated closure (~240 B), cutting both memory and{' '}
                  <strong>Server-Side Rendering (SSR) hydration</strong> (attaching JS listeners to server-rendered HTML)
                  startup cost!
                </li>
              </ol>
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
          subtitle: 'Real-world specificity wars, mobile 100vh clipping, scroll-blocking handlers and detached DOM leaks',
          tag: 'SOTA · Staff Diagnostics',
          fragments: 2,
          takeaway:
            'Eliminate specificity wars with @layer + revert-layer, avoid mobile 100vh overflow using 100dvh, audit scroll-blocking listeners with DevTools getEventListeners(), and avoid blind stopPropagation().',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. Cascade &amp; Layout Failure Modes</div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>Specificity Escalation:</strong> Third-party widget CSS clashes with app styles → import
                      vendor CSS into <code>@layer vendor;</code> and roll back declarations with{' '}
                      <code>all: revert-layer;</code>.
                    </div>
                    <div>
                      <strong>Mobile 100vh Cutoff:</strong> Classic <code>height: 100vh</code> (100% of the initial
                      viewport height) ignores dynamic mobile URL bars and clips bottom buttons → use{' '}
                      <code>min-height: 100dvh</code> (dynamic viewport height, 2023–2026 baseline).
                    </div>
                    <div>
                      <strong>Flex/Grid Overflow:</strong> Long unbroken URLs or code blow out <code>1fr</code> / flex
                      tracks → apply <code>min-width: 0</code> or <code>minmax(0, 1fr)</code>.
                    </div>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    2. Event &amp; Memory Diagnostics
                  </div>
                  <div className="kv-list" style={{ fontSize: '0.8rem', gap: '0.45rem' }}>
                    <div>
                      <strong>DevTools Listener Audit:</strong> Run <code>getEventListeners(document)</code> in Chrome
                      DevTools Console to spot leaked listeners keeping removed DOM nodes pinned in{' '}
                      <strong>V8</strong> (Chromium&apos;s JavaScript engine and memory heap) after SPA route changes.
                    </div>
                    <div>
                      <strong>Scroll Jank Violation:</strong> <strong>Scroll Jank</strong> is visible stutter or lag when
                      scrolling waits on JavaScript—audit <code>wheel</code>/<code>touchmove</code> handlers missing{' '}
                      <code>{'{ passive: true }'}</code>.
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
                Review the two diagnostic playbooks above as a pre-production checklist for layout and event defects:
              </p>
              <ol>
                <li>
                  <strong>Left Panel (Cascade &amp; Layout Fixes, Fragment 1):</strong> Establish{' '}
                  <code>@layer reset, tokens, vendor, components, utilities;</code> in your root CSS entry so vendor
                  upgrades can never override app utilities. Replace <code>height: 100vh</code> with{' '}
                  <code>min-height: 100dvh</code> so mobile browser toolbars never hide sticky CTAs, and enforce{' '}
                  <code>min-width: 0</code> / <code>minmax(0, 1fr)</code> on text/code slots.
                </li>
                <li>
                  <strong>Right Panel (Event &amp; Heap Fixes, Fragment 2):</strong> Run{' '}
                  <code>getEventListeners(document)</code> in DevTools after navigating between routes—any orphaned
                  listeners pin detached DOM trees in <strong>V8</strong> (Chromium&apos;s JS engine heap). Standardize
                  teardown on <code>AbortController</code>, flag non-canceling scroll handlers{' '}
                  <code>{'{ passive: true }'}</code> to eliminate Scroll Jank, and replace{' '}
                  <code>stopPropagation()</code> with <code>closest()</code> checks.
                </li>
              </ol>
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
                Work through all four lab presets by choosing a prediction at <strong>Step 0 (Inspect &amp; Predict)</strong>{' '}
                and stepping to <strong>Step 3 (Verdict)</strong>:
              </p>
              <ol>
                <li>
                  <strong>1. @layer vs Specificity:</strong> Watch Step 1 assign layer ranks (1 vs. 3) and Step 2
                  short-circuit specificity so <code>@layer utilities</code> (<code>0,1,0</code>) beats{' '}
                  <code>@layer base</code> (<code>1,2,1</code>).
                </li>
                <li>
                  <strong>2. Flexbox flex-shrink:</strong> Watch Step 1 compute scaled weights <code>300×1</code> vs.{' '}
                  <code>300×3</code> and Step 2 cut <code>-25px</code> and <code>-75px</code> from the <code>100px</code>{' '}
                  overflow.
                </li>
                <li>
                  <strong>3. Flexbox flex-grow:</strong> Watch Step 1 split only the <code>400px</code> free space
                  (<code>+100px</code> / <code>+300px</code>), producing <code>200px : 400px</code> (1:2 total).
                </li>
                <li>
                  <strong>4. DOM Capture / Bubble:</strong> Watch Step 1 fire Capture listeners <code>L1</code> and{' '}
                  <code>L2</code> top-down before Step 2 hits <code>L3</code> (<code>stopPropagation()</code>), skipping
                  only Bubble listener <code>L4</code>!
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
          fragments: 0,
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
                Trace all four moving parts in the scenario in exact chronological order:
              </p>
              <ol>
                <li>
                  <strong>Click Dispatch:</strong> <code>document</code> Capture runs first (Phase 1), then{' '}
                  <code>button.del</code> runs (Phase 2) with <code>event.target === &lt;svg&gt;</code> and calls{' '}
                  <code>stopPropagation()</code>, which prevents Phase 3 Bubble from reaching <code>ul#list</code>.
                </li>
                <li>
                  <strong>Trackpad Scroll:</strong> Because <code>#feed</code> is an inner <code>&lt;div&gt;</code> (not{' '}
                  <code>window</code>/<code>document</code>), its non-passive <code>wheel</code> listener stalls the GPU
                  Compositor Thread on Main-Thread JavaScript → Option D.
                </li>
              </ol>
              <p>
                With HTML5 semantics, HTTP encoding contracts, CSS Cascade/@layer/Box/Flex/Grid/@container, and 3-phase
                DOM Event mechanics mastered, you are ready for Chapter 2&apos;s deep dive into the Browser Rendering
                Pipeline (DOM/CSSOM → Layout → Paint → GPU Compositor)!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
