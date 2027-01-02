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

type PresetId = 'cdcl-1uip' | 'dpll-t-euf' | 'bv-overflow' | 'crash-inductive';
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
  'cdcl-1uip': {
    id: 'cdcl-1uip',
    shortLabel: '1. CDCL 1-UIP Backjump',
    title: 'CDCL Implication Graph & First Unique Implication Point (1-UIP)',
    badgeText: 'SAT Core · Decision Level 3 Conflict',
    predictionQuestion:
      'Level 1 decided x1=T, Level 2 decided y=T, and Level 3 decided x3=T, propagating x4=T and x5=F into conflict κ on C3=(¬x1 ∨ ¬x4 ∨ x5). What 1-UIP learned clause and backjump level does CDCL derive?',
    options: [
      { id: 'a', label: 'Learn (¬x1 ∨ ¬x4) and backjump to Level 1' },
      { id: 'b', label: 'Learn (¬x1 ∨ ¬x3 ∨ ¬y) and backtrack to Level 2' },
      { id: 'c', label: 'Restart from Level 0 and discard all decisions' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: '1-UIP Cut at x4 → Backjump Level 3 → Level 1',
    formulaLines: [
      'C1: (¬x3 ∨ x4)         [propagates x4=T at L3]',
      'C2: (¬x4 ∨ ¬x5)        [propagates x5=F at L3]',
      'C3: (¬x1 ∨ ¬x4 ∨ x5)   [CONFLICT κ at L3!]',
      'C4: (x1 ∨ x2)          [satisfied at L1]',
    ],
    stepSummaries: [
      'Inspect the 4 CNF clauses and decision trail: L1 chose x1=T, L2 chose unrelated y=T, and L3 chose x3=T. Predict the learned clause and backjump target before stepping.',
      'Boolean Constraint Propagation (BCP) at L3 fires C1 (x3=T ⇒ x4=T) and C2 (x4=T ⇒ x5=F), falsifying every literal in C3=(¬x1 ∨ ¬x4 ∨ x5) at conflict node κ.',
      '1-UIP Resolution: resolve conflict C3 with reason C2 on x5 to get (¬x1 ∨ ¬x4). Only ONE literal (¬x4) belongs to current Level 3—so x4 is the 1-UIP bottleneck!',
      'Non-chronological backjump: the asserting level of (¬x1 ∨ ¬x4) is Level 1 (from ¬x1). CDCL jumps past unrelated Level 2 directly to Level 1 and flips x4=F by unit propagation.',
    ],
    witnessDetail: 'Learned Clause C5 = (¬x1 ∨ ¬x4) · Asserting Level = 1 (skips Level 2 completely)',
  },
  'dpll-t-euf': {
    id: 'dpll-t-euf',
    shortLabel: '2. DPLL(T) EUF Conflict',
    title: 'DPLL(T) Feedback Loop: CDCL + Equality with Uninterpreted Functions (EUF)',
    badgeText: 'SMT · Boolean Skeleton + T-Solver',
    predictionQuestion:
      'CDCL satisfies the Boolean skeleton with p1=T (a=b), p2=F (f(a)=f(b) false), and p3=T (y>0). What happens when DPLL(T) queries the EUF Theory Solver?',
    options: [
      { id: 'a', label: 'Accept Boolean SAT model immediately as SMT SAT' },
      { id: 'b', label: 'EUF detects congruence violation & injects lemma (¬p1 ∨ p2) → UNSAT' },
      { id: 'c', label: 'Eagerly bit-blast f(a) and f(b) into 64-bit adder gates' },
    ],
    correctOption: 'b',
    verdictTone: 'danger',
    verdictLabel: 'T-Conflict Detected → Theory Lemma → UNSAT',
    formulaLines: [
      'p1 ≡ (a = b),   p2 ≡ (f(a) = f(b)),   p3 ≡ (y > 0)',
      'Skeleton CNF: (p1) ∧ (¬p2) ∧ (p2 ∨ p3)',
      'CDCL Proposal: p1 = T, p2 = F, p3 = T  [Boolean SAT]',
      'EUF T-Solver Check: a = b ∧ f(a) ≠ f(b)  [Congruence Axiom]',
    ],
    stepSummaries: [
      'Examine the SMT formula and its Boolean skeleton (p1) ∧ (¬p2) ∧ (p2 ∨ p3). Predict what DPLL(T) does once CDCL finds a Boolean-satisfying assignment.',
      'CDCL solves the Boolean abstraction blindly: p1=T satisfies (p1), p2=F satisfies (¬p2), and p3=T satisfies (p2 ∨ p3). CDCL thinks it is done—passing literals to the T-Solver.',
      'EUF Congruence Closure merges equivalence classes {a, b}, forcing {f(a), f(b)} into one class—contradicting ¬p2 (f(a) ≠ f(b)). The T-Solver generates a minimal blocking clause.',
      'Theory Conflict Lemma (¬p1 ∨ p2) is added to CDCL. Resolving it with unit clauses (p1) and (¬p2) yields the empty clause □ → UNSAT!',
    ],
    witnessDetail: 'Theory Lemma: ¬(a = b) ∨ (f(a) = f(b)) ≡ (¬p1 ∨ p2) → Empty Clause □ (UNSAT)',
  },
  'bv-overflow': {
    id: 'bv-overflow',
    shortLabel: '3. BitVec(32) vs. LIA',
    title: 'Theory Precision Gap: Unbounded Int (LIA) vs. 32-Bit Modular BitVector',
    badgeText: 'Z3 Theories · Integer Overflow Witness',
    predictionQuestion:
      'We ask Z3 if an attacker can pass off < 1024, len > 0, AND off + len < 1024 while actually passing len > 1024. What does Z3 return under Int (LIA) vs. BitVec(32)?',
    options: [
      { id: 'a', label: 'UNSAT in both Int and BitVec(32)' },
      { id: 'b', label: 'SAT in Int, UNSAT in BitVec(32)' },
      { id: 'c', label: 'UNSAT in Int (false safety!), SAT in BitVec(32) wraparound' },
    ],
    correctOption: 'c',
    verdictTone: 'warn',
    verdictLabel: 'Int = UNSAT (Missed Bug) · BitVec(32) = SAT (Overflow Witness)',
    formulaLines: [
      'C Guard: if (off < 1024 && len > 0 && off + len < 1024)',
      'Bug Query: ∃ off, len: Guard(off, len) ∧ (len > 1024)',
      'LIA (Int): off ∈ ℤ, len ∈ ℤ  (no wraparound)',
      'QF_BV (32-bit): (off + len) mod 2^32 < 1024',
    ],
    stepSummaries: [
      'Inspect the C bounds check guarding memcpy(buf + off, src, len) for a 1024-byte buffer. Predict whether Z3 reports SAT or UNSAT in Int vs. BitVec(32).',
      'Under Linear Integer Arithmetic (Int), off >= 0 and len > 1024 strictly implies off + len > 1024. Z3 returns UNSAT—falsely certifying the C guard as safe!',
      'Under QF_BV (32-bit unsigned bitvectors), addition wraps modulo 2^32 = 4,294,967,296. Z3 bit-blasts the 32-bit ripple/carry-save adder into SAT clauses.',
      'Z3 returns SAT with concrete exploit witness: off = 1000 (0x3E8), len = 4294967264 (0xFFFFFFE0). Sum wraps past 2^32 to 968 < 1024, bypassing the guard!',
    ],
    witnessDetail: 'Z3 BitVec(32) Model: off = 1000, len = 0xFFFFFFE0 ⇒ (off + len) mod 2^32 = 968 < 1024',
  },
  'crash-inductive': {
    id: 'crash-inductive',
    shortLabel: '4. Crash-Safety Invariant',
    title: 'Inductive Crash-Safety (Crash Hoare Logic): Write-Ahead Log Ordering',
    badgeText: 'SOTA · Power-Loss Verification',
    predictionQuestion:
      'A Write-Ahead Log (WAL) updates hdr_len = tail + 1 BEFORE fsync(log[tail]). When Z3 checks Inv ∧ CrashAfterHdrWrite ⇒ CrashInv, what does Z3 report?',
    options: [
      { id: 'a', label: 'SAT counterexample: crash exposes uninitialized log[tail]' },
      { id: 'b', label: 'UNSAT: tail >= 0 proves all log slots below hdr_len are valid' },
      { id: 'c', label: 'Timeout: Hoare logic cannot encode crash states in SMT' },
    ],
    correctOption: 'a',
    verdictTone: 'danger',
    verdictLabel: 'SAT Crash Bug Found · Must Persist log[tail] Before hdr_len',
    formulaLines: [
      'Inv(disk): ∀i < disk.hdr_len: disk.valid[i] = True',
      'Op Step 1: write(hdr_len := tail + 1)   [unflushed!]',
      'Op Step 2: fsync() ; write(log[tail] := payload)',
      'Z3 Query: Inv(d0) ∧ CrashBetween(1, 2) ∧ ¬Inv(d_crash)',
    ],
    stepSummaries: [
      'Inspect the WAL append sequence: Step 1 writes the new header length before Step 2 flushes the payload block. Predict what Z3 finds on the crash obligation.',
      'Crash Hoare Logic (CHL) models the disk cache as an SMT Array `disk[block]`. Between writes without fsync, a power loss can persist any subset of dirty blocks.',
      'Z3 checks the negated Verification Condition: Inv(d0) ∧ (d_crash.hdr_len = tail + 1) ∧ (d_crash.valid[tail] = False). This formula is SAT!',
      'Counterexample returned! At tail = 3, d_crash has hdr_len = 4 while log[3] is still uninitialized. Fix: write & fsync log[tail] FIRST, then commit hdr_len → UNSAT (proven safe).',
    ],
    witnessDetail: 'Crash Witness: tail=3, d_crash.hdr_len=4, d_crash.valid[3]=False (violates Inv on reboot)',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Propagate / Model',
  '3. Solve / Analyze',
  '4. Lemma & Verdict',
] as const;

export function SmtZ3ProofLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cdcl-1uip');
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
        '.smt-anim-target',
        { opacity: 0.5, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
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
      title="Interactive Lab: CDCL 1-UIP, DPLL(T), Z3 BitVectors & Crash Invariants"
      badge="SMT & Proof Engine · POE"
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
                {opt.id.toUpperCase()}. {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Stage + Formula Panel */}
        <div className="lab-grid-2">
          {/* Left: Bespoke Preset SVG */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.76rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
            </div>

            {presetId === 'cdcl-1uip' && (
              <svg
                viewBox="0 0 430 232"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="CDCL implication graph showing decisions at levels 1, 2, 3, propagations, conflict, and 1-UIP cut"
              >
                <defs>
                  <marker id="lab-cdcl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="lab-cdcl-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>

                {/* Level columns */}
                <rect x="8" y="8" width="96" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="56" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Level 1
                </text>

                <rect x="112" y="8" width="84" height="194" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" opacity={showVerdict ? 0.38 : 1} />
                <text x="154" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Level 2
                </text>

                <rect x="204" y="8" width="218" height="194" rx="8" fill="var(--bg-subtle)" stroke={showStep2 ? 'var(--warn-border)' : 'var(--border)'} />
                <text x="313" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  Level 3 (Current)
                </text>

                {/* L1 node */}
                <rect x="22" y="92" width="68" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
                <text x="56" y="113" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  x1 = T
                </text>

                {/* L2 node */}
                <rect x="122" y="46" width="64" height="34" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" opacity={showVerdict ? 0.38 : 1} />
                <text x="154" y="67" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)" opacity={showVerdict ? 0.45 : 1}>
                  y = T
                </text>
                {showVerdict && (
                  <text x="154" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    skipped!
                  </text>
                )}

                {/* L3 Decision x3 */}
                <rect x="216" y="42" width="66" height="32" rx="7" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="249" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  x3 = T
                </text>

                {/* L3 Propagated x4 (1-UIP) */}
                {showStep1 && (
                  <g className="smt-anim-target">
                    <line x1="249" y1="74" x2="249" y2="99" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lab-cdcl-arr)" />
                    <text x="266" y="90" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      C1
                    </text>
                    <rect
                      x="216"
                      y="104"
                      width="66"
                      height="32"
                      rx="7"
                      fill={showStep2 ? 'var(--ok-soft)' : 'var(--accent-soft)'}
                      stroke={showStep2 ? 'var(--ok)' : 'var(--accent)'}
                      strokeWidth={showStep2 ? 2.1 : 1.6}
                    />
                    <text x="249" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      x4 = T
                    </text>
                    {showStep2 && (
                      <text x="249" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                        1-UIP
                      </text>
                    )}

                    {/* Propagated x5 */}
                    <line x1="282" y1="120" x2="326" y2="120" stroke="var(--accent)" strokeWidth="1.7" markerEnd="url(#lab-cdcl-arr)" />
                    <text x="296" y="112" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      C2
                    </text>
                    <rect x="332" y="104" width="76" height="32" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                    <text x="370" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      x5 = F
                    </text>

                    {/* Conflict node */}
                    <rect x="318" y="160" width="98" height="32" rx="7" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
                    <text x="367" y="180" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      κ (C3 false)
                    </text>

                    {/* Edges into conflict */}
                    <line x1="370" y1="136" x2="370" y2="156" stroke="var(--danger)" strokeWidth="1.6" markerEnd="url(#lab-cdcl-err)" />
                    <line x1="274" y1="136" x2="325" y2="169" stroke="var(--danger)" strokeWidth="1.5" markerEnd="url(#lab-cdcl-err)" />
                    <path d="M 90 116 C 170 176, 240 180, 324 176" fill="none" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#lab-cdcl-err)" />
                  </g>
                )}

                {/* 1-UIP Cut line */}
                {showStep2 && (
                  <g className="smt-anim-target">
                    <line x1="312" y1="38" x2="312" y2="196" stroke="var(--ok)" strokeWidth="2" strokeDasharray="5 3" />
                    <text x="318" y="52" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      1-UIP Cut
                    </text>
                  </g>
                )}

                {/* Backjump arc */}
                {showVerdict && (
                  <g className="smt-anim-target">
                    <path d="M 249 160 C 195 210, 118 210, 56 130" fill="none" stroke="var(--ok)" strokeWidth="2.1" markerEnd="url(#lab-cdcl-arr)" />
                    <text x="166" y="223" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      Backjump L3 → L1 (assert ¬x4)
                    </text>
                  </g>
                )}
              </svg>
            )}

            {presetId === 'dpll-t-euf' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="DPLL(T) feedback loop between CDCL SAT engine and EUF theory solver"
              >
                <defs>
                  <marker id="lab-dpllt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="lab-dpllt-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                </defs>

                {/* CDCL Core */}
                <rect x="16" y="22" width="168" height="176" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
                <text x="100" y="44" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
                  CDCL SAT Core
                </text>
                <rect x="28" y="58" width="144" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="100" y="76" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep1 ? 'p1=T, p2=F, p3=T' : '(p1) ∧ (¬p2) ∧ (p2∨p3)'}
                </text>
                <text x="100" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={showVerdict ? 'var(--danger)' : showStep1 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showVerdict ? 'UNSAT (Empty □)' : showStep1 ? 'Boolean SAT!' : 'Skeleton Ready'}
                </text>
                {showVerdict && (
                  <rect x="28" y="130" width="144" height="50" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
                )}
                {showVerdict && (
                  <text x="100" y="152" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    + (¬p1 ∨ p2)
                  </text>
                )}
                {showVerdict && (
                  <text x="100" y="169" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
                    Resolves with p1, ¬p2
                  </text>
                )}

                {/* Forward arrow */}
                {showStep1 && (
                  <g className="smt-anim-target">
                    <line x1="184" y1="76" x2="240" y2="76" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lab-dpllt-arr)" />
                    <text x="212" y="66" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                      Literals
                    </text>
                  </g>
                )}

                {/* EUF T-Solver */}
                <rect x="246" y="22" width="168" height="176" rx="10" fill={showStep2 ? 'var(--danger-soft)' : 'var(--teal-soft)'} stroke={showStep2 ? 'var(--danger)' : 'var(--teal)'} strokeWidth="1.7" />
                <text x="330" y="44" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={showStep2 ? 'var(--danger)' : 'var(--teal)'}>
                  EUF Theory Solver
                </text>

                <rect x="258" y="58" width="144" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="330" y="76" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showStep2 ? 'Class: {a, b}' : 'a = b ?'}
                </text>
                <text x="330" y="96" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showStep2 ? '⇒ {f(a), f(b)} Clash!' : 'f(a) ≠ f(b) ?'}
                </text>

                {showStep2 && (
                  <g className="smt-anim-target">
                    <rect x="258" y="130" width="144" height="50" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" />
                    <text x="330" y="150" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      T-CONFLICT!
                    </text>
                    <text x="330" y="167" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      ¬(a=b ∧ f(a)≠f(b))
                    </text>

                    <line x1="246" y1="154" x2="190" y2="154" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#lab-dpllt-err)" />
                    <text x="218" y="144" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      Lemma
                    </text>
                  </g>
                )}
              </svg>
            )}

            {presetId === 'bv-overflow' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Comparison of unbounded integer line versus 32-bit bitvector wraparound overflow"
              >
                <defs>
                  <marker id="lab-bv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
                  </marker>
                </defs>

                {/* LIA Box */}
                <rect x="14" y="14" width="402" height="82" rx="8" fill={showStep1 ? 'var(--ok-soft)' : 'var(--bg-subtle)'} stroke={showStep1 ? 'var(--ok)' : 'var(--border)'} strokeWidth="1.5" />
                <text x="26" y="34" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  1. LIA (Unbounded Int): No Modular Wrap
                </text>
                <line x1="30" y1="62" x2="396" y2="62" stroke="var(--border-strong)" strokeWidth="2" />
                <circle cx="52" cy="62" r="4" fill="var(--text)" />
                <text x="52" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  0
                </text>
                <circle cx="148" cy="62" r="4" fill="var(--accent)" />
                <text x="148" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--accent)">
                  off &lt; 1024
                </text>
                <circle cx="348" cy="62" r="4" fill="var(--ok)" />
                <text x="348" y="80" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">
                  off + len &gt; 1024
                </text>
                {showStep1 && (
                  <text x="398" y="34" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                    UNSAT (False Safe)
                  </text>
                )}

                {/* BV(32) Box */}
                <rect x="14" y="110" width="402" height="98" rx="8" fill={showStep2 ? 'var(--warn-soft)' : 'var(--bg-subtle)'} stroke={showStep2 ? 'var(--warn)' : 'var(--border)'} strokeWidth="1.6" />
                <text x="26" y="130" fontSize="10.8" fontWeight="700" fill="var(--text)">
                  2. QF_BV (32-bit unsigned): Wraps mod 2^32
                </text>
                {showVerdict && (
                  <text x="402" y="130" textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    SAT EXPLOIT!
                  </text>
                )}

                <line x1="30" y1="170" x2="396" y2="170" stroke="var(--border-strong)" strokeWidth="2" />
                <rect x="36" y="156" width="84" height="24" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
                <text x="78" y="172" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  [0 .. 1023]
                </text>
                <text x="386" y="189" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  2^32 - 1 (0xFFFFFFFF)
                </text>

                {showStep2 && (
                  <g className="smt-anim-target">
                    <path
                      d="M 106 156 C 170 132, 330 132, 390 166"
                      fill="none"
                      stroke="var(--warn)"
                      strokeWidth="2"
                      strokeDasharray="4 2"
                    />
                    <path
                      d="M 390 172 C 330 198, 160 198, 100 182"
                      fill="none"
                      stroke="var(--danger)"
                      strokeWidth="2"
                      markerEnd="url(#lab-bv-arr)"
                    />
                    <text x="246" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      + 0xFFFFFFE0 → wraps to 968 &lt; 1024
                    </text>
                  </g>
                )}
              </svg>
            )}

            {presetId === 'crash-inductive' && (
              <svg
                viewBox="0 0 430 220"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Write-Ahead Log crash state diagram showing uninitialized log entry when header length persists first"
              >
                <defs>
                  <marker id="lab-crash-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>

                {/* Disk pre-state */}
                <rect x="10" y="20" width="116" height="178" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
                <text x="68" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
                  Disk State d0
                </text>
                <text x="68" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  hdr_len = 3
                </text>
                <rect x="20" y="80" width="96" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
                <text x="68" y="96" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
                  log[0..2] OK
                </text>
                <rect x="20" y="112" width="96" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="68" y="128" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  log[3] = ∅
                </text>
                <text x="68" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
                  Inv(d0) = True
                </text>

                <line x1="126" y1="108" x2="146" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lab-crash-arr)" />

                {/* Buffered writes */}
                <rect x="150" y="20" width="132" height="178" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
                <text x="216" y="42" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
                  Unflushed Cache
                </text>
                <rect x="160" y="62" width="112" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--danger)" />
                <text x="216" y="76" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                  1. hdr_len := 4
                </text>
                <text x="216" y="88" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                  flushed first!
                </text>

                <rect x="160" y="108" width="112" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                <text x="216" y="122" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  2. log[3] := data
                </text>
                <text x="216" y="134" textAnchor="middle" fontSize="8.0" fill="var(--text-muted)">
                  lost on power cut
                </text>

                {showStep1 && (
                  <g className="smt-anim-target">
                    <text x="216" y="176" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
                      ⚡ POWER LOSS
                    </text>
                  </g>
                )}

                <line x1="282" y1="108" x2="300" y2="108" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#lab-crash-arr)" />

                {/* Crash state */}
                <rect
                  x="302"
                  y="20"
                  width="114"
                  height="178"
                  rx="8"
                  fill={showStep2 ? 'var(--danger-soft)' : 'var(--bg-subtle)'}
                  stroke={showStep2 ? 'var(--danger)' : 'var(--border)'}
                  strokeWidth="1.7"
                />
                <text x="359" y="42" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={showStep2 ? 'var(--danger)' : 'var(--text)'}>
                  Crash d_crash
                </text>
                <text x="359" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--text)'}>
                  hdr_len = 4
                </text>
                <rect x="314" y="80" width="90" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok)" />
                <text x="359" y="96" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
                  log[0..2] OK
                </text>
                <rect x="314" y="112" width="90" height="24" rx="4" fill={showStep2 ? 'var(--danger-soft)' : 'var(--bg-elevated)'} stroke={showStep2 ? 'var(--danger)' : 'var(--border)'} />
                <text x="359" y="128" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 ? 'var(--danger)' : 'var(--text-muted)'}>
                  log[3] = ∅ !
                </text>
                <text x="359" y="176" textAnchor="middle" fontSize="9" fontWeight="700" fill={showVerdict ? 'var(--danger)' : 'var(--text-muted)'}>
                  {showVerdict ? '¬Inv (SAT Bug!)' : 'Check Inv...'}
                </text>
              </svg>
            )}
          </div>

          {/* Right: Formula & Z3 Query Panel */}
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
              <strong>Solver State:</strong>{' '}
              {step === 0
                ? 'Waiting for user prediction before stepping...'
                : step === 1
                ? 'Phase 1 complete — check diagram arrows / abstraction.'
                : step === 2
                ? 'Phase 2 complete — conflict or witness isolated.'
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
                  <strong>Verdict:</strong> {preset.witnessDetail}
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
