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

type PresetId = 'closure-stale' | 'prototype-this' | 'async-microtask' | 'vdom-vs-signals';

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
  'closure-stale': {
    id: 'closure-stale',
    shortLabel: '1. Closure & Stale Trap',
    title: 'Closure Heap Retention & Stale Hook Capture (JavaScript Lexical Environment)',
    snippet: 'Render 0: count=0 → setInterval(() => log(count), 1000) with [] deps → click increments count to 3',
    questionStem:
      'Render #0 creates an interval callback closing over count = 0 with an empty [] dependency array. User clicks +1 three times (Render #3 has count = 3). When the interval fires next, what does it log and why?',
    options: [
      { id: 'logs-3', label: 'Logs 3 — closures hold a live pointer to React state' },
      { id: 'logs-0', label: 'Logs 0 — callback captures Render #0 Lexical Environment' },
      { id: 'throws', label: 'Throws ReferenceError — Render #0 frame already popped' },
    ],
    correctId: 'logs-0',
    stepSummaries: [
      'Inspect Render #0: useState returns primitive 0 bound to const count in Render #0’s Lexical Environment Record. The interval callback stores an internal [[Environment]] pointer to that Render #0 heap Context.',
      'Step 1 — Re-Renders Create New Environments: Clicking +1 three times invokes Render #1, #2, and #3. Each render allocates a FRESH Lexical Environment (count = 1, 2, 3) rather than mutating Render #0’s const binding.',
      'Step 2 — Interval Callback Fires: Because useEffect(..., []) never re-registered the timer, the active callback still resolves count through its captured [[Environment]] → Render #0 (count = 0), while Render #0’s unused heavy siblings remain pinned if they share the same V8 Context!',
      'Verdict: Logs 0! Fix stale closures via functional updater setCount(c => c + 1), useRef, or listing [count] in dependencies with proper cleanup.',
    ],
    verdictText: 'Logs 0 — React renders allocate new const bindings per render; the un-cleaned timer pins Render #0’s Environment.',
  },
  'prototype-this': {
    id: 'prototype-this',
    shortLabel: '2. Prototype & this',
    title: 'Prototype Chain ([[Prototype]]) Lookup & 4-Rule this Call-Site Binding',
    snippet: 'const fn = user.getName; const bound = fn.bind({ name: "Ada" }); new bound()',
    questionStem:
      'user has { name: "Grace", getName() { return this.name; } }. We extract const fn = user.getName, create bound = fn.bind({ name: "Ada" }), and invoke new bound(). What is this.name inside getName?',
    options: [
      { id: 'grace', label: '"Grace" — implicit user.getName call site persists' },
      { id: 'ada', label: '"Ada" — explicit .bind() overrides every other rule' },
      { id: 'undefined', label: 'undefined — new binding (Rule #1) creates a fresh {} overriding .bind()' },
    ],
    correctId: 'undefined',
    stepSummaries: [
      'Inspect the call-site transformations: 1) Extracting user.getName drops the implicit user receiver. 2) .bind({ name: "Ada" }) wraps fn in a bound exotic object. 3) new bound() constructs a fresh instance.',
      'Step 1 — Call-Site Precedence Check: The 4 this rules rank strictly: (1) new > (2) explicit call/apply/bind > (3) implicit obj.method() > (4) default. Extracting fn already broke rule (3).',
      'Step 2 — new Overrides .bind(): When invoked with new, the JavaScript engine invokes the function’s internal [[Construct]] mechanism (which regular functions have and arrow functions lack—calling new on an arrow throws TypeError), ignores the bound thisArg ({ name: "Ada" }), allocates a fresh empty object linked to fn.prototype, and binds this to that empty object.',
      'Verdict: Because the fresh instance has no own name property and fn.prototype has no name, prototype lookup reaches Object.prototype → null and returns undefined!',
    ],
    verdictText: 'this.name resolves to undefined — new (Precedence #1) overrides .bind() (Precedence #2) and delegates to fn.prototype.',
  },
  'async-microtask': {
    id: 'async-microtask',
    shortLabel: '3. Async Microtasks',
    title: 'Call Stack, Promise Executor, Microtask Queue & Macrotask Ordering',
    snippet: 'sync("A"); setTimeout(()=>log("B"),0); Promise.resolve().then(()=>log("C")); await fn();',
    questionStem:
      'In one script turn: log("A"); setTimeout(() => log("B"), 0); Promise.resolve().then(() => log("C")); async function f() { log("D"); await 1; log("E"); } f(); log("F"); What order prints?',
    options: [
      { id: 'adfecb', label: 'A → D → F → E → C → B (async resumes before .then)' },
      { id: 'adfcbe', label: 'A → D → F → C → E → B (Microtask Queue FIFO drains before Macrotask B)' },
      { id: 'abdfce', label: 'A → B → D → F → C → E (setTimeout 0 runs immediately)' },
    ],
    correctId: 'adfcbe',
    stepSummaries: [
      'Inspect synchronous execution on the Call Stack: log("A") runs; setTimeout schedules callback B in the Macrotask Queue; .then enqueues C in the Microtask Queue; calling f() runs synchronously up to await 1!',
      'Step 1 — Synchronous Frame + await Suspension: f() logs "D", hits await 1 (wrapped as Promise.resolve(1)), suspends its state machine, and queues continuation "E" into the Microtask Queue AFTER "C". Then log("F") finishes the Call Stack.',
      'Step 2 — Microtask Checkpoint (FIFO Drain): With the Call Stack empty, the Event Loop MUST drain every item in the Microtask Queue before painting or picking a Macrotask: "C" runs, then "E" runs.',
      'Verdict: Only after the Microtask Queue is completely empty does the Event Loop dequeue Macrotask "B". Final sequence: A → D → F → C → E → B.',
    ],
    verdictText: 'A → D → F → C → E → B — code before await runs synchronously; continuations join the FIFO Microtask Queue ahead of setTimeout.',
  },
  'vdom-vs-signals': {
    id: 'vdom-vs-signals',
    shortLabel: '4. VDOM vs. Signal DAG',
    title: 'Virtual DOM (VDOM) Subtree Diff vs. Fine-Grained Signal Directed Acyclic Graph (DAG)',
    snippet: 'Leaf state count updates in a 500-node tree with diamond Signal graph: A → (B, C) → D',
    questionStem:
      'Signal A changes from 1 to 2 in a diamond graph A → (B = A*2, C = A+10) → D = B + C inside a 500-node UI tree. How do unmemoized VDOM and Push-Pull Signal DAG propagate this update?',
    options: [
      { id: 'eager-double', label: 'VDOM diffs 1 node; Signals evaluate D twice (glitch on B then C)' },
      { id: 'vdom-tree-dag-once', label: 'VDOM re-runs subtree & diffs O(n); Push-Pull Signals mark DIRTY then evaluate D ONCE' },
      { id: 'both-full', label: 'Both VDOM and Signals re-execute all 500 components top-down' },
    ],
    correctId: 'vdom-tree-dag-once',
    stepSummaries: [
      'Inspect the two architectures when leaf A changes from 1 to 2: VDOM owns component-level state at the parent boundary, whereas Signals wire fine-grained edges directly from A to B, C, and D.',
      'Step 1 — VDOM Render + Diff vs. Signal Push (Mark Dirty): Unmemoized VDOM re-invokes the owning component subtree, allocates new VDOM objects, and reconciles O(n) Fiber nodes (whereas React Compiler automatically inserts build-time cache array slots, written $[k] from useMemoCache, to skip unchanged subtrees). Signal A.set(2) instead pushes DIRTY to B/C and CHECK to D without computing D yet!',
      'Step 2 — Signal Pull (Glitch-Free Evaluation): When effect D pulls B and C, B recomputes (4) and C recomputes (12) lazily. D then executes ONCE with consistent inputs (4 + 12 = 16) and patches a single DOM Text node directly.',
      'Verdict: VDOM pays O(subtree) render + diff unless memoized manually or via React Compiler $[k] cache slots; Push-Pull Signal DAG updates in O(dirty_consumers) with zero intermediate glitches.',
    ],
    verdictText: 'VDOM reconciles O(subtree); 2-phase Push-Pull Signal DAG marks DIRTY/CHECK then evaluates diamond node D exactly ONCE (16).',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Trace Mechanism',
  '2. Resolve / Propagate',
  '3. Verdict',
] as const;

export function JsClosureAndSignalsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('closure-stale');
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
        '.js-lab-node',
        { opacity: 0.62, y: 4 },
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
      title="Interactive Lab: Closures, Prototypes, Async Microtasks & VDOM vs. Signal DAGs"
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

          {presetId === 'closure-stale' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Heap Lexical Environment allocation across React renders showing interval closure pinned to Render 0"
            >
              <defs>
                <marker id="js-lab-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="js-lab-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Heap-Allocated Lexical Environment Records Across Re-Renders
              </text>
              <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Each render creates a fresh const count binding; timer closure pins Render #0 Context
              </text>

              {/* Left: Active Timer Closure */}
              <g className="js-lab-node">
                <rect x="26" y="64" width="224" height="100" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.7" />
                <text x="138" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Active setInterval Callback
                </text>
                <text x="138" y="104" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  () =&gt; log(count)
                </text>
                <rect x="42" y="116" width="192" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--warn-border)" />
                <text x="138" y="137" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  [[Environment]] → Env #0
                </text>
              </g>

              {/* Arrow Timer -> Env #0 */}
              <line
                x1="252"
                y1="114"
                x2="306"
                y2="114"
                stroke={showStep2 ? 'var(--danger)' : 'var(--accent)'}
                strokeWidth="2"
                markerEnd={showStep2 ? 'url(#js-lab-warn)' : 'url(#js-lab-arr)'}
              />
              <text x="279" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--accent)'}>
                pins
              </text>

              {/* Middle: Render #0 Env */}
              <g className="js-lab-node">
                <rect
                  x="312"
                  y="64"
                  width="226"
                  height="100"
                  rx="8"
                  fill={showStep2 ? 'var(--danger-soft)' : 'var(--accent-soft)'}
                  stroke={showStep2 ? 'var(--danger)' : 'var(--accent)'}
                  strokeWidth="1.8"
                />
                <text x="425" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Heap Env #0 (Render 0)
                </text>
                <text x="425" y="105" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--accent)'}>
                  count: 0 (immutable)
                </text>
                <rect x="328" y="116" width="194" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="425" y="137" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep2 ? 'Logs 0! (Stale + Retained)' : 'Captured at mount ([])'}
                </text>
              </g>

              {/* Right: Render #3 Env */}
              <g className="js-lab-node">
                <rect
                  x="568"
                  y="64"
                  width="226"
                  height="100"
                  rx="8"
                  fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep1 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeWidth="1.7"
                  opacity={showStep1 ? 1 : 0.45}
                />
                <text x="681" y="85" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Heap Env #3 (Render 3)
                </text>
                <text x="681" y="105" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  count: 3 (current UI)
                </text>
                <rect x="584" y="116" width="194" height="34" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="681" y="137" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {showStep1 ? 'Unreachable by timer' : 'Pending clicks...'}
                </text>
              </g>

              {/* Bottom Summary Strip */}
              <rect x="26" y="178" width="768" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="410" y="197" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showVerdict
                  ? 'Fix: setCount(c => c + 1) queues state delta without reading stale count; or useRef() for mutable latest box'
                  : 'Advance steps to see why Render #3 does NOT overwrite Render #0’s captured Lexical Environment'}
              </text>
            </svg>
          )}

          {presetId === 'prototype-this' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="4-rule this binding precedence and prototype chain lookup for new bound()"
            >
              <defs>
                <marker id="proto-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
                </marker>
              </defs>

              <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                this Binding Precedence (new &gt; explicit &gt; implicit &gt; default) &amp; [[Prototype]] Chain
              </text>
              <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                new bound() allocates a fresh empty instance and discards .bind({'{ name: "Ada" }'})
              </text>

              {/* Precedence Ladder Left */}
              <g className="js-lab-node">
                <rect x="26" y="62" width="320" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <text x="40" y="82" fontSize="10.4" fontWeight="700" fill="var(--text)">
                  4-Rule Call-Site Precedence
                </text>
                <text x="40" y="102" fontSize="9.6" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--ok)' : 'var(--text-secondary)'} fontWeight={showStep1 ? 700 : 400}>
                  1. new bound()          ← ACTIVE WINNER
                </text>
                <text x="40" y="120" fontSize="9.6" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--text-muted)' : 'var(--text-secondary)'}>
                  2. fn.bind({'{ name: "Ada" }'}) ← overridden by new
                </text>
                <text x="40" y="138" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  3. user.getName()       ← lost on const fn =
                </text>
                <text x="40" y="156" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  4. fn() (strict)        ← undefined
                </text>
              </g>

              {/* Prototype Lookup Chain Right */}
              <g className="js-lab-node">
                <rect
                  x="372"
                  y="62"
                  width="132"
                  height="106"
                  rx="8"
                  fill={showStep2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep2 ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text x="438" y="84" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  fresh {}
                </text>
                <text x="438" y="104" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  own keys: ∅
                </text>
                <text x="438" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--warn)' : 'var(--text-muted)'}>
                  name? miss →
                </text>
              </g>

              <line x1="506" y1="115" x2="538" y2="115" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#proto-arr)" />

              <g className="js-lab-node">
                <rect x="542" y="62" width="128" height="106" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="606" y="84" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  fn.prototype
                </text>
                <text x="606" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  constructor: fn
                </text>
                <text x="606" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  name? miss →
                </text>
              </g>

              <line x1="672" y1="115" x2="704" y2="115" stroke="var(--teal)" strokeWidth="1.8" markerEnd="url(#proto-arr)" />

              <g className="js-lab-node">
                <rect x="708" y="62" width="86" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="751" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Object
                </text>
                <text x="751" y="100" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  .prototype
                </text>
                <text x="751" y="126" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--danger)">
                  → null
                </text>
              </g>

              <rect x="26" y="180" width="768" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="410" y="198" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showVerdict
                  ? 'Result: this.name === undefined (note: arrow functions lack [[Construct]] and throw TypeError on new)'
                  : 'Trace Precedence Rule #1 (new) and walk [[Prototype]] links to resolve this.name'}
              </text>
            </svg>
          )}

          {presetId === 'async-microtask' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Event Loop Call Stack, Microtask Queue FIFO drain, and Macrotask Queue execution order"
            >
              <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.5" fontWeight="700" fill="var(--text)">
                JavaScript Event Loop Turn: Call Stack → Drain Microtasks → Next Macrotask
              </text>
              <text x="26" y="46" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                await suspends async function f() and schedules its remainder in the First-In, First-Out (FIFO) Microtask Queue
              </text>

              {/* Column 1: Call Stack */}
              <g className="js-lab-node">
                <rect x="26" y="62" width="242" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="147" y="83" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  1. Call Stack (Sync)
                </text>
                <text x="42" y="104" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  1st: log(&quot;A&quot;)
                </text>
                <text x="42" y="122" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  2nd: f() sync → log(&quot;D&quot;)
                </text>
                <text x="42" y="140" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  3rd: log(&quot;F&quot;) (after await 1)
                </text>
              </g>

              {/* Column 2: Microtask Queue */}
              <g className="js-lab-node">
                <rect
                  x="288"
                  y="62"
                  width="244"
                  height="106"
                  rx="8"
                  fill={showStep2 ? 'var(--teal-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep2 ? 'var(--teal)' : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text x="410" y="83" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  2. Microtask Queue (FIFO)
                </text>
                <text x="304" y="106" fontSize="9.6" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--text)' : 'var(--text-muted)'}>
                  4th: .then(() =&gt; log(&quot;C&quot;))
                </text>
                <text x="304" y="126" fontSize="9.6" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--text)' : 'var(--text-muted)'}>
                  5th: f() resume → log(&quot;E&quot;)
                </text>
                <text x="304" y="150" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--teal)">
                  Drained 100% before Macrotasks!
                </text>
              </g>

              {/* Column 3: Macrotask Queue */}
              <g className="js-lab-node">
                <rect
                  x="552"
                  y="62"
                  width="242"
                  height="106"
                  rx="8"
                  fill={showVerdict ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
                  stroke={showVerdict ? 'var(--warn)' : 'var(--border-strong)'}
                  strokeWidth="1.6"
                />
                <text x="673" y="83" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  3. Macrotask Queue
                </text>
                <text x="568" y="112" fontSize="9.6" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--text)' : 'var(--text-muted)'}>
                  6th: setTimeout → log(&quot;B&quot;)
                </text>
                <text x="568" y="142" fontSize="8.8" fontFamily="var(--text-secondary)">
                  Waits for Call Stack + Microtasks
                </text>
              </g>

              <rect x="26" y="180" width="768" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="410" y="198" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showVerdict
                  ? 'Console Output: A → D → F → C → E → B'
                  : 'Advance steps to drain Call Stack → FIFO Microtasks (C, E) → Macrotask (B)'}
              </text>
            </svg>
          )}

          {presetId === 'vdom-vs-signals' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of Virtual DOM subtree diffing versus glitch-free Push-Pull Signal Directed Acyclic Graph propagation"
            >
              {/* Left: VDOM Subtree Diff */}
              <rect x="12" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
              <text x="28" y="32" fontSize="11" fontWeight="700" fill="var(--warn)">
                A. Unmemoized Virtual DOM (VDOM) Subtree
              </text>
              <text x="28" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Re-runs owner component + diffs O(n) Fiber children
              </text>

              <g className="js-lab-node">
                <rect x="130" y="62" width="152" height="32" rx="6" fill={showStep1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--warn)" />
                <text x="206" y="82" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  &lt;App /&gt; re-executes
                </text>

                <rect x="34" y="114" width="106" height="34" rx="5" fill={showStep1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--border-strong)" />
                <text x="87" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  &lt;Header /&gt; diff
                </text>

                <rect x="152" y="114" width="106" height="34" rx="5" fill={showStep1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--border-strong)" />
                <text x="205" y="135" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  &lt;List /&gt; diff
                </text>

                <rect x="270" y="114" width="112" height="34" rx="5" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke="var(--ok)" />
                <text x="326" y="135" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  &lt;Counter /&gt; patch
                </text>
              </g>

              <rect x="28" y="168" width="356" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="206" y="189" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
                {showStep2 ? 'Cost: O(subtree) JS objects + Fiber diff' : 'React Compiler adds build-time $[k] skip slots'}
              </text>

              {/* Right: Signal DAG Push-Pull */}
              <rect x="420" y="10" width="388" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
              <text x="436" y="32" fontSize="11" fontWeight="700" fill="var(--teal)">
                B. Fine-Grained Signal DAG (Push–Pull Glitch-Free)
              </text>
              <text x="436" y="48" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Phase 1 Push DIRTY/CHECK → Phase 2 Pull D ONCE
              </text>

              <g className="js-lab-node">
                <line x1="588" y1="90" x2="532" y2="108" stroke="var(--teal)" strokeWidth="1.4" />
                <line x1="640" y1="90" x2="696" y2="108" stroke="var(--teal)" strokeWidth="1.4" />
                <line x1="532" y1="138" x2="578" y2="156" stroke="var(--teal)" strokeWidth="1.4" />
                <line x1="696" y1="138" x2="650" y2="156" stroke="var(--teal)" strokeWidth="1.4" />

                <rect x="548" y="60" width="132" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="614" y="79" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  A = 2 (Source)
                </text>

                <rect x="444" y="108" width="144" height="30" rx="6" fill={showStep2 ? 'var(--ok-soft)' : showStep1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--teal)" />
                <text x="516" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  B = A*2 {showStep2 ? '= 4' : showStep1 ? '[DIRTY]' : '= 2'}
                </text>

                <rect x="640" y="108" width="144" height="30" rx="6" fill={showStep2 ? 'var(--ok-soft)' : showStep1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke="var(--teal)" />
                <text x="712" y="127" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  C = A+10 {showStep2 ? '= 12' : showStep1 ? '[DIRTY]' : '= 11'}
                </text>

                <rect x="514" y="156" width="200" height="44" rx="6" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.7" />
                <text x="614" y="175" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  D = B+C {showStep2 ? '= 16 (1 eval!)' : showStep1 ? '[CHECK]' : '= 13'}
                </text>
                <text x="614" y="191" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--ok)">
                  {showStep2 ? 'Direct TextNode.data = "16"' : 'Waits until Pull phase'}
                </text>
              </g>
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
