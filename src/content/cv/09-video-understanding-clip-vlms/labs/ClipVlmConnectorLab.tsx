import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw, Eye, Layers, Sparkles } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'contrastive' | 'connector';
type ContrastiveMode = 'clip' | 'siglip';
type ConnectorKind = 'mlp' | 'pixel-shuffle' | 'qformer' | 'perceiver' | 'early-fusion';

interface ConnectorSpec {
  id: ConnectorKind;
  name: string;
  shortName: string;
  tokensPerTile: number;
  ocrRetention: number; // % proxy
  hallucinationRisk: 'Low' | 'Moderate' | 'Elevated';
  projMflopsPerTile: number;
  summary: string;
  tone: 'accent' | 'teal' | 'purple' | 'warn' | 'ok';
}

const CONNECTOR_SPECS: Record<ConnectorKind, ConnectorSpec> = {
  mlp: {
    id: 'mlp',
    name: '2-Layer MLP Projection (LLaVA-1.5 / AnyRes)',
    shortName: 'MLP Linear/2L',
    tokensPerTile: 576,
    ocrRetention: 96,
    hallucinationRisk: 'Low',
    projMflopsPerTile: 14.2,
    summary:
      'Preserves all 24×24 spatial patch tokens verbatim. Highest OCR & small-object fidelity, but KV cache scales linearly with tile count.',
    tone: 'accent',
  },
  'pixel-shuffle': {
    id: 'pixel-shuffle',
    name: '2×2 Pixel Shuffle + MLP (InternVL / Qwen-VL)',
    shortName: 'Pixel Shuffle 2×2',
    tokensPerTile: 144,
    ocrRetention: 91,
    hallucinationRisk: 'Low',
    projMflopsPerTile: 8.6,
    summary:
      'Packs 2×2 neighboring patches into channel dimension (4D → D), cutting visual tokens 4× while keeping exact 2D spatial layout.',
    tone: 'ok',
  },
  qformer: {
    id: 'qformer',
    name: 'Q-Former Cross-Attention (BLIP-2)',
    shortName: 'Q-Former (32Q)',
    tokensPerTile: 32,
    ocrRetention: 58,
    hallucinationRisk: 'Elevated',
    projMflopsPerTile: 48.5,
    summary:
      'Compresses any tile into fixed 32 learned queries. Ultra-cheap LLM KV cache, but tight spatial bottleneck drops dense OCR text and small objects.',
    tone: 'purple',
  },
  perceiver: {
    id: 'perceiver',
    name: 'Perceiver Resampler (Flamingo)',
    shortName: 'Perceiver (64Q)',
    tokensPerTile: 64,
    ocrRetention: 71,
    hallucinationRisk: 'Moderate',
    projMflopsPerTile: 36.0,
    summary:
      'Fixed 64 latent queries attend over flattened image/video patches. Scales cleanly to multi-frame video, with moderate fine-detail compression.',
    tone: 'warn',
  },
  'early-fusion': {
    id: 'early-fusion',
    name: 'Native Early-Fusion Patchify (Chameleon / Fuyu)',
    shortName: 'Early Fusion',
    tokensPerTile: 576,
    ocrRetention: 94,
    hallucinationRisk: 'Low',
    projMflopsPerTile: 2.1,
    summary:
      'Linear patch projection feeds directly into a unified multimodal transformer with zero separate ViT tower; deeper joint attention, higher prefill FLOPs.',
    tone: 'teal',
  },
};

const SIM_MATRIX_3X3 = [
  [0.82, 0.45, 0.12],
  [0.41, 0.78, 0.25],
  [0.15, 0.30, 0.85],
];

const CAPTIONS = ['"a red kayak"', '"espresso cup"', '"snowy pine"'];

export function ClipVlmConnectorLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('contrastive');

  // Contrastive tab state
  const [cMode, setCMode] = useState<ContrastiveMode>('clip');
  const [tau, setTau] = useState(0.07);
  const [bias, setBias] = useState(-10.0);
  const [batchSize, setBatchSize] = useState(4096);

  // Connector tab state
  const [connector, setConnector] = useState<ConnectorKind>('pixel-shuffle');
  const [resLevel, setResLevel] = useState<1 | 4 | 9>(4); // 1=336, 4=672 (2x2+thumb=5), 9=1008 (3x3+thumb=10)
  const [textTokens, setTextTokens] = useState(128);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.75, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, cMode, connector, resLevel] }
  );

  // Contrastive calculations on 3x3 micro-batch
  const contrastiveStats = useMemo(() => {
    const invTau = 1 / tau;
    const rows = SIM_MATRIX_3X3.map((row, i) => {
      const scaled = row.map((s) => s * invTau);
      const maxL = Math.max(...scaled);
      const exps = scaled.map((v) => Math.exp(v - maxL));
      const sumE = exps.reduce((a, b) => a + b, 0);
      const probs = exps.map((e) => e / sumE);
      const clipLoss = -Math.log(Math.max(probs[i], 1e-12));

      // SigLIP pairwise sigmoid: y_ij = +1 if i==j else -1; L_ij = -log(sigmoid(y_ij * (s_ij * invTau + bias)))
      const sigProbs = row.map((s) => {
        const z = s * invTau + bias;
        return 1 / (1 + Math.exp(-z));
      });
      const sigLosses = row.map((s, j) => {
        const y = i === j ? 1 : -1;
        const z = y * (s * invTau + bias);
        return Math.log(1 + Math.exp(-z));
      });
      const rowSigLoss = sigLosses.reduce((a, b) => a + b, 0) / row.length;

      return { probs, clipLoss, sigProbs, sigLosses, rowSigLoss };
    });

    const meanClipLoss = rows.reduce((a, r) => a + r.clipLoss, 0) / rows.length;
    const meanSigLoss = rows.reduce((a, r) => a + r.rowSigLoss, 0) / rows.length;
    const miBound = Math.log(batchSize);

    // Distributed memory of global logit matrix B x B in FP32 (4 bytes)
    const clipMatrixMb = (batchSize * batchSize * 4) / (1024 * 1024);
    // SigLIP chunks B into micro-batches across GPUs without all-gathering full B x B on every rank
    const siglipChunkMb = ((batchSize / 8) * (batchSize / 8) * 4) / (1024 * 1024);

    return {
      rows,
      invTau,
      meanClipLoss,
      meanSigLoss,
      miBound,
      clipMatrixMb,
      siglipChunkMb,
    };
  }, [tau, bias, batchSize]);

  // Connector calculations
  const connectorStats = useMemo(() => {
    const spec = CONNECTOR_SPECS[connector];
    const tiles = resLevel === 1 ? 1 : resLevel + 1; // AnyRes: N grid tiles + 1 global thumbnail
    const totalVisualTokens = spec.tokensPerTile * tiles;
    const totalSeqLen = totalVisualTokens + textTokens;

    // 7B-class LLM (32 layers, 8 GQA KV heads, head_dim=128, FP16 = 2 bytes)
    // KV bytes per token = 2 (K+V) * 32 layers * 8 kv_heads * 128 * 2B = 131,072 bytes = 128 KB/token
    const kvCacheMb = (totalSeqLen * 128) / 1024;
    const visualKvPct = (totalVisualTokens / totalSeqLen) * 100;
    // Rough prefill cost relative to 1-tile MLP baseline
    const prefillGflops = (totalSeqLen * 14.0) / 1000 + (spec.projMflopsPerTile * tiles) / 1000;
    const effectiveOcr = Math.min(99, spec.ocrRetention + (resLevel > 1 ? 3 : -14));

    return {
      spec,
      tiles,
      totalVisualTokens,
      totalSeqLen,
      kvCacheMb,
      visualKvPct,
      prefillGflops,
      effectiveOcr,
    };
  }, [connector, resLevel, textTokens]);

  const reset = () => {
    setCMode('clip');
    setTau(0.07);
    setBias(-10.0);
    setBatchSize(4096);
    setConnector('pixel-shuffle');
    setResLevel(4);
    setTextTokens(128);
  };

  return (
    <CustomLab
      title="Interactive Lab: CLIP / SigLIP Loss & VLM Connector Token-Budget Explorer"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${tab === 'contrastive' ? 'active' : ''}`}
            onClick={() => setTab('contrastive')}
          >
            <Sparkles size={13} /> 1. CLIP vs. SigLIP
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'connector' ? 'active' : ''}`}
            onClick={() => setTab('connector')}
          >
            <Layers size={13} /> 2. VLM Connectors &amp; AnyRes
          </button>
          <button type="button" className="step-btn" onClick={reset}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={stageRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tab === 'contrastive' ? (
          <>
            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">Contrastive Objective</div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={`step-btn ${cMode === 'clip' ? 'primary' : ''}`}
                    onClick={() => setCMode('clip')}
                  >
                    CLIP (Global Softmax)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${cMode === 'siglip' ? 'primary' : ''}`}
                    onClick={() => setCMode('siglip')}
                  >
                    SigLIP (Pairwise Sigmoid)
                  </button>
                </div>
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                  {cMode === 'clip'
                    ? 'Softmax couples every row and column across the full global batch (requires all-gather).'
                    : 'Independent binary sigmoid over each (image, text) pair; bias b shifts threshold against class imbalance.'}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Temperature &amp; Sigmoid Bias</div>
                <label className="slider-control">
                  <span>
                    Temperature <span className="mono">τ = {tau.toFixed(2)}</span> (scale{' '}
                    <span className="mono">1/τ = {contrastiveStats.invTau.toFixed(1)}</span>)
                  </span>
                  <input
                    type="range"
                    min={0.03}
                    max={0.5}
                    step={0.01}
                    value={tau}
                    onChange={(e) => setTau(Number(e.target.value))}
                  />
                </label>
                {cMode === 'siglip' && (
                  <label className="slider-control" style={{ marginTop: '0.4rem' }}>
                    <span>
                      Learnable bias <span className="mono">b = {bias.toFixed(1)}</span>
                    </span>
                    <input
                      type="range"
                      min={-16}
                      max={0}
                      step={0.5}
                      value={bias}
                      onChange={(e) => setBias(Number(e.target.value))}
                    />
                  </label>
                )}
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Global Batch Scaling</div>
                <label className="slider-control">
                  <span>
                    Global batch <span className="mono">B = {batchSize.toLocaleString()}</span>
                  </span>
                  <input
                    type="range"
                    min={256}
                    max={32768}
                    step={256}
                    value={batchSize}
                    onChange={(e) => setBatchSize(Number(e.target.value))}
                  />
                </label>
                <div className="kv-list" style={{ marginTop: '0.4rem' }}>
                  <div className="kv-row">
                    <span>MI bound log(B)</span>
                    <strong className="mono">{contrastiveStats.miBound.toFixed(2)} nats</strong>
                  </div>
                  <div className="kv-row">
                    <span>{cMode === 'clip' ? 'Full B×B logit matrix' : 'Chunked rank footprint'}</span>
                    <strong className="mono">
                      {(cMode === 'clip'
                        ? contrastiveStats.clipMatrixMb
                        : contrastiveStats.siglipChunkMb
                      ).toFixed(1)}{' '}
                      MB
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel-box">
              <div className="panel-box-title">
                3×3 Micro-Batch Similarity &amp;{' '}
                {cMode === 'clip' ? 'Softmax Probability p_ij' : 'Pairwise Sigmoid σ(s_ij/τ + b)'}
              </div>
              <svg
                viewBox="0 0 780 185"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
                role="img"
                aria-label="Interactive 3 by 3 similarity matrix showing CLIP softmax or SigLIP pairwise sigmoid probabilities"
              >
                {CAPTIONS.map((cap, j) => (
                  <text
                    key={cap}
                    x={235 + j * 135}
                    y={24}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {cap}
                  </text>
                ))}
                <text
                  x={655}
                  y={24}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill="var(--accent)"
                >
                  Row Loss
                </text>

                {SIM_MATRIX_3X3.map((row, i) => {
                  const y = 38 + i * 44;
                  const statRow = contrastiveStats.rows[i];
                  return (
                    <g key={CAPTIONS[i]}>
                      <text
                        x={152}
                        y={y + 24}
                        textAnchor="end"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        Img {i + 1}: {CAPTIONS[i]}
                      </text>
                      {row.map((sim, j) => {
                        const val = cMode === 'clip' ? statRow.probs[j] : statRow.sigProbs[j];
                        const isDiag = i === j;
                        const x = 172 + j * 135;
                        const fill = isDiag
                          ? val > 0.7
                            ? 'var(--ok-soft)'
                            : 'var(--warn-soft)'
                          : val > 0.25
                          ? 'var(--danger-soft)'
                          : 'var(--bg-subtle)';
                        const stroke = isDiag
                          ? val > 0.7
                            ? 'var(--ok)'
                            : 'var(--warn)'
                          : val > 0.25
                          ? 'var(--danger)'
                          : 'var(--border-strong)';
                        return (
                          <g key={`${i}-${j}`}>
                            <rect
                              x={x}
                              y={y}
                              width={122}
                              height={36}
                              rx={6}
                              fill={fill}
                              stroke={stroke}
                              strokeWidth={isDiag ? 1.8 : 1.1}
                            />
                            <text
                              x={x + 61}
                              y={y + 15}
                              textAnchor="middle"
                              fontSize="9.5"
                              fontWeight="700"
                              fontFamily="var(--font-mono)"
                              fill="var(--text)"
                            >
                              s={sim.toFixed(2)} → {val.toFixed(3)}
                            </text>
                            <text
                              x={x + 61}
                              y={y + 28}
                              textAnchor="middle"
                              fontSize="8.2"
                              fontFamily="var(--font-mono)"
                              fill={isDiag ? 'var(--ok)' : 'var(--text-muted)'}
                            >
                              {isDiag ? 'positive (+1)' : 'negative (−1)'}
                            </text>
                          </g>
                        );
                      })}
                      <rect
                        x={590}
                        y={y}
                        width={130}
                        height={36}
                        rx={6}
                        fill="var(--accent-soft)"
                        stroke="var(--accent-border)"
                      />
                      <text
                        x={655}
                        y={y + 22}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--accent)"
                      >
                        {(cMode === 'clip' ? statRow.clipLoss : statRow.rowSigLoss).toFixed(3)} nats
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div
              className={`lab-banner ${
                (cMode === 'clip' ? contrastiveStats.meanClipLoss : contrastiveStats.meanSigLoss) < 0.35
                  ? 'lab-banner--ok'
                  : 'lab-banner--warn'
              }`}
            >
              <span style={{ fontSize: '0.84rem' }}>
                <strong>Mean Batch Loss:</strong>{' '}
                <span className="mono">
                  {(cMode === 'clip' ? contrastiveStats.meanClipLoss : contrastiveStats.meanSigLoss).toFixed(3)} nats
                </span>{' '}
                {cMode === 'siglip' && bias > -4
                  ? '— Warning: bias b is too high (> −4), causing false-positive sigmoid penalties on negative pairs!'
                  : cMode === 'clip' && tau > 0.25
                  ? '— High τ flattens softmax probabilities, weakening hard-negative separation.'
                  : '— Sharp positive separation with balanced negative repulsion.'}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Choose VLM Connector Architecture</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {(Object.keys(CONNECTOR_SPECS) as ConnectorKind[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      className={`step-btn ${connector === k ? 'primary' : ''}`}
                      onClick={() => setConnector(k)}
                    >
                      {CONNECTOR_SPECS[k].shortName}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.55rem' }}>
                  {connectorStats.spec.summary}
                </div>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. AnyRes Input Resolution &amp; Prompt Length</div>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                  <button
                    type="button"
                    className={`step-btn ${resLevel === 1 ? 'active' : ''}`}
                    onClick={() => setResLevel(1)}
                  >
                    336×336 (1 tile)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${resLevel === 4 ? 'active' : ''}`}
                    onClick={() => setResLevel(4)}
                  >
                    672×672 AnyRes (5 tiles)
                  </button>
                  <button
                    type="button"
                    className={`step-btn ${resLevel === 9 ? 'active' : ''}`}
                    onClick={() => setResLevel(9)}
                  >
                    1008×1008 AnyRes (10 tiles)
                  </button>
                </div>
                <label className="slider-control">
                  <span>
                    Text prompt + output tokens: <span className="mono">{textTokens}</span>
                  </span>
                  <input
                    type="range"
                    min={32}
                    max={512}
                    step={32}
                    value={textTokens}
                    onChange={(e) => setTextTokens(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-grid-4">
              <div className="panel-box">
                <div className="panel-box-title">Visual Tokens</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {connectorStats.totalVisualTokens.toLocaleString()}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {connectorStats.tiles} tiles × {connectorStats.spec.tokensPerTile} tok/tile
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">7B KV Cache (1 req)</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--purple)' }}>
                  {connectorStats.kvCacheMb.toFixed(1)} MB
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {connectorStats.visualKvPct.toFixed(0)}% occupied by visual tokens
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Dense OCR Retention</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: connectorStats.effectiveOcr >= 85 ? 'var(--ok)' : 'var(--warn)',
                  }}
                >
                  {connectorStats.effectiveOcr}%
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Fine-print &amp; chart fidelity proxy
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">POPE Hallucination Risk</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color:
                      connectorStats.spec.hallucinationRisk === 'Low'
                        ? 'var(--ok)'
                        : connectorStats.spec.hallucinationRisk === 'Moderate'
                        ? 'var(--warn)'
                        : 'var(--danger)',
                  }}
                >
                  {connectorStats.spec.hallucinationRisk}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <Eye size={11} style={{ verticalAlign: 'middle' }} /> Visual-grounding preservation
                </div>
              </div>
            </div>

            <div
              className={`lab-banner ${
                connectorStats.effectiveOcr < 70 || connectorStats.kvCacheMb > 450
                  ? 'lab-banner--warn'
                  : 'lab-banner--ok'
              }`}
            >
              <span style={{ fontSize: '0.84rem' }}>
                <strong>Architecture Trade-off:</strong>{' '}
                {connectorStats.effectiveOcr < 70
                  ? 'Extreme token compression (32 queries) starves dense OCR and raises POPE object hallucination on small items.'
                  : connectorStats.kvCacheMb > 450
                  ? `Uncompressed ${connectorStats.totalVisualTokens.toLocaleString()} visual tokens inflate 7B KV cache to ${connectorStats.kvCacheMb.toFixed(0)} MB per image — 2×2 Pixel Shuffle cuts this 4× with minimal OCR loss.`
                  : `Balanced operating point: ${connectorStats.totalVisualTokens.toLocaleString()} visual tokens preserve ${connectorStats.effectiveOcr}% OCR fidelity at ${connectorStats.kvCacheMb.toFixed(1)} MB KV cache.`}
              </span>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
