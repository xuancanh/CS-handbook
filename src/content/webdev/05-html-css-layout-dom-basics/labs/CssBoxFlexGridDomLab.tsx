import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'cascade-layer' | 'flex-shrink' | 'flex-grow' | 'dom-delegation';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  snippet: string;
  questionStem: string;
  options: PredictionOption[];
  correctId: string;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'cascade-layer': {
    id: 'cascade-layer',
    shortLabel: '1. @layer vs Specificity',
    title: 'CSS Cascade Layer (@layer) vs. Specificity Tuple (a, b, c)',
    snippet: '@layer base, components, utilities; /* Rule A in base (1,2,1) vs Rule B in utilities (0,1,0) */',
    questionStem:
      'Rule A sits in @layer base with specificity (1, 2, 1) (#main .card button.cta { color: blue }). Rule B sits in @layer utilities with specificity (0, 1, 0) (.text-ok { color: green }). Which declaration wins?',
    options: [
      { id: 'rule-a', label: 'Rule A (blue) — higher ID specificity (1, 2, 1)' },
      { id: 'rule-b', label: 'Rule B (green) — higher @layer rank (utilities)' },
      { id: 'source', label: 'Whichever appears later in the stylesheet' },
    ],
    correctId: 'rule-b',
    stepSummaries: [
      'Inspect both candidate declarations targeting <button class="cta text-ok">. Note Rule A has an ID selector (1, 2, 1) inside @layer base, while Rule B has a single class (0, 1, 0) inside @layer utilities.',
      'Step 1 — Cascade Layer Check: Before comparing specificity tuples, the Cascade sorts normal declarations by @layer order: base (rank 1) < components (rank 2) < utilities (rank 3) < unlayered (implicit rank ∞).',
      'Step 2 — Specificity Short-Circuit: Because Rule B sits in a higher layer (utilities > base), Rule B wins immediately! Specificity (1, 2, 1) vs. (0, 1, 0) is ONLY compared inside the SAME layer.',
      'Verdict: Rule B (.text-ok → green) wins. Note that !important reverses layer precedence (base !important beats utilities !important), and unlayered rules beat every @layer.',
    ],
    verdictText: 'Rule B (.text-ok, green) wins — @layer rank precedes specificity for normal declarations.',
  },
  'flex-shrink': {
    id: 'flex-shrink',
    shortLabel: '2. Flexbox flex-shrink',
    title: 'Flexbox 1D Constraint Solver: Negative Free Space (flex-shrink)',
    snippet: 'container: 500px | Item A: flex: 1 1 300px | Item B: flex: 1 3 300px',
    questionStem:
      'A 500px flex row holds Item A (flex-basis: 300px; flex-shrink: 1) and Item B (flex-basis: 300px; flex-shrink: 3), overflowing by 100px. What are the final resolved widths?',
    options: [
      { id: '250-250', label: 'Item A: 250px, Item B: 250px (equal 50px cut)' },
      { id: '275-225', label: 'Item A: 275px, Item B: 225px (1:3 weighted cut)' },
      { id: '290-210', label: 'Item A: 290px, Item B: 210px (1:9 weighted cut)' },
    ],
    correctId: '275-225',
    stepSummaries: [
      'Inspect the initial hypothetical main sizes: Item A wants 300px and Item B wants 300px inside a 500px container, producing a -100px negative free-space overflow.',
      'Step 1 — Scaled Shrink Factors: Multiply each item’s inner flex-basis by its flex-shrink: w_A = 300 × 1 = 300, w_B = 300 × 3 = 900. Total shrink weight = 1,200.',
      'Step 2 — Proportional Deficit Deduction: Item A absorbs 100 × (300 / 1200) = 25px; Item B absorbs 100 × (900 / 1200) = 75px.',
      'Verdict: Item A resolves to 300 - 25 = 275px and Item B resolves to 300 - 75 = 225px (sum = 500px). Multiplying by flex-basis prevents tiny badges from shrinking to 0px while wide columns absorb most compression.',
    ],
    verdictText: 'Item A = 275px, Item B = 225px (scaled shrink weights 300 : 900 split the 100px deficit 25px : 75px).',
  },
  'flex-grow': {
    id: 'flex-grow',
    shortLabel: '3. Flexbox flex-grow',
    title: 'Flexbox 1D Constraint Solver: Positive Free Space (flex-grow)',
    snippet: 'container: 600px | Item A: flex: 1 0 100px | Item B: flex: 3 0 100px',
    questionStem:
      'A 600px flex row holds Item A (flex: 1 0 100px) and Item B (flex: 3 0 100px), leaving 400px of positive free space. What are the final resolved widths?',
    options: [
      { id: '150-450', label: 'Item A: 150px, Item B: 450px (1:3 of 600px)' },
      { id: '200-400', label: 'Item A: 200px, Item B: 400px (1:3 of 400px extra)' },
      { id: '300-300', label: 'Item A: 300px, Item B: 300px (equal split)' },
    ],
    correctId: '200-400',
    stepSummaries: [
      'Inspect the 600px flex row: Item A starts at flex-basis 100px and Item B starts at flex-basis 100px, leaving 600 - 200 = 400px of unallocated positive free space.',
      'Step 1 — Free Space & Grow Sum: Positive free space is 400px. Unlike flex-shrink, flex-grow does NOT multiply by flex-basis—it splits ONLY the 400px leftover in ratio 1 : 3 (sum = 4).',
      'Step 2 — Extra Space Allocation: Item A receives +400 × (1 / 4) = +100px; Item B receives +400 × (3 / 4) = +300px.',
      'Verdict: Item A = 100 + 100 = 200px and Item B = 100 + 300 = 400px (ratio 1:2, NOT 1:3!). Use flex: 1 (flex-basis: 0%) when you want total widths in exact 1:3 proportions.',
    ],
    verdictText: 'Item A = 200px, Item B = 400px — flex-grow distributes ONLY the 400px positive free space, not the entire 600px.',
  },
  'dom-delegation': {
    id: 'dom-delegation',
    shortLabel: '4. DOM Capture / Bubble',
    title: 'DOM 3-Phase Event Dispatch & stopPropagation() Trap',
    snippet: 'doc [L1: capture] → ul#list [L2: capture, L4: bubble] → button.del [L3: stopPropagation()]',
    questionStem:
      'User clicks button.del inside ul#list. document has Capture listener L1, ul#list has Capture L2 and Bubble L4 (delegated handler), and button.del (L3) calls event.stopPropagation(). Which listeners run?',
    options: [
      { id: 'l3-only', label: 'L3 only — stopPropagation() blocks L1, L2, and L4' },
      { id: 'l1-l2-l3', label: 'L1 → L2 → L3 (Capture runs first; Bubble L4 skipped)' },
      { id: 'l3-l4', label: 'L3 → L4 (Capture ignored; Bubble hits ul#list)' },
    ],
    correctId: 'l1-l2-l3',
    stepSummaries: [
      'Inspect the DOM path pre-computed on click: window → document → ul#list → button.del. Notice L1 and L2 use { capture: true }, L3 is on the Target, and L4 is a Bubble listener on ul#list.',
      'Step 1 — Phase 1 (Capture, top-down): Dispatch walks down from document to button.del. L1 (document capture) and L2 (ul#list capture) fire BEFORE button.del ever runs!',
      'Step 2 — Phase 2 (Target): button.del [L3] fires and calls event.stopPropagation(), setting the event propagation-stopped flag.',
      'Step 3 — Phase 3 (Bubble, bottom-up): Because L3 stopped propagation, L4 (the delegated bubble listener on ul#list) is SKIPPED! Execution order: L1 → L2 → L3.',
    ],
    verdictText: 'L1 → L2 → L3 execute; L4 is skipped. Capture listeners fire before Target, so Target stopPropagation() only blocks subsequent Bubble listeners.',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Phase / Weights',
  '2. Compute Rule',
  '3. Verdict',
] as const;

export function CssBoxFlexGridDomLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cascade-layer');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lab-anim-node',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctId;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: CSS @layer Cascade, Flexbox Constraint Solver & DOM Event Dispatch"
      badge="Step-0 POE Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Selector */}
        <div className="step-pills">
          {(Object.keys(PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${presetId === id ? 'active' : ''}`}
              onClick={() => selectPreset(id)}
            >
              {PRESETS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Pills */}
        <div className="step-pills">
          {STEP_LABELS.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`step-pill ${step === idx ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {preset.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual SVG Canvas */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.45rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <code
              style={{
                fontSize: '0.72rem',
                padding: '0.15rem 0.45rem',
                borderRadius: 5,
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
              }}
            >
              {preset.snippet}
            </code>
          </div>

          {presetId === 'cascade-layer' && (
            <svg
              viewBox="0 0 820 226"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Cascade Layer order comparison between @layer base specificity (1,2,1) and @layer utilities specificity (0,1,0)"
            >
              <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Cascade Resolution Pipeline: @layer Rank Beats Specificity Tuple
              </text>
              <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Target DOM node: &lt;div id=&quot;main&quot;&gt;&lt;div class=&quot;card&quot;&gt;&lt;button class=&quot;cta text-ok&quot;&gt;Save&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;
              </text>

              {/* Rule A Card */}
              <g className="lab-anim-node">
                <rect
                  x="26"
                  y="62"
                  width="368"
                  height="92"
                  rx="8"
                  fill={showStep2 ? 'var(--bg-subtle)' : 'var(--accent-soft)'}
                  stroke={showStep2 ? 'var(--border-strong)' : 'var(--accent)'}
                  strokeWidth="1.6"
                  opacity={showStep2 ? 0.65 : 1}
                />
                <text x="40" y="84" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Rule A — @layer base (Rank 1)
                </text>
                <text x="40" y="103" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
                  #main .card button.cta {'{ color: blue; }'}
                </text>
                <rect x="40" y="116" width="176" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="128" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text-secondary)">
                  Specificity: (1, 2, 1)
                </text>
                {showStep1 && (
                  <g>
                    <rect x="228" y="116" width="152" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
                    <text x="304" y="132" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      {showStep2 ? 'LOSES ON LAYER' : 'Layer Rank = 1'}
                    </text>
                  </g>
                )}
              </g>

              {/* Rule B Card */}
              <g className="lab-anim-node">
                <rect
                  x="426"
                  y="62"
                  width="368"
                  height="92"
                  rx="8"
                  fill={showStep2 ? 'var(--ok-soft)' : 'var(--teal-soft)'}
                  stroke={showStep2 ? 'var(--ok)' : 'var(--teal)'}
                  strokeWidth={showStep2 ? 2.2 : 1.6}
                />
                <text x="440" y="84" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Rule B — @layer utilities (Rank 3)
                </text>
                <text x="440" y="103" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
                  .text-ok {'{ color: green; }'}
                </text>
                <rect x="440" y="116" width="176" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="528" y="132" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--text-secondary)">
                  Specificity: (0, 1, 0)
                </text>
                {showStep1 && (
                  <g>
                    <rect x="628" y="116" width="152" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
                    <text x="704" y="132" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      {showStep2 ? 'WINNER ✓' : 'Layer Rank = 3'}
                    </text>
                  </g>
                )}
              </g>

              {/* Bottom Layer Ladder */}
              <rect x="26" y="168" width="768" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="42" y="190" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--text)">
                Cascade Priority Order (Normal):
              </text>
              <text x="272" y="190" fontSize="9.8" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--accent)' : 'var(--text-muted)'}>
                1. base &lt; 2. components &lt; 3. utilities &lt; 4. Unlayered CSS → 5. Specificity (a,b,c)
              </text>
            </svg>
          )}

          {(presetId === 'flex-shrink' || presetId === 'flex-grow') && (() => {
            const isShrink = presetId === 'flex-shrink';
            const containerPx = isShrink ? 500 : 600;
            const scale = 680 / containerPx;
            const x0 = 30;
            const basisA = (isShrink ? 300 : 100) * scale;
            const basisB = (isShrink ? 300 : 100) * scale;
            const finalA = (isShrink ? 275 : 200) * scale;
            const finalB = (isShrink ? 225 : 400) * scale;
            const containerW = containerPx * scale;

            const widthA = showStep2 ? finalA : basisA;
            const widthB = showStep2 ? finalB : basisB;

            return (
              <svg
                viewBox="0 0 820 220"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label={`Flexbox ${presetId} layout distribution inside ${containerPx}px container`}
              >
                <rect x="10" y="8" width="800" height="204" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                  {isShrink
                    ? 'Flex Container (500px): Resolving -100px Overflow via Scaled flex-shrink'
                    : 'Flex Container (600px): Distributing +400px Free Space via flex-grow'}
                </text>
                <text x="26" y="47" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showStep1
                    ? isShrink
                      ? 'Weights: w_A = 300×1 = 300 (25%), w_B = 300×3 = 900 (75%) → cuts: -25px / -75px'
                      : 'Free space = 600 - (100 + 100) = 400px · flex-grow sum = 1 + 3 = 4 → +100px / +300px'
                    : 'Dashed boundary marks the parent flex container edge before constraint resolution'}
                </text>

                {/* Container Boundary */}
                <rect
                  x={x0}
                  y="68"
                  width={containerW}
                  height="78"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.8"
                  strokeDasharray="6 4"
                />
                <text x={x0 + containerW} y="62" textAnchor="end" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Container = {containerPx}px
                </text>

                {/* Item A */}
                <g className="lab-anim-node">
                  <rect
                    x={x0 + 4}
                    y="76"
                    width={widthA - 6}
                    height="62"
                    rx="6"
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="1.7"
                  />
                  <text x={x0 + widthA / 2} y="102" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Item A: {showStep2 ? (isShrink ? '275px' : '200px') : isShrink ? '300px' : '100px'}
                  </text>
                  <text x={x0 + widthA / 2} y="121" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {isShrink ? 'shrink: 1' : 'grow: 1 · basis: 100px'}
                  </text>
                </g>

                {/* Item B */}
                <g className="lab-anim-node">
                  <rect
                    x={x0 + widthA + 2}
                    y="76"
                    width={widthB - 6}
                    height="62"
                    rx="6"
                    fill={showStep2 ? 'var(--ok-soft)' : 'var(--teal-soft)'}
                    stroke={showStep2 ? 'var(--ok)' : 'var(--teal)'}
                    strokeWidth="1.7"
                  />
                  <text x={x0 + widthA + widthB / 2} y="102" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Item B: {showStep2 ? (isShrink ? '225px' : '400px') : isShrink ? '300px' : '100px'}
                  </text>
                  <text x={x0 + widthA + widthB / 2} y="121" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--ok)' : 'var(--teal)'}>
                    {isShrink ? 'shrink: 3' : 'grow: 3 · basis: 100px'}
                  </text>
                </g>

                {/* Overflow or Free Space Marker at Step < 2 */}
                {!showStep2 && isShrink && (
                  <g>
                    <rect
                      x={x0 + containerW}
                      y="76"
                      width={basisA + basisB - containerW}
                      height="62"
                      rx="4"
                      fill="var(--danger-soft)"
                      stroke="var(--danger)"
                      strokeWidth="1.4"
                      strokeDasharray="4 3"
                    />
                    <text
                      x={x0 + containerW + (basisA + basisB - containerW) / 2}
                      y="111"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--danger)"
                    >
                      -100px overflow
                    </text>
                  </g>
                )}

                {!showStep2 && !isShrink && (
                  <g>
                    <text
                      x={x0 + basisA + basisB + (containerW - basisA - basisB) / 2}
                      y="111"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--teal)"
                    >
                      +400px free space
                    </text>
                  </g>
                )}

                {/* Bottom Formula Summary */}
                <rect x="26" y="160" width="768" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="410" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                  {isShrink
                    ? 'Δ_i = Overflow × (basis_i × shrink_i) / Σ(basis_k × shrink_k)  →  Δ_A = -25px, Δ_B = -75px'
                    : 'Δ_i = FreeSpace × (grow_i / Σ grow_k)  →  Δ_A = +100px, Δ_B = +300px'}
                </text>
              </svg>
            );
          })()}

          {presetId === 'dom-delegation' && (
            <svg
              viewBox="0 0 820 226"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="DOM 3-phase event dispatch across document, ul#list, and button.del with stopPropagation()"
            >
              <defs>
                <marker id="dom-lab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="dom-lab-stop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                3-Phase Document Object Model (DOM) Event Dispatch: Capture → Target → Bubble
              </text>
              <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Click lands on leaf &lt;button class=&quot;del&quot;&gt; · Dispatch path built top-down before handlers run
              </text>

              {/* Node 1: document */}
              <g className="lab-anim-node">
                <rect
                  x="26"
                  y="72"
                  width="210"
                  height="84"
                  rx="8"
                  fill={showStep1 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep1 ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth="1.7"
                />
                <text x="131" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  document
                </text>
                <rect x="42" y="106" width="178" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
                <text x="131" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  L1: capture: true
                </text>
                <text x="131" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? '1st to run ✓' : 'Phase 1 listener'}
                </text>
              </g>

              {/* Arrow doc -> ul */}
              <line x1="238" y1="104" x2="298" y2="104" stroke={showStep1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.8" markerEnd="url(#dom-lab-arr)" />
              <text x="268" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                Capture
              </text>

              {/* Node 2: ul#list */}
              <g className="lab-anim-node">
                <rect
                  x="302"
                  y="64"
                  width="230"
                  height="108"
                  rx="8"
                  fill={showStep1 ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep1 ? 'var(--teal)' : 'var(--border-strong)'}
                  strokeWidth="1.7"
                />
                <text x="417" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  ul#list (Delegation Root)
                </text>
                <rect x="316" y="93" width="202" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--teal-border)" />
                <text x="417" y="112" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  L2: capture: true {showStep1 ? '→ 2nd ✓' : ''}
                </text>
                <rect
                  x="316"
                  y="130"
                  width="202"
                  height="32"
                  rx="5"
                  fill={showVerdict ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                  stroke={showVerdict ? 'var(--danger)' : 'var(--border)'}
                />
                <text x="417" y="150" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--danger)' : 'var(--text-muted)'}>
                  L4: bubble {showVerdict ? '→ SKIPPED ✗' : '(delegated)'}
                </text>
              </g>

              {/* Arrow ul -> button */}
              <line x1="534" y1="104" x2="594" y2="104" stroke={showStep1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.8" markerEnd="url(#dom-lab-arr)" />
              <text x="564" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                Capture
              </text>

              {/* Bubble stop arrow */}
              <line
                x1="594"
                y1="146"
                x2="538"
                y2="146"
                stroke={showStep2 ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth="1.8"
                strokeDasharray="4 3"
                markerEnd="url(#dom-lab-stop)"
              />
              <text x="566" y="162" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--text-muted)'}>
                {showStep2 ? 'STOPPED' : 'Bubble'}
              </text>

              {/* Node 3: button.del */}
              <g className="lab-anim-node">
                <rect
                  x="598"
                  y="72"
                  width="196"
                  height="84"
                  rx="8"
                  fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep2 ? 'var(--warn)' : 'var(--border-strong)'}
                  strokeWidth="1.8"
                />
                <text x="696" y="94" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  button.del (Target)
                </text>
                <rect x="612" y="106" width="168" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                <text x="696" y="122" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  L3: stopPropagation()
                </text>
                <text x="696" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep2 ? '3rd to run → halts bubble' : 'Phase 2 Target'}
                </text>
              </g>

              {/* Bottom Execution Trace */}
              <rect x="26" y="182" width="768" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="410" y="200" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showVerdict
                  ? 'Execution Trace: L1 (doc capture) → L2 (ul capture) → L3 (target stops) · L4 (ul bubble) NEVER runs'
                  : 'Advance steps to trace Capture → Target → Bubble execution and see which handlers fire'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (prediction === null || predictionMatched) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && prediction !== null && !predictionMatched && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong> {preset.verdictText}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — review step 1–2'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
