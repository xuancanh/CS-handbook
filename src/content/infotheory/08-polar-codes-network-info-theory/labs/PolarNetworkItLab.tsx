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

type PresetId =
  | 'polar-4bit-tree'
  | 'cascl-vs-ldpc'
  | 'slepian-wolf-logs'
  | 'mac-pentagon-sic';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  questionStem: string;
  options: PredictionOption[];
  truth: string;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  isOkVerdict: boolean;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'polar-4bit-tree': {
    id: 'polar-4bit-tree',
    shortLabel: '1. 4-Bit Polarization Tree',
    title: 'Arıkan 4-Bit Channel Polarization Tree on BEC(ε)',
    subtitle: 'Applying G₄ = B₄ F⊗² across 4 identical Binary Erasure Channels BEC(ε)',
    questionStem:
      'Four identical BEC(0.50) wires each carry 0.50 bit (total 2.00 bits). After 2 levels of Arıkan polarization (W⁻⁻, W⁻⁺, W⁺⁻, W⁺⁺), what are the polarized capacities I(W⁻⁻) and I(W⁺⁺) and total capacity?',
    options: [
      { id: 'all-equal', label: 'All 4 synthesized channels stay at 0.500 bit because linear transforms preserve capacity' },
      { id: 'polarizes-conserves', label: 'I(W⁻⁻) drops to 0.0625, I(W⁺⁺) jumps to 0.9375, and total ∑I stays strictly 2.000 bits' },
      { id: 'exceeds-2', label: 'Polarization creates bonus capacity so ∑I rises to 2.500 bits' },
    ],
    truth: 'polarizes-conserves',
    stepSummaries: [
      'Start with 4 independent BEC(ε) channels, each with erasure probability ε = 0.50 and capacity I(W) = 1 − ε = 0.500 bit.',
      'Stage 1 (2×2 butterfly): W⁻ suffers erasure iff either input erases (ε⁻ = 1−(1−ε)² = 0.75 → I = 0.250); W⁺ erases only if both erase (ε⁺ = ε² = 0.25 → I = 0.750).',
      'Stage 2 (4-bit tree): combining pairs yields capacities [0.0625, 0.4375, 0.5625, 0.9375]. Freeze u₁ (0.0625) and u₂ (0.4375) to 0; transmit 2 data bits on u₃ (W⁺⁻) and u₄ (W⁺⁺)!',
      'Conservation verified: 0.0625 + 0.4375 + 0.5625 + 0.9375 = 2.0000 = 4·I(W). As N = 2ⁿ grows, almost all channels snap to 0 or 1!',
    ],
    verdictDetail:
      'Polarization redistributes capacity without creating or losing a single bit: [0.0625, 0.4375, 0.5625, 0.9375] sums identically to 2.000 bits.',
    isOkVerdict: true,
  },
  'cascl-vs-ldpc': {
    id: 'cascl-vs-ldpc',
    shortLabel: '2. CA-SCL vs. LDPC Short Block',
    title: 'Finite-Blocklength Polar CA-SCL vs. Plain SC & QC-LDPC (N = 128, R = 0.5)',
    subtitle: 'Why 5G NR uses CRC-Aided Successive Cancellation List (CA-SCL) on control channels vs. LDPC on data',
    questionStem:
      'At short control-packet blocklength N = 128 bits (64 info + CRC bits), why does 5G NR choose CRC-Aided SC-List (CA-SCL, L = 8) Polar decoding over both plain SC Polar and QC-LDPC?',
    options: [
      { id: 'cascl-short', label: 'Plain SC suffers unrecoverable early bit mistakes at N=128; CA-SCL tracks L=8 paths + CRC to beat LDPC at short N while avoiding LDPC error floors' },
      { id: 'sc-parallel', label: 'Plain SC decodes all 128 bits in 1 clock cycle in parallel, making it faster than QC-LDPC' },
      { id: 'ldpc-wins-short', label: 'QC-LDPC beats CA-SCL at N=128 and has zero cycles in short Tanner graphs' },
    ],
    truth: 'cascl-short',
    stepSummaries: [
      'Compare N = 128 short control packets across Plain SC (L=1), CA-SCL (L=8 + 11-bit CRC), and QC-LDPC at SNR Eb/N0 = 3.0 dB.',
      'At N = 128, channel polarization is incomplete: mediocre middle channels cause Plain SC (L=1) to pick a wrong early bit and cascade-fail (BLER ~10⁻² vs ~10⁻³ for CA-SCL).',
      'CA-SCL maintains top L = 8 surviving paths at each step and uses the embedded CRC to pick the exact valid codeword—eliminating LDPC’s short-block trapping-set error floor!',
      'Trade-off: CA-SCL wins short-block reliability (5G NR PDCCH/PUCCH, N ≤ 1024), whereas sequential bit dependencies make SC/SCL too serial for multi-Gbps N ≥ 4096 data (where parallel QC-LDPC wins).',
    ],
    verdictDetail:
      'CA-SCL (L=8) rescues incomplete short-block polarization with zero error floor (5G control), while parallel QC-LDPC dominates multi-Gbps long blocks (5G data / NVMe).',
    isOkVerdict: true,
  },
  'slepian-wolf-logs': {
    id: 'slepian-wolf-logs',
    shortLabel: '3. Slepian–Wolf Compression',
    title: 'Distributed Lossless Log Compression Without Inter-Node Communication',
    subtitle: 'Two isolated AZ telemetry agents observe correlated binary flags X and Y = X ⊕ Z (Pr[Z=1] = p_diff)',
    questionStem:
      'Availability Zone A observes X ~ Bern(0.5) (H(X)=1 bit) and Zone B observes Y = X ⊕ Z with disagreement p_diff = 0.11 (H₂(0.11) = 0.50 bit). If A and B CANNOT talk to each other before sending to a central collector, what minimum total rate R₁ + R₂ suffices?',
    options: [
      { id: 'must-2', label: '2.000 bits/event — without talking to each other, both must send full marginal entropy H(X)+H(Y)' },
      { id: 'sw-15', label: '1.500 bits/event (= H(X,Y)): e.g. A sends 1.00 bit and B sends only 0.50 bit via syndrome binning!' },
      { id: 'sw-05', label: '0.500 bits/event total because conditional entropy H(X|Y) applies to both nodes simultaneously' },
    ],
    truth: 'sw-15',
    stepSummaries: [
      'Inspect isolated encoders A (X) and B (Y): separately, each looks like a fair coin with H(X) = 1.000 bit and H(Y) = 1.000 bit (naive sum = 2.000 bits/event).',
      'Compute joint and conditional entropies: H(X|Y) = H(Y|X) = H₂(p_diff) = 0.500 bit, and joint entropy H(X, Y) = H(X) + H(Y|X) = 1.500 bits/event.',
      'By Slepian–Wolf (1973), any rate pair (R₁, R₂) with R₁ ≥ H(X|Y), R₂ ≥ H(Y|X), and R₁ + R₂ ≥ H(X,Y) is achievable! Zone B simply hashes/bins Y into 0.50-bit LDPC/Polar syndromes without seeing X!',
      'At the collector, joint decoding recovers X from A (1.00 bit) and then resolves Y using X as side information + B’s 0.50-bit syndrome—achieving joint compression 1.500 bits with zero inter-AZ traffic!',
    ],
    verdictDetail:
      'Slepian–Wolf proves distributed encoders need NO mutual communication to match joint entropy H(X,Y) = 1.500 bits—saving 25% uplink via syndrome binning.',
    isOkVerdict: true,
  },
  'mac-pentagon-sic': {
    id: 'mac-pentagon-sic',
    shortLabel: '4. MAC Pentagon & SIC',
    title: 'Gaussian Multiple-Access Channel (MAC) Capacity Pentagon vs. TDMA',
    subtitle: 'Two uplink transmitters (SNR₁ = 3, SNR₂ = 3) sharing one receiver via Successive Interference Cancellation (SIC)',
    questionStem:
      'Two sensors transmit simultaneously over a Gaussian MAC with SNRs S₁ = P₁/N = 3 and S₂ = P₂/N = 3. Compare naive orthogonal 50/50 TDMA (without power pooling) against the MAC corner point using Successive Interference Cancellation (SIC):',
    options: [
      { id: 'tdma-equal', label: 'TDMA matches MAC capacity identically because interference always halves throughput' },
      { id: 'sic-wins', label: 'SIC hits sum-rate ½ log₂(1 + 3 + 3) = 1.404 bits/use (0.404 + 1.000), beating 50/50 TDMA’s 1.000 bits/use by +40%!' },
      { id: 'both-get-1', label: 'Both users achieve ½ log₂(1 + 3) = 1.000 bit simultaneously (sum = 2.000 bits/use)' },
    ],
    truth: 'sic-wins',
    stepSummaries: [
      'Inspect the MAC constraints for S₁ = 3, S₂ = 3: R₁ ≤ ½ log₂(1+3) = 1.000 b, R₂ ≤ 1.000 b, and R₁ + R₂ ≤ ½ log₂(1 + 3 + 3) = 1.404 bits/channel use.',
      'Under naive 50/50 TDMA (each user talks half the time at its peak power), each achieves ½ × [½ log₂(1+3)] = 0.500 bit, summing to 1.000 bit/use.',
      'Under Successive Interference Cancellation (SIC), receiver decodes User 1 treating User 2 as noise at R₁ = ½ log₂(1 + 3/(1+3)) = 0.404 bit, subtracts User 1 cleanly, and decodes User 2 interference-free at R₂ = 1.000 bit!',
      'Corner point (0.404, 1.000) and symmetric (1.000, 0.404) define the MAC pentagon top face—time-sharing hits any split along R₁ + R₂ = 1.404 bits/use!',
    ],
    verdictDetail:
      'SIC reaches the MAC pentagon corner (0.404, 1.000) with sum-rate 1.404 bits/use, outperforming unpooled 50/50 TDMA (1.000 bit/use) by 40.4%.',
    isOkVerdict: true,
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Tree / Region Setup',
  '3. Exact Rates & Math',
  '4. Architecture Verdict',
] as const;

function h2(p: number): number {
  if (p <= 0 || p >= 1) return 0;
  return -(p * Math.log2(p) + (1 - p) * Math.log2(1 - p));
}

export function PolarNetworkItLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('polar-4bit-tree');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [becEps, setBecEps] = useState<number>(0.5);
  const [pDiff, setPDiff] = useState<number>(0.11);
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
        '.pol-lab-anim',
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, becEps, pDiff, reducedMotion] }
  );

  const showSetup = step >= 1;
  const showRates = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;
  const truthLabel = preset.options.find((o) => o.id === preset.truth)?.label ?? preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : preset.isOkVerdict
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  // Live 4-bit polarization math
  const epsMinus = 1 - Math.pow(1 - becEps, 2);
  const epsPlus = Math.pow(becEps, 2);
  const capMM = Math.pow(1 - epsMinus, 2); // (1 - eps)^4
  const capMP = 1 - Math.pow(epsMinus, 2);
  const capPM = Math.pow(1 - epsPlus, 2);
  const capPP = 1 - Math.pow(epsPlus, 2); // 1 - eps^4
  const capTotal = capMM + capMP + capPM + capPP;

  // Live Slepian-Wolf math
  const hCond = h2(pDiff);
  const hJoint = 1 + hCond;

  const svgW = 820;
  const svgH = 248;

  return (
    <CustomLab
      title="Interactive Lab: Arıkan Channel Polarization, CA-SCL, Slepian–Wolf & MAC SIC"
      badge="Polar & Network IT · POE Lab"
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
              setBecEps(0.5);
              setPDiff(0.11);
            }}
            title="Reset preset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
        </div>

        {/* POE Prediction Card */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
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
                className={`step-btn ${prediction === opt.id ? 'primary' : ''}`}
                style={{ fontSize: '0.74rem', padding: '0.28rem 0.58rem' }}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
            {prediction && (
              <span
                className="mono"
                style={{
                  marginLeft: 'auto',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  color: !showVerdict
                    ? 'var(--accent)'
                    : predictionMatched
                    ? 'var(--ok)'
                    : 'var(--warn)',
                }}
              >
                {!showVerdict
                  ? 'Prediction locked — click Next to observe!'
                  : predictionMatched
                  ? 'Matched truth!'
                  : `Surprise! Truth: ${truthLabel}`}
              </span>
            )}
          </div>
        </div>

        {/* Live Sliders for Preset 1 & Preset 3 */}
        {presetId === 'polar-4bit-tree' && (
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.78rem', display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}
          >
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              BEC Erasure ε = {becEps.toFixed(2)} (I(W) = {(1 - becEps).toFixed(2)} b)
            </span>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={becEps}
              onChange={(e) => setBecEps(Number(e.target.value))}
              aria-label="BEC erasure probability epsilon"
              style={{ flex: '1 1 200px', accentColor: 'var(--accent)' }}
            />
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
              ∑ I_4 = {capTotal.toFixed(3)} bits (= 4·I(W))
            </span>
          </div>
        )}

        {presetId === 'slepian-wolf-logs' && (
          <div
            className="panel-box"
            style={{ padding: '0.5rem 0.78rem', display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}
          >
            <span className="mono" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              Inter-AZ Disagreement p_diff = {pDiff.toFixed(2)}
            </span>
            <input
              type="range"
              min={0.02}
              max={0.5}
              step={0.01}
              value={pDiff}
              onChange={(e) => setPDiff(Number(e.target.value))}
              aria-label="Inter-AZ disagreement probability"
              style={{ flex: '1 1 200px', accentColor: 'var(--accent)' }}
            />
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
              H(X|Y) = {hCond.toFixed(3)} b · H(X,Y) = {hJoint.toFixed(3)} b (saves{' '}
              {(((2 - hJoint) / 2) * 100).toFixed(1)}%)
            </span>
          </div>
        )}

        {/* Step Banner */}
        <div className={`state-step-summary ${bannerClass}`} style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            {showVerdict &&
              (preset.isOkVerdict ? (
                <CheckCircle2 size={15} color="var(--ok)" />
              ) : (
                <AlertTriangle size={15} color="var(--warn)" />
              ))}
            <strong>
              {STEP_LABELS[step]} — {preset.title}:
            </strong>
          </div>
          <div style={{ marginTop: '0.2rem', fontSize: '0.8rem' }}>{preset.stepSummaries[step]}</div>
          {showVerdict && (
            <div className="mono" style={{ marginTop: '0.28rem', fontSize: '0.74rem', opacity: 0.9 }}>
              Verdict: {preset.verdictDetail}
            </div>
          )}
        </div>

        {/* SVG Canvas */}
        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label={preset.title}
          >
            {presetId === 'polar-4bit-tree' && (
              <g className="pol-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  4-Bit Arıkan Polarization Tree (BEC(ε = {becEps.toFixed(2)}), 4 Raw Wires → Polarized Channels)
                </text>
                <text x="20" y="38" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Stage 0: 4 × I(W)={(1 - becEps).toFixed(2)} → Stage 1: [W⁻, W⁺] → Stage 2: [W⁻⁻, W⁻⁺, W⁺⁻, W⁺⁺]
                </text>

                {[
                  { name: 'u₁ (W⁻⁻)', cap: capMM, y: 66 },
                  { name: 'u₂ (W⁻⁺)', cap: capMP, y: 110 },
                  { name: 'u₃ (W⁺⁻)', cap: capPM, y: 154 },
                  { name: 'u₄ (W⁺⁺)', cap: capPP, y: 198 },
                ].map((ch, idx) => {
                  const barW = Math.max(6, ch.cap * 270);
                  const tone = idx < 2 ? 'var(--danger)' : 'var(--ok)';
                  return (
                    <g key={ch.name}>
                      <rect x="24" y={ch.y - 14} width="118" height="28" rx="6" fill="var(--bg-subtle)" stroke={tone} />
                      <text x="83" y={ch.y + 4} textAnchor="middle" fontSize="8.4" fontWeight="700" fontFamily="var(--font-mono)" fill={tone}>
                        {ch.name}
                      </text>

                      {/* Stage 1 node */}
                      {showSetup && (
                        <>
                          <line x1="142" y1={ch.y} x2="206" y2={ch.y} stroke="var(--border-strong)" strokeWidth="1.5" />
                          <rect x="206" y={ch.y - 14} width="128" height="28" rx="6" fill="var(--bg-subtle)" stroke="var(--accent)" />
                          <text x="270" y={ch.y + 4} textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--accent)">
                            {idx < 2 ? `W⁻: I=${(1 - epsMinus).toFixed(3)}` : `W⁺: I=${(1 - epsPlus).toFixed(3)}`}
                          </text>
                        </>
                      )}

                      {/* Capacity bar */}
                      <rect x="358" y={ch.y - 10} width="270" height="20" rx="4" fill="var(--bg-subtle)" stroke="var(--border)" />
                      {showRates && (
                        <rect x="358" y={ch.y - 10} width={barW} height="20" rx="4" fill={tone} opacity="0.85" />
                      )}
                      <text x="640" y={ch.y + 4} fontSize="8.1" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                        {showRates ? `I = ${ch.cap.toFixed(4)} (${idx < 2 ? 'Freeze=0' : 'Info Bit'})` : `Raw I = ${(1 - becEps).toFixed(2)}`}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {presetId === 'cascl-vs-ldpc' && (
              <g className="pol-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Short-Block Control Channel (N = 128, k = 64, R = 0.5) — Polar SC vs. CA-SCL vs. QC-LDPC
                </text>
                <text x="20" y="38" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Relative BLER at 3.0 dB (shorter bar = fewer errors) vs. Hardware Decoder Latency &amp; Throughput
                </text>

                {[
                  {
                    title: '1. Plain Polar SC (L = 1)',
                    bler: '~1.4 × 10⁻² (Weak at N=128)',
                    lat: 'Sequential O(N log N) · No list sort',
                    w: 168,
                    tone: 'var(--warn)',
                    y: 66,
                  },
                  {
                    title: '2. 5G NR Polar CA-SCL (L = 8 + CRC-11)',
                    bler: '~9.0 × 10⁻⁴ (Zero error floor!)',
                    lat: 'L=8 path forks + CRC check (N ≤ 1024)',
                    w: 64,
                    tone: 'var(--ok)',
                    y: 122,
                  },
                  {
                    title: '3. Short QC-LDPC (Min-Sum, 20 iters)',
                    bler: '~2.5 × 10⁻³ (4-cycle trapping floor)',
                    lat: 'Parallel barrel-shifter (Wins N ≥ 4096)',
                    w: 108,
                    tone: 'var(--accent)',
                    y: 178,
                  },
                ].map((row) => (
                  <g key={row.title}>
                    <rect x="24" y={row.y - 12} width="772" height="44" rx="7" fill="var(--bg-subtle)" stroke={row.tone} />
                    <text x="40" y={row.y + 6} fontSize="9" fontWeight="700" fill={row.tone}>
                      {row.title}
                    </text>
                    <text x="40" y={row.y + 22} fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {row.lat}
                    </text>
                    {showSetup && (
                      <>
                        <rect x="372" y={row.y - 1} width="184" height="18" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                        <rect x="372" y={row.y - 1} width={row.w} height="18" rx="4" fill={row.tone} opacity="0.85" />
                        <text x="568" y={row.y + 12} fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                          {showRates ? row.bler : 'Click Next'}
                        </text>
                      </>
                    )}
                  </g>
                ))}
              </g>
            )}

            {presetId === 'slepian-wolf-logs' && (
              <g className="pol-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Slepian–Wolf Distributed Rate Region (R₁ ≥ H(X|Y), R₂ ≥ H(Y|X), R₁+R₂ ≥ H(X,Y))
                </text>
                <text x="20" y="38" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Zone A &amp; Zone B compress independently; joint collector recovers both losslessly!
                </text>

                {/* Left: Dynamic Rate Region Graph (origin 66,208; scale r in [0..1.55] -> x: +160px/bit, y: -96px/bit) */}
                {(() => {
                  const sx = (r: number) => 66 + r * 160;
                  const sy = (r: number) => 208 - r * 96;
                  const xCond = sx(hCond);
                  const yCond = sy(hCond);
                  const xOne = sx(1.0);
                  const yOne = sy(1.0);
                  return (
                    <>
                      <rect x="24" y="52" width="380" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                      <line x1="66" y1="208" x2="366" y2="208" stroke="var(--text-muted)" strokeWidth="1.5" />
                      <line x1="66" y1="208" x2="66" y2="66" stroke="var(--text-muted)" strokeWidth="1.5" />
                      <text x="366" y="223" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">R₁ (bits)</text>
                      <text x="58" y="74" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

                      {showSetup && (
                        <polygon
                          points={`${xCond},70 356,70 356,${yCond} ${xOne},${yCond} ${xCond},${yOne}`}
                          fill="var(--ok-soft)"
                          stroke="var(--ok)"
                          strokeWidth="2"
                        />
                      )}

                      {/* Naive corner (1, 1) */}
                      <circle cx={xOne} cy={yOne} r="5" fill="var(--danger)" />
                      <text x={xOne + 8} y={yOne - 4} fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                        Naive (1.0, 1.0) = 2.00 b
                      </text>

                      {showRates && (
                        <>
                          <circle cx={xOne} cy={yCond} r="5.5" fill="var(--ok)" />
                          <text x={xOne + 8} y={Math.min(200, yCond + 12)} fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                            (1.00, {hCond.toFixed(2)})
                          </text>
                          <circle cx={xCond} cy={yOne} r="5.5" fill="var(--ok)" />
                          <text
                            x={hCond > 0.72 ? xCond - 8 : xCond + 8}
                            y={hCond > 0.72 ? yOne + 14 : yOne - 8}
                            textAnchor={hCond > 0.72 ? 'end' : 'start'}
                            fontSize="7.5"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill="var(--ok)"
                          >
                            ({hCond.toFixed(2)}, 1.00)
                          </text>
                        </>
                      )}
                    </>
                  );
                })()}

                {/* Right summary */}
                <rect x="424" y="52" width="372" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" />
                <text x="442" y="76" fontSize="9.5" fontWeight="700" fill="var(--accent)">
                  Syndrome Binning Achieves Joint Entropy H(X,Y)
                </text>
                <text x="442" y="102" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
                  1. Marginal Sum H(X)+H(Y): 2.000 bits/event
                </text>
                <text x="442" y="126" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)">
                  2. Conditional H(X|Y) = H(Y|X): {hCond.toFixed(3)} bits/event
                </text>
                <text x="442" y="150" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  3. Slepian–Wolf Min Sum: {hJoint.toFixed(3)} bits/event
                </text>
                <text x="442" y="178" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Zone B sends only H(Y|X)-rate Polar/LDPC syndrome bits;
                </text>
                <text x="442" y="194" fontSize="7.9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  collector uses X as side-info to decode Y cleanly!
                </text>
              </g>
            )}

            {presetId === 'mac-pentagon-sic' && (
              <g className="pol-lab-anim">
                <text x="20" y="22" fontSize="11" fontWeight="700" fill="var(--text)">
                  Gaussian Multiple-Access Channel (MAC) Pentagon (S₁ = 3, S₂ = 3) vs. 50/50 TDMA
                </text>
                <text x="20" y="38" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  R₁ ≤ 1.000 b · R₂ ≤ 1.000 b · Sum R₁+R₂ ≤ ½ log₂(1 + 3 + 3) = 1.404 bits/use
                </text>

                {/* Pentagon plot */}
                <rect x="24" y="52" width="380" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                <line x1="66" y1="206" x2="366" y2="206" stroke="var(--text-muted)" strokeWidth="1.5" />
                <line x1="66" y1="206" x2="66" y2="66" stroke="var(--text-muted)" strokeWidth="1.5" />
                <text x="366" y="221" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">R₁ (bits/use)</text>
                <text x="58" y="74" textAnchor="end" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">R₂</text>

                {/* TDMA line (0,1) to (1,0) */}
                <line x1="66" y1="90" x2="296" y2="206" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 3" />
                <circle cx="181" cy="148" r="5" fill="var(--warn)" />
                <text x="173" y="163" textAnchor="end" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                  TDMA (0.50, 0.50)
                </text>

                {showSetup && (
                  <polygon
                    points="66,206 66,90 159,90 296,159 296,206"
                    fill="var(--accent-soft)"
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                )}
                {showRates && (
                  <>
                    <circle cx="159" cy="90" r="5.5" fill="var(--ok)" />
                    <text x="166" y="84" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      SIC Corner A (0.404, 1.000)
                    </text>
                    <circle cx="296" cy="159" r="5.5" fill="var(--ok)" />
                    <text x="304" y="155" fontSize="7.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      SIC B
                    </text>
                    <text x="304" y="166" fontSize="7.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                      (1.000, 0.404)
                    </text>
                  </>
                )}

                <rect x="424" y="52" width="372" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" />
                <text x="442" y="76" fontSize="9.5" fontWeight="700" fill="var(--ok)">
                  Successive Interference Cancellation (SIC)
                </text>
                <text x="442" y="102" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  1. Decode User 1 treating User 2 as noise:
                </text>
                <text x="454" y="118" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)">
                  R₁ = ½ log₂(1 + 3/(1+3)) = 0.404 b/use
                </text>
                <text x="442" y="142" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
                  2. Subtract User 1 codeword cleanly from Y:
                </text>
                <text x="454" y="158" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
                  R₂ = ½ log₂(1 + 3) = 1.000 b/use
                </text>
                <text x="442" y="190" fontSize="8.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                  Total = 1.404 b/use (+40.4% over 50/50 TDMA!)
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>
    </CustomLab>
  );
}
