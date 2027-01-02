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

type PresetId = 'lock-no-fence' | 'lock-fenced' | 'raft-lease-skew' | 'iam-smt-diff';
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
  specLines: string[];
  stepSummaries: [string, string, string, string];
  witnessDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'lock-no-fence': {
    id: 'lock-no-fence',
    shortLabel: '1. Lock + GC (No Fence)',
    title: 'Distributed Lock + Garbage Collection (GC) Pause Without Fencing',
    badgeText: 'TLA+ Trace · Split-Brain Overwrite',
    predictionQuestion:
      'Client C1 acquires a 10 s lease (TTL), pauses 12 s in stop-the-world GC, then wakes and sends write(val=A) without a token. Meanwhile C2 acquired the expired lease and wrote val=B. What happens at Storage?',
    options: [
      { id: 'a', label: 'Storage checks C1 local clock and rejects write(A)' },
      { id: 'b', label: 'Storage accepts write(A) after write(B) -> Split-Brain Data Loss' },
      { id: 'c', label: 'Lock Service aborts C2 retroactively on C1 wakeup' },
    ],
    correctOption: 'b',
    verdictTone: 'danger',
    verdictLabel: 'INVARIANT VIOLATED: Stale Client Overwrites Newer Lease Holder',
    specLines: [
      'State: lockOwner = C1, leaseTTL = 10s, storage = "init"',
      't=02s: C1 enters JVM stop-the-world GC pause (12s)',
      't=10s: Lease expires; C2 acquires lock -> writes "B"',
      't=14s: C1 resumes, skips re-check -> writes "A" (UNSAFE!)',
    ],
    stepSummaries: [
      'Inspect the initial state: Client C1 holds the distributed lock lease (Time-To-Live = 10 s) and believes it has exclusive access. Predict the storage outcome before stepping.',
      'Fault injection: C1 freezes in a 12 s Garbage Collection (GC) pause after checking its local lock flag. At t = 10 s, the Lock Service expires C1 lease and grants the lock to C2.',
      'C2 executes inside its valid critical section and commits write("B") to Storage at t = 11 s. C1 is still asleep—neither C2 nor Storage knows C1 holds an un-dispatched write.',
      'Safety violation! At t = 14 s, C1 resumes and issues its buffered write("A"). Without a fencing token, Storage cannot distinguish stale C1 from valid C2 and silently overwrites "B" with "A".',
    ],
    witnessDetail:
      'TLC Counterexample (4 steps): Acquire(C1) -> GCPause(C1, 12s) -> Acquire(C2) & Write(C2, "B") -> StaleWrite(C1, "A")',
  },
  'lock-fenced': {
    id: 'lock-fenced',
    shortLabel: '2. Lock + Fencing Token',
    title: 'Distributed Lock + Monotonic Fencing Tokens Enforced by Storage',
    badgeText: 'TLA+ Proof · Storage Gatekeeper',
    predictionQuestion:
      'Same 12 s GC pause on C1, except Lock Service assigns monotonic tokens (tok=1 to C1, tok=2 to C2) and Storage enforces (tok > lastToken). What happens when C1 wakes at t=14 s?',
    options: [
      { id: 'a', label: 'Storage rejects (tok=1 <= lastToken=2) -> Mutual Exclusion Preserved' },
      { id: 'b', label: 'C1 increments its own token to 3 and overwrites Storage' },
      { id: 'c', label: 'Storage blocks C1 until C2 sends an explicit unlock RPC' },
    ],
    correctOption: 'a',
    verdictTone: 'ok',
    verdictLabel: 'INVARIANT HOLDS: Stale Write (tok=1) Rejected at Storage Layer',
    specLines: [
      'Init: nextToken = 1, lastToken = 0, storage = "init"',
      'Acquire(C1) -> tok1 = 1; Acquire(C2) after expiry -> tok2 = 2',
      'StorageGuard(tok, v): IF tok > lastToken THEN apply ELSE REJECT',
      'Invariant: [] (AppliedToken_i > AppliedToken_prev)',
    ],
    stepSummaries: [
      'Now the Lock Service acts as a monotonic sequencer: C1 receives tok = 1. Predict what happens when C1 pauses in GC and sends (tok=1, "A") after C2 commits (tok=2, "B").',
      'C1 stalls in GC for 12 s. At t = 10 s the lease expires, and the Lock Service increments nextToken and grants C2 a strictly larger token tok = 2.',
      'C2 writes ("B", tok=2) to Storage. Because 2 > lastToken (0), Storage accepts "B" and atomically advances lastToken := 2.',
      'Safety proved! When C1 wakes at t = 14 s and sends ("A", tok=1), Storage evaluates (1 > 2) = FALSE and rejects the stale RPC—even with unbounded GC pauses or network delays.',
    ],
    witnessDetail:
      'TLC Verdict: 0 errors · Storage invariant (tok > lastToken) holds across all pause/reorder interleavings',
  },
  'raft-lease-skew': {
    id: 'raft-lease-skew',
    shortLabel: '3. Raft Lease vs. Clock Skew',
    title: 'Raft Leader Read Lease vs. Bounded Clock Uncertainty (epsilon)',
    badgeText: 'Consensus · Stale Linearizable Read',
    predictionQuestion:
      'Leader L1 grants itself a 500 ms read lease (local clock) while Followers have a 550 ms election timeout. If L1 clock runs slow (-epsilon) and Follower F2 runs fast (+epsilon) with 2*epsilon = 80 ms, can L1 serve a stale read?',
    options: [
      { id: 'a', label: 'No: 500 ms < 550 ms guarantees zero overlap under any clock skew' },
      { id: 'b', label: 'Yes: effective skew 80 ms exceeds the 50 ms safety margin -> Split-Brain Read' },
      { id: 'c', label: 'No: Raft followers wait for L1 lease expiry RPC before voting' },
    ],
    correctOption: 'b',
    verdictTone: 'danger',
    verdictLabel: 'LINEARIZABILITY VIOLATED: Old Leader Serves X=1 After X=9 Commits',
    specLines: [
      'Config: lease = 500ms, electionTimeout = 550ms, margin = 50ms',
      'Skew: L1 clock -40ms slow, F2 clock +40ms fast (2*eps = 80ms)',
      'Real t=510ms: F2 local elapsed = 550ms -> elects L2, commits X=9',
      'Real t=510ms: L1 local elapsed = 470ms < 500ms -> serves stale X=1!',
    ],
    stepSummaries: [
      'Leader L1 received heartbeat acks at real t = 0 ms and starts a 500 ms local Read Lease. Followers use a 550 ms election timeout. Predict whether L1 can overlap with a new leader L2.',
      'Skewed clocks diverge: Follower F2 clock runs +40 ms fast while Leader L1 clock runs -40 ms slow (combined skew 2*epsilon = 80 ms > 50 ms margin).',
      'At real t = 510 ms, F2 local timer hits 550 ms, triggers an election, wins a majority quorum, becomes Leader L2, and commits X = 9 to the Raft log.',
      'Stale read bug! At the exact same real t = 510 ms, L1 local clock only reads 470 ms (< 500 ms). L1 believes its lease is active and returns stale X = 1 without contacting a quorum!',
    ],
    witnessDetail:
      'Bound Violated: lease*(1+rho) < elec/(1+rho) - RTT_max fails when 2*epsilon (80ms) > safety margin (50ms)',
  },
  'iam-smt-diff': {
    id: 'iam-smt-diff',
    shortLabel: '4. IAM Policy SMT Diff',
    title: 'AWS Zelkova-Style Satisfiability Modulo Theories (SMT) Policy Diff',
    badgeText: 'Z3 Query · P_new(req) AND NOT P_ref(req)',
    predictionQuestion:
      'A team refactors an Amazon Simple Storage Service (S3) Identity and Access Management (IAM) policy into P_new, widening CIDR 10.0.0.0/16 to 10.0.0.0/8 and swapping a Deny resource condition. What does checking SAT(P_new AND NOT P_ref) produce?',
    options: [
      { id: 'a', label: 'UNSAT (proves P_new is strictly no more permissive than P_ref)' },
      { id: 'b', label: 'SAT with concrete witness request (IP=10.99.4.12, Resource=prod-keys/k1)' },
      { id: 'c', label: 'Syntax error because Z3 cannot encode IP subnet bitmasks' },
    ],
    correctOption: 'b',
    verdictTone: 'warn',
    verdictLabel: 'SAT COUNTEREXAMPLE: Privilege Escalation Witness Found by Z3',
    specLines: [
      'P_ref: Allow(s3:GetObject, prod-*) IF ip in 10.0.0.0/16 AND !Deny(prod-keys/*)',
      'P_new: Allow(s3:GetObject, prod-*) IF ip in 10.0.0.0/8  AND !Deny(prod-logs/*)',
      'Query: EXISTS req: P_new(req) AND NOT P_ref(req)',
      'Z3 Theories: QF_BV(32) for CIDR bitmask + String/Regex DFA for ARN',
    ],
    stepSummaries: [
      'Inspect reference policy P_ref and refactored policy P_new. Rather than running unit tests on sample requests, we encode both policies in Z3 BitVectors + Strings. Predict the SMT verdict.',
      'Zelkova compiles Resource Amazon Resource Name (ARN) wildcards into String/Automaton constraints and Classless Inter-Domain Routing (CIDR) IP blocks into 32-bit BitVec prefix masks.',
      'Z3 searches for a single request tuple (principal, action, resource, srcIP) that evaluates to ALLOW in P_new while evaluating to DENY in P_ref.',
      'Counterexample found (SAT)! Z3 emits srcIP = 10.99.4.12 (matches /8 but not /16) and resource = "arn:aws:s3:::prod-keys/k1" (no longer matched by the altered Deny statement).',
    ],
    witnessDetail:
      'Z3 SAT Model: { action: "s3:GetObject", resource: "prod-keys/k1", srcIP: 10.99.4.12 (0x0A63040C) }',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Inject Fault / Skew',
  '3. Concurrent Transition',
  '4. Verdict & Proof',
] as const;

export function FormalProductionCaseLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('lock-no-fence');
  const [step, setStep] = useState<number>(0); // Step-0 POE initialization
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
        '.fpc-anim',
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
      title="Interactive Lab: Distributed Locks, Raft Leases & IAM SMT Verification"
      badge="Production Cases · POE"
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
        {/* Case Preset Selector */}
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

        {/* Step Navigation Pills */}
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

        {/* 2-Column Stage: Left SVG + Right Formal Spec */}
        <div className="lab-grid-2">
          {/* Left: Bespoke Scenario SVG */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.75rem', color: 'var(--text)' }}>
                {preset.title}
              </strong>
            </div>

            {(presetId === 'lock-no-fence' || presetId === 'lock-fenced') && (
              <svg
                viewBox="0 0 430 238"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Timeline of Client 1 GC pause, Lock Service expiry, Client 2 write, and Storage response with or without fencing tokens"
              >
                <defs>
                  <marker id="fpc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="fpc-err" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                  </marker>
                  <marker id="fpc-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                  </marker>
                </defs>

                <rect x="6" y="6" width="418" height="226" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Lane labels */}
                {[
                  { y: 42, lbl: 'Client C1' },
                  { y: 98, lbl: 'Lock Svc' },
                  { y: 154, lbl: 'Client C2' },
                  { y: 204, lbl: 'Storage' },
                ].map((lane) => (
                  <g key={lane.lbl}>
                    <line x1="84" y1={lane.y} x2="410" y2={lane.y} stroke="var(--border-strong)" strokeWidth="1" />
                    <rect x="14" y={lane.y - 12} width="64" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
                    <text x="46" y={lane.y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {lane.lbl}
                    </text>
                  </g>
                ))}

                {/* Step 0: C1 acquires lease */}
                <rect x="90" y="26" width="70" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" className="fpc-anim" />
                <text x="125" y="44" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {presetId === 'lock-fenced' ? 'Acq tok=1' : 'Acq TTL=10'}
                </text>

                {/* Step 1: GC Pause + Lease Expiry */}
                {showStep1 && (
                  <g className="fpc-anim">
                    <rect x="166" y="26" width="144" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="3 2" />
                    <text x="238" y="44" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      GC PAUSE (12s frozen!)
                    </text>

                    <rect x="200" y="83" width="100" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
                    <text x="250" y="101" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                      {presetId === 'lock-fenced' ? 'Exp -> tok=2' : 't=10s Expired'}
                    </text>
                  </g>
                )}

                {/* Step 2: C2 acquires & commits Write("B") */}
                {showStep2 && (
                  <g className="fpc-anim">
                    <rect x="220" y="139" width="102" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                    <text x="271" y="157" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      {presetId === 'lock-fenced' ? 'W("B", tok=2)' : 'Write("B")'}
                    </text>
                    <line x1="271" y1="167" x2="271" y2="188" stroke="var(--ok)" strokeWidth="1.6" markerEnd="url(#fpc-ok)" />
                    <rect x="218" y="191" width="106" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
                    <text x="271" y="208" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {presetId === 'lock-fenced' ? 'val="B", last=2' : 'val="B" (ok)'}
                    </text>
                  </g>
                )}

                {/* Step 3: C1 wakes and sends stale write */}
                {showVerdict && (
                  <g className="fpc-anim">
                    <rect x="316" y="26" width="94" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x="363" y="44" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      {presetId === 'lock-fenced' ? 'W("A", tok=1)' : 'Stale W("A")'}
                    </text>
                    <line
                      x1="363"
                      y1="54"
                      x2="363"
                      y2="186"
                      stroke={presetId === 'lock-fenced' ? 'var(--ok)' : 'var(--danger)'}
                      strokeWidth="1.8"
                      strokeDasharray="4 2"
                      markerEnd={presetId === 'lock-fenced' ? 'url(#fpc-ok)' : 'url(#fpc-err)'}
                    />
                    <rect
                      x="326"
                      y="191"
                      width="92"
                      height="26"
                      rx="5"
                      fill={presetId === 'lock-fenced' ? 'var(--ok-soft)' : 'var(--danger-soft)'}
                      stroke={presetId === 'lock-fenced' ? 'var(--ok)' : 'var(--danger)'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="372"
                      y="208"
                      textAnchor="middle"
                      fontSize="8.1"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={presetId === 'lock-fenced' ? 'var(--ok)' : 'var(--danger)'}
                    >
                      {presetId === 'lock-fenced' ? 'REJECT 1<=2' : 'OVERWRITE "A"'}
                    </text>
                  </g>
                )}
              </svg>
            )}

            {presetId === 'raft-lease-skew' && (
              <svg
                viewBox="0 0 430 238"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Raft Leader Read Lease timeline showing slow leader clock overlapping with fast follower election timeout"
              >
                <rect x="6" y="6" width="418" height="226" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                <text x="18" y="26" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Real Wall-Clock Axis (ms): 0 ------------ 250 ------------ 510ms
                </text>

                {/* L1 Timeline */}
                <text x="18" y="54" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  Leader L1 (Clock -40ms slow)
                </text>
                <rect x="18" y="64" width="286" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" className="fpc-anim" />
                <text x="161" y="84" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Local Lease Window [0 .. 500ms]
                </text>

                {showStep1 && (
                  <g className="fpc-anim">
                    <rect x="312" y="64" width="100" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
                    <text x="362" y="79" textAnchor="middle" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      L1 reads 470ms
                    </text>
                    <text x="362" y="91" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
                      Still thinks valid!
                    </text>
                  </g>
                )}

                {/* Follower F2 Timeline */}
                <text x="18" y="124" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  Follower F2 (Clock +40ms fast)
                </text>
                <rect x="18" y="134" width="236" height="32" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" className="fpc-anim" />
                <text x="136" y="154" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  Wait Election Timeout (550ms)
                </text>

                {showStep2 && (
                  <g className="fpc-anim">
                    <rect x="262" y="134" width="150" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
                    <text x="337" y="149" textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      L2 Elected @ t=510ms
                    </text>
                    <text x="337" y="161" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                      Commits X = 9
                    </text>
                  </g>
                )}

                {/* Overlap Danger Band */}
                {showVerdict && (
                  <g className="fpc-anim">
                    <rect x="18" y="182" width="394" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                    <text x="215" y="199" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                      DUAL-LEADER READ OVERLAP AT REAL t = 510 ms!
                    </text>
                    <text x="215" y="213" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
                      L1 serves stale X = 1 locally while L2 has committed X = 9 (80ms skew &gt; 50ms margin)
                    </text>
                  </g>
                )}
              </svg>
            )}

            {presetId === 'iam-smt-diff' && (
              <svg
                viewBox="0 0 430 238"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="Zelkova SMT solver encoding P_new AND NOT P_ref over BitVec32 CIDR masks and ARN string automata"
              >
                <defs>
                  <marker id="iam-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>
                <rect x="6" y="6" width="418" height="226" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />

                {/* Left: Policy inputs */}
                <rect x="16" y="20" width="184" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" className="fpc-anim" />
                <text x="108" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  P_ref (Baseline)
                </text>
                <text x="108" y="54" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
                  10.0.0.0/16 &amp; !prod-keys/*
                </text>
                <text x="108" y="68" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
                  Encoded to QF_BV + Str
                </text>

                <rect x="230" y="20" width="184" height="58" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" className="fpc-anim" />
                <text x="322" y="38" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  P_new (Refactored)
                </text>
                <text x="322" y="54" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
                  10.0.0.0/8 &amp; !prod-logs/*
                </text>
                <text x="322" y="68" textAnchor="middle" fontSize="8" fill="var(--text-muted)">
                  Widened IP + shifted Deny
                </text>

                {/* Step 1+: Z3 Solver Gate */}
                {showStep1 && (
                  <g className="fpc-anim">
                    <line x1="108" y1="78" x2="184" y2="104" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#iam-arr)" />
                    <line x1="322" y1="78" x2="246" y2="104" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#iam-arr)" />
                    <rect x="78" y="106" width="274" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
                    <text x="215" y="125" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      Z3 Query: P_new(req) AND NOT P_ref(req)
                    </text>
                    <text x="215" y="141" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">
                      {showStep2 ? 'Searching 2^32 IPs x unbounded ARN strings...' : 'BitVec(32) mask + DFA regex solver ready'}
                    </text>
                  </g>
                )}

                {/* Step 3: SAT Witness */}
                {showVerdict && (
                  <g className="fpc-anim">
                    <line x1="215" y1="150" x2="215" y2="170" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#iam-arr)" />
                    <rect x="20" y="174" width="390" height="46" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
                    <text x="215" y="193" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                      SAT WITNESS: Escalation Request Discovered!
                    </text>
                    <text x="215" y="209" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
                      srcIP = 10.99.4.12 · resource = prod-keys/k1 -&gt; P_new=ALLOW, P_ref=DENY
                    </text>
                  </g>
                )}
              </svg>
            )}
          </div>

          {/* Right: Formal Model & Step Trace Panel */}
          <div className="panel-box" style={{ padding: '0.65rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="panel-box-title" style={{ margin: 0 }}>
                Formal Model &amp; Invariant Trace
              </span>
              <span className="status-pill status-pill--pilot">{preset.badgeText}</span>
            </div>

            <div
              className="mono"
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '0.5rem 0.65rem',
                fontSize: '0.76rem',
                lineHeight: 1.55,
                color: 'var(--text)',
              }}
            >
              {preset.specLines.map((line, i) => (
                <div key={line} style={{ opacity: i <= step || step === 3 ? 1 : 0.52 }}>
                  {line}
                </div>
              ))}
            </div>

            <div className="state-step-summary" style={{ margin: 0, fontSize: '0.8rem' }}>
              <strong>Step {step + 1}:</strong> {preset.stepSummaries[step]}
            </div>

            {showVerdict && (
              <div className={`lab-banner ${bannerClass} fpc-anim`} style={{ margin: 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  {preset.verdictTone === 'ok' ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertTriangle
                      size={16}
                      style={{
                        color: preset.verdictTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    />
                  )}
                  <div style={{ fontSize: '0.79rem' }}>
                    <div style={{ fontWeight: 700 }}>{preset.verdictLabel}</div>
                    <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                      {preset.witnessDetail}
                    </div>
                    {prediction !== null && (
                      <div style={{ marginTop: '0.28rem', fontWeight: 600 }}>
                        {predictionMatched
                          ? 'Your prediction matched the formal trace.'
                          : `Your prediction (${prediction.toUpperCase()}) differed — actual outcome: ${correctLabel}.`}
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
