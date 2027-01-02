import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

interface Complex {
  re: number;
  im: number;
}

function cAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}
function cMul(a: Complex, b: Complex): Complex {
  return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re };
}
function cConj(a: Complex): Complex {
  return { re: a.re, im: -a.im };
}

function invertComplexMatrix(mat: Complex[][]): Complex[][] {
  const n = mat.length;
  const aug: Complex[][] = mat.map((row, i) => [
    ...row.map((c) => ({ ...c })),
    ...Array.from({ length: n }, (_, j) => ({ re: i === j ? 1 : 0, im: 0 })),
  ]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    let maxAbs = Math.hypot(aug[col][col].re, aug[col][col].im);
    for (let r = col + 1; r < n; r++) {
      const m = Math.hypot(aug[r][col].re, aug[r][col].im);
      if (m > maxAbs) {
        maxAbs = m;
        pivot = r;
      }
    }
    if (pivot !== col) [aug[col], aug[pivot]] = [aug[pivot], aug[col]];
    const piv = aug[col][col];
    const den = piv.re * piv.re + piv.im * piv.im + 1e-12;
    const invPiv: Complex = { re: piv.re / den, im: -piv.im / den };
    for (let j = 0; j < 2 * n; j++) aug[col][j] = cMul(aug[col][j], invPiv);
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let j = 0; j < 2 * n; j++) {
        const prod = cMul(factor, aug[col][j]);
        aug[r][j] = { re: aug[r][j].re - prod.re, im: aug[r][j].im - prod.im };
      }
    }
  }
  return aug.map((row) => row.slice(n));
}

function steeringVec(M: number, dOverLambda: number, deg: number): Complex[] {
  const rad = (deg * Math.PI) / 180;
  return Array.from({ length: M }, (_, m) => {
    const phi = -2 * Math.PI * dOverLambda * m * Math.sin(rad);
    return { re: Math.cos(phi), im: Math.sin(phi) };
  });
}

function buildCov(M: number, dOverLambda: number, sigDeg: number, intDeg: number): Complex[][] {
  const as = steeringVec(M, dOverLambda, sigDeg);
  const ai = steeringVec(M, dOverLambda, intDeg);
  const sigP = 1.0;
  const intP = 40.0; // strong +16 dB interferer
  const noiseP = 0.08;
  return Array.from({ length: M }, (_, i) =>
    Array.from({ length: M }, (_, j) => {
      const s = cMul(as[i], cConj(as[j]));
      const itf = cMul(ai[i], cConj(ai[j]));
      return {
        re: sigP * s.re + intP * itf.re + (i === j ? noiseP : 0),
        im: sigP * s.im + intP * itf.im,
      };
    })
  );
}

export function ArrayBeamformingIqLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'beam' | 'iq'>('beam');
  const [M, setM] = useState<number>(6);
  const [dLam, setDLam] = useState<number>(0.5);
  const [steerDeg, setSteerDeg] = useState<number>(18);
  const [intDeg, setIntDeg] = useState<number>(-28);

  // IQ / Costas PLL sliders
  const [freqOff, setFreqOff] = useState<number>(0.08);
  const [loopBw, setLoopBw] = useState<number>(0.07);
  const [phaseNoise, setPhaseNoise] = useState<number>(0.08);

  const beamData = useMemo(() => {
    const R = buildCov(M, dLam, steerDeg, intDeg);
    const Rinv = invertComplexMatrix(R);
    const aSteer = steeringVec(M, dLam, steerDeg);

    // MVDR weights: w = R^-1 a / (a^H R^-1 a)
    const RinvA: Complex[] = Array.from({ length: M }, (_, i) => {
      let acc: Complex = { re: 0, im: 0 };
      for (let j = 0; j < M; j++) acc = cAdd(acc, cMul(Rinv[i][j], aSteer[j]));
      return acc;
    });
    let denom: Complex = { re: 0, im: 0 };
    for (let i = 0; i < M; i++) denom = cAdd(denom, cMul(cConj(aSteer[i]), RinvA[i]));
    const dMag = denom.re * denom.re + denom.im * denom.im + 1e-12;
    const invDen: Complex = { re: denom.re / dMag, im: -denom.im / dMag };
    const wMvdr = RinvA.map((c) => cMul(c, invDen));

    const angles: number[] = [];
    const dasDb: number[] = [];
    const mvdrDb: number[] = [];
    for (let deg = -90; deg <= 90; deg += 1.5) {
      angles.push(deg);
      const a = steeringVec(M, dLam, deg);
      let gDas: Complex = { re: 0, im: 0 };
      let gMvdr: Complex = { re: 0, im: 0 };
      for (let m = 0; m < M; m++) {
        gDas = cAdd(gDas, cMul(cConj(aSteer[m]), a[m]));
        gMvdr = cAdd(gMvdr, cMul(cConj(wMvdr[m]), a[m]));
      }
      dasDb.push(Math.max(-45, Math.min(6, 20 * Math.log10(Math.hypot(gDas.re, gDas.im) / M + 1e-6))));
      mvdrDb.push(Math.max(-45, Math.min(6, 20 * Math.log10(Math.hypot(gMvdr.re, gMvdr.im) + 1e-6))));
    }
    return { angles, dasDb, mvdrDb };
  }, [M, dLam, steerDeg, intDeg]);

  // QPSK Costas loop simulation
  const iqSim = useMemo(() => {
    const N = 160;
    let phase = 0.9; // initial phase offset (rad)
    let freq = 0;
    const ptsUnlocked: { i: number; q: number }[] = [];
    const ptsLocked: { i: number; q: number }[] = [];
    const errTrace: number[] = [];
    const syms = [
      { i: 0.707, q: 0.707 },
      { i: -0.707, q: 0.707 },
      { i: -0.707, q: -0.707 },
      { i: 0.707, q: -0.707 },
    ];
    const kp = 2 * loopBw;
    const ki = loopBw * loopBw * 0.9;

    for (let n = 0; n < N; n++) {
      const sym = syms[(n * 7 + 3) % 4];
      const jitter = Math.sin(n * 1.73) * phaseNoise;
      const rxTheta = n * freqOff + 0.9 + jitter;
      const rxI = sym.i * Math.cos(rxTheta) - sym.q * Math.sin(rxTheta);
      const rxQ = sym.i * Math.sin(rxTheta) + sym.q * Math.cos(rxTheta);
      if (n >= 60) ptsUnlocked.push({ i: rxI, q: rxQ });

      // Derotate by NCO phase
      const loI = rxI * Math.cos(-phase) - rxQ * Math.sin(-phase);
      const loQ = rxI * Math.sin(-phase) + rxQ * Math.cos(-phase);
      if (n >= 70) ptsLocked.push({ i: loI, q: loQ });

      // Decision-directed QPSK Costas error detector
      const err = Math.sign(loI) * loQ - Math.sign(loQ) * loI;
      errTrace.push(err);
      freq += ki * err;
      phase += kp * err + freq;
    }
    return { ptsUnlocked, ptsLocked, errTrace };
  }, [freqOff, loopBw, phaseNoise]);

  const toBeamPath = (vals: number[]) =>
    vals
      .map((db, idx) => {
        const x = 44 + (idx / (vals.length - 1)) * 340;
        const y = 14 + ((6 - db) / 51) * 140;
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <CustomLab
      title="Array Beamforming (DAS vs. MVDR) & IQ Costas PLL Lab"
      badge="Interactive Lab"
      actions={
        <div className="step-pills">
          <button type="button" className={`step-pill ${tab === 'beam' ? 'active' : ''}`} onClick={() => setTab('beam')}>
            ULA Beamforming
          </button>
          <button type="button" className={`step-pill ${tab === 'iq' ? 'active' : ''}`} onClick={() => setTab('iq')}>
            IQ & Costas PLL
          </button>
        </div>
      }
    >
      {tab === 'beam' ? (
        <>
          <div className="lab-grid-4">
            <div className="panel-box">
              <div className="panel-box-title">Sensors (M = {M})</div>
              <div className="step-pills">
                {[3, 4, 6, 8].map((m) => (
                  <button key={m} type="button" className={`step-pill ${M === m ? 'active' : ''}`} onClick={() => setM(m)}>{m}</button>
                ))}
              </div>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Spacing (d/λ = {dLam.toFixed(2)})</div>
              <input type="range" min={0.25} max={1.0} step={0.05} value={dLam} onChange={(e) => setDLam(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Target θ₀ = {steerDeg}°</div>
              <input type="range" min={-60} max={60} step={2} value={steerDeg} onChange={(e) => setSteerDeg(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Interferer θᵢ = {intDeg}°</div>
              <input type="range" min={-65} max={65} step={2} value={intDeg} onChange={(e) => setIntDeg(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
          </div>

          <div className={`lab-banner ${dLam > 0.52 ? 'lab-banner--warn' : 'lab-banner--ok'}`}>
            <div style={{ fontSize: '0.79rem' }}>
              {dLam > 0.52
                ? `Spatial aliasing active (d/λ = ${dLam.toFixed(2)} > 0.5): watch grating lobes appear!`
                : `No grating lobes (d/λ = ${dLam.toFixed(2)} ≤ 0.5). Notice MVDR places a razor-sharp null right at θᵢ = ${intDeg}°!`}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Beampattern Gain (dB) vs. Arrival Angle θ</div>
            <svg viewBox="0 0 420 185" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Delay-and-Sum vs MVDR beampattern">
              {[0, -15, -30, -45].map((db) => {
                const y = 14 + ((6 - db) / 51) * 140;
                return (
                  <g key={db}>
                    <line x1="44" y1={y} x2="384" y2={y} stroke="var(--border)" strokeWidth="1" />
                    <text x="39" y={y + 3} textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">{db}</text>
                  </g>
                );
              })}
              {/* Target & Interferer markers */}
              <line x1={44 + ((steerDeg + 90) / 180) * 340} y1="14" x2={44 + ((steerDeg + 90) / 180) * 340} y2="154" stroke="var(--ok)" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={44 + ((intDeg + 90) / 180) * 340} y1="14" x2={44 + ((intDeg + 90) / 180) * 340} y2="154" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="3 3" />
              <path d={toBeamPath(beamData.dasDb)} fill="none" stroke="var(--warn)" strokeWidth="1.9" style={{ transition: reducedMotion ? 'none' : 'all 0.15s ease' }} />
              <path d={toBeamPath(beamData.mvdrDb)} fill="none" stroke="var(--accent)" strokeWidth="2.2" style={{ transition: reducedMotion ? 'none' : 'all 0.15s ease' }} />
              <text x="44" y="172" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">-90°</text>
              <text x="214" y="172" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">0° (broadside)</text>
              <text x="384" y="172" textAnchor="end" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">+90°</text>
              <text x="50" y="183" fontSize="9.1" fill="var(--warn)">— Delay-and-Sum</text>
              <text x="155" y="183" fontSize="9.1" fill="var(--accent)">— MVDR / Capon (deep null at θᵢ)</text>
            </svg>
          </div>
        </>
      ) : (
        <>
          <div className="lab-grid-3">
            <div className="panel-box">
              <div className="panel-box-title">Freq Offset Δω = {freqOff.toFixed(2)} rad/sym</div>
              <input type="range" min={0} max={0.18} step={0.01} value={freqOff} onChange={(e) => setFreqOff(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="panel-box">
              <div className="panel-box-title">PLL Loop BW = {loopBw.toFixed(2)}</div>
              <input type="range" min={0.02} max={0.22} step={0.01} value={loopBw} onChange={(e) => setLoopBw(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Phase Noise = {phaseNoise.toFixed(2)} rad</div>
              <input type="range" min={0} max={0.2} step={0.01} value={phaseNoise} onChange={(e) => setPhaseNoise(Number(e.target.value))} style={{ width: '100%' }} />
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box">
              <div className="panel-box-title">IQ Constellation (Spun vs. Costas Locked)</div>
              <svg viewBox="0 0 220 190" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="QPSK constellation before and after Costas PLL">
                <line x1="20" y1="95" x2="200" y2="95" stroke="var(--border-strong)" strokeWidth="1" />
                <line x1="110" y1="15" x2="110" y2="175" stroke="var(--border-strong)" strokeWidth="1" />
                {iqSim.ptsUnlocked.map((p, idx) => (
                  <circle key={`u-${idx}`} cx={110 + p.i * 64} cy={95 - p.q * 64} r="2.1" fill="var(--danger)" opacity="0.4" />
                ))}
                {iqSim.ptsLocked.map((p, idx) => (
                  <circle key={`l-${idx}`} cx={110 + p.i * 64} cy={95 - p.q * 64} r="2.5" fill="var(--ok)" opacity="0.88" />
                ))}
                <text x="20" y="185" fontSize="9.2" fill="var(--danger)">• Before PLL (spinning ring)</text>
                <text x="128" y="185" fontSize="9.2" fill="var(--ok)">• Locked QPSK</text>
              </svg>
            </div>
            <div className="panel-box">
              <div className="panel-box-title">Costas Phase Error Detector e[n] → 0</div>
              <svg viewBox="0 0 360 190" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Costas PLL phase error convergence">
                <line x1="30" y1="95" x2="345" y2="95" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />
                <path
                  d={iqSim.errTrace
                    .map((e, i) => {
                      const x = 30 + (i / (iqSim.errTrace.length - 1)) * 315;
                      const y = 95 - Math.max(-1.2, Math.min(1.2, e)) * 62;
                      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.9"
                />
                <text x="30" y="180" fontSize="9.2" fill="var(--text-muted)">sym 0</text>
                <text x="188" y="180" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">symbol index</text>
                <text x="345" y="180" textAnchor="end" fontSize="9.2" fill="var(--text-muted)">sym 160</text>
              </svg>
            </div>
          </div>
        </>
      )}
    </CustomLab>
  );
}
