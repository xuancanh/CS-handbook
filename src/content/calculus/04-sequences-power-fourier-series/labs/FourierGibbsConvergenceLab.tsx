import { useMemo, useState } from 'react';
import { RotateCcw, Waves, ListOrdered } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'fourier' | 'series';
type WaveId = 'square' | 'triangle' | 'sawtooth';

interface WaveSpec {
  id: WaveId;
  label: string;
  formula: string;
  decayNote: string;
  jumpSize: number;
  target: (x: number) => number;
  coeff: (k: number) => number; // amplitude of sin(kx)
  partialSum: (x: number, terms: number) => number;
}

const WAVES: Record<WaveId, WaveSpec> = {
  square: {
    id: 'square',
    label: 'Square Wave (Jump)',
    formula: 'Sₙ(x) = (4/π) ∑_{m=0}^{N−1} sin((2m+1)x) / (2m+1)',
    decayNote: 'Discontinuous jump ⇒ coefficients decay slowly as O(1/k). Gibbs overshoot ≈ 8.95% of jump height NEVER vanishes!',
    jumpSize: 2,
    target: (x) => {
      const t = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      return t < Math.PI ? 1 : -1;
    },
    coeff: (k) => (k % 2 === 1 ? 4 / (Math.PI * k) : 0),
    partialSum: (x, N) => {
      let s = 0;
      for (let m = 0; m < N; m++) {
        const k = 2 * m + 1;
        s += (4 / (Math.PI * k)) * Math.sin(k * x);
      }
      return s;
    },
  },
  triangle: {
    id: 'triangle',
    label: 'Triangle Wave (C⁰ Kink)',
    formula: 'Sₙ(x) = (8/π²) ∑_{m=0}^{N−1} (−1)ᵐ sin((2m+1)x) / (2m+1)²',
    decayNote: 'Continuous with corner kinks ⇒ coefficients decay fast as O(1/k²). Converges UNIFORMLY with zero Gibbs ringing!',
    jumpSize: 0,
    target: (x) => {
      const t = (((x + Math.PI / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      return t < Math.PI ? -1 + (2 * t) / Math.PI : 3 - (2 * t) / Math.PI;
    },
    coeff: (k) => (k % 2 === 1 ? 8 / (Math.PI * Math.PI * k * k) : 0),
    partialSum: (x, N) => {
      let s = 0;
      for (let m = 0; m < N; m++) {
        const k = 2 * m + 1;
        const sgn = m % 2 === 0 ? 1 : -1;
        s += (sgn * 8) / (Math.PI * Math.PI * k * k) * Math.sin(k * x);
      }
      return s;
    },
  },
  sawtooth: {
    id: 'sawtooth',
    label: 'Sawtooth Wave (Jump)',
    formula: 'Sₙ(x) = (2/π) ∑_{k=1}^{N} (−1)^(k−1) sin(kx) / k',
    decayNote: 'Jump discontinuity at ±π ⇒ O(1/k) decay and persistent ~8.95% Gibbs spikes near every reset cliff.',
    jumpSize: 2,
    target: (x) => {
      const t = (((x + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      return t / Math.PI;
    },
    coeff: (k) => 2 / (Math.PI * k),
    partialSum: (x, N) => {
      let s = 0;
      for (let k = 1; k <= N; k++) {
        s += ((k % 2 === 1 ? 1 : -1) * 2) / (Math.PI * k) * Math.sin(k * x);
      }
      return s;
    },
  },
};

export function FourierGibbsConvergenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('fourier');
  const [waveId, setWaveId] = useState<WaveId>('square');
  const [harmonics, setHarmonics] = useState(7);
  const [showDamped, setShowDamped] = useState(false);

  const [seriesN, setSeriesN] = useState(40);
  const [rearrange, setRearrange] = useState(false);

  const wave = WAVES[waveId];
  const svgW = 680;
  const svgH = 225;
  const padL = 42;
  const padR = 18;
  const padT = 18;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const xMin = -Math.PI;
  const xMax = Math.PI;
  const yMin = -1.45;
  const yMax = 1.45;
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { targetPath, sumPath, maxAbs, rmsErr } = useMemo(() => {
    const M = 420;
    let tD = '';
    let sD = '';
    let peak = 0;
    let sqErr = 0;

    for (let i = 0; i <= M; i++) {
      const x = xMin + ((xMax - xMin) * i) / M;
      const ty = wave.target(x);
      let sy = 0;
      if (!showDamped) {
        sy = wave.partialSum(x, harmonics);
      } else {
        // Apply Lanczos sigma damping sinc(k / (maxK + 1))
        const maxK = waveId === 'sawtooth' ? harmonics : 2 * harmonics - 1;
        for (let k = 1; k <= maxK; k++) {
          const sigma = Math.sin((Math.PI * k) / (maxK + 1)) / ((Math.PI * k) / (maxK + 1));
          if (waveId === 'square' && k % 2 === 1) {
            sy += sigma * (4 / (Math.PI * k)) * Math.sin(k * x);
          } else if (waveId === 'triangle' && k % 2 === 1) {
            const m = (k - 1) / 2;
            sy += sigma * ((m % 2 === 0 ? 1 : -1) * 8) / (Math.PI * Math.PI * k * k) * Math.sin(k * x);
          } else if (waveId === 'sawtooth') {
            sy += sigma * ((k % 2 === 1 ? 1 : -1) * 2) / (Math.PI * k) * Math.sin(k * x);
          }
        }
      }
      if (Math.abs(sy) > peak) peak = Math.abs(sy);
      sqErr += (sy - ty) * (sy - ty);
      const sx = toX(x).toFixed(1);
      tD += i === 0 ? `M ${sx} ${toY(ty).toFixed(1)}` : ` L ${sx} ${toY(ty).toFixed(1)}`;
      sD += i === 0 ? `M ${sx} ${toY(sy).toFixed(1)}` : ` L ${sx} ${toY(sy).toFixed(1)}`;
    }
    return { targetPath: tD, sumPath: sD, maxAbs: peak, rmsErr: Math.sqrt(sqErr / (M + 1)) };
  }, [wave, waveId, harmonics, showDamped]);

  // Spectral bars k = 1..12
  const spectrum = useMemo(() => {
    const out: { k: number; amp: number }[] = [];
    for (let k = 1; k <= 12; k++) out.push({ k, amp: wave.coeff(k) });
    return out;
  }, [wave]);
  const maxAmp = Math.max(...spectrum.map((s) => s.amp), 0.1);

  // Series calculations
  const seriesStats = useMemo(() => {
    let harmonic = 0;
    let altHarm = 0;
    let basel = 0;
    let rearranged = 0;
    for (let k = 1; k <= seriesN; k++) {
      harmonic += 1 / k;
      altHarm += (k % 2 === 1 ? 1 : -1) / k;
      basel += 1 / (k * k);
    }
    // Riemann rearrangement: group (1/(2j-1) - 1/(4j-2) - 1/(4j)) -> ½ ln(2)!
    const groups = Math.max(1, Math.floor(seriesN / 3));
    for (let j = 1; j <= groups; j++) {
      rearranged += 1 / (2 * j - 1) - 1 / (4 * j - 2) - 1 / (4 * j);
    }
    return { harmonic, altHarm, basel, rearranged, groups };
  }, [seriesN]);

  const anim = reducedMotion ? undefined : { transition: 'all 140ms ease' };

  return (
    <CustomLab
      title="Fourier L² Convergence, Gibbs Overshoot & Series Trap Lab"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button type="button" className={`step-btn ${tab === 'fourier' ? 'active' : ''}`} onClick={() => setTab('fourier')}>
            <Waves size={13} /> Fourier &amp; Gibbs
          </button>
          <button type="button" className={`step-btn ${tab === 'series' ? 'active' : ''}`} onClick={() => setTab('series')}>
            <ListOrdered size={13} /> Rearrangement Trap
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setWaveId('square');
              setHarmonics(7);
              setShowDamped(false);
              setSeriesN(40);
              setRearrange(false);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      {tab === 'fourier' ? (
        <div style={{ display: 'grid', gap: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {(Object.keys(WAVES) as WaveId[]).map((id) => (
              <button key={id} type="button" className={`step-pill ${waveId === id ? 'active' : ''}`} onClick={() => setWaveId(id)}>
                {WAVES[id].label}
              </button>
            ))}
            <button
              type="button"
              className={`step-btn ${showDamped ? 'active' : ''}`}
              style={{ marginLeft: 'auto' }}
              onClick={() => setShowDamped((v) => !v)}
            >
              {showDamped ? 'Lanczos σ-Damping: ON' : 'Lanczos σ-Damping: OFF'}
            </button>
          </div>

          <div style={{ background: 'var(--bg-stage)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0.5rem' }}>
            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginBottom: '0.25rem', paddingLeft: '0.3rem' }}>
              {wave.formula}
            </div>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Fourier partial sum for ${wave.label}`}>
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="var(--bg-subtle)" stroke="var(--border)" />
              <line x1={padL} y1={toY(0)} x2={padL + plotW} y2={toY(0)} stroke="var(--border-strong)" strokeWidth="1.2" />
              <line x1={padL} y1={toY(1)} x2={padL + plotW} y2={toY(1)} stroke="var(--border)" strokeDasharray="3 3" />
              <line x1={padL} y1={toY(-1)} x2={padL + plotW} y2={toY(-1)} stroke="var(--border)" strokeDasharray="3 3" />
              <path d={targetPath} fill="none" stroke="var(--text-faint)" strokeWidth="2" strokeDasharray="5 4" />
              <path d={sumPath} fill="none" stroke={showDamped ? 'var(--ok)' : 'var(--accent)'} strokeWidth="2.4" style={anim} />
              <text x={padL + 8} y={padT + 14} fontSize="10.5" fill="var(--text-muted)">--- Target f(x)</text>
              <text x={padL + 100} y={padT + 14} fontSize="10.5" fontWeight="700" fill={showDamped ? 'var(--ok)' : 'var(--accent)'}>
                — Partial sum ({harmonics} terms)
              </text>
              <text x={padL} y={svgH - 8} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">−π</text>
              <text x={toX(0)} y={svgH - 8} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">0</text>
              <text x={padL + plotW} y={svgH - 8} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">+π</text>
            </svg>
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Number of harmonic terms N</span>
              <strong className="mono tabular">N = {harmonics}</strong>
            </div>
            <input type="range" min={1} max={35} step={1} value={harmonics} onChange={(e) => setHarmonics(Number(e.target.value))} />
          </label>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Peak |Sₙ(x)|</div>
              <div className="mono tabular" style={{ fontSize: '0.92rem', fontWeight: 700, color: maxAbs > 1.05 ? 'var(--danger)' : 'var(--ok)' }}>
                {maxAbs.toFixed(4)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                {wave.jumpSize > 0 ? `Overshoot: ${(((maxAbs - 1) / wave.jumpSize) * 100).toFixed(2)}% of jump` : 'Zero overshoot (continuous!)'}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">L² (RMS) Error</div>
              <div className="mono tabular" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent)' }}>
                {rmsErr.toFixed(4)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                Converges to 0 in L² even with Gibbs!
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Spectrum |bₖ| (k = 1..12)</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: 34, marginTop: '0.2rem' }}>
                {spectrum.map((s) => (
                  <div
                    key={s.k}
                    title={`k=${s.k}: ${s.amp.toFixed(3)}`}
                    style={{
                      flex: 1,
                      height: `${Math.max(4, (s.amp / maxAmp) * 100)}%`,
                      background: s.amp > 0 ? 'var(--purple)' : 'var(--bg-muted)',
                      borderRadius: '2px 2px 0 0',
                      ...anim,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className={`lab-banner ${wave.jumpSize > 0 && !showDamped ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
            <div style={{ fontSize: '0.81rem' }}>
              <strong>Spectral Takeaway:</strong> {wave.decayNote}
              {showDamped ? ' Lanczos σ-factors damp high frequencies smoothly to suppress ringing at the cost of a slightly gentler edge.' : ''}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" className={`step-pill ${!rearrange ? 'active' : ''}`} onClick={() => setRearrange(false)}>
              Standard Order: 1 − ½ + ⅓ − ¼ …
            </button>
            <button type="button" className={`step-pill ${rearrange ? 'active' : ''}`} onClick={() => setRearrange(true)}>
              Rearranged: (1 − ½ − ¼) + (⅓ − ⅙ − ⅛) …
            </button>
          </div>

          <label className="slider-control">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Number of terms N</span>
              <strong className="mono tabular">N = {seriesN}</strong>
            </div>
            <input type="range" min={3} max={180} step={3} value={seriesN} onChange={(e) => setSeriesN(Number(e.target.value))} />
          </label>

          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Harmonic ∑ 1/k (Diverges)</div>
              <div className="mono tabular" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--danger)' }}>
                {seriesStats.harmonic.toFixed(5)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Grows like ln(N) + 0.5772 forever</div>
            </div>
            <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
              <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                {rearrange ? 'Rearranged Alt. Harmonic' : 'Alt. Harmonic (Conditional)'}
              </div>
              <div className="mono tabular" style={{ fontSize: '0.96rem', fontWeight: 700 }}>
                {(rearrange ? seriesStats.rearranged : seriesStats.altHarm).toFixed(5)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                {rearrange ? `Target: ½ ln(2) ≈ ${(0.5 * Math.LN2).toFixed(5)}!` : `Target: ln(2) ≈ ${Math.LN2.toFixed(5)}`}
              </div>
            </div>
            <div className="panel-box" style={{ background: 'var(--ok-soft)', borderColor: 'var(--ok-border)' }}>
              <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Basel ∑ 1/k² (Absolute)</div>
              <div className="mono tabular" style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--ok)' }}>
                {seriesStats.basel.toFixed(5)}
              </div>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Target: π²/6 ≈ {((Math.PI * Math.PI) / 6).toFixed(5)} (order-proof!)</div>
            </div>
          </div>

          <div className="lab-banner lab-banner--warn">
            <div style={{ fontSize: '0.81rem' }}>
              <strong>Riemann Rearrangement Trap:</strong> Notice the rearranged alternating harmonic series contains the <em>exact same terms</em> (each positive odd term followed by two negative even terms) yet converges to <strong>half the sum</strong> (0.34657 instead of 0.69315)! Only <strong>absolutely convergent</strong> series (like <span className="mono">∑ 1/k²</span>) may be reordered freely.
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
