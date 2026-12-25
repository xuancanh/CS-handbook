import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type AlgoMode = 'standard' | 'flash2';
type SeqLen = 2048 | 8192 | 32768 | 131072;
type TilePreset = '64x64' | '128x128';
type HeadDim = 64 | 128;

const SEQ_OPTIONS: { value: SeqLen; label: string }[] = [
  { value: 2048, label: '2,048 (2K)' },
  { value: 8192, label: '8,192 (8K)' },
  { value: 32768, label: '32,768 (32K)' },
  { value: 131072, label: '131,072 (128K)' },
];

const TILE_OPTIONS: { value: TilePreset; label: string; br: number; bc: number }[] = [
  { value: '64x64', label: '64 × 64', br: 64, bc: 64 },
  { value: '128x128', label: '128 × 128', br: 128, bc: 128 },
];

const HEAD_DIM_OPTIONS: HeadDim[] = [64, 128];

// Reference layer dimensions: H = 32 heads, BF16 Q/K/V/O/S/P (2 B), FP32 softmax registers & aux L (4 B)
const HEADS = 32;
const H100_HBM_GIB = 80;

interface SimStep {
  title: string;
  badge: string;
  direction: 'hbm-to-sram' | 'sram-to-hbm' | 'both' | 'sram-only';
  activeStage: 'qk' | 'mask' | 'softmax' | 'pv' | 'q-load' | 'tile0' | 'tile1' | 'write-o';
  sramState: {
    m: string;
    l: string;
    rescale: string;
    tile: string;
  };
  summary: string;
}

const STANDARD_STEPS: SimStep[] = [
  {
    title: 'Kernel 1: S = Q · Kᵀ',
    badge: 'WRITE N×N TO HBM',
    direction: 'both',
    activeStage: 'qk',
    sramState: { m: '—', l: '—', rescale: 'none', tile: 'S spilled to HBM' },
    summary:
      'Matmul kernel reads Q and K from HBM, computes all N² attention scores, and writes the entire N×N matrix S back out to slow HBM3.',
  },
  {
    title: 'Kernel 2a: Causal Mask',
    badge: 'READ + WRITE N×N',
    direction: 'both',
    activeStage: 'mask',
    sramState: { m: '—', l: '—', rescale: 'none', tile: 'S read & overwritten' },
    summary:
      'A separate elementwise kernel reads the entire N×N matrix S back from HBM just to set upper-triangle entries (j > i) to −∞, then writes N×N back to HBM.',
  },
  {
    title: 'Kernel 2b: P = softmax(S)',
    badge: 'READ + WRITE N×N',
    direction: 'both',
    activeStage: 'softmax',
    sramState: { m: 'global row max', l: 'global row sum', rescale: '2-pass', tile: 'P spilled to HBM' },
    summary:
      'Softmax reads the full N×N matrix S from HBM (two passes over each row for max and sum) and materializes the full N×N probability matrix P in HBM.',
  },
  {
    title: 'Kernel 3: O = P · V',
    badge: 'READ N×N FROM HBM',
    direction: 'hbm-to-sram',
    activeStage: 'pv',
    sramState: { m: '—', l: '—', rescale: 'none', tile: 'Final O written' },
    summary:
      'Final matmul reads the entire N×N matrix P and V from HBM to produce O. Tensor Cores spend most of the runtime idle waiting on HBM3.',
  },
];

const FLASH_STEPS: SimStep[] = [
  {
    title: '1. Pin Qᵢ Tile in SRAM',
    badge: 'Qᵢ LOADED ONCE',
    direction: 'hbm-to-sram',
    activeStage: 'q-load',
    sramState: { m: '−∞', l: '0.000', rescale: 'init', tile: 'Qᵢ (Bᵣ×d) pinned' },
    summary:
      'FlashAttention-2 outer loop loads one Bᵣ×d query block Qᵢ into on-chip SRAM once and initializes running max mᵢ = −∞, normalizer ℓᵢ = 0, and output accumulator Õᵢ = 0 in registers.',
  },
  {
    title: '2. Stream (K₀, V₀) → Online Softmax',
    badge: '0 B HBM WRITE',
    direction: 'hbm-to-sram',
    activeStage: 'tile0',
    sramState: { m: '4.00', l: '1.135', rescale: '1.000', tile: 'Sᵢ₀=[2, 4] in SRAM' },
    summary:
      'Inner loop streams tile (K₀, V₀) into SRAM, computes Sᵢ₀ = QᵢK₀ᵀ in SRAM (e.g. row logits [2, 4]), updates m₁ = 4.0 and ℓ₁ = e⁻² + 1 = 1.135, and accumulates Õᵢ. S and P never touch HBM.',
  },
  {
    title: '3. Stream (K₁, V₁) → Rescale e^(m₁−m₂)',
    badge: 'EXACT RESCALE',
    direction: 'hbm-to-sram',
    activeStage: 'tile1',
    sramState: { m: '6.00', l: '1.172', rescale: 'e⁻² = 0.135', tile: 'Sᵢ₁=[6, 2] in SRAM' },
    summary:
      'Next tile (K₁, V₁) arrives with a larger max m₂ = 6.0 (logits [6, 2]). In-register rescale multiplies previous ℓ₁ and Õᵢ by e⁴⁻⁶ = e⁻² ≈ 0.1353 before adding the new tile → exact ℓ₂ = 1.172!',
  },
  {
    title: '4. Final Divide & Write Oᵢ, Lᵢ',
    badge: 'SINGLE WRITE-BACK',
    direction: 'sram-to-hbm',
    activeStage: 'write-o',
    sramState: { m: '6.00', l: '1.172', rescale: 'Oᵢ = Õᵢ / ℓ₂', tile: 'Write Oᵢ + Lᵢ (O(N))' },
    summary:
      'After finishing all causal (Kⱼ, Vⱼ) tiles, FlashAttention-2 divides Oᵢ = Õᵢ / ℓᵢ once and writes ONLY Oᵢ (Bᵣ×d) plus scalar log-sum-exp Lᵢ = mᵢ + log ℓᵢ to HBM. Zero O(N²) storage!',
  },
];

function formatBytes(bytes: number): string {
  const KiB = 1024;
  const MiB = KiB * 1024;
  const GiB = MiB * 1024;
  const TiB = GiB * 1024;
  if (bytes === 0) return '0 B';
  if (bytes >= TiB) return `${(bytes / TiB).toFixed(2)} TiB`;
  if (bytes >= GiB) return `${(bytes / GiB).toFixed(1)} GiB`;
  if (bytes >= MiB) return `${(bytes / MiB).toFixed(1)} MiB`;
  return `${(bytes / KiB).toFixed(0)} KiB`;
}

export function FlashAttentionTilingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<AlgoMode>('flash2');
  const [seqLen, setSeqLen] = useState<SeqLen>(32768);
  const [tilePreset, setTilePreset] = useState<TilePreset>('128x128');
  const [headDim, setHeadDim] = useState<HeadDim>(64);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement>(null);

  const steps = mode === 'standard' ? STANDARD_STEPS : FLASH_STEPS;
  const currentStep = steps[stepIdx] ?? steps[0];
  const tileCfg = TILE_OPTIONS.find((t) => t.value === tilePreset) ?? TILE_OPTIONS[1];
  const { br, bc } = tileCfg;

  // Consistent BF16 (2 B/elem) analytical metrics for H = 32 heads, d in {64, 128}, causal attention
  const perHeadSBf16Bytes = seqLen * seqLen * 2;
  const layerSBf16Bytes = HEADS * perHeadSBf16Bytes;
  const layerSAndPBf16Bytes = layerSBf16Bytes * 2;
  const standardOomLayer = layerSAndPBf16Bytes > H100_HBM_GIB * 1024 ** 3;
  const standardOomSingleHead = perHeadSBf16Bytes * 2 > H100_HBM_GIB * 1024 ** 3;

  // Standard eager HBM traffic (per 32-head layer, all tensors BF16 = 2 B/elem):
  // Q,K,V read + O write (8*N*d B/head) + BF16 S write (2N^2) + mask R/W (4N^2) + softmax R/W (4N^2) + P@V read (2N^2) = 12*N^2 + 8*N*d B/head
  const standardTrafficBytes = HEADS * (8 * seqLen * headDim + 12 * seqLen * seqLen);

  // FlashAttention-2 causal HBM traffic (per 32-head layer):
  // Q read once (2*N*d) + O write once (2*N*d) + L write FP32 (4*N) + K,V streamed for causal blocks (T_r + 1)/2 passes * (4*N*d)
  const numQBlocks = Math.ceil(seqLen / br);
  const avgCausalKvPasses = (numQBlocks + 1) / 2;
  const flashTrafficBytes =
    HEADS * (4 * seqLen * headDim + 4 * seqLen + avgCausalKvPasses * 4 * seqLen * headDim);

  // FlashAttention-2 O(N) auxiliary storage (FP32 log-sum-exp vector L across all 32 heads)
  const flashAuxLBytes = HEADS * seqLen * 4;

  // SRAM tile footprint per SM block: Q_i (BF16) + K_j (BF16) + V_j (BF16) + S_ij (FP32)
  const sramTileKB = Math.round(
    (br * headDim * 2 + bc * headDim * 2 + bc * headDim * 2 + br * bc * 4) / 1024
  );

  const activeTrafficBytes = mode === 'standard' ? standardTrafficBytes : flashTrafficBytes;
  const ioReduction = standardTrafficBytes / flashTrafficBytes;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;
      const tokens = svg.querySelectorAll('.bus-token');
      const sramPulse = svg.querySelectorAll('.sram-active-glow');
      const hbmSpill = svg.querySelectorAll('.hbm-spill-box');

      gsap.killTweensOf(tokens);
      gsap.killTweensOf(sramPulse);
      gsap.killTweensOf(hbmSpill);

      if (reducedMotion) {
        gsap.set(tokens, { x: 0, opacity: 0.95 });
        gsap.set(sramPulse, { opacity: 1 });
        gsap.set(hbmSpill, { opacity: 1 });
        return;
      }

      if (currentStep.direction === 'hbm-to-sram') {
        gsap.fromTo(
          tokens,
          { x: -46, opacity: 0.2 },
          { x: 46, opacity: 1, duration: 0.72, stagger: 0.14, repeat: -1, ease: 'power1.inOut' }
        );
      } else if (currentStep.direction === 'sram-to-hbm') {
        gsap.fromTo(
          tokens,
          { x: 46, opacity: 0.2 },
          { x: -46, opacity: 1, duration: 0.72, stagger: 0.14, repeat: -1, ease: 'power1.inOut' }
        );
      } else if (currentStep.direction === 'both') {
        gsap.fromTo(
          tokens,
          { x: -42, opacity: 0.35 },
          {
            x: 42,
            opacity: 1,
            duration: 0.48,
            stagger: 0.1,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }

      gsap.fromTo(
        sramPulse,
        { opacity: 0.72 },
        { opacity: 1, duration: 0.35, ease: 'power2.out' }
      );

      if (mode === 'standard') {
        gsap.fromTo(
          hbmSpill,
          { opacity: 0.78 },
          { opacity: 1, duration: 0.55, repeat: -1, yoyo: true, ease: 'sine.inOut' }
        );
      }
    },
    { dependencies: [mode, stepIdx, seqLen, tilePreset, reducedMotion, currentStep.direction] }
  );

  const handleModeSwitch = (next: AlgoMode) => {
    setMode(next);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <CustomLab
      title="Standard Attention vs. FlashAttention-2 SRAM Tiling & Online Softmax"
      badge="H100 SXM5 · 80 GB HBM3"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
          >
            <ChevronLeft size={13} /> Prev
          </button>
          <span className="slide-counter">
            {stepIdx + 1} / {steps.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx === steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(steps.length - 1, i + 1));
            }}
          >
            Next <ChevronRight size={13} />
          </button>
          <button
            type="button"
            className={`step-btn ${playing ? 'active' : ''}`}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      {/* Controls Row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        <div className="prim-controls">
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Mode:
          </span>
          <button
            type="button"
            className={`step-btn ${mode === 'standard' ? 'danger-active' : ''}`}
            onClick={() => handleModeSwitch('standard')}
          >
            Standard HBM Attention
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'flash2' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('flash2')}
          >
            FlashAttention-2 SRAM Tiling
          </button>
        </div>

        <div className="prim-controls">
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Seq N:
          </span>
          {SEQ_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`step-pill ${seqLen === opt.value ? 'active' : ''}`}
              onClick={() => setSeqLen(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="prim-controls">
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Tile Bᵣ×B_c:
          </span>
          {TILE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`step-pill ${tilePreset === opt.value ? 'active' : ''}`}
              disabled={mode === 'standard'}
              style={{ opacity: mode === 'standard' ? 0.45 : 1 }}
              onClick={() => setTilePreset(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="prim-controls">
          <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            Head dim d:
          </span>
          {HEAD_DIM_OPTIONS.map((d) => (
            <button
              key={d}
              type="button"
              className={`step-pill ${headDim === d ? 'active' : ''}`}
              onClick={() => setHeadDim(d)}
            >
              d={d}
            </button>
          ))}
        </div>
      </div>

      {/* Animated Architecture SVG */}
      <div
        style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-elevated)',
          padding: '0.45rem 0.6rem',
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 820 228"
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="HBM3 versus On-Chip SRAM data movement simulator for Standard Attention and FlashAttention-2"
        >
          {/* Left Box: Off-Chip HBM3 */}
          <rect
            x="10"
            y="10"
            width="292"
            height="208"
            rx="10"
            fill="var(--bg-subtle)"
            stroke={mode === 'standard' && standardOomLayer ? 'var(--danger)' : 'var(--border-strong)'}
            strokeWidth={mode === 'standard' && standardOomLayer ? '2' : '1.4'}
          />
          <text x="24" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
            Off-Chip HBM3 (Global Memory)
          </text>
          <text x="24" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            80 GB Capacity · 3.35 TB/s (SLOW BUS)
          </text>

          {/* Q, K, V, O permanent tensors */}
          <rect x="22" y="56" width="60" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
          <text x="52" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Q</text>
          <text x="52" y="85" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">N×d</text>

          <rect x="88" y="56" width="60" height="36" rx="5" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="118" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">K</text>
          <text x="118" y="85" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">N×d</text>

          <rect x="154" y="56" width="60" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple-border)" />
          <text x="184" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">V</text>
          <text x="184" y="85" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">N×d</text>

          <rect x="220" y="56" width="70" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
          <text x="255" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">O {mode === 'flash2' ? '+ L' : ''}</text>
          <text x="255" y="85" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            {mode === 'flash2' ? 'N×d + N' : 'N×d'}
          </text>

          {/* O(N^2) HBM Materialization Zone */}
          {mode === 'standard' ? (
            <g className="hbm-spill-box">
              <rect
                x="22"
                y="102"
                width="268"
                height="104"
                rx="7"
                fill="var(--danger-soft)"
                stroke="var(--danger)"
                strokeWidth="1.6"
                strokeDasharray="5 3"
              />
              <text x="156" y="121" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
                O(N²) Attention Spill in HBM!
              </text>
              <rect
                x="32"
                y="130"
                width="118"
                height="44"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={currentStep.activeStage === 'qk' || currentStep.activeStage === 'mask' ? 'var(--danger)' : 'var(--danger-border)'}
                strokeWidth={currentStep.activeStage === 'qk' || currentStep.activeStage === 'mask' ? '2' : '1.2'}
              />
              <text x="91" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                S = QKᵀ (N×N)
              </text>
              <text x="91" y="164" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {formatBytes(perHeadSBf16Bytes)}/head
              </text>

              <rect
                x="162"
                y="130"
                width="118"
                height="44"
                rx="5"
                fill="var(--bg-elevated)"
                stroke={currentStep.activeStage === 'softmax' || currentStep.activeStage === 'pv' ? 'var(--danger)' : 'var(--danger-border)'}
                strokeWidth={currentStep.activeStage === 'softmax' || currentStep.activeStage === 'pv' ? '2' : '1.2'}
              />
              <text x="221" y="148" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                P = softmax(S)
              </text>
              <text x="221" y="164" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {formatBytes(perHeadSBf16Bytes)}/head
              </text>

              <text x="156" y="194" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                {standardOomSingleHead
                  ? `32.0 GiB/head S alone → ${formatBytes(layerSAndPBf16Bytes)} (32H) OOM!`
                  : standardOomLayer
                  ? `32-head S+P = ${formatBytes(layerSAndPBf16Bytes)} > 80 GB HBM OOM!`
                  : `32-head S+P = ${formatBytes(layerSAndPBf16Bytes)} materialized`}
              </text>
            </g>
          ) : (
            <g>
              <rect
                x="22"
                y="102"
                width="268"
                height="104"
                rx="7"
                fill="var(--ok-soft)"
                stroke="var(--ok-border)"
                strokeWidth="1.5"
              />
              <text x="156" y="128" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
                0 Bytes of S or P in HBM!
              </text>
              <text x="156" y="148" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
                N×N matrices are NEVER allocated.
              </text>
              <text x="156" y="166" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--ok)">
                Saved for Backward: L = m + log(ℓ)
              </text>
              <text x="156" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Only {formatBytes(flashAuxLBytes)} (32H, O(N)) vs {formatBytes(layerSAndPBf16Bytes)}!
              </text>
            </g>
          )}

          {/* Middle Bridge: HBM <-> SRAM Interconnect */}
          <g>
            <rect x="314" y="64" width="154" height="100" rx="8" fill="var(--bg)" stroke="var(--border)" strokeDasharray="3 3" />
            <text x="391" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text-muted)">
              HBM3 BUS (3.35 TB/s)
            </text>
            <line
              x1="322"
              y1="112"
              x2="460"
              y2="112"
              stroke={mode === 'standard' ? 'var(--danger)' : 'var(--accent)'}
              strokeWidth={mode === 'standard' ? '3.5' : '2.2'}
              strokeDasharray="6 4"
            />
            {/* Animated GSAP bus tokens */}
            <circle
              className="bus-token"
              cx="391"
              cy="112"
              r={mode === 'standard' ? 6.5 : 5}
              fill={mode === 'standard' ? 'var(--danger)' : 'var(--accent)'}
            />
            <circle
              className="bus-token"
              cx="369"
              cy="112"
              r={mode === 'standard' ? 6.5 : 4.5}
              fill={mode === 'standard' ? 'var(--warn)' : 'var(--teal)'}
            />
            <circle
              className="bus-token"
              cx="413"
              cy="112"
              r={mode === 'standard' ? 6.5 : 4.5}
              fill={mode === 'standard' ? 'var(--danger)' : 'var(--ok)'}
            />
            <rect
              x="324"
              y="130"
              width="134"
              height="24"
              rx="4"
              fill={mode === 'standard' ? 'var(--danger-soft)' : 'var(--ok-soft)'}
              stroke={mode === 'standard' ? 'var(--danger-border)' : 'var(--ok-border)'}
            />
            <text
              x="391"
              y="145.5"
              textAnchor="middle"
              fontSize="8.3"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={mode === 'standard' ? 'var(--danger)' : 'var(--ok)'}
            >
              {currentStep.badge}
            </text>
          </g>

          {/* Right Box: On-Chip SRAM / Shared Memory + Registers */}
          <rect
            x="480"
            y="10"
            width="330"
            height="208"
            rx="10"
            fill={mode === 'flash2' ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
            stroke={mode === 'flash2' ? 'var(--accent)' : 'var(--border-strong)'}
            strokeWidth={mode === 'flash2' ? '1.8' : '1.4'}
          />
          <text x="494" y="30" fontSize="11.2" fontWeight="700" fill={mode === 'flash2' ? 'var(--accent)' : 'var(--text)'}>
            On-Chip SRAM + Tensor Cores (SM)
          </text>
          <text x="494" y="45" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            ~20–33 MB Total · 19–33 TB/s (~10× FASTER!)
          </text>

          {/* Active Tile Staging inside SRAM */}
          <g className="sram-active-glow">
            <rect x="494" y="56" width="96" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
            <text x="542" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
              {mode === 'flash2' ? `Qᵢ (${br}×${headDim})` : 'Active Kernel'}
            </text>
            <text x="542" y="88" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {mode === 'flash2' ? 'Pinned in SMEM' : currentStep.title.split(':')[0]}
            </text>
            <text x="542" y="101" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {mode === 'flash2' ? `${(br * headDim * 2) / 1024} KB` : 'Unfused pass'}
            </text>

            <rect x="598" y="56" width="96" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
            <text x="646" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
              {mode === 'flash2' ? `Kⱼ, Vⱼ (${bc}×${headDim})` : 'Tensor Cores'}
            </text>
            <text x="646" y="88" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {mode === 'flash2' ? 'Streamed tile' : '989 TFLOP/s'}
            </text>
            <text x="646" y="101" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill={mode === 'flash2' ? 'var(--text-muted)' : 'var(--danger)'}>
              {mode === 'flash2' ? `${(bc * headDim * 4) / 1024} KB` : 'Starved on HBM!'}
            </text>

            <rect x="702" y="56" width="96" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
            <text x="750" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              {mode === 'flash2' ? `Sᵢⱼ (${br}×${bc})` : 'Output Tile'}
            </text>
            <text x="750" y="88" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {mode === 'flash2' ? 'Ephemeral SRAM' : 'Spills to HBM'}
            </text>
            <text x="750" y="101" textAnchor="middle" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ok)">
              {mode === 'flash2' ? `${(br * bc * 4) / 1024} KB FP32` : '3× kernel launches'}
            </text>
          </g>

          {/* Online Softmax Register Tracker */}
          <rect
            x="494"
            y="120"
            width="304"
            height="86"
            rx="7"
            fill="var(--bg-elevated)"
            stroke={mode === 'flash2' ? 'var(--ok)' : 'var(--border)'}
            strokeWidth="1.4"
          />
          <text x="506" y="138" fontSize="9.4" fontWeight="700" fill={mode === 'flash2' ? 'var(--ok)' : 'var(--text-muted)'}>
            {mode === 'flash2'
              ? 'Online Softmax Registers (Per Row — Zero HBM Spills)'
              : 'Unfused HBM Pipeline State'}
          </text>
          <text x="506" y="157" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            mᵢ (running max): <tspan fontWeight="700" fill="var(--accent)">{currentStep.sramState.m}</tspan>
            {'   '}ℓᵢ (sum): <tspan fontWeight="700" fill="var(--teal)">{currentStep.sramState.l}</tspan>
          </text>
          <text x="506" y="175" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
            Rescale α = e^(m_old−m_new): <tspan fontWeight="700" fill="var(--purple)">{currentStep.sramState.rescale}</tspan>
          </text>
          <text x="506" y="194" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
            Active SRAM: {currentStep.sramState.tile}
          </text>
        </svg>
      </div>

      {/* Active Step Banner */}
      <div
        className={`lab-banner ${
          mode === 'standard' && standardOomLayer
            ? 'lab-banner--danger'
            : mode === 'flash2'
            ? 'lab-banner--ok'
            : 'lab-banner--warn'
        }`}
      >
        <div style={{ fontSize: '0.83rem', color: 'var(--text)' }}>
          <strong>{currentStep.title}:</strong> {currentStep.summary}
        </div>
      </div>

      {/* Live Quantitative Telemetry Strip */}
      <div className="lab-grid-4">
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
            O(N²) HBM Storage (S &amp; P, BF16)
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 750,
              color: mode === 'standard' ? 'var(--danger)' : 'var(--ok)',
            }}
          >
            {mode === 'standard' ? formatBytes(layerSAndPBf16Bytes) : '0 B (O(N) only)'}
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            {mode === 'standard'
              ? `${formatBytes(perHeadSBf16Bytes)} S/head · ${standardOomLayer ? 'OOM on 80 GB!' : 'Fits 80 GB'}`
              : `Aux L vector: ${formatBytes(flashAuxLBytes)} (32H)`}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
            Total HBM Traffic (32H, BF16)
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 750,
              color: mode === 'standard' ? 'var(--danger)' : 'var(--accent)',
            }}
          >
            {formatBytes(activeTrafficBytes)}
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            {mode === 'standard'
              ? 'Causal mask + BF16 softmax R/W (12N²)'
              : `Causal FlashAttn-2 (${numQBlocks} Q tiles)`}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
            HBM I/O Reduction
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 750,
              color: mode === 'flash2' ? 'var(--ok)' : 'var(--text-muted)',
            }}
          >
            {mode === 'flash2' ? `${ioReduction.toFixed(1)}× Less HBM I/O` : '1.0× (Baseline)'}
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            {mode === 'flash2'
              ? tilePreset === '128x128'
                ? '2× larger Bᵣ halves KV re-reads'
                : 'Try 128×128 tile to halve KV I/O'
              : 'Switch to FlashAttn-2 to compare'}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div className="panel-box-title" style={{ marginBottom: '0.25rem' }}>
            SM SRAM Tile Budget
          </div>
          <div
            className="mono"
            style={{
              fontSize: '1.05rem',
              fontWeight: 750,
              color: mode === 'flash2' ? 'var(--teal)' : 'var(--warn)',
            }}
          >
            {mode === 'flash2' ? `${sramTileKB} KB / 228 KB` : 'Spills to HBM'}
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            {mode === 'flash2'
              ? headDim === 128 && tilePreset === '128x128'
                ? 'Tight for 2-stage double-buf (Llama-3 uses 64×64 or 128×64)'
                : `Qᵢ+Kⱼ+Vⱼ (BF16) + Sᵢⱼ (FP32) fits SM`
              : `H=32, d=${headDim}, causal BF16 (2 B/elem)`}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
