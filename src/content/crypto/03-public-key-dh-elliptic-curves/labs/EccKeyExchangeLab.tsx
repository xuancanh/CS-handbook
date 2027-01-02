import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'x25519-honest'
  | 'small-subgroup-unclamped'
  | 'twist-x25519'
  | 'invalid-curve-weierstrass';

type PredictionChoice = 'secure-exchange' | 'partial-key-leak' | 'full-key-recovery';

// Toy Curve25519-analog over F_1093 (p = 1093 === 5 mod 8):
// E: y^2 = x^3 + 94*x^2 + x (mod 1093), |E| = 1112 = 8 * 139 (l = 139 prime)
// E^t: twist order = 1076 = 4 * 269 (l' = 269 prime)
const P = 1093n;
const MONT_A = 94n;
const MONT_A24 = (MONT_A - 2n) / 4n; // 23n
const U_GEN = 11n; // order 139 on E
const U_ORDER_8 = 399n; // order 8 on E
const U_TWIST = 2n; // order 269 on E^t

// Toy Weierstrass curve over F_1093:
// Valid E_W: y^2 = x^3 + x + 6 (mod 1093), prime order q = 1123
// Invalid E'_W: y^2 = x^3 + x + 196 (mod 1093), smooth order 1155 = 3 * 5 * 7 * 11
const WEIER_A = 1n;
const WEIER_B_VALID = 6n;
const WEIER_B_INVALID = 196n;
const INVALID_POINTS: Array<{ r: bigint; pt: [bigint, bigint] }> = [
  { r: 3n, pt: [479n, 42n] },
  { r: 5n, pt: [343n, 433n] },
  { r: 7n, pt: [157n, 317n] },
  { r: 11n, pt: [365n, 508n] },
];

function modP(x: bigint): bigint {
  const r = x % P;
  return r < 0n ? r + P : r;
}

function modPowP(base: bigint, exp: bigint): bigint {
  let res = 1n;
  let b = modP(base);
  let e = exp;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % P;
    b = (b * b) % P;
    e >>= 1n;
  }
  return res;
}

function invP(a: bigint): bigint {
  return modPowP(a, P - 2n);
}

function isSquareP(a: bigint): boolean {
  const v = modP(a);
  if (v === 0n) return true;
  return modPowP(v, (P - 1n) / 2n) === 1n;
}

interface LadderTraceRow {
  bitIdx: number;
  kBit: number;
  cswapXor: number;
  x2: bigint;
  z2: bigint;
  x3: bigint;
  z3: bigint;
}

function runMontgomeryLadder(
  scalar: bigint,
  uCoord: bigint,
  bits = 10
): { result: bigint | null; trace: LadderTraceRow[] } {
  const x1 = modP(uCoord);
  let x2 = 1n;
  let z2 = 0n;
  let x3 = x1;
  let z3 = 1n;
  let swap = 0n;
  const trace: LadderTraceRow[] = [];

  for (let t = bits - 1; t >= 0; t--) {
    const kBit = (scalar >> BigInt(t)) & 1n;
    const cswapXor = Number(swap ^ kBit);
    if (cswapXor) {
      [x2, x3] = [x3, x2];
      [z2, z3] = [z3, z2];
    }
    swap = kBit;

    const A = modP(x2 + z2);
    const AA = modP(A * A);
    const B = modP(x2 - z2);
    const BB = modP(B * B);
    const E = modP(AA - BB);
    const C = modP(x3 + z3);
    const D = modP(x3 - z3);
    const DA = modP(D * A);
    const CB = modP(C * B);

    x3 = modP((DA + CB) * (DA + CB));
    z3 = modP(x1 * (DA - CB) * (DA - CB));
    x2 = modP(AA * BB);
    z2 = modP(E * (AA + MONT_A24 * E));

    trace.push({
      bitIdx: t,
      kBit: Number(kBit),
      cswapXor,
      x2,
      z2,
      x3,
      z3,
    });
  }

  if (swap) {
    [x2, x3] = [x3, x2];
    [z2, z3] = [z3, z2];
  }

  const result = z2 === 0n ? null : modP(x2 * invP(z2));
  return { result, trace };
}

function weierAdd(
  ptA: [bigint, bigint] | null,
  ptB: [bigint, bigint] | null
): [bigint, bigint] | null {
  if (!ptA) return ptB;
  if (!ptB) return ptA;
  const [x1, y1] = ptA;
  const [x2, y2] = ptB;
  if (x1 === x2 && modP(y1 + y2) === 0n) return null;
  const lam =
    x1 === x2 && y1 === y2
      ? modP((3n * x1 * x1 + WEIER_A) * invP(2n * y1))
      : modP((y2 - y1) * invP(x2 - x1));
  const x3 = modP(lam * lam - x1 - x2);
  const y3 = modP(lam * (x1 - x3) - y1);
  return [x3, y3];
}

function weierMul(k: bigint, pt: [bigint, bigint]): [bigint, bigint] | null {
  let acc: [bigint, bigint] | null = null;
  let cur: [bigint, bigint] | null = pt;
  let n = k;
  while (n > 0n) {
    if (n & 1n) acc = weierAdd(acc, cur);
    cur = weierAdd(cur, cur);
    n >>= 1n;
  }
  return acc;
}

function solveSmallOrderDlog(
  basePt: [bigint, bigint],
  targetPt: [bigint, bigint] | null,
  order: bigint
): bigint {
  if (targetPt === null) return 0n;
  let cur: [bigint, bigint] | null = null;
  for (let i = 0n; i < order; i++) {
    if (cur && cur[0] === targetPt[0] && cur[1] === targetPt[1]) {
      return i;
    }
    cur = weierAdd(cur, basePt);
  }
  return 0n;
}

function solveCrt(residues: Array<{ rem: bigint; mod: bigint }>): { x: bigint; modProd: bigint } {
  const modProd = residues.reduce((acc, r) => acc * r.mod, 1n);
  let total = 0n;
  for (const { rem, mod } of residues) {
    const m_i = modProd / mod;
    // modular inverse of m_i mod `mod` via simple search (mod <= 11)
    let inv_i = 1n;
    for (let k = 1n; k < mod; k++) {
      if ((m_i * k) % mod === 1n) {
        inv_i = k;
        break;
      }
    }
    total = (total + rem * m_i * inv_i) % modProd;
  }
  return { x: total, modProd };
}

function formatPoint(pt: [bigint, bigint] | null): string {
  return pt ? `(${pt[0].toString()}, ${pt[1].toString()})` : '𝒪 (Infinity)';
}

function clamp10Bit(k: bigint): bigint {
  // 10-bit Curve25519 clamping analog: clear low 3 bits (k & ~7), clear bit 10, set bit 9 (512)
  return (k & ~7n & 0x3ffn) | 512n;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  curveTag: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'x25519-honest': {
    id: 'x25519-honest',
    shortLabel: '1. Honest X25519',
    title: 'RFC 7748 X25519: Clamped Ladder on Main Subgroup',
    curveTag: 'E(F₁₀₉₃): y² = x³ + 94x² + x · |E| = 8·139',
    truth: 'secure-exchange',
    stepSummaries: [
      'Bob sends an honest public coordinate u_B = [k_B]u_G on the order-139 prime subgroup. Alice clamps her 10-bit scalar (k_A ≡ 0 mod 8) and executes the x-only Montgomery ladder. Predict the outcome.',
      'RFC 7748 clamping clears Alice’s bottom 3 bits (k_A = 680 = 8 × 85) and pins her top bit (512). The scalar lies in the exact 8·[1, 138] range with fixed 10-iteration loop length.',
      'Every bit runs the identical sequence: CSWAP(bit, x₂, x₃), xADD, and xDBL. Memory accesses and field multiplications never branch on secret bits.',
      'Alice and Bob derive the identical non-zero shared coordinate u_SS, which HKDF-Extract turns into uniform AEAD keys. Zero secret bits leak.',
    ],
  },
  'small-subgroup-unclamped': {
    id: 'small-subgroup-unclamped',
    shortLabel: '2. Small-Subgroup Leak',
    title: 'Unclamped Scalar + Order-8 Small-Subgroup Confinement',
    curveTag: 'E(F₁₀₉₃) · Cofactor 8 Trap (u₈ = 399)',
    truth: 'partial-key-leak',
    stepSummaries: [
      'An active attacker ignores the generator u_G = 11 and injects u₈ = 399 (order 8 on E). Suppose Alice’s custom library FORGETS RFC 7748 clamping (k_A = 685 ≡ 5 mod 8). Predict what leaks.',
      'Without clamping, k_A = 685 is NOT divisible by 8 (low 3 bits = 101₂). The x-only ladder executes normally on u₈ = 399 without checking point order.',
      'Across all 10 ladder iterations, the state cycles exclusively inside the 8-element subgroup ⟨u₈⟩. The final coordinate depends ONLY on ±(k_A mod 8).',
      'Partial Key Leak! Observing the resulting shared key (or MAC check) lets the attacker brute-force the 4 possible x-values in ⟨u₈⟩ and learn k_A mod 8 = ±3 (mod 8) — unless clamping forces [8]u₈ = 𝒪!',
    ],
  },
  'twist-x25519': {
    id: 'twist-x25519',
    shortLabel: '3. Twist-Safe X25519',
    title: 'Quadratic Twist Input on Curve25519-Analog (Twist Security)',
    curveTag: 'Eᵗ(F₁₀₉₃) · |Eᵗ| = 4·269 (l′ = 269 prime)',
    truth: 'secure-exchange',
    stepSummaries: [
      'Because X25519 transmits only the x-coordinate without verifying whether x³ + Ax² + x is a square mod p, an attacker sends u_T = 2 on the quadratic twist Eᵗ. Alice uses clamped X25519. Predict the result.',
      'Legally, u_T³ + 94·u_T² + u_T = 386 is a non-square mod 1093, so u_T lies on Eᵗ (order 4 × 269). Clamping gives k_A ≡ 0 (mod 8), which automatically clears the twist cofactor 4 as well!',
      'Notice the Montgomery x-only formulas depend only on A and x₁, never on y! So the ladder runs identically on Eᵗ without ever computing square roots or throwing an error.',
      'Twist Security Holds: Because |Eᵗ| = 4 · 269 has a large prime factor 269 (2²⁵³ in real Curve25519), the twist has NO small odd subgroups. Zero bits of k_A leak!',
    ],
  },
  'invalid-curve-weierstrass': {
    id: 'invalid-curve-weierstrass',
    shortLabel: '4. Invalid-Curve CRT',
    title: 'Weierstrass ECDH Missing On-Curve Check → Full Key Recovery',
    curveTag: 'Valid E_W (b=6, q=1123) vs Invalid E′_W (b′=196, ord=3·5·7·11)',
    truth: 'full-key-recovery',
    stepSummaries: [
      'A legacy TLS server runs static Weierstrass ECDH on y² = x³ + x + 6 (prime order 1123) with secret scalar d = 742, but SKIPS checking y² ≡ x³ + x + b (mod p). Attacker sends points from invalid curve b′ = 196. Predict!',
      'Weierstrass addition formulas (λ = (y₂−y₁)/(x₂−x₁), λ = (3x₁²+a)/2y₁) NEVER reference parameter b! Points on y² = x³ + x + 196 silently execute arithmetic on the smooth invalid curve.',
      'The attacker sends 4 tiny-order points Q₃, Q₅, Q₇, Q₁₁ of orders 3, 5, 7, 11 on E′_W. Each server response [d]Q_r reveals d mod r via trivial brute force (at most 11 additions).',
      'Total Private-Key Collapse! Chinese Remainder Theorem combines d ≡ 1 (mod 3), 2 (mod 5), 0 (mod 7), 5 (mod 11) modulo 3·5·7·11 = 1155 > 1123, recovering Alice’s ENTIRE static key d = 742!',
    ],
  },
};

const STEP_LABELS = [
  'Step 0 · Predict',
  'Step 1 · Input & Clamping',
  'Step 2 · Curve Arithmetic',
  'Step 3 · Security Verdict',
];

const TRUTH_LABELS: Record<PredictionChoice, string> = {
  'secure-exchange': 'Secure (0 bits leaked)',
  'partial-key-leak': 'Partial Leak (k mod 8)',
  'full-key-recovery': 'Full Key Recovery (CRT)',
};

export function EccKeyExchangeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('x25519-honest');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [enforceMitigation, setEnforceMitigation] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      gsap.fromTo(
        rootRef.current.querySelectorAll('.ecc-lab-anim'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { scope: rootRef, dependencies: [presetId, step, enforceMitigation] }
  );

  const computed = useMemo(() => {
    const rawAliceScalar = 685n; // 0b1010101101 -> 685 === 5 mod 8
    const clampedAliceScalar = clamp10Bit(rawAliceScalar); // 680 = 8 * 85
    const bobScalar = clamp10Bit(599n); // 592 = 8 * 74

    const bobPubU = runMontgomeryLadder(bobScalar, U_GEN).result ?? 0n;

    if (presetId === 'x25519-honest') {
      const aliceRes = runMontgomeryLadder(clampedAliceScalar, bobPubU);
      const bobCheck = runMontgomeryLadder(
        bobScalar,
        runMontgomeryLadder(clampedAliceScalar, U_GEN).result ?? 0n
      );
      return {
        kind: 'montgomery' as const,
        scalarUsed: clampedAliceScalar,
        clamped: true,
        inputU: bobPubU,
        isOnMainCurve: isSquareP(bobPubU ** 3n + MONT_A * bobPubU ** 2n + bobPubU),
        sharedU: aliceRes.result,
        bobSharedU: bobCheck.result,
        trace: aliceRes.trace,
        allZeroRejected: aliceRes.result === null || aliceRes.result === 0n,
        leakedMod8: null as number | null,
      };
    }

    if (presetId === 'small-subgroup-unclamped') {
      const useClamped = enforceMitigation;
      const scalarUsed = useClamped ? clampedAliceScalar : rawAliceScalar;
      const aliceRes = runMontgomeryLadder(scalarUsed, U_ORDER_8);
      return {
        kind: 'montgomery' as const,
        scalarUsed,
        clamped: useClamped,
        inputU: U_ORDER_8,
        isOnMainCurve: isSquareP(U_ORDER_8 ** 3n + MONT_A * U_ORDER_8 ** 2n + U_ORDER_8),
        sharedU: aliceRes.result,
        bobSharedU: null as bigint | null,
        trace: aliceRes.trace,
        allZeroRejected: aliceRes.result === null || aliceRes.result === 0n,
        leakedMod8: useClamped ? null : Number(scalarUsed % 8n),
      };
    }

    if (presetId === 'twist-x25519') {
      const aliceRes = runMontgomeryLadder(clampedAliceScalar, U_TWIST);
      return {
        kind: 'montgomery' as const,
        scalarUsed: clampedAliceScalar,
        clamped: true,
        inputU: U_TWIST,
        isOnMainCurve: isSquareP(U_TWIST ** 3n + MONT_A * U_TWIST ** 2n + U_TWIST),
        sharedU: aliceRes.result,
        bobSharedU: null as bigint | null,
        trace: aliceRes.trace,
        allZeroRejected: false,
        leakedMod8: null as number | null,
      };
    }

    // invalid-curve-weierstrass
    const secretD = 742n;
    const onCurveCheckEnabled = enforceMitigation;
    const queries = INVALID_POINTS.map(({ r, pt }) => {
      const lhs = modP(pt[1] * pt[1]);
      const validRhs = modP(pt[0] ** 3n + WEIER_A * pt[0] + WEIER_B_VALID);
      const invalidRhs = modP(pt[0] ** 3n + WEIER_A * pt[0] + WEIER_B_INVALID);
      const passesValidCheck = lhs === validRhs;
      const serverReply = onCurveCheckEnabled ? null : weierMul(secretD, pt);
      const dModR = onCurveCheckEnabled ? null : solveSmallOrderDlog(pt, serverReply, r);
      return {
        r,
        pt,
        passesValidCheck,
        onInvalidCurve: lhs === invalidRhs,
        serverReply,
        dModR,
      };
    });

    const crtResult = onCurveCheckEnabled
      ? null
      : solveCrt(
          queries.map((q) => ({ rem: q.dModR ?? 0n, mod: q.r }))
        );

    return {
      kind: 'weierstrass' as const,
      secretD,
      onCurveCheckEnabled,
      queries,
      crtResult,
    };
  }, [presetId, enforceMitigation]);

  const handleSelectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setEnforceMitigation(false);
  };

  const handleReset = () => {
    setStep(0);
    setPrediction(null);
    setEnforceMitigation(false);
  };

  const effectiveTruth: PredictionChoice =
    (presetId === 'small-subgroup-unclamped' || presetId === 'invalid-curve-weierstrass') &&
    enforceMitigation
      ? 'secure-exchange'
      : preset.truth;

  const predictionMatched = prediction === effectiveTruth;
  const bannerClass =
    step < 3
      ? 'lab-banner--info'
      : effectiveTruth === 'secure-exchange'
      ? 'lab-banner--ok'
      : effectiveTruth === 'partial-key-leak'
      ? 'lab-banner--warn'
      : 'lab-banner--danger';

  return (
    <CustomLab
      title="X25519 Montgomery Ladder & Invalid-Curve Trap Lab"
      badge="Predict → Observe → Explain · Exact 𝔽₁₀₉₃ Arithmetic"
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
          <span className="slide-counter">
            {step + 1} / 4
          </span>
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

          {(presetId === 'small-subgroup-unclamped' || presetId === 'invalid-curve-weierstrass') && (
            <button
              type="button"
              className={`step-btn ${enforceMitigation ? 'active' : ''}`}
              onClick={() => setEnforceMitigation((v) => !v)}
            >
              {presetId === 'small-subgroup-unclamped'
                ? enforceMitigation
                  ? 'Defense ON: RFC 7748 Clamping'
                  : 'Toggle Defense: Enable Clamping'
                : enforceMitigation
                ? 'Defense ON: On-Curve Check'
                : 'Toggle Defense: Validate y²=x³+x+6'}
            </button>
          )}
        </div>

        {/* POE Prediction Bar */}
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
              {preset.curveTag}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['secure-exchange', 'partial-key-leak', 'full-key-recovery'] as PredictionChoice[]).map(
              (choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`step-btn ${prediction === choice ? 'active' : ''}`}
                  onClick={() => setPrediction(choice)}
                >
                  {TRUTH_LABELS[choice]}
                </button>
              )
            )}
          </div>
        </div>

        {/* Step 0 / 1 Parameter Summary */}
        {computed.kind === 'montgomery' ? (
          <div className="lab-grid-2 ecc-lab-anim">
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Peer Coordinate &amp; Curve Membership</span>
                <span
                  className="mono"
                  style={{ color: computed.isOnMainCurve ? 'var(--ok)' : 'var(--warn)' }}
                >
                  {computed.isOnMainCurve ? 'u ∈ E(𝔽₁₀₉₃)' : 'u ∈ Eᵗ(𝔽₁₀₉₃) TWIST'}
                </span>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div>
                  <strong>Peer Input u₁:</strong> {computed.inputU.toString()}
                  {presetId === 'small-subgroup-unclamped' && ' (order-8 subgroup point)'}
                  {presetId === 'twist-x25519' && ' (order-269 twist point)'}
                  {presetId === 'x25519-honest' && ' (= [k_B]11, order 139)'}
                </div>
                <div>
                  <strong>RHS u₁³ + 94u₁² + u₁:</strong>{' '}
                  {modP(
                    computed.inputU ** 3n + MONT_A * computed.inputU ** 2n + computed.inputU
                  ).toString()}{' '}
                  ({computed.isOnMainCurve ? 'square mod 1093' : 'non-square → twist Eᵗ'})
                </div>
                <div>
                  <strong>Validation Rule:</strong>{' '}
                  {step >= 1
                    ? 'x-only ladder never checks Legendre symbol (whether RHS is a square mod p); relies on clamping + twist security'
                    : 'Pending Step 1 inspection…'}
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Alice Scalar Policy (10-bit Analog)</span>
                <span
                  className="mono"
                  style={{ color: computed.clamped ? 'var(--ok)' : 'var(--danger)' }}
                >
                  {computed.clamped ? 'CLAMPED (k ≡ 0 mod 8)' : 'UNCLAMPED (BUG!)'}
                </span>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div>
                  <strong>Raw Secret Scalar:</strong> 685 (0b1010101101₂)
                </div>
                <div>
                  <strong>Active Scalar k_A:</strong>{' '}
                  {step >= 1
                    ? `${computed.scalarUsed.toString()} (0b${computed.scalarUsed
                        .toString(2)
                        .padStart(10, '0')}₂)`
                    : '•••••••••• (inspect at Step 1)'}
                </div>
                <div>
                  <strong>k_A mod 8:</strong>{' '}
                  {step >= 1
                    ? `${(computed.scalarUsed % 8n).toString()} (${
                        computed.clamped ? 'cofactor 8 cleared' : 'LEAKABLE via subgroup!'
                      })`
                    : '—'}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="lab-grid-2 ecc-lab-anim">
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Server Static Weierstrass Key</span>
                <span
                  className="mono"
                  style={{ color: computed.onCurveCheckEnabled ? 'var(--ok)' : 'var(--danger)' }}
                >
                  {computed.onCurveCheckEnabled ? 'ON-CURVE CHECK ON' : 'NO ON-CURVE CHECK!'}
                </span>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div>
                  <strong>Target Curve E_W:</strong> y² ≡ x³ + x + 6 (mod 1093), q = 1123
                </div>
                <div>
                  <strong>Server Static Secret d:</strong>{' '}
                  {step >= 3 && !computed.onCurveCheckEnabled
                    ? `${computed.secretD.toString()} (EXTRACTED!)`
                    : '742 (static server secret)'}
                </div>
                <div>
                  <strong>Addition Law Bug:</strong>{' '}
                  {step >= 1
                    ? 'λ = (y₂−y₁)/(x₂−x₁) omits b=6 completely!'
                    : 'Pending Step 1 check…'}
                </div>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', minWidth: 0 }}>
              <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Attacker’s Invalid Curve E′_W</span>
                <span className="mono" style={{ color: 'var(--warn)' }}>
                  b′ = 196 · |E′_W| = 1155
                </span>
              </div>
              <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                <div>
                  <strong>Smooth Factorization:</strong> 1155 = 3 × 5 × 7 × 11
                </div>
                <div>
                  <strong>Injected Torsion Probes:</strong> Q₃(479,42), Q₅(343,433), Q₇(157,317), Q₁₁(365,508)
                </div>
                <div>
                  <strong>CRT Coverage:</strong>{' '}
                  {step >= 1 ? '3·5·7·11 = 1155 > q = 1123 (unique recovery!)' : '—'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 Arithmetic Trace */}
        {step >= 2 && computed.kind === 'montgomery' && (
          <div className="panel-box ecc-lab-anim" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Step 2 · Constant-Time Montgomery Ladder Trace (MSB → LSB, 10 bits)</span>
              <span className="mono" style={{ color: 'var(--accent)' }}>
                CSWAP (branchless swap) + xADD + xDBL every bit
              </span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="mono" style={{ width: '100%', fontSize: '0.72rem', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                    <th style={{ textAlign: 'left', padding: '0.2rem 0.35rem' }}>Bit t</th>
                    <th style={{ textAlign: 'center', padding: '0.2rem 0.35rem' }}>k_t</th>
                    <th style={{ textAlign: 'center', padding: '0.2rem 0.35rem' }}>CSWAP</th>
                    <th style={{ textAlign: 'right', padding: '0.2rem 0.35rem' }}>X₂</th>
                    <th style={{ textAlign: 'right', padding: '0.2rem 0.35rem' }}>Z₂</th>
                    <th style={{ textAlign: 'right', padding: '0.2rem 0.35rem' }}>X₃</th>
                    <th style={{ textAlign: 'right', padding: '0.2rem 0.35rem' }}>Z₃</th>
                  </tr>
                </thead>
                <tbody>
                  {computed.trace.map((row) => (
                    <tr key={row.bitIdx} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.18rem 0.35rem' }}>t={row.bitIdx}</td>
                      <td style={{ textAlign: 'center', padding: '0.18rem 0.35rem', fontWeight: 700 }}>
                        {row.kBit}
                      </td>
                      <td
                        style={{
                          textAlign: 'center',
                          padding: '0.18rem 0.35rem',
                          color: row.cswapXor ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {row.cswapXor}
                      </td>
                      <td style={{ textAlign: 'right', padding: '0.18rem 0.35rem' }}>{row.x2.toString()}</td>
                      <td style={{ textAlign: 'right', padding: '0.18rem 0.35rem' }}>{row.z2.toString()}</td>
                      <td style={{ textAlign: 'right', padding: '0.18rem 0.35rem' }}>{row.x3.toString()}</td>
                      <td style={{ textAlign: 'right', padding: '0.18rem 0.35rem' }}>{row.z3.toString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {step >= 2 && computed.kind === 'weierstrass' && (
          <div className="panel-box ecc-lab-anim" style={{ padding: '0.7rem 0.85rem' }}>
            <div className="panel-box-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Step 2 · Invalid-Curve Oracle Queries (Orders 3, 5, 7, 11)</span>
              <span className="mono" style={{ color: computed.onCurveCheckEnabled ? 'var(--ok)' : 'var(--danger)' }}>
                {computed.onCurveCheckEnabled ? '4/4 REJECTED' : '4/4 ORACLE RESPONSES'}
              </span>
            </div>
            <div className="kv-list mono" style={{ fontSize: '0.74rem' }}>
              {computed.queries.map((q) => (
                <div key={q.r.toString()}>
                  <strong>Order {q.r.toString()} Probe Q={formatPoint(q.pt)}:</strong>{' '}
                  {computed.onCurveCheckEnabled ? (
                    <span style={{ color: 'var(--ok)' }}>
                      REJECTED (y² ≠ x³ + x + 6 mod 1093)
                    </span>
                  ) : (
                    <span style={{ color: 'var(--danger)' }}>
                      Server returned [d]Q = {formatPoint(q.serverReply)} → brute-force d ≡{' '}
                      {q.dModR?.toString()} (mod {q.r.toString()})
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 Result Panel */}
        {step >= 3 && (
          <div
            className="panel-box ecc-lab-anim"
            style={{
              padding: '0.7rem 0.85rem',
              borderColor:
                effectiveTruth === 'secure-exchange'
                  ? 'var(--ok-border)'
                  : effectiveTruth === 'partial-key-leak'
                  ? 'var(--warn-border)'
                  : 'var(--danger-border)',
            }}
          >
            {computed.kind === 'montgomery' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                  <div>
                    <strong>Output X₂·Z₂⁻¹⁰⁹¹ mod 1093:</strong>{' '}
                    {computed.sharedU === null
                      ? '0 (Point at Infinity 𝒪 — all-zero output!)'
                      : computed.sharedU.toString()}
                  </div>
                  {presetId === 'x25519-honest' && (
                    <div style={{ color: 'var(--ok)' }}>
                      <strong>Bob’s Independent Derivation:</strong> {computed.bobSharedU?.toString()} (EXACT MATCH!)
                    </div>
                  )}
                  {presetId === 'small-subgroup-unclamped' && !computed.clamped && (
                    <div style={{ color: 'var(--warn)' }}>
                      <strong>Subgroup Leakage:</strong> k_A mod 8 = {computed.leakedMod8} (±
                      {computed.leakedMod8} ≡ 3 or 5 mod 8 exposed by {computed.sharedU?.toString()}!)
                    </div>
                  )}
                  {presetId === 'small-subgroup-unclamped' && computed.clamped && (
                    <div style={{ color: 'var(--ok)' }}>
                      <strong>RFC 7748 Clamping + §6.1 Check:</strong> [8·85]u₈ = 𝒪 → 0x00..00 rejected!
                    </div>
                  )}
                </div>
                <span
                  className="mono"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    color: effectiveTruth === 'secure-exchange' ? 'var(--ok)' : 'var(--warn)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  {effectiveTruth === 'secure-exchange' ? (
                    <>
                      <ShieldCheck size={15} /> NO SECRET LEAKED
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={15} /> SUBGROUP BIT LEAK
                    </>
                  )}
                </span>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div className="kv-list mono" style={{ fontSize: '0.75rem' }}>
                  {computed.onCurveCheckEnabled ? (
                    <div style={{ color: 'var(--ok)' }}>
                      <strong>CRT Recovery Blocked:</strong> Every invalid-curve point failed y² ≡ x³ + x + 6 (mod 1093).
                    </div>
                  ) : (
                    <>
                      <div style={{ color: 'var(--danger)' }}>
                        <strong>CRT Reconstruction (mod 1155):</strong> d ={' '}
                        {computed.crtResult?.x.toString()} (EXACT MATCH to server secret 742!)
                      </div>
                      <div>
                        <strong>Total Oracle Cost:</strong> 4 queries + 3 + 5 + 7 + 11 = 26 EC additions!
                      </div>
                    </>
                  )}
                </div>
                <span
                  className="mono"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    color: computed.onCurveCheckEnabled ? 'var(--ok)' : 'var(--danger)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  {computed.onCurveCheckEnabled ? (
                    <>
                      <ShieldCheck size={15} /> KEY PROTECTED
                    </>
                  ) : (
                    <>
                      <ShieldAlert size={15} /> FULL KEY RECOVERED
                    </>
                  )}
                </span>
              </div>
            )}
          </div>
        )}

        {/* POE Status Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', flex: 1 }}>
            {step < 3 ? (
              <KeyRound size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            ) : effectiveTruth === 'secure-exchange' ? (
              <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle
                size={16}
                style={{
                  color: effectiveTruth === 'partial-key-leak' ? 'var(--warn)' : 'var(--danger)',
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
            )}
            <div>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
            </div>
          </div>

          {step === 3 && prediction !== null && (
            <div
              className="mono"
              style={{
                fontSize: '0.76rem',
                paddingTop: '0.25rem',
                borderTop: '1px solid var(--border)',
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <span>
                Your prediction:{' '}
                <strong style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)' }}>
                  {predictionMatched ? 'Correct!' : 'Incorrect'} ({TRUTH_LABELS[prediction]})
                </strong>
              </span>
              <span>Ground truth: {TRUTH_LABELS[effectiveTruth]}</span>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
