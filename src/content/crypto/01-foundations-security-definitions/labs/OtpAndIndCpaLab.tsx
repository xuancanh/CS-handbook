import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type ScenarioId = 'two-time-pad' | 'ind-cpa-ecb' | 'ind-cpa-biased-prg' | 'ind-cpa-ctr';
type PredictionChoice = 'broken' | 'secure';

interface ScenarioMeta {
  id: ScenarioId;
  shortLabel: string;
  title: string;
  hypothesisPrompt: string;
  truth: PredictionChoice;
  truthBadge: string;
  stepNotes: [string, string, string, string];
  explainSummary: string;
}

const SCENARIOS: Record<ScenarioId, ScenarioMeta> = {
  'two-time-pad': {
    id: 'two-time-pad',
    shortLabel: '1. Two-Time Pad XOR',
    title: 'Two-Time Pad Crib Dragging (C1 ^ C2 = P1 ^ P2)',
    hypothesisPrompt:
      'Alice encrypts two 16-byte messages P1 and P2 using the SAME uniform 128-bit pad K. Predict: can Eve recover plaintext without K?',
    truth: 'broken',
    truthBadge: 'Broken — Key Cancels Completely (C1 ^ C2 = P1 ^ P2)',
    stepNotes: [
      'Step 0 (Predict): Inspect ciphertexts C1 and C2 in hex. Even though K is truly uniform, reusing K breaks Shannon Perfect Secrecy. Lock in your prediction first.',
      'Step 1 (Observe XOR): XORing C1 ^ C2 cancels K completely because K ^ K = 0. The resulting 16 bytes equal P1 ^ P2 directly.',
      'Step 2 (Crib Drag): Slide a guessed English/protocol word ("the ", "user", "alic") across P1 ^ P2. At the true offset, XORing the crib reveals legible ASCII in the other stream!',
      'Step 3 (Explain): Plaintext redundancy turns C1 ^ C2 = P1 ^ P2 into a solvable puzzle. Once "the " aligns at offset 5 -> "alic", Eve expands both messages byte by byte.',
    ],
    explainSummary:
      'C1 ^ C2 = (P1 ^ K) ^ (P2 ^ K) = P1 ^ P2. An OTP key must never encrypt more than one message.',
  },
  'ind-cpa-ecb': {
    id: 'ind-cpa-ecb',
    shortLabel: '2. IND-CPA: Deterministic (ECB)',
    title: 'IND-CPA Distinguisher vs. Deterministic Block Cipher (ECB)',
    hypothesisPrompt:
      'Challenger encrypts blocks deterministically with Enc_k(m) = PRP_k(m) and no IV/nonce. Predict: is this IND-CPA secure?',
    truth: 'broken',
    truthBadge: 'Broken — Adv_IND-CPA = 1.0 (Leaks Message Equality)',
    stepNotes: [
      'Step 0 (Predict): In IND-CPA, Adversary A has an encryption oracle before picking challenge pair (m0, m1). Predict whether deterministic Enc_k(m) survives.',
      'Step 1 (Oracle Query): A queries Enc_k(m0 = "PAY $100") during Phase 1 and records the exact 16-byte ciphertext c_ref.',
      'Step 2 (Challenge c*): A submits (m0 = "PAY $100", m1 = "PAY $900"). Challenger flips hidden coin b and returns c* = Enc_k(m_b). Compare c* with c_ref!',
      'Step 3 (Explain): Because Enc_k is stateless and deterministic, c* == c_ref iff b = 0. Advantage = |Pr[b\'=b] - 1/2| = 0.5 (100% win rate).',
    ],
    explainSummary:
      'Any deterministic stateless cipher fails IND-CPA immediately: identical plaintexts map to identical ciphertexts.',
  },
  'ind-cpa-biased-prg': {
    id: 'ind-cpa-biased-prg',
    shortLabel: '3. IND-CPA: Biased PRG',
    title: 'IND-CPA Distinguisher vs. 1-Bit Biased PRG Stream Cipher',
    hypothesisPrompt:
      'A defective stream cipher XORs plaintext with G(k), where the least-significant bit of G(k) is 0 with probability 0.75 instead of 0.50. Predict IND-CPA security.',
    truth: 'broken',
    truthBadge: 'Broken — Adv = 0.25 per Query (Non-Negligible Bias)',
    stepNotes: [
      'Step 0 (Predict): Only 1 bit of G(k) is biased (75% zero, 25% one); all other 127 bits are uniform. Predict whether this breaks IND-CPA.',
      'Step 1 (Craft Challenge): A chooses m0 = 0x00...00 (LSB = 0) and m1 = 0x00...01 (LSB = 1) to isolate the biased bit position.',
      'Step 2 (Observe Trials): Challenger runs fresh challenges c* = m_b ^ G(k). A simply outputs b\' = LSB(c*). Run 64 trials to watch empirical accuracy!',
      'Step 3 (Explain): When b = 0, LSB(c*) = LSB(G(k)) = 0 with probability 0.75. When b = 1, LSB(c*) = 1 ^ LSB(G(k)) = 1 with probability 0.75. Distinguishing advantage is 0.25 (non-negligible).',
    ],
    explainSummary:
      'IND-CPA requires EVERY polynomial-time computable statistic of the keystream to be within negl(lambda) of uniform.',
  },
  'ind-cpa-ctr': {
    id: 'ind-cpa-ctr',
    shortLabel: '4. IND-CPA: Fresh-IV CTR',
    title: 'IND-CPA Game vs. Randomized CTR Mode (IV, m ^ PRF_k(IV))',
    hypothesisPrompt:
      'Challenger draws a fresh random 128-bit IV per encryption and outputs (IV, m ^ PRF_k(IV)). Predict: can a PPT adversary beat random guessing?',
    truth: 'secure',
    truthBadge: 'IND-CPA Secure — Adv <= Adv_PRF + q^2 / 2^129',
    stepNotes: [
      'Step 0 (Predict): Even if A queries m0 ten times before the challenge, each call draws a fresh 128-bit IV. Predict whether A beats 50% guessing.',
      'Step 1 (Oracle Queries): A queries Enc_k("PAY $100") twice and receives completely unrelated (IV1, c1) and (IV2, c2).',
      'Step 2 (Challenge c*): A submits ("PAY $100", "PAY $900"). Challenger picks fresh IV* != IV1, IV2 and masks m_b with pseudorandom pad PRF_k(IV*).',
      'Step 3 (Explain): Unless IV* collides with a prior IV (prob <= q / 2^128) or A breaks the PRF, the mask is computationally indistinguishable from a fresh OTP pad. Win rate = 50%.',
    ],
    explainSummary:
      'Fresh random IVs decouple repeated queries; assuming PRF_k is pseudorandom, c* hides b up to negligible advantage.',
  },
};

const STEP_LABELS = [
  '0. Predict',
  '1. Setup / Query',
  '2. Observe Attack',
  '3. Explain Verdict',
] as const;

// Deterministic Two-Time Pad fixture (16 bytes each)
const P1_STR = 'send the key now';
const P2_STR = 'user=alice&pw=42';
const KEY_BYTES = [
  0x4a, 0x91, 0x2c, 0x7f, 0xe3, 0x18, 0x55, 0xa4,
  0x0d, 0x67, 0xb8, 0x39, 0xc2, 0x8e, 0x11, 0xf6,
];

function strToBytes(s: string): number[] {
  return Array.from(s).map((ch) => ch.charCodeAt(0) & 0xff);
}

function toHex(b: number): string {
  return b.toString(16).padStart(2, '0');
}

function toPrintableAscii(b: number): string {
  return b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : '.';
}

const CRIB_OPTIONS = ['the ', 'user', 'alic', 'send'] as const;

// Deterministic pseudo-random helper for repeatable interactive trials
function lcgStep(seed: number): number {
  return (Math.imul(seed, 1664525) + 1013904223) >>> 0;
}

export function OtpAndIndCpaLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenarioId, setScenarioId] = useState<ScenarioId>('two-time-pad');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);

  // Two-time pad crib-dragging controls
  const [crib, setCrib] = useState<string>('the ');
  const [offset, setOffset] = useState<number>(0);

  // IND-CPA oracle simulator state
  const [trialSeed, setTrialSeed] = useState<number>(1337);
  const [hiddenCoin, setHiddenCoin] = useState<0 | 1>(0);
  const [trialStats, setTrialStats] = useState<{ total: number; wins: number }>({
    total: 0,
    wins: 0,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const scenario = SCENARIOS[scenarioId];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.otp-anim-card',
        { opacity: 0.6, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, scenarioId, offset, crib, trialSeed, reducedMotion] }
  );

  const selectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setStep(0);
    setPrediction(null);
    setOffset(0);
    setCrib('the ');
    setTrialStats({ total: 0, wins: 0 });
  };

  const resetAll = () => {
    setStep(0);
    setPrediction(null);
    setOffset(0);
    setCrib('the ');
    setTrialStats({ total: 0, wins: 0 });
  };

  // Precomputed OTP bytes
  const otpData = useMemo(() => {
    const p1 = strToBytes(P1_STR);
    const p2 = strToBytes(P2_STR);
    const c1 = p1.map((b, i) => b ^ KEY_BYTES[i]);
    const c2 = p2.map((b, i) => b ^ KEY_BYTES[i]);
    const xorDiff = c1.map((b, i) => b ^ c2[i]);
    const cribBytes = strToBytes(crib);
    const recoveredSlice = cribBytes.map((cb, idx) => {
      const pos = offset + idx;
      if (pos >= xorDiff.length) return null;
      return xorDiff[pos] ^ cb;
    });
    const allPrintable =
      recoveredSlice.length > 0 &&
      recoveredSlice.every((val) => val !== null && val >= 0x20 && val <= 0x7e);
    return { c1, c2, xorDiff, cribBytes, recoveredSlice, allPrintable };
  }, [crib, offset]);

  // Deterministic IND-CPA simulation view
  const indSimulation = useMemo(() => {
    let s = trialSeed;
    const nextByte = () => {
      s = lcgStep(s);
      return (s >>> 16) & 0xff;
    };
    const hexBlock = (len: number) =>
      Array.from({ length: len }, () => toHex(nextByte())).join('');

    const ecbCipherM0 = '7f9a31c4e802b115';
    const ecbCipherM1 = '2c44d0198ab377e9';
    const ecbChallenge = hiddenCoin === 0 ? ecbCipherM0 : ecbCipherM1;

    const ctrIv1 = hexBlock(4);
    const ctrCt1 = hexBlock(8);
    const ctrIv2 = hexBlock(4);
    const ctrCt2 = hexBlock(8);
    const ctrIvStar = hexBlock(4);
    const ctrCtStar = hexBlock(8);

    // Biased PRG single sample: LSB(G(k)) = 0 with prob 3/4
    s = lcgStep(s);
    const prgLsbZero = ((s >>> 24) & 0x03) !== 0; // 3 of 4 outcomes => 0
    const maskLsb = prgLsbZero ? 0 : 1;
    const challengeLsb = hiddenCoin ^ maskLsb;
    const advGuess = challengeLsb as 0 | 1;

    return {
      ecbCipherM0,
      ecbChallenge,
      ctrIv1,
      ctrCt1,
      ctrIv2,
      ctrCt2,
      ctrIvStar,
      ctrCtStar,
      maskLsb,
      challengeLsb,
      advGuess,
    };
  }, [trialSeed, hiddenCoin]);

  const runChallengeBatch = (count: number) => {
    let s = trialSeed;
    let wins = 0;
    for (let i = 0; i < count; i++) {
      s = lcgStep(s);
      const b: 0 | 1 = ((s >>> 28) & 1) === 0 ? 0 : 1;
      s = lcgStep(s);
      if (scenarioId === 'ind-cpa-ecb') {
        wins += 1; // deterministic c* == c_ref distinguishes b with prob 1
      } else if (scenarioId === 'ind-cpa-biased-prg') {
        const maskLsb = ((s >>> 24) & 0x03) !== 0 ? 0 : 1;
        const guess = b ^ maskLsb;
        if (guess === b) wins += 1;
      } else if (scenarioId === 'ind-cpa-ctr') {
        const guess = ((s >>> 20) & 1) === 0 ? 0 : 1;
        if (guess === b) wins += 1;
      }
    }
    setTrialSeed(s);
    setHiddenCoin(((s >>> 28) & 1) === 0 ? 0 : 1);
    setTrialStats((prev) => ({ total: prev.total + count, wins: prev.wins + wins }));
  };

  const predictionCorrect = prediction !== null && prediction === scenario.truth;
  const verdictBanner =
    step < 3
      ? ''
      : scenario.truth === 'broken'
      ? 'lab-banner--danger'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Two-Time Pad Crib Dragging & IND-CPA Distinguisher"
      badge="POE Simulator"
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
            onClick={resetAll}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets */}
        <div className="step-pills">
          {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${scenarioId === id ? 'active' : ''}`}
              onClick={() => selectScenario(id)}
            >
              {SCENARIOS[id].shortLabel}
            </button>
          ))}
        </div>

        {/* Step Bar + POE Prediction */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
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
            <button
              type="button"
              className={`step-btn ${prediction === 'broken' ? 'active' : ''}`}
              onClick={() => setPrediction('broken')}
            >
              Broken (Non-negligible Adv)
            </button>
            <button
              type="button"
              className={`step-btn ${prediction === 'secure' ? 'active' : ''}`}
              onClick={() => setPrediction('secure')}
            >
              Secure (Negligible Adv)
            </button>
          </div>
        </div>

        {/* Step 0 Hypothesis Banner */}
        <div className="lab-banner">
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            <strong>{scenario.title}:</strong> {scenario.hypothesisPrompt}
          </div>
        </div>

        {/* Mode A: Two-Time Pad Crib Dragging */}
        {scenarioId === 'two-time-pad' ? (
          <div className="panel-box otp-anim-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: '0.77rem', fontWeight: 700, color: 'var(--text)' }}>
                16-Byte Ciphertext Pair (Encrypted with Identical Key K)
              </span>
              {step >= 2 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Crib:</span>
                  {CRIB_OPTIONS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      className={`step-btn ${crib === w ? 'active' : ''}`}
                      onClick={() => setCrib(w)}
                    >
                      &quot;{w}&quot;
                    </button>
                  ))}
                  <button
                    type="button"
                    className="step-btn"
                    disabled={offset <= 0}
                    onClick={() => setOffset((o) => Math.max(0, o - 1))}
                  >
                    &lt;
                  </button>
                  <span className="mono" style={{ fontSize: '0.75rem' }}>offset={offset}</span>
                  <button
                    type="button"
                    className="step-btn"
                    disabled={offset >= 12}
                    onClick={() => setOffset((o) => Math.min(12, o + 1))}
                  >
                    &gt;
                  </button>
                  <button
                    type="button"
                    className="step-btn primary"
                    onClick={() => {
                      setCrib('the ');
                      setOffset(5);
                    }}
                  >
                    Snap to Hit (offset 5)
                  </button>
                </div>
              )}
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="state-trace-table" style={{ fontSize: '0.76rem' }}>
                <thead>
                  <tr>
                    <th>Stream</th>
                    {otpData.c1.map((_, idx) => (
                      <th key={idx} className="mono" style={{ textAlign: 'center', padding: '0.25rem 0.3rem' }}>
                        {idx}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>C1</td>
                    {otpData.c1.map((b, idx) => (
                      <td key={idx} className="mono" style={{ textAlign: 'center', padding: '0.25rem 0.3rem' }}>
                        {toHex(b)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>C2</td>
                    {otpData.c2.map((b, idx) => (
                      <td key={idx} className="mono" style={{ textAlign: 'center', padding: '0.25rem 0.3rem' }}>
                        {toHex(b)}
                      </td>
                    ))}
                  </tr>
                  {step >= 1 && (
                    <tr className="state-trace-row changed">
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>C1^C2</td>
                      {otpData.xorDiff.map((b, idx) => (
                        <td key={idx} className="mono" style={{ textAlign: 'center', padding: '0.25rem 0.3rem' }}>
                          {toHex(b)}
                        </td>
                      ))}
                    </tr>
                  )}
                  {step >= 2 && (
                    <tr>
                      <td className="mono" style={{ fontWeight: 700 }}>Crib</td>
                      {otpData.xorDiff.map((_, idx) => {
                        const rel = idx - offset;
                        const active = rel >= 0 && rel < otpData.cribBytes.length;
                        return (
                          <td
                            key={idx}
                            className="mono"
                            style={{
                              textAlign: 'center',
                              padding: '0.25rem 0.3rem',
                              background: active ? 'var(--accent-soft)' : undefined,
                              fontWeight: active ? 700 : 400,
                            }}
                          >
                            {active ? toPrintableAscii(otpData.cribBytes[rel]) : '·'}
                          </td>
                        );
                      })}
                    </tr>
                  )}
                  {step >= 2 && (
                    <tr className={otpData.allPrintable ? 'state-trace-row changed' : 'state-trace-row fault'}>
                      <td className="mono" style={{ fontWeight: 700 }}>XOR Out</td>
                      {otpData.xorDiff.map((_, idx) => {
                        const rel = idx - offset;
                        const val = rel >= 0 && rel < otpData.recoveredSlice.length ? otpData.recoveredSlice[rel] : null;
                        return (
                          <td
                            key={idx}
                            className="mono"
                            style={{
                              textAlign: 'center',
                              padding: '0.25rem 0.3rem',
                              fontWeight: val !== null ? 700 : 400,
                              color:
                                val === null
                                  ? 'var(--text-faint)'
                                  : val >= 0x20 && val <= 0x7e
                                  ? 'var(--ok)'
                                  : 'var(--danger)',
                            }}
                          >
                            {val === null ? '·' : toPrintableAscii(val)}
                          </td>
                        );
                      })}
                    </tr>
                  )}
                  {step >= 3 && (
                    <tr>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>P1 / P2</td>
                      {otpData.c1.map((_, idx) => (
                        <td key={idx} className="mono" style={{ textAlign: 'center', padding: '0.25rem 0.3rem', fontSize: '0.7rem' }}>
                          <div>{P1_STR[idx]}</div>
                          <div style={{ color: 'var(--text-muted)' }}>{P2_STR[idx]}</div>
                        </td>
                      ))}
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {step >= 2 && (
              <div className="mono" style={{ fontSize: '0.78rem', color: otpData.allPrintable ? 'var(--ok)' : 'var(--warn)' }}>
                {otpData.allPrintable
                  ? `Crib "${crib}" at offset ${offset} yields readable ASCII "${otpData.recoveredSlice
                      .map((v) => (v === null ? '' : toPrintableAscii(v)))
                      .join('')}"!`
                  : `Crib "${crib}" at offset ${offset} yields non-ASCII or mismatched bytes — keep dragging.`}
              </div>
            )}
          </div>
        ) : (
          /* Mode B: IND-CPA Distinguisher Oracle */
          <div className="lab-grid-2 otp-anim-card">
            <div className="panel-box">
              <div className="panel-box-title">Phase 1 · Adversary A Encryption Oracle</div>
              {step === 0 ? (
                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  Advance to Step 1 to query the Challenger&apos;s encryption oracle and inspect ciphertext behavior.
                </div>
              ) : (
                <div className="kv-list">
                  <div className="kv-row">
                    <span>Query m0:</span>
                    <span className="mono">
                      {scenarioId === 'ind-cpa-biased-prg' ? '0x00..00 (LSB=0)' : '"PAY $100"'}
                    </span>
                  </div>
                  {scenarioId === 'ind-cpa-ecb' && (
                    <div className="kv-row">
                      <span>Oracle c_ref:</span>
                      <span className="mono" style={{ color: 'var(--accent)' }}>
                        {indSimulation.ecbCipherM0}
                      </span>
                    </div>
                  )}
                  {scenarioId === 'ind-cpa-biased-prg' && (
                    <div className="kv-row">
                      <span>Oracle rule:</span>
                      <span className="mono" style={{ color: 'var(--warn)' }}>
                        Pr[LSB(G(k))=0] = 0.75
                      </span>
                    </div>
                  )}
                  {scenarioId === 'ind-cpa-ctr' && (
                    <>
                      <div className="kv-row">
                        <span>Query 1:</span>
                        <span className="mono">({indSimulation.ctrIv1}, {indSimulation.ctrCt1})</span>
                      </div>
                      <div className="kv-row">
                        <span>Query 2:</span>
                        <span className="mono">({indSimulation.ctrIv2}, {indSimulation.ctrCt2})</span>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Phase 2 · Challenge c* = Enc_k(m_b)</div>
              {step < 2 ? (
                <div style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  Advance to Step 2 to submit challenge pair (m0, m1) and test Adversary A&apos;s distinguisher.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="step-btn"
                      onClick={() => runChallengeBatch(1)}
                    >
                      <RefreshCw size={12} /> 1 Trial
                    </button>
                    <button
                      type="button"
                      className="step-btn primary"
                      onClick={() => runChallengeBatch(64)}
                    >
                      Run 64 Trials
                    </button>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Hidden b = {step >= 3 ? hiddenCoin : '?'}
                    </span>
                  </div>

                  {scenarioId === 'ind-cpa-ecb' && (
                    <div className="mono" style={{ fontSize: '0.78rem' }}>
                      c* = <strong style={{ color: 'var(--danger)' }}>{indSimulation.ecbChallenge}</strong>{' '}
                      ({indSimulation.ecbChallenge === indSimulation.ecbCipherM0 ? 'matches c_ref -> b\'=0' : 'differs -> b\'=1'})
                    </div>
                  )}

                  {scenarioId === 'ind-cpa-biased-prg' && (
                    <div className="mono" style={{ fontSize: '0.78rem' }}>
                      Sample LSB(c*) = {indSimulation.challengeLsb} -&gt; A guesses{' '}
                      <strong>b&apos; = {indSimulation.advGuess}</strong>
                    </div>
                  )}

                  {scenarioId === 'ind-cpa-ctr' && (
                    <div className="mono" style={{ fontSize: '0.78rem' }}>
                      c* = ({indSimulation.ctrIvStar}, {indSimulation.ctrCtStar}) — fresh IV*, mask indistinguishable from OTP
                    </div>
                  )}

                  {trialStats.total > 0 && (
                    <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)' }}>
                      Empirical A Win Rate: {trialStats.wins}/{trialStats.total} (
                      {((trialStats.wins / trialStats.total) * 100).toFixed(1)}%) · Adv ={' '}
                      {Math.abs(trialStats.wins / trialStats.total - 0.5).toFixed(3)}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step Guide + Final POE Verdict */}
        <div className={`lab-banner ${verdictBanner}`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ fontSize: '0.84rem', color: 'var(--text)' }}>{scenario.stepNotes[step]}</div>

            {step >= 3 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                {scenario.truth === 'secure' ? (
                  <ShieldCheck size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : (
                  <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                )}
                <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                  {scenario.truthBadge}
                </span>
                {prediction !== null && (
                  <span
                    className="status-pill"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      color: predictionCorrect ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {predictionCorrect && <CheckCircle2 size={12} />}
                    {predictionCorrect ? 'Your prediction matched!' : 'Prediction differed — review mechanism'}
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
