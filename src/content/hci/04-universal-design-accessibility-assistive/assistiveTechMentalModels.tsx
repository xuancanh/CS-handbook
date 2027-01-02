import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function AssistiveTreeSvg() {
  return (
    <svg
      viewBox="0 0 780 210"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Browser rendering pipeline feeding both visual pixels and the Accessibility Tree into assistive technologies"
    >
      <defs>
        <marker id="atArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* DOM */}
      <rect x="20" y="66" width="165" height="78" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="102" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">DOM + ARIA</text>
      <text x="102" y="116" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">&lt;button&gt;, &lt;nav&gt;,</text>
      <text x="102" y="130" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">role, name, state</text>

      {/* Split arrows */}
      <line x1="187" y1="90" x2="256" y2="54" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#atArrow)" />
      <line x1="187" y1="120" x2="256" y2="152" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#atArrow)" />

      {/* Pixel branch */}
      <rect x="262" y="20" width="215" height="66" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="369" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">Visual Render Tree</text>
      <text x="369" y="66" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">CSS layout, colors, GPU pixels</text>

      {/* A11y tree branch */}
      <rect x="262" y="120" width="215" height="70" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />
      <text x="369" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">Accessibility Tree</text>
      <text x="369" y="164" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Semantic nodes only (stripped</text>
      <text x="369" y="178" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">of decorative &lt;div&gt; wrappers)</text>

      {/* Output arrows */}
      <line x1="480" y1="53" x2="538" y2="53" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#atArrow)" />
      <line x1="480" y1="155" x2="538" y2="155" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#atArrow)" />

      {/* Sighted user */}
      <rect x="544" y="20" width="216" height="66" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="652" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Monitor / Touch Screen</text>
      <text x="652" y="66" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">2D parallel visual glance</text>

      {/* AT */}
      <rect x="544" y="120" width="216" height="70" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="652" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">OS A11y API → Assistive Tech</text>
      <text x="652" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Screen Reader • Braille Line</text>
      <text x="652" y="176" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Voice Control • Switch Scanner</text>
    </svg>
  );
}

export const assistiveTechMentalModelsTopic: Topic = {
  id: '02-assistive-tech-mental-models',
  number: '4.2',
  title: 'Screen-Reader, Braille, Switch & Voice Mental Models',
  summary:
    'Understand how the browser’s Accessibility Tree feeds four radically different interaction devices — and why “clickable divs” break every single one of them.',
  status: 'ready',
  sections: [
    {
      id: 'sec-assistive-models',
      number: '4.2.1',
      title: 'How Non-Visual and Alternative Input Technologies Navigate',
      depth: 'internals',
      summary:
        'Contrast parallel visual scanning against linear audio/Braille streams, row-column switch timing, and voice label matching.',
      terms: ['Accessibility Tree', 'Screen Reader', 'Refreshable Braille', 'Switch Access', 'Label in Name (SC 2.5.3)'],
      slides: [
        {
          id: 'hci-4-2-1-s1',
          title: 'Two Parallel Outputs: Pixels AND the Accessibility Tree',
          subtitle: 'Assistive tech never reads your CSS aesthetics — it reads semantic Roles, Names & States',
          tag: 'Architecture Diagram',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <AssistiveTreeSvg />
              <Callout kind="pitfall" title="The #1 Engineering Bug: <div onClick={...}>">
                A styled <code>&lt;div&gt;</code> draws identically to a <code>&lt;button&gt;</code> in pixels, yet exposes <strong>no role, no keyboard focus,
                no Enter/Space handler, and no press state</strong> in the Accessibility Tree. Rule #1 of ARIA: always use native HTML semantics first!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Inspecting the <strong>Accessibility Tree</strong> inside Chrome/Safari DevTools gives you superpowers. Sighted users consume the top
              branch (2D pixels simultaneously). Screen readers, refreshable Braille lines, voice-control tools, and switch scanners all talk to the
              bottom branch via OS APIs (UIA on Windows, AX API on macOS, AT-SPI on Linux). Every interactive widget needs four fields exposed:
              <strong>Role</strong> (button, link, tab), <strong>Name</strong> (“Save draft”), <strong>State</strong> (expanded=true, disabled),
              and <strong>Live updates</strong> (<code>aria-live=&quot;polite&quot;</code> for toasts).
            </p>
          ),
        },
        {
          id: 'hci-4-2-1-s2',
          title: 'Four Distinct Mental Models (Not Just “Screen Readers”)',
          subtitle: 'Each modality imposes unique layout, timing, and labeling invariants',
          tag: 'Modality Comparison',
          fragments: 2,
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--accent)' }}>1. Screen Readers (NVDA, VoiceOver, JAWS)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.48 }}>
                    <strong>1D linear audio stream</strong> (often 350–500 WPM!). Users jump rapidly via <strong>landmarks</strong> (<code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>),
                    <strong>headings</strong> (<code>H1–H6</code>), and form labels — never listening sequentially from line 1.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--purple)' }}>2. Refreshable Braille Displays</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.48 }}>
                    Physical row of <strong>40–80 tactile cells</strong>. Concise, front-loaded labels shine; huge verbose ARIA descriptions
                    force exhausting left-right panning across dozens of short windows.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--warn)' }}>3. Switch Access (1–2 Hardware Buttons)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.48 }}>
                    OS automatically sweeps a highlight across groups/items (row–column scanning). A page with 80 ungrouped header links forces
                    <strong>minutes</strong> just to reach the content — so <strong>“Skip to main content”</strong> is lifesaving!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--ok)' }}>4. Voice Control (Dragon, Voice Access)</div>
                  <p style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', margin: '4px 0 0', lineHeight: 1.48 }}>
                    User literally speaks the text they see (“Click Submit”). <strong>WCAG SC 2.5.3 (Label in Name)</strong> requires the
                    button’s accessible <code>aria-label</code> to <em>contain</em> its exact visible text — otherwise voice commands silently fail!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Don’t design solely for sighted mouse users or even solely for speech output. Notice how one subtle mistake breaks <strong>Voice Control</strong>:
              putting <code>aria-label=&quot;Proceed to next step&quot;</code> on a button visually labeled <code>&quot;Continue&quot;</code>.
              When a voice user says <em>“Click Continue,”</em> the OS fails to match the name! Always keep visible text verbatim inside the accessible name.
            </p>
          ),
        },
        {
          id: 'hci-4-2-1-s3',
          title: 'Worked Cost: Why Skip Links Save Minutes for Switch Users',
          subtitle: 'Comparing sequential linear scan vs. skip-link jump (1.0 s scan dwell per item)',
          tag: 'Worked Example',
          visual: (
            <MetricChart
              title="Time to Reach Main Article Past a 36-Link Navigation Header (1 s/step)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: 'No Skip Link (Linear Scan)', sublabel: '36 header stops before article', value: 36, displayValue: '36 s / page!', tone: 'danger' },
                { label: 'Grouped Landmarks (2-Level)', sublabel: 'Jump across 4 landmark boxes', value: 4, displayValue: '4 s', tone: 'warn' },
                { label: 'Skip to Main Content Link', sublabel: 'Stop #1 jumps straight to <main>', value: 1, displayValue: '1 s (36× faster)', tone: 'ok' },
              ]}
            />
          ),
          notes: (
            <p>
              Do the arithmetic: on a single-button sip-and-puff switch with a 1-second scan dwell, 36 top-bar links cost <strong>36 seconds
              on every single page load</strong>. Adding a visually-hidden-until-focused <em>“Skip to main content”</em> link as the first
              tabbable element collapses that wait from 36 s down to <strong>1 s</strong> — a 36× speedup!
            </p>
          ),
        },
        {
          id: 'hci-4-2-1-s4',
          title: 'Retrieval Check: Voice Control & Accessible Names',
          subtitle: 'Apply WCAG SC 2.5.3 (Label in Name) to a real button bug',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A button visually displays the word 'Search', but an engineer adds aria-label='Execute global catalog query'. Which assistive technology user hits an immediate failure?"
              options={[
                { id: 'a', label: 'A high-contrast dark-mode user viewing the button on an OLED screen.' },
                { id: 'b', label: 'A sighted user scrolling with a mouse wheel.' },
                { id: 'c', label: 'A refreshable monitor refresh-rate tester running 120 Hz.' },
                { id: 'd', label: 'A voice-control user who speaks “Click Search” — because the visible label is missing from the accessible name (violates SC 2.5.3).' },
              ]}
              correctId="d"
              explanation="WCAG SC 2.5.3 (Label in Name) mandates that whenever a UI component displays visible text, its accessible name must contain that exact string so speech-recognition users can target it reliably."
            />
          ),
          notes: (
            <p>
              Good fix: either let native text supply the name (<code>&lt;button&gt;Search&lt;/button&gt;</code>) or write
              <code>aria-label=&quot;Search catalog&quot;</code> so <strong>&ldquo;Search&rdquo;</strong> stays intact verbatim at the start!
            </p>
          ),
        },
      ],
    },
  ],
};
