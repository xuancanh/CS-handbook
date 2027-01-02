import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCheck2, RotateCcw, ShieldAlert } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'watermark' | 'c2pa';

// Abramowitz & Stegun 7.1.26 standard normal CDF approximation (error < 7.5e-8)
function normCdf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t);
  const erf = 1 - poly * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * erf);
}

export function WatermarkC2paCalibrationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('watermark');

  // Tab 1: Statistical Watermark & Base-Rate Calibration
  const [tokensT, setTokensT] = useState(120); // 12..300
  const [gammaPct, setGammaPct] = useState(50); // 15..75 %
  const [deltaBias, setDeltaBias] = useState(2.0); // 0.5..4.0
  const [scrubPct, setScrubPct] = useState(15); // 0..80 % paraphrase attenuation
  const [zThresh, setZThresh] = useState(3.5); // 1.5..5.5
  const [aiPrevalencePct, setAiPrevalencePct] = useState(2.0); // 0.2..40 %

  // Tab 2: C2PA + Soft Binding Triage
  const [trustedCert, setTrustedCert] = useState(true);
  const [metadataStripped, setMetadataStripped] = useState(false);
  const [pixelTampered, setPixelTampered] = useState(false);
  const [softBindingMatch, setSoftBindingMatch] = useState(true);
  const [watermarkDetected, setWatermarkDetected] = useState(true);
  const [claimType, setClaimType] = useState<'camera' | 'genai'>('genai');

  const wmStats = useMemo(() => {
    const gamma = gammaPct / 100;
    const sigma = Math.sqrt(tokensT * gamma * (1 - gamma));
    // Softmax logit shift probability boost under representative entropy:
    // effective logit shift moderated by token entropy (approx 0.65 * delta) and scrubbing
    const effDelta = deltaBias * 0.65 * (1 - (scrubPct / 100) * 0.88);
    const pGreenWatermarked = (gamma * Math.exp(effDelta)) / (gamma * Math.exp(effDelta) + (1 - gamma));
    const muAiZ = ((pGreenWatermarked - gamma) * tokensT) / Math.max(sigma, 1e-6);

    // Under H0 (human), Z ~ N(0, 1); under H1 (AI), Z ~ N(muAiZ, sdRatio)
    const sigmaAi = Math.sqrt(tokensT * pGreenWatermarked * (1 - pGreenWatermarked)) / Math.max(sigma, 1e-6);
    const fpr = Math.max(1e-8, 1 - normCdf(zThresh));
    const tpr = 1 - normCdf((zThresh - muAiZ) / Math.max(sigmaAi, 0.25));

    const pi = aiPrevalencePct / 100;
    const tpMass = pi * tpr;
    const fpMass = (1 - pi) * fpr;
    const ppv = tpMass + fpMass > 0 ? tpMass / (tpMass + fpMass) : 0;
    const falseAccusationsPer100k = Math.round((1 - pi) * fpr * 100000);

    return {
      gamma,
      sigma,
      pGreenWatermarked,
      muAiZ,
      fpr,
      tpr,
      ppv,
      falseAccusationsPer100k,
    };
  }, [tokensT, gammaPct, deltaBias, scrubPct, zThresh, aiPrevalencePct]);

  const c2paState = useMemo(() => {
    const hardHashValid = !metadataStripped && !pixelTampered;
    const certValid = !metadataStripped && trustedCert;

    let badgeTone: 'ok' | 'warn' | 'danger' = 'warn';
    let headline = '';
    let detail = '';

    if (!metadataStripped && !trustedCert) {
      badgeTone = 'danger';
      headline = 'UNTRUSTED / SPOOFED MANIFEST (Signature Valid, Issuer Rejected)';
      detail =
        'Cryptographic signature verifies mathematically against the embedded key, but the X.509 certificate is self-signed and absent from the C2PA Trust List. Reject provenance claim.';
    } else if (!metadataStripped && pixelTampered && trustedCert) {
      badgeTone = 'danger';
      headline = 'TAMPERED PAYLOAD (c2pa.hash.data Mismatch)';
      detail =
        'Trusted issuer certificate found, but SHA-256 byte hash of media payload fails verification. Frame was edited or spliced without appending a valid c2pa.actions edit manifest.';
    } else if (hardHashValid && certValid) {
      badgeTone = 'ok';
      headline =
        claimType === 'camera'
          ? 'VERIFIED AUTHENTIC CAPTURE (Hard Binding + Trust List)'
          : 'VERIFIED AI-GENERATED MEDIA (Signed Generator Manifest)';
      detail =
        claimType === 'camera'
          ? 'Hardware camera key in C2PA Trust List signed pixel hash at capture; no unrecorded edits detected.'
          : 'Trusted generative model provider signed c2pa.actions (trained/generated assertion) + Do-Not-Train/Provenance metadata intact.';
    } else if (metadataStripped && (softBindingMatch || watermarkDetected)) {
      badgeTone = 'warn';
      headline = 'HARD BINDING STRIPPED — RECOVERED VIA SOFT BINDING / WATERMARK';
      detail =
        'Social CDN stripped JUMBF/EXIF bytes, breaking SHA-256 manifest verification. Perceptual hash lookup or statistical watermark recovers generator attribution with calibrated confidence.';
    } else {
      badgeTone = 'danger';
      headline = 'UNATTRIBUTED MEDIA (Zero Provenance Available)';
      detail =
        'Manifest stripped and neither soft-binding database match nor statistical watermark triggered. Treat origin as unverified.';
    }

    return { hardHashValid, certValid, badgeTone, headline, detail };
  }, [trustedCert, metadataStripped, pixelTampered, softBindingMatch, watermarkDetected, claimType]);

  const resetAll = () => {
    setTokensT(120);
    setGammaPct(50);
    setDeltaBias(2.0);
    setScrubPct(15);
    setZThresh(3.5);
    setAiPrevalencePct(2.0);
    setTrustedCert(true);
    setMetadataStripped(false);
    setPixelTampered(false);
    setSoftBindingMatch(true);
    setWatermarkDetected(true);
    setClaimType('genai');
  };

  return (
    <CustomLab
      title="Watermark Calibration & C2PA Provenance Triage Lab"
      badge="Ch. 9 Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div className="prim-controls" role="tablist" aria-label="Provenance lab tabs">
        <button
          type="button"
          className={`step-btn ${tab === 'watermark' ? 'active' : ''}`}
          onClick={() => setTab('watermark')}
        >
          1. Watermark z-Score &amp; Base-Rate Calibration
        </button>
        <button
          type="button"
          className={`step-btn ${tab === 'c2pa' ? 'active' : ''}`}
          onClick={() => setTab('c2pa')}
        >
          2. C2PA Manifest &amp; Soft-Binding Triage
        </button>
      </div>

      {tab === 'watermark' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div
            className={`lab-banner ${
              wmStats.ppv >= 0.9 && wmStats.tpr >= 0.75
                ? 'lab-banner--ok'
                : wmStats.ppv < 0.7
                ? 'lab-banner--danger'
                : 'lab-banner--warn'
            }`}
          >
            <div style={{ fontSize: '0.83rem' }}>
              <strong>Calibrated Detector Operating Point:</strong>{' '}
              TPR (Recall) = <span className="mono">{(wmStats.tpr * 100).toFixed(1)}%</span> ·{' '}
              FPR = <span className="mono">{(wmStats.fpr * 100).toFixed(3)}%</span> ·{' '}
              Precision (PPV at {aiPrevalencePct.toFixed(1)}% AI prevalence) ={' '}
              <span className="mono" style={{ fontWeight: 700 }}>
                {(wmStats.ppv * 100).toFixed(1)}%
              </span>
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
              False flags / 100k submissions: {wmStats.falseAccusationsPer100k}
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Watermark Generator &amp; Channel Controls</div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Passage Length T (tokens):</span>
                  <span className="mono">{tokensT} tokens (σ_null = {wmStats.sigma.toFixed(2)})</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={300}
                  step={4}
                  value={tokensT}
                  onChange={(e) => setTokensT(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Green-List Fraction γ:</span>
                  <span className="mono">{gammaPct}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={75}
                  step={5}
                  value={gammaPct}
                  onChange={(e) => setGammaPct(Number(e.target.value))}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Logit Bias δ (Quality vs. Signal):</span>
                  <span className="mono">δ = {deltaBias.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={40}
                  step={5}
                  value={Math.round(deltaBias * 10)}
                  onChange={(e) => setDeltaBias(Number(e.target.value) / 10)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Paraphrase Scrubbing Attack Strength:</span>
                  <span className="mono">{scrubPct}% rewritten</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={80}
                  step={5}
                  value={scrubPct}
                  onChange={(e) => setScrubPct(Number(e.target.value))}
                />
              </label>
            </div>

            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Decision Threshold &amp; Base-Rate Economics</div>

              <label className="slider-control">
                <div className="kv-row">
                  <span>Decision Threshold z_thresh:</span>
                  <span className="mono">z ≥ {zThresh.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={55}
                  step={2}
                  value={Math.round(zThresh * 10)}
                  onChange={(e) => setZThresh(Number(e.target.value) / 10)}
                />
              </label>

              <label className="slider-control">
                <div className="kv-row">
                  <span>True AI Prevalence Base Rate π:</span>
                  <span className="mono">{aiPrevalencePct.toFixed(1)}% of traffic</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={400}
                  step={4}
                  value={Math.round(aiPrevalencePct * 10)}
                  onChange={(e) => setAiPrevalencePct(Number(e.target.value) / 10)}
                />
              </label>

              <div className="kv-list" style={{ marginTop: '0.25rem' }}>
                <div className="kv-row">
                  <span>Expected Watermarked Green Rate:</span>
                  <span className="mono">{(wmStats.pGreenWatermarked * 100).toFixed(1)}% (vs {gammaPct}% null)</span>
                </div>
                <div className="kv-row">
                  <span>Mean Watermarked z-Score:</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                    E[z | AI] = +{wmStats.muAiZ.toFixed(2)}
                  </span>
                </div>
                <div className="kv-row">
                  <span>Separation Margin (E[z | AI] − z_thresh):</span>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 700,
                      color: wmStats.muAiZ >= zThresh ? 'var(--ok)' : 'var(--danger)',
                    }}
                  >
                    {(wmStats.muAiZ - zThresh >= 0 ? '+' : '') + (wmStats.muAiZ - zThresh).toFixed(2)} σ
                  </span>
                </div>
              </div>

              {/* Visual Separation Bar */}
              <div style={{ marginTop: '0.25rem' }}>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                  Null Human Mean (z=0) vs. Threshold (z={zThresh.toFixed(1)}) vs. Watermarked Mean (z={wmStats.muAiZ.toFixed(1)})
                </div>
                <div
                  style={{
                    height: 16,
                    borderRadius: 999,
                    background: 'var(--bg-subtle)',
                    position: 'relative',
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.min(100, Math.max(4, (wmStats.muAiZ / 8) * 100))}%`,
                      height: '100%',
                      background: wmStats.muAiZ >= zThresh ? 'var(--ok)' : 'var(--warn)',
                      opacity: 0.75,
                      transition: reducedMotion ? 'none' : 'width 0.2s ease',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: `${Math.min(98, (zThresh / 8) * 100)}%`,
                      top: 0,
                      bottom: 0,
                      width: 2.5,
                      background: 'var(--danger)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'c2pa' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="prim-controls">
            <button
              type="button"
              className={`step-pill ${claimType === 'genai' ? 'active' : ''}`}
              onClick={() => setClaimType('genai')}
            >
              Origin: Signed GenAI Model
            </button>
            <button
              type="button"
              className={`step-pill ${claimType === 'camera' ? 'active' : ''}`}
              onClick={() => setClaimType('camera')}
            >
              Origin: Hardware Camera Capture
            </button>
          </div>

          <div
            className={`lab-banner ${
              c2paState.badgeTone === 'ok'
                ? 'lab-banner--ok'
                : c2paState.badgeTone === 'danger'
                ? 'lab-banner--danger'
                : 'lab-banner--warn'
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.83rem' }}>
              {c2paState.badgeTone === 'ok' ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : c2paState.badgeTone === 'danger' ? (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <ShieldAlert size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{c2paState.headline}</strong>
                <div style={{ fontSize: '0.79rem', marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                  {c2paState.detail}
                </div>
              </div>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="panel-box-title">Simulate Distribution &amp; Attack Events</div>
              <button
                type="button"
                className={`step-btn ${trustedCert ? 'active' : 'danger-active'}`}
                onClick={() => setTrustedCert((v) => !v)}
              >
                <FileCheck2 size={14} />
                X.509 Issuer Cert: {trustedCert ? 'In Official C2PA Trust List' : 'Self-Signed / Untrusted'}
              </button>
              <button
                type="button"
                className={`step-btn ${metadataStripped ? 'danger-active' : ''}`}
                onClick={() => setMetadataStripped((v) => !v)}
              >
                Social CDN Metadata Strip (JUMBF Removed): {metadataStripped ? 'YES' : 'NO'}
              </button>
              <button
                type="button"
                className={`step-btn ${pixelTampered ? 'danger-active' : ''}`}
                onClick={() => setPixelTampered((v) => !v)}
              >
                Silent Pixel Splice / Re-encode (Breaks SHA-256): {pixelTampered ? 'YES' : 'NO'}
              </button>
              <button
                type="button"
                className={`step-btn ${softBindingMatch ? 'active' : ''}`}
                onClick={() => setSoftBindingMatch((v) => !v)}
              >
                Soft-Binding Perceptual Hash Lookup Match: {softBindingMatch ? 'YES' : 'NO'}
              </button>
              <button
                type="button"
                className={`step-btn ${watermarkDetected ? 'active' : ''}`}
                onClick={() => setWatermarkDetected((v) => !v)}
              >
                Statistical Watermark Signal (z = 4.6): {watermarkDetected ? 'DETECTED' : 'ABSENT'}
              </button>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">Verification Pipeline Telemetry</div>
              <div className="kv-list">
                <div className="kv-row">
                  <span>1. JUMBF Manifest Present:</span>
                  <span className="mono" style={{ color: metadataStripped ? 'var(--warn)' : 'var(--ok)' }}>
                    {metadataStripped ? 'STRIPPED' : 'PRESENT'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>2. Hard Binding (c2pa.hash.data):</span>
                  <span className="mono" style={{ color: c2paState.hardHashValid ? 'var(--ok)' : 'var(--danger)' }}>
                    {metadataStripped ? 'N/A' : c2paState.hardHashValid ? 'MATCH' : 'MISMATCH'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>3. Trust List Chain Validation:</span>
                  <span className="mono" style={{ color: c2paState.certValid ? 'var(--ok)' : 'var(--danger)' }}>
                    {metadataStripped ? 'N/A' : c2paState.certValid ? 'TRUSTED CA' : 'REJECTED'}
                  </span>
                </div>
                <div className="kv-row">
                  <span>4. Soft Binding / Watermark Fallback:</span>
                  <span className="mono">
                    {softBindingMatch || watermarkDetected ? 'POSITIVE SIGNAL' : 'NONE'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
