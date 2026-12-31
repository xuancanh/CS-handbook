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

type PresetId = 'widening-narrowing' | 'interval-vs-octagon' | 'cegar-loop' | 'ebpf-tnum-bounds';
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
  traceLines: string[];
  stepSummaries: [string, string, string, string];
  witnessDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'widening-narrowing': {
    id: 'widening-narrowing',
    shortLabel: '1. Widening (∇) & Narrowing (Δ)',
    title: 'Loop Termination on Infinite-Height Interval Lattice: Join vs. ∇ vs. Δ',
    badgeText: 'Intervals · [l, u]',
    predictionQuestion:
      'For `int i = 0; while (i < 10) { i = i + 1; }`, standard Kleene iteration climbs `[0,0] -> [0,1] -> [0,2] -> ...`. After widening produces `[0, +∞)`, what does a single Narrowing (Δ) pass using the loop condition recover?',
    options: [
      { id: 'a', label: 'Narrowing Δ intersects [0, +∞) with guard i < 10 and body to recover [0, 10]' },
      { id: 'b', label: 'Widening alone already stops cleanly at [0, 10] without +∞' },
      { id: 'c', label: 'Narrowing Δ sets the interval to ⊥ (unreachable) whenever +∞ appears' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: 'Converged in 2 Steps: ∇ Guarantees Termination, Δ Recovers [0, 10]',
    traceLines: [
      'Init:       i ∈ [0, 0]',
      'Join Step:  [0, 0] ⊔ ([0, 0] + [1, 1]) = [0, 1]   (upper bound grew: 0 < 1)',
      'Widen (∇):  [0, 0] ∇ [0, 1] = [0, +∞)            (extrapolate unstable upper bound)',
      'Narrow (Δ): [0, +∞) Δ (([0, +∞) ⊓ [-∞, 9]) + 1 ⊔ [0, 0]) = [0, 10]!',
    ],
    stepSummaries: [
      'Inspect `i = 0; while (i < 10) i++` on the Interval domain. Predict how Widening (∇) and Narrowing (Δ) interact to prove `0 <= i <= 10` in constant iterations.',
      'Without widening, Kleene fixed-point iteration steps `[0,0] -> [0,1] -> ... -> [0,10]` (or diverges to infinity on `while (true)`). The Interval lattice has infinite ascending chains!',
      'Widening (`∇`) detects that the upper bound increased (`1 > 0`) and immediately jumps to `[0, +∞)`, reaching a post-fixed point in O(1) iterations—at the cost of losing the upper bound `10`.',
      'Narrowing (`Δ`) runs one descending iteration from `[0, +∞)` filtered by the loop guard `i < 10` (`[-∞, 9] + 1 = [-∞, 10]`), recovering the exact sound invariant `i ∈ [0, 10]`!',
    ],
    witnessDetail: 'Sound Post-Fixpoint: [0, 10] ⊆ [0, +∞) and exit filter (i ≥ 10) yields exact exit value i ∈ [10, 10]',
  },
  'interval-vs-octagon': {
    id: 'interval-vs-octagon',
    shortLabel: '2. Intervals vs. Octagons',
    title: 'Precision Collapse in Non-Relational Intervals vs. Relational Octagons',
    badgeText: 'Domains · ±x ± y ≤ c',
    predictionQuestion:
      'Loop initializes `i = 0; j = 0;` and executes `while (i < n) { assert(j < n); i++; j++; }` with `n = 64`. Why does the Interval domain issue a FALSE POSITIVE on `assert(j < n)` while Octagons prove it safe?',
    options: [
      { id: 'a', label: 'Intervals track i and j independently ([0, 64] × [0, 64]), losing i == j' },
      { id: 'b', label: 'Octagons drop the loop invariant i < n during join' },
      { id: 'c', label: 'Intervals are unsound and silently skip the loop body' },
    ],
    correctOption: 'a',
    verdictTone: 'warn',
    verdictLabel: 'Interval False Positive Explained: Box Misses Diagonal Invariant (j − i = 0)',
    traceLines: [
      'Code:       i = 0; j = 0; while (i < 64) { assert(j < 64); i++; j++; }',
      'Intervals:  i ∈ [0, 63] (from guard), j ∈ [0, 64] (widened+narrowed) → j = 64 ALARM!',
      'Octagon:    (i − j ≤ 0) ∧ (j − i ≤ 0)  ⇒  i = j preserved across i++; j++!',
      'Guard Fit:  (i ≤ 63) ∧ (j − i ≤ 0)  ⇒  j ≤ 63 < 64  (PROVEN SAFE!)',
    ],
    stepSummaries: [
      'Compare a non-relational Interval box `[l_i, u_i] × [l_j, u_j]` against a relational Octagon DBM on coupled counters `i` and `j`. Predict why Intervals warn.',
      'After 1st iteration & widening/narrowing, Intervals know `i ∈ [0, 64]` and `j ∈ [0, 64]`. Entering the loop body applies `i < 64` to shrink `i ∈ [0, 63]`, leaving `j ∈ [0, 64]` untouched!',
      'Because Intervals store a Cartesian axis-aligned box, `i < 64` cannot constrain `j`: the abstract state allows the impossible corner `(i = 0, j = 64)` and flags a false alarm.',
      'Octagons store `j - i ≤ 0` and `i - j ≤ 0`. Floyd–Warshall closure combines `j - i ≤ 0` with `i ≤ 63` to deduce `j ≤ 63` in O(n³)—eliminating the false positive!',
    ],
    witnessDetail: 'Complexity Trade-off: Intervals O(n) fast but loses relational ties; Octagons O(n³) preserves ±x ± y ≤ c',
  },
  'cegar-loop': {
    id: 'cegar-loop',
    shortLabel: '3. CEGAR Refinement',
    title: 'Counterexample-Guided Abstraction Refinement (SLAM / CPAchecker)',
    badgeText: 'CEGAR · Predicate Abstraction',
    predictionQuestion:
      'Initial predicate set `P = {}` abstracts `flag = 1; if (flag == 0) error();` into nondeterministic `if (*) error();`. The model checker reports an abstract path to `error()`. What happens next in CEGAR?',
    options: [
      { id: 'a', label: 'CEGAR immediately reports a confirmed kernel panic bug to the user' },
      { id: 'b', label: 'SMT/WP feasibility check finds path UNSAT (spurious) and adds predicate (flag != 0)' },
      { id: 'c', label: 'CEGAR drops all predicates and reruns CBMC with unwind = 1' },
    ],
    correctOption: 'b',
    verdictTone: 'ok',
    verdictLabel: 'Spurious Counterexample Eliminated via Craig Interpolation: P′ = {flag != 0}',
    traceLines: [
      'Predicates P₀ = ∅:      Abstraction turns `if (flag == 0)` into `if (*)`',
      'Abstract Trace π̂:      flag = 1 → assume(*) → error()   [REACHABLE in abstract model!]',
      'SMT Feasibility Check:  (flag₁ = 1) ∧ (flag₁ = 0)  ⇒  UNSAT (SPURIOUS!)',
      'Refinement (Interpolant): Learn p₁ ≡ (flag ≠ 0); re-check under P₁ = {p₁} → UNREACHABLE!',
    ],
    stepSummaries: [
      'Start with an empty predicate set `P₀ = ∅`. The Boolean abstraction collapses branches into nondeterministic `*`. Predict how CEGAR distinguishes a real bug from an abstraction artifact.',
      'Step 1 (Model Check): The finite Boolean model checker easily reaches `error()` along the abstract trace `π̂`, because `*` allows taking the `flag == 0` branch.',
      'Step 2 (Concrete Simulation): CEGAR encodes the exact path formula `(flag₁ = 1) ∧ (flag₁ = 0)` to an SMT solver. It returns `UNSAT`—proving `π̂` cannot execute on real hardware!',
      'Step 3 (Refine & Re-check): Craig interpolation extracts `flag ≠ 0` between prefix and suffix. Adding `p₁ = (flag ≠ 0)` splits the abstract state space so `error()` is now unreachable!',
    ],
    witnessDetail: 'CEGAR Invariant: Real bugs give SAT traces immediately; UNSAT traces strictly refine P until proof or timeout',
  },
  'ebpf-tnum-bounds': {
    id: 'ebpf-tnum-bounds',
    shortLabel: '4. eBPF tnum + Bounds',
    title: 'Linux Kernel eBPF Verifier: Tristate Numbers (tnum) & Interval Reduced Product',
    badgeText: 'eBPF Verifier · Reduced Product',
    predictionQuestion:
      'Register `R2` holds an unknown packet offset masked by `R2 &= 0x3F` (`0b0011_1111`), then checked with `if (R2 < 0x20)`. After both steps, what do `tnum (value, mask)` and `[umin, umax]` conclude?',
    options: [
      { id: 'a', label: 'tnum clears bits ≥ 64 (mask=0x3F) and branch refines umax=31, clearing bit 5 (mask=0x1F)' },
      { id: 'b', label: 'tnum only tracks alignment, so umax stays 2⁶⁴ − 1 and packet read is rejected' },
      { id: 'c', label: 'Branch checks update smin/smax only; umax ignores signed/unsigned clamping' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: 'Reduced Product Sync: mask 0x3F → 0x1F and [umin, umax] = [0, 31] Proven Safe!',
    traceLines: [
      'Initial R2:   tnum = (val: 0x00, mask: 0xFFFF...)   [umin=0, umax=2⁶⁴−1]',
      'R2 &= 0x3F:   tnum = (val: 0x00, mask: 0x003F)      [umin=0, umax=63]',
      'if R2 < 0x20: branch refines umax = 31 (0x1F), smin = 0, smax = 31',
      'Reduced Sync: umax=31 < 32 ⇒ bit 5 MUST be 0! tnum tightens to mask = 0x001F!',
    ],
    stepSummaries: [
      'Inspect `struct bpf_reg_state` for an untrusted packet offset register `R2` starting completely unknown (`mask = all 1s`). Predict how `tnum` and bounds synchronize.',
      'Bitwise AND (`R2 &= 0x3F`): `tnum` clears every mask bit above bit 5 (`mask = 0x003F`, value = `0`), and `__update_reg_bounds` immediately derives `umax = 63`, `smin = 0`, `smax = 63`.',
      'Branch Refinement (`if R2 < 32`): The true branch tightens the unsigned interval from `[0, 63]` to `[0, 31]`, proving `R2` cannot overflow a 32-byte packet header.',
      'Reduced Product Feedback: Because `umax = 31 = 0b01_1111`, bit 5 cannot be `1`! `__reg_bound_offset` clears bit 5 in `tnum.mask` (`0x3F -> 0x1F`), tightening alignment & bounds together.',
    ],
    witnessDetail: 'Kernel Safety: Pkt pointer + R2 with umax=31 verified against (data + 32 <= data_end) in O(1) per insn',
  },
};

export function AbstractInterpCegarLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('widening-narrowing');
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
        '.ai-lab-anim',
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
      title="Interactive Lab: Widening/Narrowing, Octagons, CEGAR & Linux eBPF tnum/Bounds"
      badge="Abstract Domains · POE"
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

        {/* Predict-Observe-Explain Prompt */}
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

        {/* Main 2-Column Visualization + Step Trace */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.85rem',
            alignItems: 'stretch',
          }}
        >
          {/* Left: Dynamic Domain / Pipeline SVG */}
          <div
            className="panel-box"
            style={{ minWidth: 0, padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
          >
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              ABSTRACT STATE &amp; LATTICE GEOMETRY
            </div>

            {presetId === 'widening-narrowing' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Interval lattice progression through Init, Join, Widening to +infinity, and Narrowing back to [0, 10]"
              >
                <rect x="6" y="6" width="418" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="18" y="26" fontSize="8.2" fontWeight="700" fill="var(--text)">
                  Number Line: i = 0; while (i &lt; 10) i++
                </text>

                {/* Base axis */}
                <line x1="28" y1="184" x2="396" y2="184" stroke="var(--border-strong)" strokeWidth="1.5" />
                <text x="38" y="199" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
                <text x="115" y="199" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">1</text>
                <text x="245" y="199" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">10</text>
                <text x="385" y="199" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">+∞</text>

                {/* Step 0: [0, 0] */}
                <rect x="24" y="42" width="136" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x="92" y="59" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  X0 = [0, 0]
                </text>

                {/* Step 1: Join [0, 1] */}
                <rect
                  x="24"
                  y="78"
                  width="172"
                  height="28"
                  rx="5"
                  fill={showStep1 ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep1 ? 'var(--teal)' : 'var(--border)'}
                  opacity={showStep1 ? 1 : 0.4}
                />
                <text x="110" y="95" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--teal)' : 'var(--text-muted)'}>
                  X1 = [0, 1] (Join ⊔)
                </text>

                {/* Step 2: Widen [0, +∞) */}
                <rect
                  x="24"
                  y="114"
                  width="372"
                  height="28"
                  rx="5"
                  fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--warn)' : 'var(--border)'}
                  opacity={showStep2 ? 1 : 0.35}
                />
                <text x="210" y="131" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--warn)' : 'var(--text-muted)'}>
                  X2 = X0 ∇ X1 = [0, +∞)  (Halts in 1 jump!)
                </text>

                {/* Step 3: Narrow [0, 10] */}
                <rect
                  x="24"
                  y="150"
                  width="244"
                  height="26"
                  rx="5"
                  fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showVerdict ? 'var(--ok)' : 'var(--border)'}
                  strokeWidth={showVerdict ? 1.8 : 1}
                  opacity={showVerdict ? 1 : 0.35}
                />
                <text x="146" y="166" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  Y1 = X2 Δ F(X2) = [0, 10]
                </text>
              </svg>
            )}

            {presetId === 'interval-vs-octagon' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="2D plane comparing loose Interval bounding box against tight Octagon diagonal i equals j"
              >
                <rect x="6" y="6" width="418" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="18" y="26" fontSize="8.2" fontWeight="700" fill="var(--text)">
                  2D Abstract State Space (i vs. j, cap n = 64)
                </text>

                {/* Axes */}
                <line x1="56" y1="184" x2="210" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
                <line x1="56" y1="184" x2="56" y2="48" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="218" y="187" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">i</text>
                <text x="53" y="42" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">j</text>

                {/* Interval box */}
                <rect
                  x="56"
                  y="60"
                  width="136"
                  height="124"
                  fill={showStep1 ? 'var(--danger-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep1 ? 'var(--danger)' : 'var(--border)'}
                  strokeDasharray="4 2"
                  opacity={showStep1 ? 0.85 : 0.4}
                />
                {/* Octagon diagonal line i == j */}
                <line
                  x1="56"
                  y1="184"
                  x2="192"
                  y2="60"
                  stroke={showVerdict ? 'var(--ok)' : 'var(--accent)'}
                  strokeWidth={showVerdict ? 3 : 2}
                />

                {/* False positive corner */}
                {showStep2 && (
                  <>
                    <circle cx="56" cy="60" r="5" fill="var(--danger)" />
                    <text x="124" y="54" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--danger)">
                      Spurious (i=0, j=64)!
                    </text>
                  </>
                )}

                {/* Legend / Comparison Boxes */}
                <rect x="234" y="48" width="176" height="68" rx="6" fill="var(--bg-elevated)" stroke={showStep2 ? 'var(--danger)' : 'var(--border)'} />
                <text x="322" y="66" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--danger)">
                  Intervals (Box): O(n)
                </text>
                <text x="322" y="83" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  i ∈ [0, 63], j ∈ [0, 64]
                </text>
                <text x="322" y="100" textAnchor="middle" fontSize="7.5" fill="var(--danger)">
                  Misses i = j → Alarm!
                </text>

                <rect x="234" y="128" width="176" height="72" rx="6" fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'} stroke={showVerdict ? 'var(--ok)' : 'var(--border)'} />
                <text x="322" y="146" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
                  Octagons (DBM): O(n³)
                </text>
                <text x="322" y="163" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  j − i ≤ 0 ∧ i ≤ 63
                </text>
                <text x="322" y="180" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
                  Deduces j ≤ 63 → SAFE!
                </text>
              </svg>
            )}

            {presetId === 'cegar-loop' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="CEGAR refinement cycle from Abstract Model Check to SMT Feasibility and Craig Interpolation"
              >
                <rect x="6" y="6" width="418" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="18" y="26" fontSize="8.2" fontWeight="700" fill="var(--text)">
                  CEGAR Loop: Predicates P0 = ∅ → P1 = {'{flag ≠ 0}'}
                </text>

                <rect x="20" y="46" width="174" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x="107" y="66" textAnchor="middle" fontSize="7.9" fontWeight="700" fill="var(--accent)">
                  1. Abstract Model Check
                </text>
                <text x="107" y="84" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict ? 'P1 blocks error() -> SAFE!' : 'P0=∅ finds path π̂ to error()'}
                </text>

                <rect
                  x="234"
                  y="46"
                  width="176"
                  height="52"
                  rx="6"
                  fill={showStep1 ? 'var(--warn-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep1 ? 'var(--warn)' : 'var(--border)'}
                  opacity={showStep1 ? 1 : 0.4}
                />
                <text x="322" y="66" textAnchor="middle" fontSize="7.9" fontWeight="700" fill={showStep1 ? 'var(--warn)' : 'var(--text-muted)'}>
                  2. SMT Path Feasibility
                </text>
                <text x="322" y="84" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  (flag=1) ∧ (flag=0) ⇒ UNSAT
                </text>

                <rect
                  x="234"
                  y="130"
                  width="176"
                  height="56"
                  rx="6"
                  fill={showStep2 ? 'var(--purple-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--purple)' : 'var(--border)'}
                  opacity={showStep2 ? 1 : 0.35}
                />
                <text x="322" y="150" textAnchor="middle" fontSize="7.9" fontWeight="700" fill={showStep2 ? 'var(--purple)' : 'var(--text-muted)'}>
                  3. Craig Interpolant
                </text>
                <text x="322" y="168" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  Learn p1 ≡ (flag != 0)
                </text>

                <rect
                  x="20"
                  y="130"
                  width="174"
                  height="56"
                  rx="6"
                  fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showVerdict ? 'var(--ok)' : 'var(--border)'}
                  opacity={showVerdict ? 1 : 0.35}
                />
                <text x="107" y="150" textAnchor="middle" fontSize="7.9" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  4. Re-Verify Refined P1
                </text>
                <text x="107" y="168" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  Spurious path eliminated!
                </text>
              </svg>
            )}

            {presetId === 'ebpf-tnum-bounds' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Linux eBPF verifier reduced product pairing tnum value and mask bits with umin and umax bounds"
              >
                <rect x="6" y="6" width="418" height="208" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="18" y="26" fontSize="8.2" fontWeight="700" fill="var(--text)">
                  struct bpf_reg_state (R2 Reduced Product)
                </text>

                <rect x="20" y="42" width="390" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
                <text x="215" y="59" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--accent)">
                  tnum (Low 8 bits: 0 = known 0, x = unknown bit)
                </text>
                <text x="215" y="76" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict
                    ? '000x_xxxx  (val=0x00, mask=0x1F)'
                    : showStep1
                    ? '00xx_xxxx  (val=0x00, mask=0x3F)'
                    : 'xxxx_xxxx  (val=0x00, mask=0xFF..FF)'}
                </text>

                <rect
                  x="20"
                  y="98"
                  width="188"
                  height="50"
                  rx="6"
                  fill={showStep1 ? 'var(--teal-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep1 ? 'var(--teal)' : 'var(--border)'}
                  opacity={showStep1 ? 1 : 0.45}
                />
                <text x="114" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--teal)">
                  Unsigned [umin, umax]
                </text>
                <text x="114" y="135" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2 ? '[0, 31]' : showStep1 ? '[0, 63]' : '[0, 2^64 - 1]'}
                </text>

                <rect
                  x="222"
                  y="98"
                  width="188"
                  height="50"
                  rx="6"
                  fill={showStep2 ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showStep2 ? 'var(--ok)' : 'var(--border)'}
                  opacity={showStep2 ? 1 : 0.45}
                />
                <text x="316" y="117" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="var(--ok)">
                  Signed [smin, smax]
                </text>
                <text x="316" y="135" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2 ? '[0, 31]' : showStep1 ? '[0, 63]' : '[S64_MIN, S64_MAX]'}
                </text>

                <rect
                  x="20"
                  y="160"
                  width="390"
                  height="40"
                  rx="6"
                  fill={showVerdict ? 'var(--ok-soft)' : 'var(--bg-elevated)'}
                  stroke={showVerdict ? 'var(--ok)' : 'var(--border)'}
                  opacity={showVerdict ? 1 : 0.35}
                />
                <text x="215" y="184" textAnchor="middle" fontSize="7.8" fontWeight="700" fill={showVerdict ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict
                    ? '__reg_bound_offset: umax=31 clears bit 5 -> mask=0x1F!'
                    : 'Sync waits for branch refinement if (R2 < 32)'}
                </text>
              </svg>
            )}

            <div
              style={{
                padding: '0.45rem 0.6rem',
                borderRadius: '6px',
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.73rem',
                lineHeight: 1.5,
                color: 'var(--text-secondary)',
              }}
            >
              {preset.traceLines.map((line, i) => (
                <div key={i} className="ai-lab-anim">
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Current Step Explanation & POE Verdict */}
          <div
            className="panel-box"
            style={{ minWidth: 0, padding: '0.6rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                STEP {step + 1} OF 4 · {preset.badgeText}
              </span>
              <span className="status-pill status-pill--pilot">POE Trace</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
              {preset.stepSummaries.map((text, idx) => {
                const unlocked = idx <= step;
                const active = idx === step;
                return (
                  <div
                    key={idx}
                    className="ai-lab-anim"
                    style={{
                      padding: '0.45rem 0.6rem',
                      borderRadius: '6px',
                      border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                      background: active ? 'var(--accent-soft)' : unlocked ? 'var(--bg-subtle)' : 'var(--bg-elevated)',
                      opacity: unlocked ? 1 : 0.38,
                      fontSize: '0.79rem',
                      lineHeight: 1.45,
                      color: unlocked ? 'var(--text)' : 'var(--text-muted)',
                    }}
                  >
                    <strong style={{ marginRight: '0.35rem' }}>Step {idx + 1}:</strong>
                    {unlocked ? text : 'Advance with Next Step to reveal this phase.'}
                  </div>
                );
              })}
            </div>

            {showVerdict && (
              <div className={`lab-banner ${bannerClass} ai-lab-anim`} style={{ marginTop: '0.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem' }}>
                  {preset.verdictTone === 'ok' ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div style={{ fontSize: '0.79rem', lineHeight: 1.45 }}>
                    <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{preset.verdictLabel}</div>
                    <div style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                      {preset.witnessDetail}
                    </div>
                    {prediction && (
                      <div style={{ fontWeight: 600 }}>
                        {predictionMatched
                          ? `Your prediction (${prediction.toUpperCase()}) matched!`
                          : `You predicted ${prediction.toUpperCase()}; exact answer: ${preset.correctOption.toUpperCase()} (${correctLabel}).`}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
