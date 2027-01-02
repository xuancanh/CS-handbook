import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  Derivation,
  SequenceDiagram,
} from '@/primitives';

function TouchThumbZonesSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Smartphone one-handed right-thumb reach zones showing natural easy arc at bottom, stretch zone in middle, and hard-to-reach zone at top-left"
    >
      {/* Phone Frame */}
      <rect x="78" y="14" width="136" height="196" rx="18" fill="var(--bg-elevated)" stroke="var(--text)" strokeWidth="2.5" />
      {/* Hard top zone */}
      <rect x="86" y="24" width="120" height="58" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="146" y="50" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">Hard (Ow)</text>
      <text x="146" y="65" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Destructive / Rare</text>

      {/* Stretch middle zone */}
      <rect x="86" y="88" width="120" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="146" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">Stretch</text>
      <text x="146" y="127" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Filters / Feed cards</text>

      {/* Natural bottom thumb arc */}
      <rect x="86" y="148" width="120" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="146" y="172" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Natural Arc</text>
      <text x="146" y="187" textAnchor="middle" fontSize="9" fill="var(--text-muted)">Primary Tabs / CTA</text>

      {/* Right side: Ergonomic rules */}
      <rect x="254" y="24" width="538" height="176" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="276" y="52" fontSize="13.5" fontWeight="750" fill="var(--text)">One-Handed Touch &amp; Fat-Finger Ergonomics</text>
      <text x="276" y="79" fontSize="11.5" fill="var(--text-secondary)">• Minimum hit target: 44×44 pt (Apple HIG) / 48×48 dp (Material 3) ≈ 9 mm physical</text>
      <text x="276" y="103" fontSize="11.5" fill="var(--text-secondary)">• Center spacing: keep ≥ 8 dp gutter between destructive &amp; primary actions</text>
      <text x="276" y="127" fontSize="11.5" fill="var(--text-secondary)">• Occlusion problem: fingertip hides the label you are tapping (unlike a mouse cursor)</text>
      <text x="276" y="151" fontSize="11.5" fill="var(--text-secondary)">• Invisible padding: small 20 px icon can expose a 48×48 dp invisible hit box</text>
      <text x="276" y="177" fontSize="10.5" fontWeight="650" fill="var(--accent)">Note: Mirror thumb arcs for left-handed holders — place key actions centered near bottom.</text>
    </svg>
  );
}

function XrComfortZonesSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="XR spatial ergonomics showing viewer head, near discomfort zone under 0.7 meters, optimal comfortable UI zone from 1.25 to 3 meters, and far background zone"
    >
      {/* Head / Viewer */}
      <circle cx="72" cy="100" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="72" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Eyes</text>

      {/* Near discomfort zone */}
      <rect x="116" y="34" width="136" height="128" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="184" y="64" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--danger)">Too Close</text>
      <text x="184" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">&lt; 0.75 m</text>
      <text x="184" y="108" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Strong vergence-</text>
      <text x="184" y="122" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">accommodation strain</text>
      <text x="184" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Avoid persistent HUD</text>

      {/* Optimal zone */}
      <rect x="266" y="34" width="290" height="128" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="2" />
      <text x="411" y="64" textAnchor="middle" fontSize="12.5" fontWeight="750" fill="var(--ok)">Optimal Reading &amp; Work Zone</text>
      <text x="411" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">1.25 m – 3.0 m  (±15° yaw, 0° to −10° pitch)</text>
      <text x="411" y="110" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">Matches headset fixed optical focal plane (~1.3–2.0 m)</text>
      <text x="411" y="128" textAnchor="middle" fontSize="10.2" fill="var(--text-secondary)">Indirect Gaze + Pinch keeps hands relaxed on lap (no Gorilla Arm)</text>
      <text x="411" y="148" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--ok)">Target text height ≥ 1.0°–1.5° visual angle</text>

      {/* Far zone */}
      <rect x="570" y="34" width="222" height="128" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="681" y="64" textAnchor="middle" fontSize="11.5" fontWeight="750" fill="var(--purple)">Ambient / Cinema</text>
      <text x="681" y="84" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">&gt; 3.0 m – ∞</text>
      <text x="681" y="108" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">Large curved screens,</text>
      <text x="681" y="122" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">environment backdrops</text>
      <text x="681" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Poor for fine button clicks</text>

      <text x="410" y="187" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Horizontal resting gaze tilts slightly downward (~5°–10°); placing panels high forces neck extension fatigue.
      </text>
    </svg>
  );
}

export const multimodalTouchVuiXrTopic: Topic = {
  id: 'multimodal-touch-vui-xr',
  number: '7.2',
  title: 'Multimodal Ergonomics: Touch, Voice & Spatial XR',
  summary:
    'Wickens’ Multiple Resource Theory, touch thumb zones & hit targets, Voice UI (VUI) turn-taking/barge-in/repair, and XR spatial gaze+pinch ergonomics with angular-size math.',
  status: 'ready',
  sections: [
    {
      id: 'multimodal-foundations',
      number: '7.2.1',
      title: 'Why No Single Modality Fits Every Context',
      depth: 'concept',
      summary:
        'Ground multimodal interaction in Wickens’ Multiple Resource Theory and situational impairment.',
      terms: ['Multimodal UI', 'Situational impairment', 'Multiple Resource Theory', 'Occlusion', 'Barge-in'],
      slides: [
        {
          id: 'hci07-mm-primer',
          title: 'Hands Busy, Eyes Busy: Designing Beyond Mouse & Glass',
          subtitle: 'Matching input/output channels to human attention capacity',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Why Screens Alone Fail</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  Try adjusting navigation volume while driving in heavy rain, or setting a pasta timer with flour-covered hands. Even able-bodied users experience <strong>situational impairment</strong> every single day. Pairing visual, touch, audio, and gaze channels gracefully prevents overload and widens accessibility for everyone.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Wickens’ Multiple Resource Theory</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    The brain has <em>semi-independent resource pools</em>: <strong>visual</strong> vs. <strong>auditory</strong> perception, <strong>spatial</strong> vs. <strong>verbal</strong> codes, and <strong>manual</strong> vs. <strong>vocal</strong> responses. Tasks using <em>separate</em> pools interfere far less than two competing visual tasks!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Channel Trade-offs (Quick Map)</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Touch:</strong> Fast spatial precision, zero audio leak — suffers fingertip occlusion.</li>
                    <li><strong>Voice (VUI):</strong> Hands-free &amp; fast for intent — linear/slow to scan lists, weak privacy.</li>
                    <li><strong>Spatial XR:</strong> Huge 3D canvas + natural gaze — neck/arm fatigue if miscalibrated.</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic real-world proof of Wickens’ theory: reading turn-by-turn text messages on a car screen (visual-spatial + visual-verbal) crashes driving performance because steering already saturates your visual-spatial channel. Switching alerts to <strong>brief spoken audio</strong> (auditory-verbal) leaves visual tracking free!
              </p>
              <p>
                Conversely, voice output is <em>terrible</em> for comparing 12 flight options because speech is ephemeral and serial — humans cannot “skim” spoken words backward the way eyes skim a table. Combine modalities: <em>speak to specify intent, look at a screen to verify dense results</em>.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'touch-vui-turn-taking',
      number: '7.2.2',
      title: 'Touch Thumb Zones & Voice UI Turn-Taking',
      depth: 'mechanism',
      summary:
        'Hit-target physics on glass touchscreens and low-latency VUI pipelines (VAD endpointing, barge-in, progressive repair prompts).',
      terms: ['Thumb zone', 'VAD endpointing', 'Barge-in', 'Progressive repair', 'Implicit confirmation'],
      slides: [
        {
          id: 'hci07-touch-svg',
          title: 'Touchscreen Thumb-Arc & Target-Size Ergonomics',
          subtitle: 'Why desktop hover patterns and tiny 24 px icons break on mobile glass',
          tag: 'Core Diagram',
          visual: <TouchThumbZonesSvg />,
          notes: (
            <>
              <p>
                Touch removes hover tooltips and introduces <strong>finger occlusion</strong> — the user’s thumb literally covers the button right as they decide to tap. Generous hit targets (44 pt iOS / 48 dp Android) match the ~9 mm contact pad of an adult fingertip and prevent frustrating mis-taps near destructive controls.
              </p>
            </>
          ),
        },
        {
          id: 'hci07-vui-seq',
          title: 'Voice UI Turn-Taking, Endpointing & Barge-In',
          subtitle: 'Designing conversational timing that feels natural instead of robotic or cutting users off',
          tag: 'Sequence Diagram',
          visual: (
            <SequenceDiagram
              title="Natural Voice Turn-Taking Cycle (With Barge-In & Repair)"
              actors={[
                { id: 'user', label: 'User', sublabel: 'Speech' },
                { id: 'vad', label: 'VAD / Turn Detector', sublabel: 'Audio edge' },
                { id: 'nlu', label: 'ASR + LLM / NLU', sublabel: 'Intent' },
                { id: 'tts', label: 'TTS Output', sublabel: 'Earcon / Voice' },
              ]}
              steps={[
                {
                  from: 'user',
                  to: 'vad',
                  label: '“Set a timer for... uh... 7 minutes”',
                  detail: 'Human pauses mid-sentence (~400–800 ms) for thinking. Naive fixed 300 ms silence timers interrupt mid-thought!',
                  cost: 'Target EoT: 500–800 ms',
                },
                {
                  from: 'vad',
                  to: 'nlu',
                  label: 'Semantic end-of-turn confirmed',
                  detail: '2024–2026 semantic VAD combines acoustic silence with syntactic completeness so “for uh...” waits patiently.',
                  cost: '~120 ms',
                },
                {
                  from: 'nlu',
                  to: 'tts',
                  label: 'Implicit confirm + low-latency TTS',
                  detail: 'Low-risk action executes directly: “7-minute timer started” (saves a tedious “Did you say 7 minutes?” turn).',
                  cost: 'TTFA < 500 ms',
                  kind: 'return',
                },
                {
                  from: 'user',
                  to: 'tts',
                  label: 'User interrupts: “Actually make it 10”',
                  detail: 'Full-duplex barge-in immediately ducks/halts TTS playback within ~150 ms so the user stays in control.',
                  cost: 'Stop < 150 ms',
                  kind: 'fault',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Two timing rules make or break Voice UIs:
              </p>
              <ul>
                <li><strong>Progressive repair (never repeat the same canned error):</strong> Retry 1 = brief re-prompt (“Sorry, how many minutes?”). Retry 2 = offer concrete example (“Try saying ‘five minutes’ or ‘one hour’”). Retry 3 = fall back to screen/keypad.</li>
                <li><strong>Confirmation scaled to risk:</strong> Use <em>implicit confirmation</em> for reversible low-risk actions (“Playing Jazz Radio”) and <em>explicit confirmation</em> before irreversible actions (“Send $500 to Alex?”).</li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'xr-gaze-pinch-ergonomics',
      number: '7.2.3',
      title: 'XR Spatial Ergonomics: Gaze + Pinch & Angular Sizing',
      depth: 'sota',
      summary:
        'Compute resolution-independent angular UI size, prevent Gorilla Arm and vergence-accommodation conflict, and understand modern gaze+pinch indirect input.',
      terms: ['Visual angle', 'Vergence-accommodation conflict', 'Gorilla Arm', 'Gaze + pinch', 'Foveated rendering'],
      slides: [
        {
          id: 'hci07-xr-diagram',
          title: 'Depth Comfort Zones & Avoiding “Gorilla Arm” Fatigue',
          subtitle: 'Why sci-fi movies waving arms in mid-air fail within 90 seconds of real work',
          tag: 'Core Diagram',
          visual: <XrComfortZonesSvg />,
          notes: (
            <>
              <p>
                <strong>Gorilla Arm</strong> is the rapid shoulder/deltoid exhaustion caused by holding hands suspended mid-air to poke floating virtual buttons. Modern spatial OS design (e.g., Apple Vision Pro visionOS 2024–2026) replaced direct mid-air poking with <strong>indirect Gaze + Pinch</strong>: your <em>eyes</em> aim effortlessly at 100 ms speed while your fingers perform a tiny pinch resting comfortably in your lap!
              </p>
              <p>
                <strong>Vergence-Accommodation Conflict (VAC):</strong> In real life, crossing your eyes inward (vergence) and focusing your lens (accommodation) move together. Fixed-focus headsets lock optical focus around ~1.3–2.0 m; placing UI closer than 0.75 m forces those two reflexes apart, causing eye strain and headaches.
              </p>
            </>
          ),
        },
        {
          id: 'hci07-xr-math',
          title: 'Worked Math: Angular Size Formula for Spatial Panels',
          subtitle: 'Why pixels and millimeters fail in 3D — measure buttons in degrees of visual angle',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="Convert Physical Panel Size (w) & Distance (d) to Visual Angle (θ)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Exact angular subtense formula (trigonometry)',
                  tex: '\\theta = 2 \\arctan\\!\\left(\\frac{w}{2d}\\right)',
                  note: 'w = target width or height (meters), d = viewing distance from eye (meters), θ = angular size (degrees).',
                },
                {
                  label: '2. Recommended minimum XR gaze-target size',
                  tex: '\\theta_{\\text{min}} \\approx 2.0^\\circ\\text{ (ideal } 3^\\circ\\text{–}4^\\circ\\text{)}, \\qquad w \\approx d \\cdot \\tan(\\theta)',
                  note: 'Eye-tracking jitter + foveal accuracy require larger angular targets than a 1 px mouse cursor.',
                },
                {
                  label: '3. Worked example: button at d = 2.0 m comfort plane',
                  tex: 'w = 2.0 \\times 2\\tan(1.0^\\circ) \\approx 2.0 \\times 0.0349 \\approx 0.070\\text{ m}\\;(7.0\\text{ cm})',
                  note: 'A 1 cm button that feels huge on a phone disappears to 0.29° at 2 m — impossible to gaze-select reliably!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how liberating angular units are in XR: a <strong>2° button</strong> spans the exact same slice of your retina at 1.25 m (4.4 cm wide) as it does at 3.0 m (10.5 cm wide)! That is why modern spatial frameworks scale interactive UI dynamically with distance instead of fixing rigid millimeter dimensions.
              </p>
            </>
          ),
        },
        {
          id: 'hci07-xr-check',
          title: 'Quick Check: Designing a Comfortable Spatial Workstation',
          subtitle: 'Apply gaze+pinch, VAC safety, and angular targets together',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A spatial CAD app places a floating toolbar 0.45 m in front of the user's forehead with 1.5 cm buttons that require reaching up with an outstretched arm to poke directly."
              prompt="Which redesign resolves BOTH the visual fatigue AND physical fatigue issues?"
              options={[
                { id: 'a', label: 'Shrink the buttons to 0.8 cm so the toolbar takes less room in front of the face.' },
                { id: 'b', label: 'Raise the toolbar 25° above the horizon so it never overlaps the model.' },
                { id: 'c', label: 'Lock the toolbar rigidly to the head HUD so it follows every tiny eye blink.' },
                { id: 'd', label: 'Move the panel to 1.5–2.0 m slightly below eye level, scale buttons to ≥ 2°–3° visual angle, and use indirect gaze+pinch input.' },
              ]}
              correctId="d"
              explanation="At 0.45 m the panel triggers severe vergence-accommodation eye strain, and reaching up causes rapid Gorilla Arm fatigue. Placing it at 1.5–2.0 m slightly below horizon matches the headset focal plane and natural resting posture, while gaze+pinch lets hands rest comfortably and ≥2°–3° targets absorb eye-tracking jitter."
            />
          ),
          notes: (
            <>
              <p>
                Also avoid <strong>head-locked HUDs</strong> (option c) for persistent UI: elements glued to your skull induce vestibular nausea and rob your peripheral vision. Prefer <em>world-locked</em> panels you glance at naturally.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
