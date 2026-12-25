import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'memcmp-early-exit'
  | 'aes-ttable-cache'
  | 'kyberslash-div'
  | 'ct-mask-baseline';

type PredictionChoice =
  | 'early-exit-leak'
  | 'cache-line-leak'
  | 'div-latency-leak'
  | 'constant-time-pass';

interface LeakPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  mechanismTag: string;
  codeSnippet: string;
  classALabel: string;
  classBLabel: string;
  vulnMeanA: number;
  vulnStdA: number;
  vulnMeanB: number;
  vulnStdB: number;
  fixedMeanA: number;
  fixedStdA: number;
  fixedMeanB: number;
  fixedStdB: number;
  fixLabel: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const DUDECT_THRESHOLD = 4.5;

const PRESETS: Record<PresetId, LeakPreset> = {
  'memcmp-early-exit': {
    id: 'memcmp-early-exit',
    shortLabel: '1. Leaky memcmp',
    title: 'Early-Exit Byte Comparison vs. Constant-Time XOR Accumulator',
    mechanismTag: 'HMAC Tag Verification · Branch Timing Side Channel',
    codeSnippet: 'for (i = 0; i < 32; i++) if (a[i] != b[i]) return 1;',
    classALabel: 'Class A: Mismatch at byte 0',
    classBLabel: 'Class B: Correct prefix (matched bytes)',
    vulnMeanA: 18.4,
    vulnStdA: 2.1,
    vulnMeanB: 79.6,
    vulnStdB: 3.4,
    fixedMeanA: 112.2,
    fixedStdA: 2.8,
    fixedMeanB: 112.25,
    fixedStdB: 2.8,
    fixLabel: 'CRYPTO_memcmp (XOR-OR + barrier)',
    truth: 'early-exit-leak',
    stepSummaries: [
      'A TLS/API verifier checks a 32-byte HMAC tag using standard memcmp(). Class A mismatches at byte 0; Class B matches a prefix before mismatching. Predict the timing & dudect outcome.',
      'Observe the microarchitectural trace: early-exit returns immediately on byte 0 (~18 cycles) for Class A, whereas Class B loops through every matching prefix byte—allowing byte-by-byte tag recovery.',
      'Welch t-test measures the separation between Class A and Class B cycle distributions. Toggle the constant-time XOR-OR fix to watch |t| drop well below the 4.5 leakage threshold.',
      'Early-Exit Leak Confirmed: Constant-time CRYPTO_memcmp accumulates diff |= a[i] ^ b[i] across all 32 bytes with an asm/volatile barrier so |t| stays under 4.5.',
    ],
  },
  'aes-ttable-cache': {
    id: 'aes-ttable-cache',
    shortLabel: '2. AES T-Table Cache',
    title: 'Secret-Indexed AES T-Table L1D Lookup under Flush+Reload',
    mechanismTag: 'Te0[p_i ^ k_i] · 64 B Cache-Line Timing Side Channel',
    codeSnippet: 's = Te0[p0 ^ k0] ^ Te1[p1 ^ k1] ^ ...; // 1 KB table = 16 lines',
    classALabel: 'Class A: Probe line L6 HIT (line touched)',
    classBLabel: 'Class B: Probe line L6 MISS (evicted to DRAM)',
    vulnMeanA: 42.5,
    vulnStdA: 4.8,
    vulnMeanB: 264.0,
    vulnStdB: 18.5,
    fixedMeanA: 64.1,
    fixedStdA: 2.2,
    fixedMeanB: 64.14,
    fixedStdB: 2.2,
    fixLabel: 'AES-NI (aesenc) / Bitsliced AES',
    truth: 'cache-line-leak',
    stepSummaries: [
      'Software AES indexes a 1,024-byte T-table spanning 16 L1D cache lines (64 B each). An attacker flushes line 6 via clflush, lets the victim encrypt, and reloads. Predict what rdtsc reveals.',
      'Observe the L1D cache grid: when (p_i ^ k_i) >> 4 == 6, victim access pulls line 6 back into cache (~42 cycle reload vs ~264 cycle DRAM miss), leaking the upper 4 key-byte bits directly.',
      'Flush+Reload yields massive bimodal separation in dudect (|t| >> 4.5). Switching to hardware AES-NI (aesenc) or bitsliced logic eliminates secret-indexed memory loads completely.',
      'Cache-Line Leak Confirmed: Never index lookup tables or S-boxes with secret data—use AES-NI / ARMv8 crypto extensions or bitsliced constant-time registers.',
    ],
  },
  'kyberslash-div': {
    id: 'kyberslash-div',
    shortLabel: '3. Secret DIV / Branch',
    title: 'Variable-Latency Hardware DIV (KyberSlash) & Unmasked Arithmetic',
    mechanismTag: 'FIPS 203 ML-KEM / RSA · Non-Constant-Time ALU Latency',
    codeSnippet: 'msg_bit = (((t << 1) + 1665) / 3329) & 1; // hardware DIV',
    classALabel: 'Class A: Small dividend / zero-prefix operand',
    classBLabel: 'Class B: Full-width dividend (extra divider steps)',
    vulnMeanA: 14.2,
    vulnStdA: 1.4,
    vulnMeanB: 27.9,
    vulnStdB: 1.9,
    fixedMeanA: 11.4,
    fixedStdA: 0.9,
    fixedMeanB: 11.42,
    fixedStdB: 0.9,
    fixLabel: 'Barrett Multiply-Shift (* 80636 >> 28)',
    truth: 'div-latency-leak',
    stepSummaries: [
      'ML-KEM decapsulation computes (((t << 1) + 1665) / 3329) on secret polynomial coefficient t. Many CPUs execute integer DIV with data-dependent early-out cycles. Predict the dudect result.',
      'Even with zero if-statements and zero cache lookups, hardware division takes fewer cycles on small operands than large ones—leaking secret noise/key bits via execution time.',
      'Across 10,000+ samples, dudect flags |t| > 4.5. Replacing / 3329 with fixed-cycle Barrett multiply-shift (* 80636 >> 28) collapses Class A and Class B into a single constant cycle distribution.',
      'Variable-Latency ALU Leak Confirmed: Constant-time code must avoid hardware DIV/IDIV on secret operands and verify emitted assembly.',
    ],
  },
  'ct-mask-baseline': {
    id: 'ct-mask-baseline',
    shortLabel: '4. Constant-Time Fix',
    title: 'Auditing Verified Constant-Time Mask + Compiler Barrier Code',
    mechanismTag: 'CRYPTO_memcmp / subtle::ConstantTimeEq · Compiler Barrier',
    codeSnippet: 'diff |= a[i] ^ b[i]; mask = ct_barrier_u32(diff); return mask;',
    classALabel: 'Class A: Fixed zero-key / mismatch byte 0',
    classBLabel: 'Class B: Random secret / full-prefix match',
    vulnMeanA: 112.2,
    vulnStdA: 2.8,
    vulnMeanB: 112.23,
    vulnStdB: 2.8,
    fixedMeanA: 112.2,
    fixedStdA: 2.8,
    fixedMeanB: 112.23,
    fixedStdB: 2.8,
    fixLabel: 'Already Constant-Time (asm volatile barrier)',
    truth: 'constant-time-pass',
    stepSummaries: [
      'This implementation uses fixed-trip XOR accumulation, branchless bitwise masks, and an inline asm barrier preventing LLVM cmov/PHI folding. Predict what dudect observes over 20,000 traces.',
      'Observe the execution trace: both Class A and Class B execute the exact same instruction stream, identical L1D cache lines, and fixed-cycle ALU operations.',
      'Class A and Class B cycle distributions overlap completely. Welch |t| stays safely below 4.5 across increasing sample counts—passing the empirical constant-time check.',
      'Constant-Time Pass Confirmed: Zero secret-dependent branches, memory indices, or variable-latency instructions, protected against compiler optimization regressions.',
    ],
  },
};

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'early-exit-leak': 'Early-exit branch leaks prefix length (|t| > 4.5)',
  'cache-line-leak': 'Flush+Reload detects L1D line hit vs miss (|t| > 4.5)',
  'div-latency-leak': 'Hardware DIV operand latency leaks secret (|t| > 4.5)',
  'constant-time-pass': 'Distributions overlap cleanly (|t| < 4.5 pass)',
};

const STEP_TITLES = [
  'Step 0 · Predict',
  'Step 1 · Microarchitectural Trace',
  'Step 2 · dudect Welch t-Test',
  'Step 3 · Synthesis Verdict',
];

export function ConstantTimeLeakLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('memcmp-early-exit');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [matchedPrefixBytes, setMatchedPrefixBytes] = useState<number>(16);
  const [targetCacheLine, setTargetCacheLine] = useState<number>(6);
  const [applyCtFix, setApplyCtFix] = useState<boolean>(false);
  const [sampleSize, setSampleSize] = useState<number>(10000);
  const rootRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const isAlreadyCt = presetId === 'ct-mask-baseline';
  const effectiveCtActive = isAlreadyCt || applyCtFix;

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      gsap.fromTo(
        rootRef.current.querySelectorAll('.ct-lab-anim'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    {
      scope: rootRef,
      dependencies: [presetId, step, matchedPrefixBytes, targetCacheLine, applyCtFix, sampleSize, reducedMotion],
    }
  );

  const stats = useMemo(() => {
    let meanA = effectiveCtActive ? preset.fixedMeanA : preset.vulnMeanA;
    const stdA = effectiveCtActive ? preset.fixedStdA : preset.vulnStdA;
    let meanB = effectiveCtActive ? preset.fixedMeanB : preset.vulnMeanB;
    const stdB = effectiveCtActive ? preset.fixedStdB : preset.vulnStdB;

    if (presetId === 'memcmp-early-exit' && !effectiveCtActive) {
      // Scale Class B cycle count with how many prefix bytes match before divergence
      meanB = 18.4 + matchedPrefixBytes * 3.82;
    }

    // Welch's t-statistic: (meanA - meanB) / sqrt(varA/N + varB/N)
    const se = Math.sqrt((stdA * stdA) / sampleSize + (stdB * stdB) / sampleSize);
    const tRaw = se > 0 ? (meanB - meanA) / se : 0;
    const absT = Math.abs(tRaw);
    const leaked = absT > DUDECT_THRESHOLD;

    return {
      meanA,
      stdA,
      meanB,
      stdB,
      absT,
      leaked,
    };
  }, [preset, presetId, effectiveCtActive, matchedPrefixBytes, sampleSize]);

  const effectiveTruth: PredictionChoice = effectiveCtActive ? 'constant-time-pass' : preset.truth;

  const handleSelectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setApplyCtFix(false);
    setMatchedPrefixBytes(16);
  };

  const handleReset = () => {
    setStep(0);
    setPrediction(null);
    setApplyCtFix(false);
    setMatchedPrefixBytes(16);
    setTargetCacheLine(6);
    setSampleSize(10000);
  };

  const predictionMatched = prediction === preset.truth;
  const bannerClass =
    step < 3
      ? 'lab-banner--info'
      : stats.leaked
      ? 'lab-banner--danger'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="Constant-Time Side-Channel & dudect Welch t-Test Lab"
      badge="Step-0 POE · Cache / Branch / Compiler Barrier"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">{step + 1} / 4</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="step-btn" onClick={handleReset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Preset Selector */}
        <div className="lab-preset-row" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${presetId === id ? 'active' : ''}`}
                onClick={() => handleSelectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          {step >= 2 && !isAlreadyCt && (
            <button
              type="button"
              className={`step-btn ${applyCtFix ? 'active' : ''}`}
              onClick={() => setApplyCtFix((v) => !v)}
            >
              {applyCtFix ? '✓ Constant-Time Fix Active' : `Apply Fix: ${preset.fixLabel}`}
            </button>
          )}
        </div>

        {/* Scenario Header */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.85rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{preset.title}</div>
            <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {preset.mechanismTag}
            </div>
          </div>
          <span className="status-pill status-pill--pilot">{STEP_TITLES[step]}</span>
        </div>

        {/* Step 0: Predict */}
        {step === 0 && (
          <div className="ct-lab-anim panel-box" style={{ borderColor: 'var(--accent-border)' }}>
            <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
              <HelpCircle size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
              Predict Before Advancing (POE Hypothesis)
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.55rem' }}>
              {preset.stepSummaries[0]}
            </p>
            <div className="panel-box" style={{ padding: '0.5rem 0.75rem', marginBottom: '0.65rem' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Kernel Under Test
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text)' }}>
                {preset.codeSnippet}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`step-btn ${prediction === choice ? 'active' : ''}`}
                  onClick={() => setPrediction(choice)}
                >
                  {PREDICTION_LABELS[choice]}
                </button>
              ))}
            </div>
            {prediction && (
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--accent)', marginTop: '0.5rem' }}>
                Locked prediction: “{PREDICTION_LABELS[prediction]}”. Click Next to inspect the execution trace.
              </div>
            )}
          </div>
        )}

        {/* Step 1: Microarchitectural Trace */}
        {step >= 1 && (
          <div className="ct-lab-anim lab-grid-2" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ borderColor: stats.leaked ? 'var(--warn-border)' : 'var(--ok-border)' }}>
              <div className="panel-box-title" style={{ color: stats.leaked ? 'var(--warn)' : 'var(--ok)' }}>
                <Cpu size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
                Microarchitectural Execution Trace
              </div>

              {presetId === 'memcmp-early-exit' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                      Class B Matched Prefix:
                    </span>
                    {[2, 8, 16, 31].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`step-btn ${matchedPrefixBytes === n ? 'active' : ''}`}
                        onClick={() => setMatchedPrefixBytes(n)}
                      >
                        {n} B
                      </button>
                    ))}
                  </div>
                  <div className="mono" style={{ fontSize: '0.76rem' }}>
                    Class A exits at byte <strong>0</strong> ({stats.meanA.toFixed(1)} cyc) · Class B checks{' '}
                    <strong>{effectiveCtActive ? 32 : matchedPrefixBytes}</strong> bytes ({stats.meanB.toFixed(1)} cyc)
                  </div>
                  <div className="metric-track" style={{ height: 10 }}>
                    <div
                      className="metric-fill"
                      style={{
                        width: `${Math.min(100, ((effectiveCtActive ? 32 : matchedPrefixBytes) / 32) * 100)}%`,
                        background: effectiveCtActive ? 'var(--ok)' : 'var(--danger)',
                      }}
                    />
                  </div>
                </div>
              )}

              {presetId === 'aes-ttable-cache' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                      Victim (p₀ ⊕ k₀) &gt;&gt; 4 line:
                    </span>
                    {[2, 6, 11, 14].map((ln) => (
                      <button
                        key={ln}
                        type="button"
                        className={`step-btn ${targetCacheLine === ln ? 'active' : ''}`}
                        onClick={() => setTargetCacheLine(ln)}
                      >
                        L{ln}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                      gap: '0.25rem',
                    }}
                  >
                    {Array.from({ length: 16 }, (_, idx) => {
                      const isHit = !effectiveCtActive && idx === targetCacheLine;
                      return (
                        <div
                          key={idx}
                          className="mono"
                          style={{
                            fontSize: '0.68rem',
                            textAlign: 'center',
                            padding: '0.22rem 0.1rem',
                            borderRadius: 4,
                            border: '1px solid',
                            borderColor: isHit ? 'var(--danger)' : 'var(--border-strong)',
                            background: isHit ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                            color: isHit ? 'var(--danger)' : 'var(--text-muted)',
                            fontWeight: isHit ? 700 : 500,
                          }}
                        >
                          L{idx}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                    {effectiveCtActive
                      ? 'AES-NI executes in fixed-latency XMM registers — zero L1D T-table cache lines touched.'
                      : `clflush + reload on L${targetCacheLine}: Hit (${stats.meanA.toFixed(0)} cyc) vs Miss (${stats.meanB.toFixed(0)} cyc) leaks upper 4 key bits.`}
                  </div>
                </div>
              )}

              {(presetId === 'kyberslash-div' || presetId === 'ct-mask-baseline') && (
                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div>
                    <strong>Instruction Profile:</strong>{' '}
                    {effectiveCtActive
                      ? 'Fixed-cycle XOR / MUL / SHR + asm volatile barrier'
                      : 'Hardware DIV latency varies by dividend bit-width'}
                  </div>
                  <div className="mono">
                    {preset.classALabel}: <strong>{stats.meanA.toFixed(1)} cyc</strong> · {preset.classBLabel}:{' '}
                    <strong>{stats.meanB.toFixed(1)} cyc</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="panel-box" style={{ borderColor: 'var(--border-strong)' }}>
              <div className="panel-box-title">Active Implementation &amp; Side-Channel Rule</div>
              <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                <div className="mono" style={{ color: effectiveCtActive ? 'var(--ok)' : 'var(--danger)', fontWeight: 600 }}>
                  Mode: {effectiveCtActive ? preset.fixLabel : 'Vulnerable Implementation'}
                </div>
                <div>
                  <strong>Rule Check:</strong>{' '}
                  {effectiveCtActive
                    ? '0 secret branches, 0 secret table indices, 0 variable-latency DIV ops.'
                    : 'Secret input alters control flow, L1D cache footprint, or ALU cycle count.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: dudect Welch t-Test */}
        {step >= 2 && (
          <div className="ct-lab-anim panel-box" style={{ borderColor: stats.leaked ? 'var(--danger-border)' : 'var(--ok-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <div className="panel-box-title" style={{ color: stats.leaked ? 'var(--danger)' : 'var(--ok)', marginBottom: 0 }}>
                <Activity size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
                dudect Fixed-vs-Random Welch t-Test (Threshold |t| &gt; {DUDECT_THRESHOLD})
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                {[1000, 10000, 100000].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`step-btn ${sampleSize === n ? 'active' : ''}`}
                    onClick={() => setSampleSize(n)}
                  >
                    N = {n.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.6rem', fontSize: '0.78rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="mono">
                  Class A: <strong>{stats.meanA.toFixed(2)} ± {stats.stdA.toFixed(1)}</strong> cyc
                </div>
                <div className="mono" style={{ marginTop: '0.2rem' }}>
                  Class B: <strong>{stats.meanB.toFixed(2)} ± {stats.stdB.toFixed(1)}</strong> cyc
                </div>
                <div className="mono" style={{ marginTop: '0.2rem', color: 'var(--text-muted)' }}>
                  Δμ = {Math.abs(stats.meanB - stats.meanA).toFixed(2)} cycles across {sampleSize.toLocaleString()} pairs
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="mono">
                  Welch |t| ={' '}
                  <strong style={{ color: stats.leaked ? 'var(--danger)' : 'var(--ok)', fontSize: '0.92rem' }}>
                    {stats.absT.toFixed(2)}
                  </strong>{' '}
                  vs 4.5 cutoff
                </div>
                <div className="metric-track" style={{ marginTop: '0.45rem', height: 10 }}>
                  <div
                    className="metric-fill"
                    style={{
                      width: `${Math.min(100, (stats.absT / 25) * 100)}%`,
                      background: stats.leaked ? 'var(--danger)' : 'var(--ok)',
                    }}
                  />
                </div>
                <div style={{ marginTop: '0.3rem', fontWeight: 600, color: stats.leaked ? 'var(--danger)' : 'var(--ok)' }}>
                  {stats.leaked
                    ? 'FAIL: |t| > 4.5 rejects constant-time null hypothesis — timing leak proven!'
                    : 'PASS: |t| ≤ 4.5 — no statistically distinguishable timing difference detected.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 / Progress Banner */}
        <div className={`lab-banner ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {step < 3 ? (
              <ShieldCheck size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : stats.leaked ? (
              <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem' }}>
              <strong>{STEP_TITLES[step]}: </strong>
              {preset.stepSummaries[step]}
              {step === 3 && prediction && (
                <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>
                  {applyCtFix && !isAlreadyCt
                    ? `Baseline prediction (“${PREDICTION_LABELS[prediction]}”) ${
                        predictionMatched ? 'matched the vulnerable leak' : 'differed from the vulnerable baseline'
                      }; applying ${preset.fixLabel} reduced |t| to ${stats.absT.toFixed(2)} (${PREDICTION_LABELS[effectiveTruth]}).`
                    : predictionMatched
                    ? `Your Step-0 prediction matched (“${PREDICTION_LABELS[prediction]}”).`
                    : `Your Step-0 prediction was “${PREDICTION_LABELS[prediction]}”; observed outcome is “${PREDICTION_LABELS[effectiveTruth]}”.`}
                </div>
              )}
              {step < 3 && !isAlreadyCt && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 6, color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <AlertTriangle size={12} /> Follow steps 0 → 3 and toggle the constant-time repair in Step 2.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
