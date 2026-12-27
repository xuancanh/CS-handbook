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

type PresetId = 'aliased-frame' | 'bi-abduction' | 'fractional-race' | 'csl-uaf-aba';
type OptionId = 'a' | 'b' | 'c';

interface PredictOption {
  id: OptionId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  badgeText: string;
  predictionQuestion: string;
  options: PredictOption[];
  correctOption: OptionId;
  verdictTone: 'ok' | 'warn' | 'danger';
  verdictLabel: string;
  formulaLines: string[];
  stepSummaries: [string, string, string, string];
  witnessDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'aliased-frame': {
    id: 'aliased-frame',
    shortLabel: '1. Aliasing & Frame Rule',
    title: 'Classical Hoare Aliasing Failure vs. Disjoint Separating Conjunction (*)',
    badgeText: 'Heaplet Semantics · P * R',
    predictionQuestion:
      'Command c executes `*x = 1; *y = 2`. Under classical Hoare logic `{true} *x=1; *y=2 { *x==1 && *y==2 }`, what breaks if `x == y`? And what does Separation Logic `{x |-> _ * y |-> _}` enforce?',
    options: [
      { id: 'a', label: 'Classical logic ignores aliasing; x |-> _ * y |-> _ forces x != y so Frame Rule holds' },
      { id: 'b', label: 'Separating conjunction * allows x == y as long as both cells hold 1' },
      { id: 'c', label: 'Frame Rule duplicates *x into R automatically even when x == y' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: 'Disjoint Heaplets (h1 ⊥ h2) Guarantee x ≠ y & Frame Soundness',
    formulaLines: [
      'Pre:  (x ↦ 0) * (y ↦ 0)     [dom(h1) ∩ dom(h2) = ∅ ⇒ x ≠ y]',
      'Cmd:  *x := 1 ; *y := 2     [local footprint: {x} then {y}]',
      'Frame Rule: {x ↦ _} *x := 1 {x ↦ 1}  ⊢  {x ↦ _ * R} *x := 1 {x ↦ 1 * R}',
      'Classical Trap: if x == y, *y := 2 silently clobbers *x!',
    ],
    stepSummaries: [
      'Inspect `*x := 1; *y := 2` under global-heap Hoare logic vs. partial-heap Separation Logic. Predict why `*` prevents silent aliasing corruption.',
      'In classical Hoare logic, `x` and `y` can alias the same address `0x10`. Writing `*y := 2` mutates `*x` through the back door, breaking non-interference.',
      'In Separation Logic, `x ↦ 0 * y ↦ 0` splits the heap into disjoint heaplets `h1 = [0x10 → 0]` and `h2 = [0x20 → 0]`. Disjoint union (⊎) makes `x = y` unsatisfiable!',
      'Because `{x ↦ _}` and Frame `R ≡ (y ↦ 0 * z ↦ 9)` occupy disjoint domains, `*x := 1` preserves `R` untouched—making the Reynolds/O’Hearn Frame Rule sound.',
    ],
    witnessDetail: 'Soundness: dom(h1) = {x} ⊥ dom(h2) = {y, z} ⇒ Frame R preserved without global alias analysis',
  },
  'bi-abduction': {
    id: 'bi-abduction',
    shortLabel: '2. Meta Infer Bi-Abduction',
    title: 'Compositional Bi-Abduction: Inferring Missing Antiframe (M) & Frame (F)',
    badgeText: 'Bi-Abduction · A * M ⊢ B * F',
    predictionQuestion:
      'Caller symbolic heap is A = (x ↦ 5 * z ↦ 9), and callee `touch(x, y)` requires precondition B = (x ↦ _ * y ↦ _). What Antiframe M and Frame F does Meta Infer solve for in A * M ⊢ B * F?',
    options: [
      { id: 'a', label: 'Antiframe M = (z ↦ 9), Frame F = (y ↦ _)' },
      { id: 'b', label: 'Antiframe M = (y ↦ _), Frame F = (z ↦ 9)' },
      { id: 'c', label: 'Abduction fails unless caller owns the entire global RAM' },
    ],
    correctOption: 'b',
    verdictTone: 'warn',
    verdictLabel: 'Bi-Abduction Solved: Antiframe M = (y ↦ _) · Frame F = (z ↦ 9)',
    formulaLines: [
      'Caller State A:   (x ↦ 5) * (z ↦ 9)',
      'Callee Pre B:     (x ↦ _) * (y ↦ _)   [requires both x and y]',
      'Solve A * M ⊢ B * F:',
      '  Match (x ↦ 5) ⊢ (x ↦ _) · Leftover F = (z ↦ 9) · Missing M = (y ↦ _)',
    ],
    stepSummaries: [
      'Inspect Caller heap `A = x ↦ 5 * z ↦ 9` and Callee spec `B = x ↦ _ * y ↦ _`. Predict the missing Antiframe `M` and leftover Frame `F`.',
      'Matching Phase: bi-abduction cancels matching spatial predicates `(x ↦ 5)` in A against `(x ↦ _)` in B.',
      'Frame Inference (leftover in A): `(z ↦ 9)` is untouched by `touch(x, y)`, so it moves into Frame `F = (z ↦ 9)` and passes around the call.',
      'Abduction Phase (missing from A): `(y ↦ _)` is required by B but absent from A, so Infer abducts Antiframe `M = (y ↦ _)` upward into the caller precondition!',
    ],
    witnessDetail: 'Bi-Abduction Result: A * (y ↦ _) ⊢ B * (z ↦ 9) → Caller automatically discovers requirement (y ↦ _)',
  },
  'fractional-race': {
    id: 'fractional-race',
    shortLabel: '3. Fractional Permissions',
    title: 'Fractional Permissions π ∈ (0, 1]: Parallel Reads vs. Exclusive Writes',
    badgeText: 'Concurrency · Boyland Splitting',
    predictionQuestion:
      'Thread T1 splits `x ↦(1.0) 42` into `x ↦(0.5) 42 * x ↦(0.5) 42` and forks T2 with half. T1 wants to read `*x` while T2 attempts `*x := 99`. What happens?',
    options: [
      { id: 'a', label: 'Allowed: any positive fraction π > 0 permits both reading and writing' },
      { id: 'b', label: 'T1 read succeeds (π=0.5 > 0), but T2 write FAILS (requires full π=1.0)' },
      { id: 'c', label: 'Both T1 read and T2 write fail until π sums to 2.0' },
    ],
    correctOption: 'b',
    verdictTone: 'danger',
    verdictLabel: 'Data Race Blocked: Write Requires Full π = 1.0, T2 Only Holds π = 0.5',
    formulaLines: [
      'Split Axiom:   (x ↦[1.0] 42)  ⊣⊢  (x ↦[0.5] 42) * (x ↦[0.5] 42)',
      'Thread T1:     holds (x ↦[0.5] 42)  → READ *x (allowed: π > 0)',
      'Thread T2:     holds (x ↦[0.5] 42)  → WRITE *x := 99 (REJECTED!)',
      'Join Rule:     Only after T1 joins T2 can 0.5 + 0.5 = 1.0 recombine for write',
    ],
    stepSummaries: [
      'Start with exclusive ownership `x ↦[1.0] 42`. Split it into two 0.5 fractional shares for T1 and T2. Predict which operation is rejected.',
      'Parallel Fork: CSL Disjoint Concurrency gives T1 `x ↦[0.5] 42` and T2 `x ↦[0.5] 42`. Because both shares are > 0, both threads may read `42` concurrently.',
      'Race Attempt: T2 executes `*x := 99` concurrently with T1’s read. The write rule demands full permission `π = 1.0`—which T2 cannot assemble while T1 still holds `0.5`.',
      'Proof Rejected! To mutate or `free(x)`, T2 must join T1 (or acquire a lock invariant) to recombine `0.5 + 0.5 = 1.0`, eliminating read-write races by construction.',
    ],
    witnessDetail: 'Invariant: Σ π_i ≤ 1.0 across all threads ⇒ Write (π=1.0) & concurrent Read (π>0) are mutually exclusive',
  },
  'csl-uaf-aba': {
    id: 'csl-uaf-aba',
    shortLabel: '4. CSL Lock & UAF / ABA',
    title: 'Concurrent Separation Logic Lock Resource Invariant & Use-After-Free Block',
    badgeText: 'CSL / Iris · Ghost Ownership',
    predictionQuestion:
      'Mutex `m` protects resource invariant `R ≡ (buf ↦ v)`. Thread T1 acquires `m`, calls `free(buf)`, releases `m` without re-establishing `R`, and later T2 dereferences `*buf`. What catches both bugs?',
    options: [
      { id: 'a', label: 'unlock(m) FAILS (R missing after free), and T2 *buf FAILS (no buf ↦ _)' },
      { id: 'b', label: 'unlock(m) succeeds automatically; only runtime ASan catches *buf' },
      { id: 'c', label: 'free(buf) creates a fresh fractional permission π = 0.5 for T2' },
    ],
    correctOption: 'a',
    verdictTone: 'danger',
    verdictLabel: 'UAF & Broken Invariant Caught Statically: Linear Token Consumed by free()',
    formulaLines: [
      'Lock Spec:    {emp} lock(m) {R}     |     {R} unlock(m) {emp}',
      'T1 Step 1:    lock(m) transfers R = (buf ↦ 7) into T1 local heaplet',
      'T1 Step 2:    free(buf) consumes (buf ↦ 7) → postcondition = emp!',
      'T1 Step 3:    unlock(m) FAILS: cannot produce R = (buf ↦ _) from emp!',
    ],
    stepSummaries: [
      'Mutex `m` owns heaplet `R = (buf ↦ 7)` whenever unlocked. Trace T1 calling `lock(m); free(buf); unlock(m)` and predict where verification fails.',
      'Acquire: `lock(m)` moves `buf ↦ 7` out of the shared mutex pool into T1’s private heaplet.',
      'Deallocate: `free(buf)` permanently consumes the linear points-to token `buf ↦ 7`, leaving T1 with `emp` (empty heaplet).',
      'Double Catch! `unlock(m)` fails because T1 no longer owns `buf ↦ _` to restore `R`; and any later `*buf` fails with missing ownership—preventing UAF and ABA reuse!',
    ],
    witnessDetail: 'Iris / CSL Guard: free() consumes linear resource (buf ↦ _); unlock() requires R ≡ (buf ↦ _)',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Split Heaplet / Spec',
  '3. Apply Operation',
  '4. Soundness Verdict',
] as const;

export function SeparationLogicFrameLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('aliased-frame');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<OptionId | null>(null);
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
        '.sl-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : preset.verdictTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  const predictionMatched = prediction !== null && prediction === preset.correctOption;
  const correctLabel =
    preset.options.find((o) => o.id === preset.correctOption)?.label ?? '';

  return (
    <CustomLab
      title="Interactive Lab: Separation Logic Heaplets, Frame Rule, Bi-Abduction & CSL"
      badge="Ownership · POE"
      actions={
        <>
          <button
            type="button"
            className="lab-btn"
            disabled={step <= 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            type="button"
            className="lab-btn lab-btn--primary"
            disabled={step >= 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next Step <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="lab-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {(Object.keys(PRESETS) as PresetId[]).map((id) => {
            const p = PRESETS[id];
            const active = id === presetId;
            return (
              <button
                key={id}
                type="button"
                className={`lab-btn ${active ? 'lab-btn--primary' : ''}`}
                style={{ fontSize: '0.78rem', padding: '0.32rem 0.65rem' }}
                onClick={() => selectPreset(id)}
              >
                {p.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Predict-Observe-Explain Question Bar */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            background: 'var(--bg-subtle)',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text)' }}>
              Predict First ({preset.title}):
            </span>
          </div>
          <p style={{ margin: '0 0 0.45rem 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
            {preset.predictionQuestion}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {preset.options.map((opt) => {
              const selected = prediction === opt.id;
              const isCorrect = opt.id === preset.correctOption;
              let extraStyle: React.CSSProperties = { fontSize: '0.77rem', padding: '0.28rem 0.55rem' };
              if (showVerdict && isCorrect) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--ok)',
                  background: 'var(--ok-soft)',
                  color: 'var(--ok)',
                  fontWeight: 700,
                };
              } else if (showVerdict && selected && !isCorrect) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--danger)',
                  background: 'var(--danger-soft)',
                  color: 'var(--danger)',
                };
              } else if (selected) {
                extraStyle = {
                  ...extraStyle,
                  borderColor: 'var(--accent)',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  fontWeight: 600,
                };
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="lab-btn"
                  style={extraStyle}
                  onClick={() => setPrediction(opt.id)}
                >
                  {opt.id.toUpperCase()}. {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Grid */}
        <div className="lab-grid-2" style={{ alignItems: 'stretch' }}>
          {/* Left: Dynamic Heaplet / Ownership Diagram */}
          <div className="panel-box" style={{ padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Heaplet Ownership &amp; Frame State
            </div>

            {presetId === 'aliased-frame' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Comparison of aliased classical heap failure versus disjoint separation logic heaplets"
              >
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Classical Alias Trap */}
                <rect x="16" y="16" width="398" height="72" rx="7" fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep1 ? 'var(--danger)' : 'var(--border-strong)'} strokeWidth="1.4" />
                <text x="28" y="34" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text)'}>
                  Classical Global Heap (if x == y == 0x10):
                </text>
                <rect x="28" y="42" width="128" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="92" y="64" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  x, y → 0x10
                </text>
                <text x="174" y="57" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  *x := 1; *y := 2
                </text>
                <text x="174" y="72" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showStep1 ? 'CLOBBERED: *x == 2!' : 'Alias undetected'}
                </text>

                {/* Separation Logic Disjoint Heaplets */}
                <rect x="16" y="100" width="398" height="116" rx="7" fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="28" y="119" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Separation Logic: (x ↦ 0) * (y ↦ 0) * R
                </text>

                <g className="sl-anim">
                  <rect x="28" y="130" width="112" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
                  <text x="84" y="148" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    h1 (Footprint)
                  </text>
                  <text x="84" y="164" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--accent)">
                    {showStep2 ? 'x (0x10) ↦ 1' : 'x (0x10) ↦ 0'}
                  </text>
                </g>

                <text x="150" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">⊎</text>

                <g className="sl-anim">
                  <rect x="160" y="130" width="112" height="44" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                  <text x="216" y="148" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    h2 (Disjoint)
                  </text>
                  <text x="216" y="164" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--teal)">
                    {showVerdict ? 'y (0x20) ↦ 2' : 'y (0x20) ↦ 0'}
                  </text>
                </g>

                <text x="282" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">⊎</text>

                <g className="sl-anim">
                  <rect x="292" y="130" width="110" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="3 2" />
                  <text x="347" y="148" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    Frame R
                  </text>
                  <text x="347" y="164" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    z ↦ 9 (untouched)
                  </text>
                </g>

                <text x="215" y="198" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'FRAME RULE SOUND: h1 ⊥ h2 ⇒ x ≠ y ∧ R invariant!'
                    : 'Advance steps to apply *x := 1 and *y := 2'}
                </text>
              </svg>
            )}

            {presetId === 'bi-abduction' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Bi-abduction solving A * M entails B * F for caller state and callee precondition"
              >
                <defs>
                  <marker id="sl-bi-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Left: Caller A + Antiframe M */}
                <rect x="18" y="20" width="174" height="142" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="105" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Caller Heap A * M
                </text>

                <rect x="30" y="48" width="150" height="28" rx="5" fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showStep1 ? 'var(--ok)' : 'var(--border)'} />
                <text x="105" y="66" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  A1: x ↦ 5 {showStep1 ? '(matched)' : ''}
                </text>

                <rect x="30" y="84" width="150" height="28" rx="5" fill={showStep2 ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={showStep2 ? 'var(--teal)' : 'var(--border)'} />
                <text x="105" y="102" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  A2: z ↦ 9 {showStep2 ? '→ Frame F' : ''}
                </text>

                <rect x="30" y="120" width="150" height="30" rx="5" fill={showVerdict ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--warn)' : 'var(--border)'} strokeDasharray="4 2" />
                <text x="105" y="139" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--warn)' : 'var(--text-muted)'}>
                  {showVerdict ? 'M: y ↦ _ (abducted!)' : 'Missing M = ???'}
                </text>

                <line x1="194" y1="90" x2="232" y2="90" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sl-bi-arr)" />
                <text x="213" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">⊢</text>

                {/* Right: Callee B + Frame F */}
                <rect x="238" y="20" width="174" height="142" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="325" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  Callee B * F
                </text>

                <rect x="250" y="48" width="150" height="28" rx="5" fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showStep1 ? 'var(--ok)' : 'var(--border)'} />
                <text x="325" y="66" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  B1: x ↦ _ {showStep1 ? '(matched)' : ''}
                </text>

                <rect x="250" y="84" width="150" height="28" rx="5" fill={showVerdict ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={showVerdict ? 'var(--warn)' : 'var(--border)'} />
                <text x="325" y="102" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  B2: y ↦ _ {showVerdict ? '(from M)' : ''}
                </text>

                <rect x="250" y="120" width="150" height="30" rx="5" fill={showStep2 ? 'var(--teal-soft)' : 'var(--bg-subtle)'} stroke={showStep2 ? 'var(--teal)' : 'var(--border)'} strokeDasharray="4 2" />
                <text x="325" y="139" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--teal)' : 'var(--text-muted)'}>
                  {showStep2 ? 'F: z ↦ 9 (framed!)' : 'Leftover F = ???'}
                </text>

                <rect x="18" y="176" width="394" height="38" rx="6" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showVerdict ? 'var(--ok)' : 'var(--border)'} />
                <text x="215" y="199" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'Meta Infer Summary: requires (x ↦ 5 * y ↦ _ * z ↦ 9)'
                    : 'Bi-abduction infers both M (caller needs) and F (preserved)'}
                </text>
              </svg>
            )}

            {presetId === 'fractional-race' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Fractional permission split allowing parallel reads with 0.5 permission while rejecting concurrent writes"
              >
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                <rect x="85" y="16" width="260" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="215" y="33" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Initial Owner: x ↦[1.0] 42
                </text>
                <text x="215" y="47" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                  Full permission (π = 1.0) allows Read + Write + Free
                </text>

                {showStep1 && (
                  <g className="sl-anim">
                    <line x1="165" y1="54" x2="110" y2="82" stroke="var(--ok)" strokeWidth="1.7" />
                    <line x1="265" y1="54" x2="320" y2="82" stroke="var(--warn)" strokeWidth="1.7" />

                    <rect x="20" y="84" width="180" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                    <text x="110" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      T1: x ↦[0.5] 42
                    </text>
                    <text x="110" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      read(*x) → 42
                    </text>
                    <text x="110" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill="var(--ok)">
                      VALID (π = 0.5 &gt; 0)
                    </text>

                    <rect x="230" y="84" width="180" height="62" rx="6" fill={showStep2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--danger)' : 'var(--warn)'} strokeWidth="1.5" />
                    <text x="320" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--warn)'}>
                      T2: x ↦[0.5] 42
                    </text>
                    <text x="320" y="119" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
                      {showStep2 ? 'write(*x := 99)' : 'holds read half'}
                    </text>
                    <text x="320" y="135" textAnchor="middle" fontSize="8" fontWeight="700" fill={showStep2 ? 'var(--danger)' : 'var(--text-muted)'}>
                      {showStep2 ? 'REJECTED: need π = 1.0!' : 'waiting to act'}
                    </text>
                  </g>
                )}

                <rect x="20" y="164" width="390" height="48" rx="6" fill={showVerdict ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showVerdict ? 'var(--danger)' : 'var(--border)'} />
                <text x="215" y="185" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? 'PROOF FAILED: Data race prevented without runtime lock!'
                    : 'Must join T1 + T2 (0.5 + 0.5 = 1.0) before mutating *x'}
                </text>
                <text x="215" y="201" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                  Read-only sharing scales to N threads (π = 1/N &gt; 0); writes require exclusive π = 1.0
                </text>
              </svg>
            )}

            {presetId === 'csl-uaf-aba' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Concurrent Separation Logic lock invariant detecting Use-After-Free when free consumes linear ownership"
              >
                <rect x="6" y="6" width="418" height="220" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Shared Lock Invariant Box */}
                <rect x="18" y="16" width="170" height="78" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="103" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Mutex m Invariant R
                </text>
                <text x="103" y="54" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep1 ? 'Transferred to T1' : 'Owns: (buf ↦ 7)'}
                </text>
                <text x="103" y="74" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                  unlock() demands R back
                </text>

                {/* T1 Ownership Box */}
                <rect x="212" y="16" width="200" height="78" rx="7" fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--warn)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x="312" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Thread T1 Local Heaplet
                </text>
                <text x="312" y="54" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : showStep1 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep2 ? 'emp (buf freed!)' : showStep1 ? 'Holds: buf ↦ 7' : 'emp (locked = false)'}
                </text>
                <text x="312" y="74" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                  {showStep2 ? 'free(buf) consumed token' : 'Step 1: lock(m)'}
                </text>

                {/* Error checks */}
                {showVerdict && (
                  <g className="sl-anim">
                    <rect x="18" y="110" width="394" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x="215" y="130" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      T1 unlock(m) FAILS: emp ⊬ R (buf ↦ _)
                    </text>
                    <text x="215" y="146" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                      Resource invariant prevents leaking freed pointer to T2
                    </text>

                    <rect x="18" y="166" width="394" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x="215" y="186" textAnchor="middle" fontSize="8.7" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      T2 *buf FAILS (UAF / Double-Free): missing (buf ↦ _)
                    </text>
                    <text x="215" y="202" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                      Linearity + Iris ghost tokens also block ABA address-reuse races
                    </text>
                  </g>
                )}

                {!showVerdict && (
                  <rect x="18" y="124" width="394" height="64" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                )}
                {!showVerdict && (
                  <text x="215" y="160" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                    Step forward: lock(m) → free(buf) → unlock(m) check
                  </text>
                )}
              </svg>
            )}
          </div>

          {/* Right: Formula & Proof State Panel */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent)' }}>
                {preset.badgeText}
              </strong>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Step {step + 1} / 4
              </span>
            </div>

            <pre
              style={{
                margin: 0,
                padding: '0.6rem',
                background: 'var(--bg-code)',
                borderRadius: 6,
                fontSize: '0.76rem',
                lineHeight: 1.5,
                overflowX: 'auto',
                border: '1px solid var(--border)',
              }}
            >
              <code>{preset.formulaLines.join('\n')}</code>
            </pre>

            <div
              className="mono"
              style={{
                fontSize: '0.75rem',
                padding: '0.45rem 0.6rem',
                borderRadius: 6,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
              }}
            >
              <strong>Verifier State:</strong>{' '}
              {step === 0
                ? 'Select your prediction, then step through the heaplet proof.'
                : step === 1
                ? 'Heaplet partition & ownership split checked.'
                : step === 2
                ? 'Operation footprint / permission requirement evaluated.'
                : preset.verdictLabel}
            </div>
          </div>
        </div>

        {/* Bottom Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.verdictTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.verdictTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.verdictTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Proof Witness:</strong> {preset.witnessDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted (${prediction.toUpperCase()}) differed — Answer: ${preset.correctOption.toUpperCase()}. ${correctLabel}`}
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
