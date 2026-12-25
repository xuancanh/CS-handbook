import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Network,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'classic-tls13'
  | 'hybrid-kem-ecdsa'
  | 'full-pqc-mldsa'
  | 'lwe-noise-margin';

type PredictionChoice =
  | 'single-pkt-1rtt'
  | 'ch-splits-iw10-safe'
  | 'iw10-overflow-extra-rtt'
  | 'lwe-decaps-reject';

interface HandshakePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  cipherTag: string;
  kemLabel: string;
  sigLabel: string;
  clientKeyShareBytes: number;
  serverKeyShareBytes: number;
  sigPubKeyBytes: number;
  sigBytes: number;
  defaultEta: number;
  defaultPerturb: number;
  hndlSafe: boolean;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
}

const Q_MOD = 3329;
const DECODING_THRESHOLD = Math.floor(Q_MOD / 4); // 832

const PRESETS: Record<PresetId, HandshakePreset> = {
  'classic-tls13': {
    id: 'classic-tls13',
    shortLabel: '1. Classic TLS 1.3',
    title: 'Baseline: X25519 Key Share + ECDSA P-256 Certificate Chain',
    cipherTag: 'TLS 1.3 (RFC 8446) · X25519 (32 B) + ECDSA P-256 (64 B sig)',
    kemLabel: 'X25519 (32 B share)',
    sigLabel: 'ECDSA P-256 (65 B pk / 64 B sig)',
    clientKeyShareBytes: 32,
    serverKeyShareBytes: 32,
    sigPubKeyBytes: 65,
    sigBytes: 64,
    defaultEta: 2,
    defaultPerturb: 0,
    hndlSafe: false,
    truth: 'single-pkt-1rtt',
    stepSummaries: [
      'Client sends a classic 32 B X25519 key share inside a ~340 B ClientHello; Server responds with ServerHello + EncryptedExtensions + ECDSA leaf/intermediate certs + CertificateVerify + Finished. Predict the wire & quantum outcome.',
      'ClientHello (~340 B) fits inside 1 TCP MSS segment. Server first flight (~2,450 B) uses just 2 segments—16.8% of TCP IW10 (14,600 B). Zero extra RTTs, zero middlebox friction.',
      'No LWE lattice decoding occurs here; X25519 relies on Curve25519 ECDLP. Any adversary recording this handshake today can recover the session key later via Shor’s algorithm (HNDL exposed).',
      'Baseline Confirmed: Fast 1-RTT wire efficiency, but vulnerable to Harvest Now, Decrypt Later (HNDL).',
    ],
  },
  'hybrid-kem-ecdsa': {
    id: 'hybrid-kem-ecdsa',
    shortLabel: '2. Hybrid X25519MLKEM768',
    title: 'Production Rollout: Hybrid X25519MLKEM768 + ECDSA P-256 Chain',
    cipherTag: 'X25519MLKEM768 (1,216 B cli / 1,120 B srv) + ECDSA P-256 certs',
    kemLabel: 'X25519MLKEM768 (32 + 1,184 B)',
    sigLabel: 'ECDSA P-256 (64 B sig)',
    clientKeyShareBytes: 1216, // 32 + 1184
    serverKeyShareBytes: 1120, // 32 + 1088
    sigPubKeyBytes: 65,
    sigBytes: 64,
    defaultEta: 2,
    defaultPerturb: 0,
    hndlSafe: true,
    truth: 'ch-splits-iw10-safe',
    stepSummaries: [
      'Client sends X25519MLKEM768 (32 B + 1,184 B = 1,216 B key_share) inside ClientHello (~1,524 B total), while Server keeps classical ECDSA certs. Predict how TCP segments and IW10 behave.',
      'ClientHello (1,524 B) crosses the 1,460 B IPv4 MSS boundary and splits into 2 TCP segments! However, the Server flight (~3,538 B) still consumes only ~24.2% of TCP IW10 (14,600 B).',
      'ML-KEM-768 decapsulation runs over Z₃₃₂₉[X]/(X²⁵⁶+1) with η=2 noise well below the 832 decoding ceiling, and FO re-encryption verifies c == c′ cleanly.',
      'Sweet Spot Confirmed: ClientHello splits across 2 TCP packets, yet Server flight stays far below IW10 (0 extra RTT stalls) while neutralizing HNDL!',
    ],
  },
  'full-pqc-mldsa': {
    id: 'full-pqc-mldsa',
    shortLabel: '3. Full ML-KEM + ML-DSA-65',
    title: 'Full PQ Auth: X25519MLKEM768 + ML-DSA-65 Leaf & Intermediate Certs',
    cipherTag: 'FIPS 203 ML-KEM-768 + FIPS 204 ML-DSA-65 (1,952 B pk / 3,309 B sig)',
    kemLabel: 'X25519MLKEM768 (32 + 1,184 B)',
    sigLabel: 'ML-DSA-65 (1,952 B pk / 3,309 B sig)',
    clientKeyShareBytes: 1216,
    serverKeyShareBytes: 1120,
    sigPubKeyBytes: 1952,
    sigBytes: 3309,
    defaultEta: 2,
    defaultPerturb: 0,
    hndlSafe: true,
    truth: 'iw10-overflow-extra-rtt',
    stepSummaries: [
      'Now upgrade BOTH key exchange (X25519MLKEM768) AND the certificate chain (leaf + intermediate certs + CertificateVerify) to NIST FIPS 204 ML-DSA-65. Predict what happens to TCP IW10.',
      'Each ML-DSA-65 hop adds 1,952 B pk + 3,309 B signature = 5,261 B! Across leaf, intermediate, and CertificateVerify, the Server flight swells past 16,000 B—overflowing TCP IW10 (14,600 B)!',
      'Because the server’s CWND caps its initial burst at 10 MSS segments (14,600 B), the remaining bytes pause until the client ACKs—adding an entire +1 RTT handshake stall!',
      'IW10 Overflow Confirmed: Full PQ cert chains inflate server flights past 14.6 KB, explaining why TLS deploys hybrid KEMs first and investigates Merkle Tree Certificates / cert compression for PQ auth.',
    ],
  },
  'lwe-noise-margin': {
    id: 'lwe-noise-margin',
    shortLabel: '4. LWE Error Margin',
    title: 'Module-LWE Noise Ceiling & FIPS 203 Implicit Rejection (q = 3329)',
    cipherTag: 'ML-KEM-768 Ring Z₃₃₂₉[X]/(X²⁵⁶+1) · Threshold ⌊q/4⌋ = 832',
    kemLabel: 'ML-KEM-768 (k=3, q=3329)',
    sigLabel: 'ECDSA P-256 (focus: LWE Decaps)',
    clientKeyShareBytes: 1216,
    serverKeyShareBytes: 1120,
    sigPubKeyBytes: 65,
    sigBytes: 64,
    defaultEta: 4,
    defaultPerturb: 790,
    hndlSafe: true,
    truth: 'lwe-decaps-reject',
    stepSummaries: [
      'An adversary modifies a single ciphertext coefficient in ML-KEM-768, injecting Δe = 790 perturbation on top of natural CBD noise (η = 4) in Z₃₃₂₉. Predict what happens during FO decapsulation.',
      'Wire footprint stays identical (1,088 B ciphertext), because ML-KEM ciphertexts are fixed-size compressed polynomials regardless of noise magnitude.',
      'During K-PKE decryption, total accumulated error |e_total| crosses ⌊3329/4⌋ = 832, flipping decoded message bit m′ ≠ m! Re-encryption produces c′ ≠ c.',
      'FO Implicit Rejection Confirmed: Rather than leaking a decryption-failure oracle, ML-KEM.Decaps outputs pseudorandom K̄ = J(z ‖ c) in constant time.',
    ],
  },
};

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'single-pkt-1rtt': '1-pkt ClientHello, IW10 safe, HNDL exposed',
  'ch-splits-iw10-safe': 'ClientHello splits (2 pkts), Server fits IW10, HNDL safe',
  'iw10-overflow-extra-rtt': 'Server overflows IW10 (14.6 KB) → +1 extra RTT',
  'lwe-decaps-reject': 'Error > 832 flips bit → FO implicit rejection K̄',
};

const STEP_TITLES = [
  'Step 0 · Predict',
  'Step 1 · Wire & IW10 Budget',
  'Step 2 · LWE Noise & FO Check',
  'Step 3 · Synthesis Verdict',
];

function wrapModQ(x: number): number {
  const r = ((x % Q_MOD) + Q_MOD) % Q_MOD;
  return r;
}

function centeredModQ(x: number): number {
  const r = wrapModQ(x);
  return r > Q_MOD / 2 ? r - Q_MOD : r;
}

export function PqcHandshakeBudgetLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('hybrid-kem-ecdsa');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [mssBytes, setMssBytes] = useState<number>(1460);
  const [certChainHops, setCertChainHops] = useState<number>(2); // leaf + intermediate
  const [etaBound, setEtaBound] = useState<number>(2);
  const [injectedNoise, setInjectedNoise] = useState<number>(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      gsap.fromTo(
        rootRef.current.querySelectorAll('.pqc-lab-anim'),
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { scope: rootRef, dependencies: [presetId, step, mssBytes, certChainHops, etaBound, injectedNoise, reducedMotion] }
  );

  const wireBudget = useMemo(() => {
    // TLS 1.3 ClientHello fixed overhead (~308 B for record header, random, cipher suites, SNI, ALPN, extensions)
    const chFixedOverhead = 308;
    const clientHelloBytes = chFixedOverhead + preset.clientKeyShareBytes;
    const clientSegments = Math.ceil(clientHelloBytes / mssBytes);

    // Server Flight: ServerHello (90 B + keyShare) + EncryptedExtensions (45 B) + Certificate(s) + CertificateVerify + Finished (52 B)
    const serverHelloBytes = 90 + preset.serverKeyShareBytes;
    const perCertOverhead = 680; // ASN.1 metadata, SANs, SCTs, issuer/subject
    const certsBytes = certChainHops * (perCertOverhead + preset.sigPubKeyBytes + preset.sigBytes);
    const certVerifyBytes = 8 + preset.sigBytes;
    const handshakeMetaBytes = 45 + 52; // EncryptedExtensions + Finished + record headers
    const serverFlightBytes = serverHelloBytes + certsBytes + certVerifyBytes + handshakeMetaBytes;

    const iw10Bytes = 10 * mssBytes;
    const serverSegments = Math.ceil(serverFlightBytes / mssBytes);
    const overflowsIw10 = serverFlightBytes > iw10Bytes;
    const iw10Pct = Math.round((serverFlightBytes / iw10Bytes) * 100);

    return {
      clientHelloBytes,
      clientSegments,
      serverHelloBytes,
      certsBytes,
      certVerifyBytes,
      serverFlightBytes,
      iw10Bytes,
      serverSegments,
      overflowsIw10,
      iw10Pct,
    };
  }, [preset, mssBytes, certChainHops]);

  const lweCheck = useMemo(() => {
    // Deterministic Module-LWE toy scalar projection in Z_3329 representing one decoded bit m = 1
    // Secret vector dot residual + honest CBD noise + optional channel tampering Δe
    const mBit = 1;
    const encodedMsg = mBit * Math.floor(Q_MOD / 2); // 1664
    // Honest residual across k=3 polynomials scaled deterministically by etaBound
    const naturalNoise = etaBound * 48; // e.g., eta=2 -> 96, eta=4 -> 192
    const totalError = naturalNoise + injectedNoise;
    const rawDiff = wrapModQ(encodedMsg + totalError);
    const distFromZero = Math.abs(centeredModQ(rawDiff));
    const distFromHalfQ = Math.abs(centeredModQ(rawDiff - Math.floor(Q_MOD / 2)));
    const decodedBit = distFromHalfQ < distFromZero ? 1 : 0;
    const bitFlipped = decodedBit !== mBit;
    const marginRemaining = DECODING_THRESHOLD - Math.abs(centeredModQ(totalError));

    return {
      mBit,
      encodedMsg,
      naturalNoise,
      injectedNoise,
      totalError,
      rawDiff,
      decodedBit,
      bitFlipped,
      marginRemaining,
    };
  }, [etaBound, injectedNoise]);

  const effectiveTruth: PredictionChoice = useMemo(() => {
    if (lweCheck.bitFlipped) return 'lwe-decaps-reject';
    if (wireBudget.overflowsIw10) return 'iw10-overflow-extra-rtt';
    if (wireBudget.clientSegments > 1 && preset.hndlSafe) return 'ch-splits-iw10-safe';
    return 'single-pkt-1rtt';
  }, [lweCheck.bitFlipped, wireBudget.overflowsIw10, wireBudget.clientSegments, preset.hndlSafe]);

  const handleSelectPreset = (id: PresetId) => {
    const next = PRESETS[id];
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setEtaBound(next.defaultEta);
    setInjectedNoise(next.defaultPerturb);
  };

  const handleReset = () => {
    setStep(0);
    setPrediction(null);
    setMssBytes(1460);
    setCertChainHops(2);
    setEtaBound(preset.defaultEta);
    setInjectedNoise(preset.defaultPerturb);
  };

  const predictionMatched = prediction === effectiveTruth;
  const bannerClass =
    step < 3
      ? 'lab-banner--info'
      : effectiveTruth === 'lwe-decaps-reject'
      ? 'lab-banner--danger'
      : effectiveTruth === 'iw10-overflow-extra-rtt' || !preset.hndlSafe
      ? 'lab-banner--warn'
      : 'lab-banner--ok';

  return (
    <CustomLab
      title="TLS 1.3 PQC Wire Budget, IW10 & LWE Error-Margin Lab"
      badge="Step-0 POE · RFC 8446 / FIPS 203 / FIPS 204"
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
        {/* Preset Row */}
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

          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`step-btn ${mssBytes === 1460 ? 'active' : ''}`}
              onClick={() => setMssBytes(1460)}
            >
              IPv4 MSS 1460 B
            </button>
            <button
              type="button"
              className={`step-btn ${mssBytes === 1440 ? 'active' : ''}`}
              onClick={() => setMssBytes(1440)}
            >
              IPv6 MSS 1440 B
            </button>
            <button
              type="button"
              className={`step-btn ${certChainHops === 2 ? 'active' : ''}`}
              onClick={() => setCertChainHops((h) => (h === 2 ? 3 : 2))}
            >
              Cert Chain: {certChainHops} hops
            </button>
          </div>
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
              {preset.cipherTag}
            </div>
          </div>
          <span className="status-pill status-pill--pilot">{STEP_TITLES[step]}</span>
        </div>

        {/* Step 0: Predict */}
        {step === 0 && (
          <div className="pqc-lab-anim panel-box" style={{ borderColor: 'var(--accent-border)' }}>
            <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
              <HelpCircle size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
              Predict Before Advancing (POE Hypothesis)
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
              {preset.stepSummaries[0]}
            </p>
            <div className="lab-grid-2" style={{ gap: '0.5rem', marginBottom: '0.65rem' }}>
              <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Key Exchange / Signature Profile
                </div>
                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                  {preset.kemLabel} · {preset.sigLabel}
                </div>
              </div>
              <div className="panel-box" style={{ padding: '0.5rem 0.7rem' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Transport &amp; Lattice Ceilings
                </div>
                <div className="mono" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                  MSS {mssBytes} B · IW10 {10 * mssBytes} B · LWE ⌊q/4⌋ = {DECODING_THRESHOLD}
                </div>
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
                Locked prediction: “{PREDICTION_LABELS[prediction]}”. Click Next to measure the wire &amp; LWE trace.
              </div>
            )}
          </div>
        )}

        {/* Step 1: Wire & TCP IW10 Budget */}
        {step >= 1 && (
          <div className="pqc-lab-anim lab-grid-2" style={{ alignItems: 'start' }}>
            <div className="panel-box" style={{ borderColor: wireBudget.clientSegments > 1 ? 'var(--warn-border)' : 'var(--ok-border)' }}>
              <div className="panel-box-title" style={{ color: wireBudget.clientSegments > 1 ? 'var(--warn)' : 'var(--ok)' }}>
                <Network size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} />
                ClientHello Wire Size vs TCP MSS ({mssBytes} B)
              </div>
              <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                <div>
                  <strong>Fixed TLS 1.3 Overhead:</strong> 308 B · <strong>key_share:</strong>{' '}
                  {preset.clientKeyShareBytes} B
                </div>
                <div className="mono">
                  Total ClientHello = <strong>{wireBudget.clientHelloBytes} B</strong> →{' '}
                  <strong style={{ color: wireBudget.clientSegments > 1 ? 'var(--warn)' : 'var(--ok)' }}>
                    {wireBudget.clientSegments} TCP segment{wireBudget.clientSegments > 1 ? 's' : ''}
                  </strong>
                </div>
              </div>
              <div className="metric-track" style={{ marginTop: '0.55rem', height: 10 }}>
                <div
                  className="metric-fill"
                  style={{
                    width: `${Math.min(100, (wireBudget.clientHelloBytes / (2 * mssBytes)) * 100)}%`,
                    background: wireBudget.clientSegments > 1 ? 'var(--warn)' : 'var(--ok)',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                {wireBudget.clientSegments > 1
                  ? `Exceeds 1 MSS (${mssBytes} B): splits into 2 packets (watch legacy DPI middleboxes).`
                  : `Fits cleanly inside 1 TCP packet (< ${mssBytes} B).`}
              </div>
            </div>

            <div className="panel-box" style={{ borderColor: wireBudget.overflowsIw10 ? 'var(--danger-border)' : 'var(--teal-border)' }}>
              <div className="panel-box-title" style={{ color: wireBudget.overflowsIw10 ? 'var(--danger)' : 'var(--teal)' }}>
                Server First Flight vs TCP IW10 ({wireBudget.iw10Bytes.toLocaleString()} B)
              </div>
              <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                <div>
                  <strong>ServerHello:</strong> {wireBudget.serverHelloBytes} B ·{' '}
                  <strong>Certs ({certChainHops}):</strong> {wireBudget.certsBytes.toLocaleString()} B ·{' '}
                  <strong>CertVerify:</strong> {wireBudget.certVerifyBytes} B
                </div>
                <div className="mono">
                  Server Flight = <strong>{wireBudget.serverFlightBytes.toLocaleString()} B</strong> (
                  {wireBudget.serverSegments} pkts · {wireBudget.iw10Pct}% of IW10)
                </div>
              </div>
              <div className="metric-track" style={{ marginTop: '0.55rem', height: 10 }}>
                <div
                  className="metric-fill"
                  style={{
                    width: `${Math.min(100, wireBudget.iw10Pct)}%`,
                    background: wireBudget.overflowsIw10 ? 'var(--danger)' : 'var(--teal)',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                {wireBudget.overflowsIw10
                  ? `Overflow! Server pauses after 10 packets (${wireBudget.iw10Bytes.toLocaleString()} B) waiting for ACK → +1 extra RTT.`
                  : `Fits inside TCP IW10 initial window → 0 extra RTT congestion stalls!`}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Interactive LWE Noise & FO Re-encryption Explorer */}
        {step >= 2 && (
          <div className="pqc-lab-anim panel-box" style={{ borderColor: lweCheck.bitFlipped ? 'var(--danger-border)' : 'var(--purple-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <div className="panel-box-title" style={{ color: lweCheck.bitFlipped ? 'var(--danger)' : 'var(--purple)', marginBottom: 0 }}>
                Module-LWE Error-Margin &amp; FO Re-Encryption Explorer (Z₃₃₂₉, Threshold ⌊q/4⌋ = {DECODING_THRESHOLD})
              </div>
              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`step-btn ${etaBound === 2 ? 'active' : ''}`}
                  onClick={() => setEtaBound(2)}
                >
                  η = 2 (ML-KEM-768)
                </button>
                <button
                  type="button"
                  className={`step-btn ${etaBound === 4 ? 'active' : ''}`}
                  onClick={() => setEtaBound(4)}
                >
                  η = 4 (Wider Noise)
                </button>
                <button
                  type="button"
                  className={`step-btn ${injectedNoise === 0 ? 'active' : ''}`}
                  onClick={() => setInjectedNoise(0)}
                >
                  Δe = 0 (Clean)
                </button>
                <button
                  type="button"
                  className={`step-btn ${injectedNoise === 790 ? 'active' : ''}`}
                  onClick={() => setInjectedNoise(790)}
                >
                  Inject Δe = 790
                </button>
              </div>
            </div>

            <div className="lab-grid-2" style={{ gap: '0.6rem', fontSize: '0.78rem' }}>
              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="mono" style={{ color: 'var(--text-secondary)' }}>
                  Target bit <strong>m = 1</strong> → Encoded: <strong>{lweCheck.encodedMsg}</strong> (≈ q/2)
                </div>
                <div className="mono" style={{ marginTop: '0.25rem' }}>
                  Natural CBD residual: <strong>+{lweCheck.naturalNoise}</strong> · Tamper Δe: <strong>+{lweCheck.injectedNoise}</strong>
                </div>
                <div className="mono" style={{ marginTop: '0.25rem' }}>
                  Total noise |e_total| ={' '}
                  <strong style={{ color: lweCheck.bitFlipped ? 'var(--danger)' : 'var(--ok)' }}>
                    {lweCheck.totalError}
                  </strong>{' '}
                  vs ceiling <strong>{DECODING_THRESHOLD}</strong> (margin: {lweCheck.marginRemaining})
                </div>
              </div>

              <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
                <div className="mono">
                  Noisy phase (v − sᵀu) mod 3329 = <strong>{lweCheck.rawDiff}</strong> → Decoded{' '}
                  <strong style={{ color: lweCheck.bitFlipped ? 'var(--danger)' : 'var(--ok)' }}>
                    m′ = {lweCheck.decodedBit}
                  </strong>
                </div>
                <div style={{ marginTop: '0.3rem', color: lweCheck.bitFlipped ? 'var(--danger)' : 'var(--ok)', fontWeight: 600 }}>
                  {lweCheck.bitFlipped
                    ? 'Bit flipped (m′ ≠ m)! FO re-encryption c′ ≠ c → Implicit rejection outputs K̄ = J(z ‖ c).'
                    : 'Inside (-832, +832) decoding zone → m′ = m, c′ == c → Honest shared secret K accepted.'}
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
            ) : effectiveTruth === 'lwe-decaps-reject' ? (
              <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : effectiveTruth === 'iw10-overflow-extra-rtt' || !preset.hndlSafe ? (
              <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ fontSize: '0.84rem' }}>
              <strong>{STEP_TITLES[step]}: </strong>
              {preset.stepSummaries[step]}
              {step === 3 && prediction && (
                <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>
                  {predictionMatched
                    ? `Your Step-0 prediction matched (“${PREDICTION_LABELS[prediction]}”).`
                    : `Your Step-0 prediction was “${PREDICTION_LABELS[prediction]}”; observed outcome is “${PREDICTION_LABELS[effectiveTruth]}”.`}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
