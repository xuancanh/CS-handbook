import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart } from '@/primitives';

function ModelHumanProcessorSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Card Moran Newell Model Human Processor pipeline with perceptual, cognitive, and motor cycle times"
    >
      <defs>
        <marker id="mhpArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>
      {/* Perceptual */}
      <rect x="20" y="34" width="180" height="106" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2" />
      <text x="110" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">Perceptual (τ_p)</text>
      <text x="110" y="80" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~100 ms [50–200]</text>
      <text x="110" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Visual Image Store</text>
      <text x="110" y="118" textAnchor="middle" fontSize="10" fill="var(--text-muted)">(~200 ms decay)</text>

      <line x1="202" y1="87" x2="246" y2="87" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#mhpArrow)" />

      {/* Cognitive */}
      <rect x="252" y="20" width="276" height="134" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="390" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">Cognitive Processor (τ_c)</text>
      <text x="390" y="66" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~70 ms [25–170]</text>
      <rect x="272" y="80" width="114" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="329" y="101" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">Working Memory</text>
      <text x="329" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">4 ± 1 chunks</text>
      <text x="329" y="131" textAnchor="middle" fontSize="9" fill="var(--text-faint)">~7–20 s decay</text>
      <rect x="396" y="80" width="114" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="453" y="101" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text)">Long-Term Mem.</text>
      <text x="453" y="118" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Virtually infinite</text>
      <text x="453" y="131" textAnchor="middle" fontSize="9" fill="var(--text-faint)">Slow write / schemas</text>

      <line x1="530" y1="87" x2="574" y2="87" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#mhpArrow)" />

      {/* Motor */}
      <rect x="580" y="34" width="180" height="106" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
      <text x="670" y="58" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--warn)">Motor (τ_m)</text>
      <text x="670" y="80" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text)">~70 ms [30–100]</text>
      <text x="670" y="102" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Hand, finger, gaze</text>
      <text x="670" y="118" textAnchor="middle" fontSize="10" fill="var(--text-muted)">ballistic burst</text>

      {/* Baseline total */}
      <rect x="145" y="172" width="490" height="34" rx="17" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="390" y="193" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Simple Reaction = τ_p + τ_c + τ_m = 100 + 70 + 70 = ~240 ms (minimum human round-trip!)
      </text>
    </svg>
  );
}

export const workingMemoryAndMentalModelsTopic: Topic = {
  id: '02-working-memory-and-mental-models',
  number: '1.2',
  title: 'Working Memory (4±1), Cognitive Load & Mental Models',
  summary:
    'Why users forget 6-digit codes halfway across a form, how chunking multiplies capacity without growing hardware, and how user mental models diverge from engineer system models.',
  status: 'ready',
  sections: [
    {
      id: 'sec-working-memory-mhp',
      number: '1.2.1',
      title: 'The Model Human Processor & Working Memory Budget (4±1)',
      depth: 'concept',
      summary:
        'Understand the CPU-like cycle times of human perception, cognition, and motor action — and why Cowan’s 4±1 chunk limit replaces the folklore of 7±2.',
      terms: ['Model Human Processor', 'Working Memory', 'Chunking', 'Cowan Limit (4±1)', 'Recognition vs. Recall'],
      slides: [
        {
          id: 'hci-1-2-1-s1',
          title: 'The Problem: Why Wizards Lose Users at Step 3',
          subtitle: 'Human RAM is tiny, volatile, and wiped out by interruptions',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--warn)' }}>
                  Classic Failure Mode
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', lineHeight: 1.55 }}>
                  A bank’s transfer flow shows the routing code on Screen 1, hides it when the user clicks <strong>Next</strong>,
                  and asks them to type it on Screen 2 while picking a currency and checking a fee popup. Users abandon at 2.4× the normal rate —
                  because every screen transition steals slots from an already overflowing <strong>working memory buffer</strong>.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                {[
                  { t: 'Working Memory (WM)', d: 'Active mental scratchpad holding items you are currently manipulating. Unrehearsed items decay in seconds.' },
                  { t: 'Chunk', d: 'One meaningful unit retrieved from long-term memory — e.g., “IBM” is 1 chunk, whereas “M-B-I” is 3 chunks.' },
                  { t: 'Recognition vs. Recall', d: 'Picking from visible options (recognition) is vastly cheaper than dredging facts from blank memory (recall).' },
                  { t: 'Cognitive Load', d: 'Total WM slots burned by the task itself (intrinsic) plus messy UI layout (extraneous).' },
                ].map((x) => (
                  <div key={x.t} className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.83rem' }}>{x.t}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.45 }}>{x.d}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              Think of human cognition like an embedded processor with tiny L1 cache. You might have heard the old quote
              “seven plus or minus two” (George Miller, 1956), which applies when people can <em>rehearse</em> simple digits aloud.
              When users actually have to <em>think, compare, and navigate a UI at the same time</em>, Nelson Cowan (2001) showed the true
              pure focus-of-attention limit is roughly <strong>4 ± 1 chunks</strong> — just three to five items! Every extra ungrouped toolbar
              icon, hidden prerequisite, or multi-step form rule competes for those exact same 4 slots.
            </p>
          ),
        },
        {
          id: 'hci-1-2-1-s2',
          title: 'Model Human Processor: Three Coupled Cycle Times',
          subtitle: 'Card, Moran & Newell (1983) timing architecture for human-in-the-loop UIs',
          tag: 'Visual Diagram',
          visual: <ModelHumanProcessorSvg />,
          notes: (
            <p>
              Trace a simple interaction across the three processors: (1) a button flashes green, entering your <strong>Perceptual processor</strong>
              (~100 ms); (2) your <strong>Cognitive processor</strong> matches “green means go” in Working Memory (~70 ms);
              (3) your <strong>Motor processor</strong> fires your finger to tap Space (~70 ms). Summed together, the minimum honest human
              reaction is roughly <strong>240 ms</strong> — which is why Nielsen’s <strong>100 ms</strong> threshold feels instantaneous
              (faster than one full perceptual-cognitive loop!), <strong>1 s</strong> feels like a smooth unbroken thought, and <strong>10 s</strong>
              breaks flow completely.
            </p>
          ),
        },
        {
          id: 'hci-1-2-1-s3',
          title: 'Worked Example: Chunking a 10-Digit Support Code',
          subtitle: 'How formatting cuts WM demand from 10 items down to 3 chunks',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger)' }}>Unformatted Raw String</div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.06em', margin: '0.5rem 0' }}>
                      4158902731
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      10 unrelated digits &gt; 4 ± 1 capacity → <strong>~2.5× overflow</strong>; high transposition errors (e.g., 2731 vs 2371).
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--ok)' }}>Chunked (3–3–4 Pattern)</div>
                    <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.04em', margin: '0.5rem 0', color: 'var(--ok)' }}>
                      (415) 890-2731
                    </div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      <strong>3 semantic chunks</strong> (Area Code + Exchange + Line) ≤ 4 ± 1 limit! Even stronger: copy-to-clipboard button removes recall entirely.
                    </div>
                  </div>
                </Fragment>
              </div>
              <MetricChart
                title="Classic Response-Time Perception Thresholds (Card / Nielsen)"
                defaultScale="log"
                items={[
                  { label: 'Direct Manipulation', sublabel: 'Feels instantaneous (1 perceptual tick)', value: 100, displayValue: '100 ms', tone: 'ok' },
                  { label: 'Simple Reaction (MHP)', sublabel: 'τ_p + τ_c + τ_m baseline', value: 240, displayValue: '240 ms', tone: 'teal' },
                  { label: 'Thought Continuity', sublabel: 'Noticeable pause, flow intact', value: 1000, displayValue: '1 s', tone: 'warn' },
                  { label: 'Attention Limit', sublabel: 'Needs progress bar + cancel', value: 10000, displayValue: '10 s', tone: 'danger' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Chunking does not magically expand your brain’s 4-slot register file — it compresses what fits <em>inside</em> each slot.
              Grouping <code>4158902731</code> into <code>(415) 890-2731</code> turns ten isolated symbols into three familiar units,
              comfortably inside Cowan’s 4 ± 1 window. Below that, keep the log-scale latency chart memorized for every system-design review:
              100 ms feels instant, 1 second keeps focus, and 10 seconds demands explicit progress feedback so users don’t abandon or double-click.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-mental-models',
      number: '1.2.2',
      title: 'Mental Models vs. Implementation Models',
      depth: 'concept',
      summary:
        'Why users form causal stories of how software works — and how designers align the system image with those stories.',
      terms: ['Mental Model', 'Conceptual Model', 'System Image', 'Mode Error'],
      slides: [
        {
          id: 'hci-1-2-2-s1',
          title: 'Norman’s Triangle: Designer, System Image & User Model',
          subtitle: 'The user never talks to the engineer — only to the System Image',
          tag: 'Visual Diagram',
          visual: (
            <svg viewBox="0 0 760 220" style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }} role="img" aria-label="Norman triangle connecting Design Model, System Image, and User Mental Model">
              <defs>
                <marker id="mmArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>
              {/* Designer */}
              <rect x="24" y="54" width="190" height="106" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
              <text x="119" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Design Model</text>
              <text x="119" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">How the engineer imagines</text>
              <text x="119" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">the system works (schema,</text>
              <text x="119" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">queues, symlinks, branches)</text>

              <line x1="216" y1="107" x2="278" y2="107" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#mmArrow)" />

              {/* System Image */}
              <rect x="284" y="34" width="192" height="146" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.5" />
              <text x="380" y="64" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">System Image</text>
              <text x="380" y="88" textAnchor="middle" fontSize="10.5" fill="var(--text)">Everything visible &amp; felt:</text>
              <text x="380" y="106" textAnchor="middle" fontSize="10" fill="var(--text-muted)">• UI labels &amp; icons</text>
              <text x="380" y="122" textAnchor="middle" fontSize="10" fill="var(--text-muted)">• Error messages &amp; docs</text>
              <text x="380" y="138" textAnchor="middle" fontSize="10" fill="var(--text-muted)">• Latency &amp; empty states</text>
              <text x="380" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">ONLY communication channel</text>

              <line x1="478" y1="107" x2="540" y2="107" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#mmArrow)" />

              {/* User Model */}
              <rect x="546" y="54" width="190" height="106" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
              <text x="641" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">User Mental Model</text>
              <text x="641" y="106" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Incomplete, predictive story</text>
              <text x="641" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">built from prior apps,</text>
              <text x="641" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">analogies &amp; trial-and-error</text>

              {/* No direct line */}
              <path d="M 119 165 Q 380 218 641 165" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="6 4" />
              <rect x="275" y="188" width="210" height="22" rx="11" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              <text x="380" y="203" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
                No direct mind-reading link!
              </text>
            </svg>
          ),
          notes: (
            <p>
              This single diagram prevents decades of engineering frustration. You cannot sit behind every user explaining that
              “a shared folder uses soft-linked inodes” or “git detach moves HEAD off a branch ref.” The user builds their
              <strong> mental model</strong> exclusively from the <strong>System Image</strong> — every button, warning, latency pause, and
              empty state. When the System Image leaks internal jargon (like <code>ERR_CONNECTION_REFUSED</code> instead of
              “Cannot reach the billing server — retry?”), users invent superstitious workarounds (“refresh three times and clear cookies”).
            </p>
          ),
        },
        {
          id: 'hci-1-2-2-s2',
          title: 'Worked Case: Cloud Drive “Remove” vs. Thermostat “Full Blast”',
          subtitle: 'Spot how flawed mental models cause costly real-world errors',
          tag: 'Production Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--warn)' }}>Case A: Home Thermostat</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.4rem 0 0', lineHeight: 1.5 }}>
                    <strong>User Mental Model (Valve Theory):</strong> “Setting it to 30 °C pumps heat faster than 21 °C.”<br />
                    <strong>Actual System Model (Bang-Bang Switch):</strong> Furnace runs at 100% power either way until target is hit.<br />
                    <strong>Result:</strong> Overheated rooms and wasted energy because the thermostat never signified its constant output rate.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--danger)' }}>Case B: Shared File “Delete”</div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.4rem 0 0', lineHeight: 1.5 }}>
                    <strong>User Mental Model:</strong> “Removing from my folder unlinks my shortcut only.”<br />
                    <strong>Actual System Model:</strong> Hard delete cascades to every teammate sharing the folder.<br />
                    <strong>Result:</strong> Accidental company-wide deletion until UI split verbs into “Remove from My View” vs. “Delete for Everyone.”
                  </p>
                </div>
              </div>
              <Callout kind="research" title="2024–2026 SOTA: LLM & Agent Mental Models">
                Modern AI assistants suffer from extreme <strong>System Image opacity</strong>: users cannot tell whether a chatbot
                retrieved a live fact, executed a tool, or hallucinated from weights. Leading interfaces expose <em>provenance chips, tool-call traces,
                and editable context drawers</em> so users form calibrated mental models of reliability instead of blind trust or total rejection.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Real-world errors rarely mean a user is “careless” — they mean the System Image taught the wrong story. Notice the modern parallel:
              in 2024–2026 AI products, exposing <em>what context was read</em> and <em>which tool actually ran</em> isn’t just nice debug telemetry;
              it is the System Image that lets a user form an accurate mental model of what the agent knows and cannot know.
            </p>
          ),
        },
        {
          id: 'hci-1-2-2-s3',
          title: 'Retrieval Check: Working Memory & Mental Models',
          subtitle: 'Verify why recognition outperforms recall and how Cowan’s bound applies',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which redesign best respects Cowan’s working memory bound (4±1 chunks) for a CLI tool that deploys microservices?"
              options={[
                { id: 'a', label: 'Ask users to memorize 12 single-letter flags and type them in any order.' },
                { id: 'b', label: 'Hide the current cluster name on a previous prompt so the screen stays minimalist.' },
                { id: 'c', label: 'Group flags under 3 clear presets (staging, canary, prod), keep the target cluster visible in the prompt, and offer interactive fuzzy selection.' },
                { id: 'd', label: 'Remove all confirmation pauses so deployments trigger in under 10 ms.' },
              ]}
              correctId="c"
              explanation="Three presets fit inside 4±1 chunks, showing the target cluster eliminates recall across steps, and fuzzy selection turns recall into cheap recognition."
            />
          ),
          notes: (
            <p>
              Choice <strong>C</strong> applies three cognitive engineering principles together: chunking (3 presets ≤ 4 ± 1),
              persistent context (no hidden WM buffer across steps), and recognition over recall (visible fuzzy picker). Note also how
              Choice <strong>D</strong> creates catastrophic slips when targeting production!
            </p>
          ),
        },
      ],
    },
  ],
};
