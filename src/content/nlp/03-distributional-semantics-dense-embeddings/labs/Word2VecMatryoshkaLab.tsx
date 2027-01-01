import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Compass, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface WordVec {
  word: string;
  group: 'royalty' | 'geo' | 'fruit';
  x: number; // centered 2D semantic coordinate
  y: number;
}

const CENTERED_WORDS: WordVec[] = [
  { word: 'king', group: 'royalty', x: 1.4, y: 1.2 },
  { word: 'queen', group: 'royalty', x: 1.4, y: -1.1 },
  { word: 'man', group: 'royalty', x: 0.3, y: 1.15 },
  { word: 'woman', group: 'royalty', x: 0.3, y: -1.15 },
  { word: 'paris', group: 'geo', x: -1.35, y: 1.05 },
  { word: 'france', group: 'geo', x: -1.35, y: -0.25 },
  { word: 'tokyo', group: 'geo', x: -0.45, y: 1.0 },
  { word: 'japan', group: 'geo', x: -0.45, y: -0.3 },
  { word: 'apple', group: 'fruit', x: -0.1, y: -1.45 },
  { word: 'pear', group: 'fruit', x: -0.3, y: -1.55 },
];

interface AnalogyPreset {
  id: string;
  label: string;
  a: string;
  b: string;
  c: string;
  expected: string;
}

const ANALOGIES: AnalogyPreset[] = [
  { id: 'royal', label: 'king - man + woman', a: 'king', b: 'man', c: 'woman', expected: 'queen' },
  { id: 'geo', label: 'paris - france + japan', a: 'paris', b: 'france', c: 'japan', expected: 'tokyo' },
];

function cosineSim(ax: number, ay: number, bx: number, by: number): number {
  const na = Math.hypot(ax, ay);
  const nb = Math.hypot(bx, by);
  if (na === 0 || nb === 0) return 0;
  return (ax * bx + ay * by) / (na * nb);
}

interface MrlDimStat {
  dim: number;
  mrlNdcg: number;
  standardNdcg: number;
}

const MRL_STATS: MrlDimStat[] = [
  { dim: 1536, mrlNdcg: 56.8, standardNdcg: 56.8 },
  { dim: 768, mrlNdcg: 56.2, standardNdcg: 51.4 },
  { dim: 512, mrlNdcg: 55.6, standardNdcg: 46.9 },
  { dim: 256, mrlNdcg: 54.4, standardNdcg: 37.8 },
  { dim: 128, mrlNdcg: 52.1, standardNdcg: 25.3 },
  { dim: 64, mrlNdcg: 48.7, standardNdcg: 13.6 },
];

export function Word2VecMatryoshkaLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'geometry' | 'mrl'>('geometry');
  const [analogyId, setAnalogyId] = useState<string>('royal');
  const [anisotropyDrift, setAnisotropyDrift] = useState<number>(0);
  const [mrlIdx, setMrlIdx] = useState<number>(3); // default 256d
  const panelRef = useRef<HTMLDivElement>(null);

  const preset = ANALOGIES.find((p) => p.id === analogyId) ?? ANALOGIES[0];

  const shiftedWords = useMemo(
    () =>
      CENTERED_WORDS.map((w) => ({
        ...w,
        sx: w.x + anisotropyDrift,
        sy: w.y + anisotropyDrift,
      })),
    [anisotropyDrift]
  );

  const queryVec = useMemo(() => {
    const va = shiftedWords.find((w) => w.word === preset.a)!;
    const vb = shiftedWords.find((w) => w.word === preset.b)!;
    const vc = shiftedWords.find((w) => w.word === preset.c)!;
    return {
      x: va.sx - vb.sx + vc.sx,
      y: va.sy - vb.sy + vc.sy,
    };
  }, [shiftedWords, preset]);

  const rankedNeighbors = useMemo(() => {
    const excluded = new Set([preset.a, preset.b, preset.c]);
    return shiftedWords
      .filter((w) => !excluded.has(w.word))
      .map((w) => ({
        word: w.word,
        sim: cosineSim(queryVec.x, queryVec.y, w.sx, w.sy),
      }))
      .sort((u, v) => v.sim - u.sim);
  }, [shiftedWords, queryVec, preset]);

  const unrelatedCos = useMemo(() => {
    const king = shiftedWords.find((w) => w.word === 'king')!;
    const apple = shiftedWords.find((w) => w.word === 'apple')!;
    return cosineSim(king.sx, king.sy, apple.sx, apple.sy);
  }, [shiftedWords]);

  const mrlStat = MRL_STATS[mrlIdx] ?? MRL_STATS[0];
  const fp32RamGb = (100_000_000 * mrlStat.dim * 4) / 1e9;
  const fullRamGb = (100_000_000 * 1536 * 4) / 1e9;

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0.78, y: 4 },
      { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }
    );
  }, [tab, analogyId, mrlIdx, reducedMotion]);

  // SVG projection helper: [-2.2, 4.5] -> [20, 280]
  const toSvgX = (x: number) => 125 + x * 48;
  const toSvgY = (y: number) => 130 - y * 48;

  return (
    <CustomLab
      title="Embedding Geometry, Anisotropy & Matryoshka (MRL) Lab"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${tab === 'geometry' ? 'active' : ''}`}
            onClick={() => setTab('geometry')}
          >
            <Compass size={13} /> Vector Arithmetic &amp; Cone
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'mrl' ? 'active' : ''}`}
            onClick={() => setTab('mrl')}
          >
            <Layers size={13} /> Matryoshka (MRL) Slicing
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setAnisotropyDrift(0);
              setAnalogyId('royal');
              setMrlIdx(3);
            }}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={panelRef}>
        {tab === 'geometry' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">1. Analogy Query (3CosAdd)</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {ANALOGIES.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      className={`step-pill ${analogyId === a.id ? 'active' : ''}`}
                      onClick={() => setAnalogyId(a.id)}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  2. Anisotropy Cone Drift (Shared Mean Shift μ)
                </div>
                <label className="slider-control">
                  <span>
                    Shared mean vector μ = ({anisotropyDrift.toFixed(1)}, {anisotropyDrift.toFixed(1)}):{' '}
                    <strong className="mono" style={{ color: anisotropyDrift > 1 ? 'var(--danger)' : 'var(--ok)' }}>
                      cos(king, apple) = {unrelatedCos.toFixed(3)}
                    </strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={3.5}
                    step={0.25}
                    value={anisotropyDrift}
                    onChange={(e) => setAnisotropyDrift(Number(e.target.value))}
                  />
                </label>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">2D Semantic Plane (Origin = Crosshair)</div>
                <svg
                  viewBox="0 0 320 240"
                  style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)' }}
                  role="img"
                  aria-label="2D projection of word embeddings showing analogy offset vector and optional anisotropic cone drift"
                >
                  <line x1="125" y1="10" x2="125" y2="230" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <line x1="10" y1="130" x2="310" y2="130" stroke="var(--border-strong)" strokeDasharray="3 3" />
                  <circle cx="125" cy="130" r="3" fill="var(--text-faint)" />

                  {shiftedWords.map((w) => {
                    const cx = Math.max(18, Math.min(290, toSvgX(w.sx)));
                    const cy = Math.max(16, Math.min(224, toSvgY(w.sy)));
                    const isHighlight = w.word === preset.expected;
                    const color =
                      w.group === 'royalty'
                        ? 'var(--accent)'
                        : w.group === 'geo'
                          ? 'var(--purple)'
                          : 'var(--teal)';
                    return (
                      <g key={w.word}>
                        <line x1="125" y1="130" x2={cx} y2={cy} stroke={color} strokeOpacity="0.28" strokeWidth="1.2" />
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isHighlight ? 5.5 : 4}
                          fill={isHighlight ? 'var(--ok)' : color}
                        />
                        <text
                          x={cx + 7}
                          y={cy + 3}
                          fontSize="10"
                          fontWeight={isHighlight ? '700' : '600'}
                          fill={isHighlight ? 'var(--ok)' : 'var(--text)'}
                        >
                          {w.word}
                        </text>
                      </g>
                    );
                  })}

                  {/* Query target vector */}
                  <circle
                    cx={Math.max(18, Math.min(290, toSvgX(queryVec.x)))}
                    cy={Math.max(16, Math.min(224, toSvgY(queryVec.y)))}
                    r="6"
                    fill="none"
                    stroke="var(--warn)"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Top Cosine Neighbors to Query</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {rankedNeighbors.slice(0, 6).map((n, idx) => (
                    <div
                      key={n.word}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '0.38rem 0.55rem',
                        borderRadius: 'var(--radius-xs)',
                        background:
                          n.word === preset.expected
                            ? 'var(--ok-soft)'
                            : idx === 0
                              ? 'var(--danger-soft)'
                              : 'var(--bg-subtle)',
                        border: `1px solid ${n.word === preset.expected ? 'var(--ok-border)' : 'var(--border)'}`,
                        fontSize: '0.78rem',
                      }}
                    >
                      <span className="mono" style={{ fontWeight: n.word === preset.expected ? 700 : 500 }}>
                        #{idx + 1} {n.word} {n.word === preset.expected ? '✓ target' : ''}
                      </span>
                      <strong className="mono">{n.sim.toFixed(3)}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.45rem', lineHeight: 1.45 }}>
                  Notice: when drift μ ≥ 2.0, unrelated words crowd into the same positive cone so every cosine looks high (~0.85+). Mean-centering restores contrast!
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div className="panel-box">
              <div className="panel-box-title">Select Truncated Prefix Dimension d_m (from 1536-d Base)</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {MRL_STATS.map((s, idx) => (
                  <button
                    key={s.dim}
                    type="button"
                    className={`step-pill ${mrlIdx === idx ? 'active' : ''}`}
                    onClick={() => setMrlIdx(idx)}
                  >
                    {s.dim}d ({((s.dim / 1536) * 100).toFixed(1)}%)
                  </button>
                ))}
              </div>
            </div>

            <div className="lab-grid-3">
              <div className="panel-box">
                <div className="panel-box-title">MRL-Trained Prefix Quality</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ok)' }}>
                  {mrlStat.mrlNdcg.toFixed(1)} NDCG@10
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Retains <strong>{((mrlStat.mrlNdcg / 56.8) * 100).toFixed(1)}%</strong> of full 1536d accuracy via nested loss.
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Naive Standard Slice (No MRL)</div>
                <div
                  className="mono"
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: mrlStat.standardNdcg < 40 ? 'var(--danger)' : 'var(--warn)',
                  }}
                >
                  {mrlStat.standardNdcg.toFixed(1)} NDCG@10
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Collapses when truncated because semantic variance is spread evenly across all 1536 dims.
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">100M Vectors Footprint (FP32)</div>
                <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--accent)' }}>
                  {fp32RamGb.toFixed(1)} GB
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Down from {fullRamGb.toFixed(1)} GB ·{' '}
                  <strong>{(1536 / mrlStat.dim).toFixed(1)}×</strong> smaller &amp; faster dot products.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CustomLab>
  );
}
