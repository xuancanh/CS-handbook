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

type PresetId = 'fv-bv-tagging' | 'capture-bug' | 'debruijn' | 'macro-hygiene';
type PredictionChoice = 'a' | 'b' | 'c' | 'd';

interface PredictionOption {
  id: PredictionChoice;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  runtimeTag: string;
  codeSnippet: string;
  predictionQuestion: string;
  options: PredictionOption[];
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictNote: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'fv-bv-tagging': {
    id: 'fv-bv-tagging',
    shortLabel: '1. AST Free vs. Bound Tagging',
    title: 'Abstract Syntax Tree (AST) Free vs. Bound Variable Tagging',
    runtimeTag: 'Inductive FV(e) · Lexical Scope',
    codeSnippet: `e = (λx. x + y) + (λy. y + x)   // Same name can be bound in one subtree and free in another`,
    predictionQuestion:
      'In the expression (λx. x + y) + (λy. y + x), which set equals the Free Variables FV(e) of the whole Abstract Syntax Tree (AST)?',
    options: [
      { id: 'a', label: 'FV(e) = ∅ (all names are bound somewhere)' },
      { id: 'b', label: 'FV(e) = { x, y } (y free on left, x free on right)' },
      { id: 'c', label: 'FV(e) = { y } only (λx binds x globally)' },
      { id: 'd', label: 'FV(e) = { x } only (λy binds y globally)' },
    ],
    truth: 'b',
    stepSummaries: [
      'Inspect the uncolored AST for (λx. x + y) + (λy. y + x). Notice x and y each appear twice—once under λx and once under λy. Predict FV(e) before stepping.',
      'Resolve lexical binders: λx binds only x inside the left subtree; λy binds only y inside the right subtree. Left y and right x have no enclosing matching binder!',
      'Compute FV bottom-up: FV(λx. x + y) = {x, y} \\ {x} = {y}, and FV(λy. y + x) = {y, x} \\ {y} = {x}. At the root +, union yields {y} ∪ {x} = {x, y}.',
      'Confirmed: FV(e) = { x, y }. Scoping is strictly local to each binder subtree—a name bound in one branch can simultaneously be free in a sibling branch.',
    ],
    verdictNote: 'FV(λx. e) = FV(e) \\ {x} removes x ONLY inside λx’s subtree, never across sibling branches.',
  },
  'capture-bug': {
    id: 'capture-bug',
    shortLabel: '2. Naive vs. Capture-Avoiding [x := y]',
    title: 'Variable Capture Hazard vs. Capture-Avoiding Substitution',
    runtimeTag: 'α-Renaming · Substitution Invariant',
    codeSnippet: `Target: (λy. x + y)[x := y]     // Notice: y is FREE in the replacement term s = y`,
    predictionQuestion:
      'We substitute x := y (where y is FREE) into (λy. x + y). Which result preserves the original lexical meaning?',
    options: [
      { id: 'a', label: 'λy. y + y (naive textual replacement)' },
      { id: 'b', label: 'λz. y + z (α-rename λy to fresh λz first)' },
      { id: 'c', label: 'λy. x + y (inner λy shadows outer x)' },
      { id: 'd', label: 'λy. x + z (rename the free variable x)' },
    ],
    truth: 'b',
    stepSummaries: [
      'Inspect (λy. x + y)[x := y]. Initially, x refers to an outer free variable, while y is the parameter of λy. Predict the safe substituted expression.',
      'Naive Textual Substitution BUG: blindly dropping y into x produces λy. y + y! The inner binder λy captures the free y, silently turning "add free y" into "double parameter (2y)".',
      'Guard Triggered (y ≠ x and y ∈ FV(y)): before entering λy, α-rename binder y to a fresh name z ∉ {x, y}, turning λy. x + y into α-equivalent λz. x + z.',
      'Safe Substitution Complete: (λz. x + z)[x := y] = λz. y + z. Free y stays free outside λz, and parameter z binds only the second addend.',
    ],
    verdictNote: 'Capture-avoiding substitution α-renames colliding binders (y ∈ FV(s)) to a fresh z before descending.',
  },
  debruijn: {
    id: 'debruijn',
    shortLabel: '3. De Bruijn Nameless Indices',
    title: 'De Bruijn Indices: Eliminating Names & α-Renaming Inside Compilers',
    runtimeTag: 'Nameless AST · Shifting ↑¹',
    codeSnippet: `Term A: λx. λy. (x + y)     vs.     Term B: λa. λb. (a + b)     (0 = nearest enclosing λ)`,
    predictionQuestion:
      'When converting λx. λy. (x + y) and λa. λb. (a + b) into 0-indexed De Bruijn ASTs (0 = nearest enclosing λ), what nameless tree do BOTH produce?',
    options: [
      { id: 'a', label: 'λ. λ. (0 + 1)' },
      { id: 'b', label: 'λ. λ. (0 + 0)' },
      { id: 'c', label: 'λ. λ. (1 + 0)' },
      { id: 'd', label: 'λ. λ. (2 + 1)' },
    ],
    truth: 'c',
    stepSummaries: [
      'Compare Term A (λx. λy. x + y) and Term B (λa. λb. a + b). Human names differ, yet both encode "take x, take y, return x + y". Predict their De Bruijn tree.',
      'Count enclosing λ hops from each variable leaf back to its binder: the inner parameter (y or b) is 0 λs away (index 0); the outer parameter (x or a) crosses 1 inner λ (index 1).',
      'Both collapse to the IDENTICAL nameless AST: λ. λ. (1 + 0)! Moreover, pushing a free variable index 0 across an inner λ increments it via shift ↑¹(0) = 1, making capture impossible.',
      'Compiler Payoff: α-equivalence reduces to O(n) structural equality (treeA == treeB). Proof assistants (Lean 4, Coq/Rocq) and compilers avoid α-renaming completely.',
    ],
    verdictNote: 'De Bruijn index k means "jump past k inner λ binders"; α-equivalent terms become bit-for-bit identical.',
  },
  'macro-hygiene': {
    id: 'macro-hygiene',
    shortLabel: '4. Macro Hygiene (C vs. Rust)',
    title: 'Macro Hygiene: Unhygienic C Preprocessor vs. Rust macro_rules!',
    runtimeTag: 'SyntaxContext Marks · Production Hygiene',
    codeSnippet: `Caller: let mut tmp = 10; let mut x = 20;   swap!(tmp, x);   // Caller passes "tmp" into swap!`,
    predictionQuestion:
      'Caller has variables tmp = 10 and x = 20 and invokes SWAP(tmp, x) on a macro that declares an internal temporary "tmp". What happens in C #define vs. Rust macro_rules!?',
    options: [
      { id: 'a', label: 'Both fail with variable capture unless the caller avoids naming anything tmp' },
      { id: 'b', label: 'Both swap tmp and x cleanly because macros use Call-by-Value parameters' },
      { id: 'c', label: 'C succeeds via block scoping; Rust rejects it as a borrow-checker error' },
      { id: 'd', label: 'C corrupts tmp via capture; Rust SyntaxContext keeps macro tmp and caller tmp distinct' },
    ],
    truth: 'd',
    stepSummaries: [
      'Inspect the call site: caller binds tmp = 10 and x = 20, then passes tmp as the first argument to a swap macro that also declares a local variable named tmp.',
      'C #define Text Expansion: pastes raw tokens into "int tmp = tmp; tmp = x; x = tmp;". Inner "int tmp" shadows caller tmp (self-initializing garbage / losing 10)!',
      'Rust macro_rules! Hygiene: attaches SyntaxContext marks to every identifier token. Internal "tmp#macro" and caller "tmp#call" carry distinct scope stamps.',
      'Verified: C loses 10 (tmp = 20, x = 20 or UB), while Rust cleanly swaps to tmp = 20, x = 10. Hygienic macros are capture-avoiding substitution at the AST level!',
    ],
    verdictNote: 'Rust macro_rules! tracks (Ident, SyntaxContext) pairs so macro locals never capture caller identifiers.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Naive / Trace',
  '3. Hygiene / Rule',
  '4. Verdict',
] as const;

export function SubstitutionAlphaHygieneLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('fv-bv-tagging');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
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
        '.sub-lab-anim',
        { opacity: 0.55, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step === 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthOpt = preset.options.find((o) => o.id === preset.truth);
  const chosenOpt = preset.options.find((o) => o.id === prediction);

  const bannerTone = showVerdict
    ? 'lab-banner--ok'
    : step === 1 && (presetId === 'capture-bug' || presetId === 'macro-hygiene')
    ? 'lab-banner--danger'
    : '';

  return (
    <CustomLab
      title="Interactive Lab: AST Free/Bound Tagging, Capture-Avoiding Substitution, De Bruijn & Macro Hygiene"
      badge="Predict → Observe → Explain"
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
        {/* Preset Selector */}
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

        {/* Prediction Question Stem DIRECTLY ABOVE Predict: buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem', borderColor: 'var(--accent-border)' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', marginBottom: '0.45rem' }}>
            <strong>Predict before stepping:</strong> {preset.predictionQuestion}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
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
                <span className="mono" style={{ fontWeight: 700, marginRight: 4 }}>
                  {opt.id.toUpperCase()}.
                </span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Code Header + SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              flexWrap: 'wrap',
              gap: '0.35rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>
              {preset.runtimeTag}
            </span>
          </div>

          <pre
            className="mono"
            style={{
              margin: '0 0 0.55rem',
              padding: '0.45rem 0.7rem',
              background: 'var(--bg-code)',
              borderRadius: 6,
              border: '1px solid var(--border)',
              fontSize: '0.76rem',
              lineHeight: 1.45,
              overflowX: 'auto',
              color: 'var(--text)',
            }}
          >
            <code>{preset.codeSnippet}</code>
          </pre>

          {/* PRESET 1 SVG: AST Free vs. Bound Tagging */}
          {presetId === 'fv-bv-tagging' && (
            <svg
              viewBox="0 0 820 278"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="AST free and bound variable tagging for (λx. x + y) + (λy. y + x)"
            >
              <defs>
                <marker id="sub-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="sub-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
                </marker>
              </defs>

              {/* Left AST Canvas */}
              <rect x="12" y="8" width="494" height="262" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="28" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                ABSTRACT SYNTAX TREE (AST)
              </text>

              {/* Tree structural edges */}
              <line x1="262" y1="58" x2="152" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="262" y1="58" x2="372" y2="96" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="152" y1="126" x2="152" y2="160" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="372" y1="126" x2="372" y2="160" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="152" y1="190" x2="100" y2="224" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="152" y1="190" x2="204" y2="224" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="372" y1="190" x2="320" y2="224" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="372" y1="190" x2="424" y2="224" stroke="var(--border-strong)" strokeWidth="1.6" />

              {/* Binding arcs when step >= 1 */}
              {step >= 1 && (
                <g className="sub-lab-anim">
                  <path
                    d="M 118 111 C 42 130, 42 218, 76 238"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    markerEnd="url(#sub-arr-ok)"
                  />
                  <text x="38" y="176" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    binds x
                  </text>

                  <path
                    d="M 338 111 C 270 130, 270 218, 296 238"
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                    markerEnd="url(#sub-arr-teal)"
                  />
                  <text x="256" y="176" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    binds y
                  </text>
                </g>
              )}

              {/* Root + */}
              <rect x="226" y="34" width="72" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="262" y="51" textAnchor="middle" fontSize="11.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Add (+)
              </text>

              {/* Left λx & Right λy */}
              <rect x="118" y="96" width="68" height="30" rx="6" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--accent-soft)'} stroke={step >= 1 ? 'var(--ok)' : 'var(--accent)'} strokeWidth="1.6" />
              <text x="152" y="115" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λx.
              </text>

              <rect x="338" y="96" width="68" height="30" rx="6" fill={step >= 1 ? 'var(--teal-soft)' : 'var(--accent-soft)'} stroke={step >= 1 ? 'var(--teal)' : 'var(--accent)'} strokeWidth="1.6" />
              <text x="372" y="115" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λy.
              </text>

              {/* Mid + nodes */}
              <rect x="130" y="160" width="44" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="152" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                +
              </text>

              <rect x="350" y="160" width="44" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="372" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                +
              </text>

              {/* Leaf 1: x (bound by λx) */}
              <rect x="78" y="224" width="44" height="30" rx="6" fill={step >= 1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.6" />
              <text x="100" y="243" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                x
              </text>
              {step >= 1 && (
                <text x="100" y="264" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  BOUND
                </text>
              )}

              {/* Leaf 2: y (FREE!) */}
              <rect x="182" y="224" width="44" height="30" rx="6" fill={step >= 1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.6" />
              <text x="204" y="243" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                y
              </text>
              {step >= 1 && (
                <text x="204" y="264" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  FREE
                </text>
              )}

              {/* Leaf 3: y (bound by λy) */}
              <rect x="298" y="224" width="44" height="30" rx="6" fill={step >= 1 ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--teal)' : 'var(--border-strong)'} strokeWidth="1.6" />
              <text x="320" y="243" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                y
              </text>
              {step >= 1 && (
                <text x="320" y="264" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  BOUND
                </text>
              )}

              {/* Leaf 4: x (FREE!) */}
              <rect x="402" y="224" width="44" height="30" rx="6" fill={step >= 1 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.6" />
              <text x="424" y="243" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                x
              </text>
              {step >= 1 && (
                <text x="424" y="264" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  FREE
                </text>
              )}

              {/* Right Calculation Panel */}
              <rect x="520" y="8" width="288" height="262" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="536" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                INDUCTIVE FV(e) TRACE
              </text>

              <rect x="536" y="44" width="256" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="546" y="62" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Rule: FV(x) = &#123;x&#125;
              </text>
              <text x="546" y="79" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                FV(λv. body) = FV(body) \ &#123;v&#125;
              </text>

              <rect x="536" y="98" width="256" height="50" rx="7" fill={step >= 2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={step >= 2 ? 'var(--accent)' : 'var(--border)'} />
              <text x="546" y="117" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Left: FV(λx. x + y)
              </text>
              <text x="546" y="136" fontSize="9.6" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--accent)' : 'var(--text-muted)'}>
                {step >= 2 ? '= {x, y} \\ {x} = { y }' : '= ? (step to compute)'}
              </text>

              <rect x="536" y="156" width="256" height="50" rx="7" fill={step >= 2 ? 'var(--accent-soft)' : 'var(--bg-subtle)'} stroke={step >= 2 ? 'var(--accent)' : 'var(--border)'} />
              <text x="546" y="175" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Right: FV(λy. y + x)
              </text>
              <text x="546" y="194" fontSize="9.6" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--accent)' : 'var(--text-muted)'}>
                {step >= 2 ? '= {y, x} \\ {y} = { x }' : '= ? (step to compute)'}
              </text>

              <rect x="536" y="214" width="256" height="44" rx="7" fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={step >= 2 ? 'var(--ok)' : 'var(--border)'} strokeWidth="1.5" />
              <text x="664" y="241" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
                {step >= 2 ? 'FV(root) = {y} ∪ {x} = { x, y }' : 'FV(root) = ?'}
              </text>
            </svg>
          )}

          {/* PRESET 2 SVG: Variable Capture Bug vs. Capture-Avoiding Substitution */}
          {presetId === 'capture-bug' && (
            <svg
              viewBox="0 0 820 278"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of naive variable capture bug versus alpha-renamed capture-avoiding substitution"
            >
              <defs>
                <marker id="cap-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="cap-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Left Panel: Naive Text Substitution (Capture Bug) */}
              <rect
                x="12"
                y="8"
                width="390"
                height="262"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={step >= 1 ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="28" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text)'}>
                {step === 0 ? 'ORIGINAL AST: λy. (x + y)' : 'NAIVE SUBSTITUTION (BROKEN)'}
              </text>

              <line x1="207" y1="74" x2="207" y2="108" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="207" y1="138" x2="144" y2="178" stroke="var(--border-strong)" strokeWidth="1.6" />
              <line x1="207" y1="138" x2="270" y2="178" stroke="var(--border-strong)" strokeWidth="1.6" />

              {step >= 1 && (
                <g className="sub-lab-anim">
                  {/* Captured red arc to left leaf! */}
                  <path
                    d="M 167 60 C 90 78, 86 168, 120 190"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="2.2"
                    markerEnd="url(#cap-arr-danger)"
                  />
                  <text x="48" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    CAPTURED!
                  </text>
                  {/* Normal arc to right leaf */}
                  <path
                    d="M 247 60 C 314 78, 316 168, 294 190"
                    fill="none"
                    stroke="var(--danger)"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                    markerEnd="url(#cap-arr-danger)"
                  />
                </g>
              )}

              <rect x="167" y="44" width="80" height="30" rx="6" fill={step >= 1 ? 'var(--danger-soft)' : 'var(--accent-soft)'} stroke={step >= 1 ? 'var(--danger)' : 'var(--accent)'} strokeWidth="1.6" />
              <text x="207" y="63" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λy.
              </text>

              <rect x="185" y="108" width="44" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="207" y="127" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                +
              </text>

              <rect x="122" y="178" width="44" height="30" rx="6" fill={step >= 1 ? 'var(--danger-soft)' : 'var(--warn-soft)'} stroke={step >= 1 ? 'var(--danger)' : 'var(--warn)'} strokeWidth="1.6" />
              <text x="144" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {step === 0 ? 'x' : 'y'}
              </text>

              <rect x="248" y="178" width="44" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.6" />
              <text x="270" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                y
              </text>

              <rect x="28" y="224" width="358" height="34" rx="7" fill={step >= 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--danger)' : 'var(--border)'} />
              <text x="207" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step === 0
                  ? 'Free x + bound y  |  Substitute [x := y_free]'
                  : 'BUG: λy. y + y (free y collapsed into parameter!)'}
              </text>

              {/* Right Panel: Capture-Avoiding Substitution via α-Rename */}
              <rect
                x="418"
                y="8"
                width="390"
                height="262"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="434" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text)'}>
                {step < 2 ? 'GUARD CHECK: y ∈ FV(s)?' : step === 2 ? 'STEP 1: α-RENAME λy → λz' : 'SAFE RESULT: λz. (y + z)'}
              </text>

              {step < 2 ? (
                <g className="sub-lab-anim">
                  <rect x="442" y="54" width="342" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="456" y="77" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Payload s = y   ⇒   FV(s) = &#123; y &#125;
                  </text>
                  <text x="456" y="97" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">
                    Binder y ≠ x AND y ∈ FV(s) → Collision!
                  </text>

                  <rect x="442" y="130" width="342" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
                  <text x="456" y="153" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                    Capture-Avoiding Rule:
                  </text>
                  <text x="456" y="173" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                    Choose fresh z ∉ FV(e₁) ∪ FV(s)
                  </text>
                  <text x="456" y="191" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
                    (λy. e₁)[x := s] = λz. (e₁[y := z][x := s])
                  </text>

                  <rect x="442" y="218" width="342" height="36" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="613" y="240" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Step forward to apply α-renaming λy → λz
                  </text>
                </g>
              ) : (
                <g className="sub-lab-anim">
                  <line x1="613" y1="74" x2="613" y2="108" stroke="var(--border-strong)" strokeWidth="1.6" />
                  <line x1="613" y1="138" x2="550" y2="178" stroke="var(--border-strong)" strokeWidth="1.6" />
                  <line x1="613" y1="138" x2="676" y2="178" stroke="var(--border-strong)" strokeWidth="1.6" />

                  <path
                    d="M 653 60 C 722 78, 722 168, 700 190"
                    fill="none"
                    stroke="var(--ok)"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                    markerEnd="url(#cap-arr-ok)"
                  />
                  <text x="726" y="132" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    binds z
                  </text>

                  <rect x="573" y="44" width="80" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                  <text x="613" y="63" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    λz.
                  </text>

                  <rect x="591" y="108" width="44" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="613" y="127" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    +
                  </text>

                  <rect x="528" y="178" width="44" height="30" rx="6" fill={step === 3 ? 'var(--warn-soft)' : 'var(--accent-soft)'} stroke={step === 3 ? 'var(--warn)' : 'var(--accent)'} strokeWidth="1.6" />
                  <text x="550" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {step === 2 ? 'x' : 'y'}
                  </text>
                  {step === 3 && (
                    <text x="488" y="197" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      FREE y
                    </text>
                  )}

                  <rect x="654" y="178" width="44" height="30" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                  <text x="676" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    z
                  </text>

                  <rect x="434" y="224" width="358" height="34" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
                  <text x="613" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {step === 2
                      ? 'α-equivalent: λz. (x + z) ready for [x := y]'
                      : 'SAFE: λz. (y + z) — free y preserved uncaptured!'}
                  </text>
                </g>
              )}
            </svg>
          )}

          {/* PRESET 3 SVG: De Bruijn Indices */}
          {presetId === 'debruijn' && (
            <svg
              viewBox="0 0 820 278"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="De Bruijn nameless index conversion collapsing alpha-equivalent ASTs into λ. λ. (1 + 0)"
            >
              {/* Left Panel: Two α-equivalent Named ASTs */}
              <rect x="12" y="8" width="390" height="262" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="28" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                NAMED ASTs (DIFFERENT STRINGS)
              </text>

              {/* Tree A */}
              <rect x="28" y="44" width="170" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="113" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Term A: λx. λy. (x + y)
              </text>
              <rect x="85" y="78" width="56" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
              <text x="113" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λx
              </text>
              <line x1="113" y1="102" x2="113" y2="116" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="85" y="116" width="56" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
              <text x="113" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λy
              </text>
              <line x1="113" y1="140" x2="113" y2="156" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="93" y="156" width="40" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="113" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                +
              </text>
              <line x1="113" y1="180" x2="73" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="113" y1="180" x2="153" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="53" y="202" width="40" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
              <text x="73" y="218" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                x
              </text>
              <rect x="133" y="202" width="40" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
              <text x="153" y="218" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                y
              </text>
              {step >= 1 && (
                <>
                  <text x="73" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    hops=1
                  </text>
                  <text x="153" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    hops=0
                  </text>
                </>
              )}

              {/* Tree B */}
              <rect x="216" y="44" width="170" height="210" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="301" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                Term B: λa. λb. (a + b)
              </text>
              <rect x="273" y="78" width="56" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
              <text x="301" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λa
              </text>
              <line x1="301" y1="102" x2="301" y2="116" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="273" y="116" width="56" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
              <text x="301" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λb
              </text>
              <line x1="301" y1="140" x2="301" y2="156" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="281" y="156" width="40" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
              <text x="301" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                +
              </text>
              <line x1="301" y1="180" x2="261" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />
              <line x1="301" y1="180" x2="341" y2="202" stroke="var(--border-strong)" strokeWidth="1.4" />
              <rect x="241" y="202" width="40" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
              <text x="261" y="218" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                a
              </text>
              <rect x="321" y="202" width="40" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
              <text x="341" y="218" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                b
              </text>
              {step >= 1 && (
                <>
                  <text x="261" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
                    hops=1
                  </text>
                  <text x="341" y="242" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    hops=0
                  </text>
                </>
              )}

              {/* Right Panel: Canonical De Bruijn Tree */}
              <rect
                x="418"
                y="8"
                width="390"
                height="262"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="434" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text)'}>
                CANONICAL DE BRUIJN AST (NAMELESS)
              </text>

              {step < 2 ? (
                <g className="sub-lab-anim">
                  <rect x="444" y="64" width="338" height="140" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                  <text x="613" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    {step === 0
                      ? 'Predict the nameless AST for BOTH terms...'
                      : 'Replace each variable with its binder distance (0, 1, ...)'}
                  </text>
                  <text x="613" y="140" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Inner λ → index 0  |  Outer λ → index 1
                  </text>
                </g>
              ) : (
                <g className="sub-lab-anim">
                  <rect x="568" y="48" width="90" height="26" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
                  <text x="613" y="65" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    λ. (outer)
                  </text>
                  <line x1="613" y1="74" x2="613" y2="90" stroke="var(--border-strong)" strokeWidth="1.5" />

                  <rect x="568" y="90" width="90" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                  <text x="613" y="107" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    λ. (inner)
                  </text>
                  <line x1="613" y1="116" x2="613" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" />

                  <rect x="591" y="132" width="44" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="613" y="149" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    +
                  </text>
                  <line x1="613" y1="158" x2="555" y2="180" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <line x1="613" y1="158" x2="671" y2="180" stroke="var(--border-strong)" strokeWidth="1.5" />

                  <rect x="531" y="180" width="48" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
                  <text x="555" y="198" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    1
                  </text>

                  <rect x="647" y="180" width="48" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                  <text x="671" y="198" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    0
                  </text>

                  <rect x="434" y="222" width="358" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
                  <text x="613" y="244" textAnchor="middle" fontSize="9.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    {step === 2
                      ? 'λ. λ. (1 + 0)  |  Substitution across λ shifts free indices ↑¹'
                      : 'Identical Bytes! Term A ≡_α Term B checked in O(n) via =='}
                  </text>
                </g>
              )}
            </svg>
          )}

          {/* PRESET 4 SVG: Macro Hygiene C vs. Rust */}
          {presetId === 'macro-hygiene' && (
            <svg
              viewBox="0 0 820 278"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Macro hygiene comparison between C textual preprocessor capture and Rust macro_rules! SyntaxContext"
            >
              {/* Left Panel: C Preprocessor */}
              <rect
                x="12"
                y="8"
                width="390"
                height="262"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={step >= 1 ? 'var(--danger)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="28" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text)'}>
                C PREPROCESSOR (#define SWAP)
              </text>

              <rect x="28" y="44" width="358" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="40" y="63" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Caller: int tmp = 10, x = 20;
              </text>
              <text x="40" y="83" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                Call:   SWAP(tmp, x);
              </text>

              <rect
                x="28"
                y="110"
                width="358"
                height="96"
                rx="7"
                fill={step >= 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                stroke={step >= 1 ? 'var(--danger)' : 'var(--border)'}
                strokeWidth="1.5"
              />
              <text x="40" y="130" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step === 0 ? 'Template: { int tmp = a; a = b; b = tmp; }' : 'Expanded Raw Tokens (No Hygiene!):'}
              </text>
              <text x="40" y="152" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step === 0 ? 'Text paste replaces a → tmp, b → x' : 'int tmp = tmp;  // inner tmp shadows caller!'}
              </text>
              <text x="40" y="172" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                {step === 0 ? '(awaiting expansion...)' : 'tmp = x;        // mutates INNER tmp = 20'}
              </text>
              <text x="40" y="192" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                {step === 0 ? '' : 'x = tmp;        // x stays 20 (10 LOST!)'}
              </text>

              <rect x="28" y="218" width="358" height="38" rx="7" fill={step >= 1 ? 'var(--danger-soft)' : 'var(--bg-subtle)'} stroke={step >= 1 ? 'var(--danger)' : 'var(--border)'} />
              <text x="207" y="241" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 1 ? 'var(--danger)' : 'var(--text-muted)'}>
                {step === 0 ? 'Outcome: ?' : 'RESULT: Variable Capture → caller tmp=10, x=20 (BROKEN)'}
              </text>

              {/* Right Panel: Rust Hygienic macro_rules! */}
              <rect
                x="418"
                y="8"
                width="390"
                height="262"
                rx="10"
                fill="var(--bg-elevated)"
                stroke={step >= 2 ? 'var(--ok)' : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="434" y="29" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text)'}>
                RUST HYGIENIC MACRO (macro_rules! swap!)
              </text>

              <rect x="434" y="44" width="358" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="446" y="63" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Caller: let (mut tmp, mut x) = (10, 20);
              </text>
              <text x="446" y="83" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                Call:   swap!(tmp, x);  // call-site SyntaxContext #0
              </text>

              <rect
                x="434"
                y="110"
                width="358"
                height="96"
                rx="7"
                fill={step >= 2 ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
                stroke={step >= 2 ? 'var(--ok)' : 'var(--border)'}
                strokeWidth="1.5"
              />
              <text x="446" y="130" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
                {step < 2 ? 'Template: { let tmp = $a; $a = $b; $b = tmp; }' : 'Expanded AST Tokens + SyntaxContext Marks:'}
              </text>
              <text x="446" y="152" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step >= 2 ? 'var(--ok)' : 'var(--text-muted)'}>
                {step < 2 ? 'Pending SyntaxContext stamping...' : 'let tmp#macro = tmp#call;  // distinct scopes!'}
              </text>
              <text x="446" y="172" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                {step < 2 ? '' : 'tmp#call = x#call;         // tmp#call = 20'}
              </text>
              <text x="446" y="192" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
                {step < 2 ? '' : 'x#call = tmp#macro;        // x#call = 10'}
              </text>

              <rect x="434" y="218" width="358" height="38" rx="7" fill={step === 3 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={step === 3 ? 'var(--ok)' : 'var(--border)'} />
              <text x="613" y="241" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={step === 3 ? 'var(--ok)' : 'var(--text-muted)'}>
                {step < 2
                  ? 'Outcome: ?'
                  : step === 2
                  ? 'Hygiene: tmp#macro ≠ tmp#call (Zero Capture!)'
                  : 'RESULT: Safe Swap → tmp = 20, x = 10 ✓'}
              </text>
            </svg>
          )}
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerTone}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />}
              {!showVerdict && bannerTone === 'lab-banner--danger' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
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
                  <strong>Verdict ({preset.truth.toUpperCase()}):</strong> {truthOpt?.label} — {preset.verdictNote}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${prediction.toUpperCase()}: ${chosenOpt?.label ?? ''}) differed`}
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
