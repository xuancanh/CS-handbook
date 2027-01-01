import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Grid3X3, Layers, Maximize2, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabTab = 'vit-swin' | 'navit';
type SwinMode = 'w-msa' | 'sw-msa';
type PackingStrategy = 'square-224' | 'anyres' | 'navit';

interface BatchPreset {
  id: string;
  label: string;
  images: Array<{ name: string; w: number; h: number; note: string }>;
}

const BATCH_PRESETS: BatchPreset[] = [
  {
    id: 'ocr-mixed',
    label: 'Receipt OCR (1024×256) + Portrait (384×768)',
    images: [
      { name: 'Img A · Wide Receipt', w: 1024, h: 256, note: 'Tiny 12px receipt text' },
      { name: 'Img B · Portrait Phone', w: 384, h: 768, note: 'Vertical shelf scan' },
    ],
  },
  {
    id: 'dashcam-mixed',
    label: 'Ultrawide Dashcam (1280×384) + Square (512×512)',
    images: [
      { name: 'Img A · Dashcam Panorama', w: 1280, h: 384, note: 'Distant road signs' },
      { name: 'Img B · Crop Tile', w: 512, h: 512, note: 'Traffic light ROI' },
    ],
  },
];

// 8x8 patch grid with M=4 window (2x2 windows of 4x4 patches)
// In SW-MSA, cyclic shift by (-2, -2) moves top/left strips to bottom/right,
// creating 4 sub-regions inside the bottom-right window that must NOT cross-attend!
function getSwinRegionId(r: number, c: number, mode: SwinMode): number {
  if (mode === 'w-msa') {
    const wr = r < 4 ? 0 : 1;
    const wc = c < 4 ? 0 : 1;
    return wr * 2 + wc;
  }
  // Original logical image regions before cyclic shift (-2, -2):
  // Shifted grid row r' comes from original row (r + 2) % 8
  const origR = (r + 2) % 8;
  const origC = (c + 2) % 8;
  // Original continuous window breaks at 2 and 6? Wait: in shifted layout,
  // window boundaries sit at r=4, c=4; seam of cyclic wrap sits at r=6, c=6!
  // Let's color by mask ID (which tokens belong to contiguous original regions inside each 4x4 window):
  const wr = r < 4 ? 0 : 1;
  const wc = c < 4 ? 0 : 1;
  const seamR = r >= 6 ? 1 : 0; // wrapped from top 2 rows
  const seamC = c >= 6 ? 1 : 0; // wrapped from left 2 cols
  // Distinct non-adjacent subregions inside each 4x4 window get distinct IDs
  void origR;
  void origC;
  return wr * 6 + wc * 3 + seamR * 2 + seamC;
}

const REGION_COLORS = [
  'var(--accent-soft)',
  'var(--teal-soft)',
  'var(--purple-soft)',
  'var(--warn-soft)',
  'var(--ok-soft)',
  'var(--danger-soft)',
];

const REGION_BORDERS = [
  'var(--accent)',
  'var(--teal)',
  'var(--purple)',
  'var(--warn)',
  'var(--ok)',
  'var(--danger)',
];

export function PatchifySwinBackboneLab() {
  const { reducedMotion } = useSlidePlayback();
  const stageRef = useRef<HTMLDivElement>(null);

  const [tab, setTab] = useState<LabTab>('vit-swin');

  // ViT vs Swin state
  const [resolution, setResolution] = useState<number>(384);
  const [patchSize, setPatchSize] = useState<number>(16);
  const [windowSize, setWindowSize] = useState<number>(7);
  const [swinMode, setSwinMode] = useState<SwinMode>('sw-msa');
  const [selectedCell, setSelectedCell] = useState<[number, number]>([5, 5]);

  // NaViT / AnyRes state
  const [presetId, setPresetId] = useState<string>('ocr-mixed');
  const [strategy, setStrategy] = useState<PackingStrategy>('navit');
  const [maxSeqBudget, setMaxSeqBudget] = useState<number>(2048);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.65, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
      );
    },
    { dependencies: [tab, swinMode, strategy, presetId] }
  );

  const vitSwinStats = useMemo(() => {
    const grid = Math.floor(resolution / patchSize);
    const tokens = grid * grid;
    const vitAttnEntries = tokens * tokens; // N^2
    // Swin stage 1 uses stride 4 -> H/4 x W/4 = N_swin tokens partitioned into M^2 windows
    const swinGrid = Math.floor(resolution / 4);
    const swinTokens = swinGrid * swinGrid;
    const m2 = windowSize * windowSize;
    const swinAttnEntries = swinTokens * m2; // N_swin * M^2
    const vitAtSameTokens = swinTokens * swinTokens;
    const speedup = vitAtSameTokens / Math.max(1, swinAttnEntries);

    // FP16 attention matrix bytes per head (at 12 heads for ViT-B)
    const vitAttnMB = (12 * vitAttnEntries * 2) / (1024 * 1024);
    const swinAttnMB = (12 * swinAttnEntries * 2) / (1024 * 1024);

    return {
      grid,
      tokens,
      swinGrid,
      swinTokens,
      vitAttnEntries,
      swinAttnEntries,
      speedup,
      vitAttnMB,
      swinAttnMB,
    };
  }, [resolution, patchSize, windowSize]);

  const packingStats = useMemo(() => {
    const preset = BATCH_PRESETS.find((p) => p.id === presetId) ?? BATCH_PRESETS[0];
    const patch = 16;

    if (strategy === 'square-224') {
      const tokensPerImg = (224 / patch) * (224 / patch); // 196
      const totalTokens = tokensPerImg * preset.images.length;
      const distortion = preset.images.map((im) => {
        const aspect = im.w / im.h;
        const scaleX = 224 / im.w;
        const scaleY = 224 / im.h;
        const minScale = Math.min(scaleX, scaleY);
        return {
          name: im.name,
          aspectRatioErr: `${Math.max(aspect, 1 / aspect).toFixed(1)}× squash`,
          textPxRetained: `${Math.round(minScale * 100)}%`,
          tokens: tokensPerImg,
        };
      });
      return {
        preset,
        totalTokens,
        validTokens: totalTokens,
        paddingPct: 0,
        attnEntries: preset.images.length * tokensPerImg * tokensPerImg,
        perImage: distortion,
        summary: 'Aspect ratio destroyed; tiny receipt/dashcam text shrinks below 3 px/glyph and becomes unreadable.',
      };
    }

    if (strategy === 'anyres') {
      // AnyRes splits each image into 336x336 tiles + 1 global 336x336 thumbnail
      const tileTokens = (336 / patch) * (336 / patch); // 441
      let validTokens = 0;
      let totalTokens = 0;
      const perImage = preset.images.map((im) => {
        const cols = Math.ceil(im.w / 336);
        const rows = Math.ceil(im.h / 336);
        const tiles = cols * rows + 1; // +1 global thumbnail
        const imgTokens = tiles * tileTokens;
        const activeRatio = Math.min(1, (im.w * im.h) / (cols * 336 * rows * 336));
        validTokens += Math.round(tiles * tileTokens * (0.25 + 0.75 * activeRatio));
        totalTokens += imgTokens;
        return {
          name: im.name,
          aspectRatioErr: `1.0× (${cols}×${rows} tiles + 1 thumb)`,
          textPxRetained: '100% native',
          tokens: imgTokens,
        };
      });
      const paddingPct = Math.round(((totalTokens - validTokens) / totalTokens) * 100);
      return {
        preset,
        totalTokens,
        validTokens,
        paddingPct,
        attnEntries: totalTokens * totalTokens,
        perImage,
        summary:
          'Preserves native detail via fixed square sub-crops + global thumbnail, at the cost of border padding & extra thumbnail tokens.',
      };
    }

    // NaViT Patch n' Pack: native aspect tokens with optional factorized scaling to fit maxSeqBudget
    const rawTokens = preset.images.map((im) => Math.ceil(im.w / patch) * Math.ceil(im.h / patch));
    const rawSum = rawTokens.reduce((a, b) => a + b, 0);
    const scale = rawSum > maxSeqBudget ? Math.sqrt(maxSeqBudget / rawSum) : 1.0;

    let totalTokens = 0;
    let blockAttn = 0;
    const perImage = preset.images.map((im) => {
      const tw = Math.max(1, Math.round((im.w * scale) / patch));
      const th = Math.max(1, Math.round((im.h * scale) / patch));
      const toks = tw * th;
      totalTokens += toks;
      blockAttn += toks * toks;
      return {
        name: im.name,
        aspectRatioErr: `1.0× (${tw}×${th} grid)`,
        textPxRetained: `${Math.round(scale * 100)}%`,
        tokens: toks,
      };
    });

    const padToks = Math.max(0, maxSeqBudget - totalTokens);
    const paddingPct = Math.round((padToks / maxSeqBudget) * 100);
    return {
      preset,
      totalTokens,
      validTokens: totalTokens,
      paddingPct,
      attnEntries: blockAttn,
      perImage,
      summary:
        'Packs exact aspect-preserving patches from multiple images into one sequence using block-diagonal attention masks + 2D RoPE.',
    };
  }, [presetId, strategy, maxSeqBudget]);

  const selRegion = getSwinRegionId(selectedCell[0], selectedCell[1], swinMode);
  const selWindowR = selectedCell[0] < 4 ? 0 : 1;
  const selWindowC = selectedCell[1] < 4 ? 0 : 1;

  const resetAll = () => {
    setResolution(384);
    setPatchSize(16);
    setWindowSize(7);
    setSwinMode('sw-msa');
    setSelectedCell([5, 5]);
    setPresetId('ocr-mixed');
    setStrategy('navit');
    setMaxSeqBudget(2048);
  };

  return (
    <CustomLab
      title="ViT Patchify, Swin Shifted-Window Mask & NaViT Native Packing Lab"
      badge="Chapter 6 Lab"
    >
      <div className="lab-card">
        <div className="prim-header">
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${tab === 'vit-swin' ? 'active' : ''}`}
              onClick={() => setTab('vit-swin')}
            >
              <Grid3X3 size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              1. ViT O(N²) vs. Swin Shifted Windows
            </button>
            <button
              type="button"
              className={`step-pill ${tab === 'navit' ? 'active' : ''}`}
              onClick={() => setTab('navit')}
            >
              <Maximize2 size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              2. AnyRes &amp; NaViT Dynamic Packing
            </button>
          </div>
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset Defaults
          </button>
        </div>

        <div ref={stageRef}>
          {tab === 'vit-swin' ? (
            <div className="lab-grid-2">
              {/* Left: Interactive 8x8 Swin Window & Cyclic Shift Mask Grid */}
              <div className="panel-box">
                <div className="panel-box-title">Interactive 8×8 Feature Grid (Window M=4 · Click Any Patch)</div>
                <div className="step-pills" style={{ marginBottom: '0.65rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${swinMode === 'w-msa' ? 'active' : ''}`}
                    onClick={() => setSwinMode('w-msa')}
                  >
                    Layer ℓ: W-MSA (Regular 4×4 Windows)
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${swinMode === 'sw-msa' ? 'active' : ''}`}
                    onClick={() => setSwinMode('sw-msa')}
                  >
                    Layer ℓ+1: SW-MSA (Cyclic Shift + Mask)
                  </button>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
                    gap: 3,
                    maxWidth: 320,
                    margin: '0 auto 0.65rem',
                    padding: 6,
                    borderRadius: 8,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {Array.from({ length: 8 }).map((_, r) =>
                    Array.from({ length: 8 }).map((__, c) => {
                      const wr = r < 4 ? 0 : 1;
                      const wc = c < 4 ? 0 : 1;
                      const sameWindow = wr === selWindowR && wc === selWindowC;
                      const region = getSwinRegionId(r, c, swinMode);
                      const canAttend = sameWindow && region === selRegion;
                      const isSelected = r === selectedCell[0] && c === selectedCell[1];
                      const colorIdx = region % REGION_COLORS.length;

                      return (
                        <button
                          key={`${r}-${c}`}
                          type="button"
                          onClick={() => setSelectedCell([r, c])}
                          title={`Patch (${r},${c}) · ${canAttend ? 'Attends to query' : sameWindow ? 'Masked (-∞)' : 'Different window'}`}
                          style={{
                            aspectRatio: '1 / 1',
                            borderRadius: 4,
                            border: isSelected
                              ? '2px solid var(--text)'
                              : canAttend
                              ? `1.5px solid ${REGION_BORDERS[colorIdx]}`
                              : '1px solid var(--border)',
                            background: canAttend
                              ? REGION_COLORS[colorIdx]
                              : sameWindow
                              ? 'var(--danger-soft)'
                              : 'var(--bg-elevated)',
                            color: isSelected
                              ? 'var(--text)'
                              : sameWindow && !canAttend
                              ? 'var(--danger)'
                              : 'var(--text-muted)',
                            fontSize: '0.67rem',
                            fontFamily: 'var(--font-mono)',
                            fontWeight: isSelected ? 800 : 600,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            padding: 0,
                          }}
                        >
                          {isSelected ? 'Q' : canAttend ? '✓' : sameWindow ? '−∞' : '·'}
                        </button>
                      );
                    })
                  )}
                </div>

                <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
                  <span>
                    Query <strong>Q=({selectedCell[0]},{selectedCell[1]})</strong> attends only to{' '}
                    <strong style={{ color: 'var(--ok)' }}>✓</strong> tokens in its same logical region;{' '}
                    <strong style={{ color: 'var(--danger)' }}>−∞</strong> marks cyclic-wrapped tokens from the opposite
                    image border inside the same 4×4 compute window!
                  </span>
                </div>
              </div>

              {/* Right: Token & FLOP Scaling Controls */}
              <div className="panel-box">
                <div className="panel-box-title">ViT vs. Swin Resolution &amp; Attention Memory Calculator</div>
                <div className="lab-grid-3" style={{ gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <label className="slider-control">
                    <span>Input H=W: <strong>{resolution}px</strong></span>
                    <input
                      type="range"
                      min={224}
                      max={1024}
                      step={128}
                      value={resolution}
                      onChange={(e) => setResolution(parseInt(e.target.value, 10))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>ViT Patch P: <strong>{patchSize}px</strong></span>
                    <input
                      type="range"
                      min={8}
                      max={32}
                      step={8}
                      value={patchSize}
                      onChange={(e) => setPatchSize(parseInt(e.target.value, 10))}
                    />
                  </label>
                  <label className="slider-control">
                    <span>Swin Win M: <strong>{windowSize}</strong></span>
                    <input
                      type="range"
                      min={4}
                      max={14}
                      step={1}
                      value={windowSize}
                      onChange={(e) => setWindowSize(parseInt(e.target.value, 10))}
                    />
                  </label>
                </div>

                <div className="kv-list" style={{ marginBottom: '0.75rem' }}>
                  <div className="kv-row">
                    <span>ViT Patch Grid &amp; Tokens N = (H/P)²</span>
                    <strong className="mono">
                      {vitSwinStats.grid}×{vitSwinStats.grid} = {vitSwinStats.tokens.toLocaleString()} tokens
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>ViT Global Attention Matrix (N² × 12 heads, FP16)</span>
                    <strong className="mono" style={{ color: vitSwinStats.vitAttnMB > 200 ? 'var(--danger)' : 'var(--accent)' }}>
                      {vitSwinStats.vitAttnMB.toFixed(1)} MB / layer
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Swin Stage-1 Tokens (stride 4: H/4 × W/4)</span>
                    <strong className="mono">
                      {vitSwinStats.swinGrid}×{vitSwinStats.swinGrid} = {vitSwinStats.swinTokens.toLocaleString()} tokens
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Swin W-MSA Attention Matrix (N_s · M² × 12 heads)</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {vitSwinStats.swinAttnMB.toFixed(1)} MB / layer
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Swin vs. Global Attention Cost Reduction at Stage 1</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      {vitSwinStats.speedup.toFixed(1)}× fewer dot products
                    </strong>
                  </div>
                </div>

                <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.8rem' }}>
                  <Layers size={15} style={{ flexShrink: 0 }} />
                  <span>
                    At <strong>{resolution}×{resolution}</strong>, global attention at stride-4 would require{' '}
                    <strong>{((12 * vitSwinStats.swinTokens * vitSwinStats.swinTokens * 2) / (1024 * 1024)).toFixed(0)} MB</strong>{' '}
                    per layer, whereas Swin W-MSA needs just <strong>{vitSwinStats.swinAttnMB.toFixed(1)} MB</strong>!
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="lab-grid-2">
              {/* Left: Packing Strategy & Visual */}
              <div className="panel-box">
                <div className="panel-box-title">Mixed-Aspect Batch Strategy</div>
                <div className="step-pills" style={{ marginBottom: '0.55rem' }}>
                  {BATCH_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`step-pill ${presetId === p.id ? 'active' : ''}`}
                      onClick={() => setPresetId(p.id)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="step-pills" style={{ marginBottom: '0.65rem' }}>
                  <button
                    type="button"
                    className={`step-pill ${strategy === 'square-224' ? 'active' : ''}`}
                    onClick={() => setStrategy('square-224')}
                  >
                    Square 224×224 Squash
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${strategy === 'anyres' ? 'active' : ''}`}
                    onClick={() => setStrategy('anyres')}
                  >
                    AnyRes Grid Tiling
                  </button>
                  <button
                    type="button"
                    className={`step-pill ${strategy === 'navit' ? 'active' : ''}`}
                    onClick={() => setStrategy('navit')}
                  >
                    NaViT Patch n&apos; Pack
                  </button>
                </div>

                {strategy === 'navit' && (
                  <label className="slider-control" style={{ marginBottom: '0.65rem' }}>
                    <span>Sequence Pack Budget: <strong>{maxSeqBudget} tokens</strong></span>
                    <input
                      type="range"
                      min={512}
                      max={3072}
                      step={256}
                      value={maxSeqBudget}
                      onChange={(e) => setMaxSeqBudget(parseInt(e.target.value, 10))}
                    />
                  </label>
                )}

                <svg
                  viewBox="0 0 380 154"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8, border: '1px solid var(--border)' }}
                  role="img"
                  aria-label="Visual comparison of image aspect ratios and sequence token packing"
                >
                  {strategy === 'square-224' && (
                    <>
                      <rect x="24" y="24" width="110" height="110" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
                      <text x="79" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">Img A (14×14)</text>
                      <text x="79" y="88" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">4:1 → 1:1 squashed!</text>

                      <rect x="164" y="24" width="110" height="110" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
                      <text x="219" y="72" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--danger)">Img B (14×14)</text>
                      <text x="219" y="88" textAnchor="middle" fontSize="7.6" fill="var(--text-secondary)">1:2 → 1:1 stretched!</text>
                    </>
                  )}

                  {strategy === 'anyres' && (
                    <>
                      {/* Wide tiles + thumb */}
                      {[0, 1, 2].map((i) => (
                        <rect key={i} x={16 + i * 44} y="24" width="40" height="40" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" />
                      ))}
                      <rect x="156" y="24" width="40" height="40" rx="4" fill="var(--purple-soft)" stroke="var(--purple)" />
                      <text x="16" y="80" fontSize="8.0" fontWeight="700" fill="var(--teal)">Img A: sub-crops + global thumb</text>

                      {[0, 1].map((r) => (
                        <rect key={r} x="16" y={92 + r * 26} width="46" height="23" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" />
                      ))}
                      <rect x="70" y="92" width="24" height="24" rx="3" fill="var(--purple-soft)" stroke="var(--purple)" />
                      <text x="106" y="114" fontSize="8.0" fontWeight="700" fill="var(--accent)">Img B: grid tiles + thumb (border pad)</text>
                    </>
                  )}

                  {strategy === 'navit' && (
                    <>
                      <text x="16" y="24" fontSize="8.5" fontWeight="700" fill="var(--ok)">
                        Single Packed Sequence ({packingStats.totalTokens} / {maxSeqBudget} tokens)
                      </text>
                      {(() => {
                        const tA = packingStats.perImage[0].tokens;
                        const tB = packingStats.perImage[1].tokens;
                        const wA = Math.max(30, (tA / maxSeqBudget) * 348);
                        const wB = Math.max(30, (tB / maxSeqBudget) * 348);
                        const wPad = Math.max(0, 348 - wA - wB);
                        return (
                          <>
                            <rect x="16" y="40" width={wA} height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" />
                            <text x={16 + wA / 2} y="64" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--ok)">
                              Img A ({tA})
                            </text>
                            <rect x={16 + wA} y="40" width={wB} height="40" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
                            <text x={16 + wA + wB / 2} y="64" textAnchor="middle" fontSize="8.0" fontWeight="700" fill="var(--accent)">
                              Img B ({tB})
                            </text>
                            {wPad > 4 && (
                              <rect x={16 + wA + wB} y="40" width={wPad} height="40" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" strokeDasharray="3 2" />
                            )}
                            <text x="16" y="106" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                              Block-diagonal mask: Img A ↔ Img B attention = −∞
                            </text>
                            <text x="16" y="124" fontSize="8.0" fontFamily="var(--font-mono)" fill="var(--purple)">
                              2D RoPE encodes exact (row, col) per native grid!
                            </text>
                          </>
                        );
                      })()}
                    </>
                  )}
                </svg>
              </div>

              {/* Right: Packing Metrics */}
              <div className="panel-box">
                <div className="panel-box-title">Token Accounting, Aspect Fidelity &amp; OCR Legibility</div>
                <table className="state-trace-table" style={{ marginBottom: '0.7rem' }}>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Aspect / Grid</th>
                      <th>Scale Retained</th>
                      <th>Tokens</th>
                    </tr>
                  </thead>
                  <tbody>
                    {packingStats.perImage.map((row) => (
                      <tr key={row.name}>
                        <td style={{ fontWeight: 600 }}>{row.name}</td>
                        <td className="mono">{row.aspectRatioErr}</td>
                        <td className="mono">{row.textPxRetained}</td>
                        <td className="mono">{row.tokens}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="kv-list" style={{ marginBottom: '0.65rem' }}>
                  <div className="kv-row">
                    <span>Total Active Sequence Tokens</span>
                    <strong className="mono">{packingStats.totalTokens.toLocaleString()}</strong>
                  </div>
                  <div className="kv-row">
                    <span>Padding / Wasted Token Overhead</span>
                    <strong className="mono">{packingStats.paddingPct}%</strong>
                  </div>
                  <div className="kv-row">
                    <span>Attention Dot-Products (per head)</span>
                    <strong className="mono">{packingStats.attnEntries.toLocaleString()}</strong>
                  </div>
                </div>

                <div
                  className={`lab-banner ${
                    strategy === 'square-224' ? 'lab-banner--danger' : strategy === 'navit' ? 'lab-banner--ok' : 'lab-banner--warn'
                  }`}
                  style={{ fontSize: '0.8rem' }}
                >
                  {packingStats.summary}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
