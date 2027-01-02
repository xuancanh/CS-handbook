import { useMemo, useState } from 'react';
import { Grid3X3, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MatrixKind = 'wilkinson' | 'tiny_pivot';

function buildWilkinson(n: number): number[][] {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      if (j === n - 1) return 1;
      if (i === j) return 1;
      if (i > j) return -1;
      return 0;
    })
  );
}

function buildTinyPivot(n: number): number[][] {
  const A = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      if (i === 0 && j === 0) return 1e-8;
      if (i === j) return 1;
      return ((i + 2 * j) % 3) - 1;
    })
  );
  return A;
}

function cloneMat(A: number[][]): number[][] {
  return A.map((r) => [...r]);
}

function maxAbs(A: number[][]): number {
  let m = 0;
  for (const r of A) for (const v of r) m = Math.max(m, Math.abs(v));
  return m;
}

function luGrowth(A0: number[][], mode: 'none' | 'partial' | 'complete') {
  const n = A0.length;
  const A = cloneMat(A0);
  const initMax = maxAbs(A0);
  let overallMax = initMax;

  for (let k = 0; k < n - 1; k++) {
    if (mode === 'partial') {
      let piv = k;
      for (let i = k + 1; i < n; i++) {
        if (Math.abs(A[i][k]) > Math.abs(A[piv][k])) piv = i;
      }
      if (piv !== k) [A[k], A[piv]] = [A[piv], A[k]];
    } else if (mode === 'complete') {
      let pr = k;
      let pc = k;
      for (let i = k; i < n; i++) {
        for (let j = k; j < n; j++) {
          if (Math.abs(A[i][j]) > Math.abs(A[pr][pc])) {
            pr = i;
            pc = j;
          }
        }
      }
      if (pr !== k) [A[k], A[pr]] = [A[pr], A[k]];
      if (pc !== k) {
        for (let i = 0; i < n; i++) {
          const tmp = A[i][k];
          A[i][k] = A[i][pc];
          A[i][pc] = tmp;
        }
      }
    }

    const diag = A[k][k];
    if (Math.abs(diag) === 0) break;
    for (let i = k + 1; i < n; i++) {
      const m = A[i][k] / diag;
      A[i][k] = 0;
      for (let j = k + 1; j < n; j++) {
        A[i][j] -= m * A[k][j];
        overallMax = Math.max(overallMax, Math.abs(A[i][j]));
      }
    }
  }

  return { rho: overallMax / initMax, maxU: overallMax, lastEntry: A[n - 1][n - 1] };
}

function dot(a: number[], b: number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

function norm(a: number[]): number {
  return Math.sqrt(dot(a, a));
}

function orthLoss(cols: number[][]): number {
  let sumSq = 0;
  for (let i = 0; i < cols.length; i++) {
    for (let j = 0; j < cols.length; j++) {
      const d = dot(cols[i], cols[j]) - (i === j ? 1 : 0);
      sumSq += d * d;
    }
  }
  return Math.sqrt(sumSq);
}

export function PivotGrowthHouseholderLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<'lu' | 'qr'>('lu');
  const [matKind, setMatKind] = useState<MatrixKind>('wilkinson');
  const [n, setN] = useState<number>(8);
  const [epsExp, setEpsExp] = useState<number>(7);

  const luRes = useMemo(() => {
    const A = matKind === 'wilkinson' ? buildWilkinson(n) : buildTinyPivot(n);
    return {
      A,
      none: luGrowth(A, 'none'),
      partial: luGrowth(A, 'partial'),
      complete: luGrowth(A, 'complete'),
    };
  }, [matKind, n]);

  // Lauchli matrix (4 x 3): [1, 1, 1; eps, 0, 0; 0, eps, 0; 0, 0, eps]
  const qrRes = useMemo(() => {
    const eps = Math.pow(10, -epsExp);
    const cols: number[][] = [
      [1, eps, 0, 0],
      [1, 0, eps, 0],
      [1, 0, 0, eps],
    ];
    const m = 4;
    const k = 3;

    // Classical Gram-Schmidt (CGS)
    const Q_cgs: number[][] = [];
    for (let j = 0; j < k; j++) {
      const v = [...cols[j]];
      const r: number[] = [];
      for (let i = 0; i < j; i++) r[i] = dot(Q_cgs[i], cols[j]);
      for (let i = 0; i < j; i++) {
        for (let row = 0; row < m; row++) v[row] -= r[i] * Q_cgs[i][row];
      }
      const nv = norm(v);
      Q_cgs.push(v.map((x) => x / nv));
    }

    // Modified Gram-Schmidt (MGS)
    const Q_mgs: number[][] = [];
    for (let j = 0; j < k; j++) {
      const v = [...cols[j]];
      for (let i = 0; i < j; i++) {
        const r = dot(Q_mgs[i], v);
        for (let row = 0; row < m; row++) v[row] -= r * Q_mgs[i][row];
      }
      const nv = norm(v);
      Q_mgs.push(v.map((x) => x / nv));
    }

    // Householder QR (explicit Q accumulated)
    const R = cols.map((c) => [...c]);
    const Q: number[][] = Array.from({ length: m }, (_, i) =>
      Array.from({ length: m }, (_, j) => (i === j ? 1 : 0))
    );
    for (let col = 0; col < k; col++) {
      const x = R[col].slice(col);
      const nx = norm(x);
      const sign = x[0] >= 0 ? 1 : -1;
      const v = [...x];
      v[0] += sign * nx;
      const nv2 = dot(v, v);
      if (nv2 > 0) {
        const beta = 2 / nv2;
        for (let j = col; j < k; j++) {
          let s = 0;
          for (let i = 0; i < v.length; i++) s += v[i] * R[j][col + i];
          for (let i = 0; i < v.length; i++) R[j][col + i] -= beta * s * v[i];
        }
        for (let j = 0; j < m; j++) {
          let s = 0;
          for (let i = 0; i < v.length; i++) s += v[i] * Q[j][col + i];
          for (let i = 0; i < v.length; i++) Q[j][col + i] -= beta * s * v[i];
        }
      }
    }
    const Q_hh = Q.slice(0, k);

    return {
      kappaEst: Math.sqrt(3) / eps,
      cgs: orthLoss(Q_cgs),
      mgs: orthLoss(Q_mgs),
      hh: orthLoss(Q_hh),
    };
  }, [epsExp]);

  const maxRho = Math.max(luRes.none.rho, luRes.partial.rho, luRes.complete.rho, 2);
  const transition = reducedMotion ? 'none' : 'width 0.25s ease';

  return (
    <CustomLab
      title="LU Pivot Growth & QR Orthogonality Arena"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button type="button" className={`step-btn ${tab === 'lu' ? 'active' : ''}`} onClick={() => setTab('lu')}>
            <Grid3X3 size={13} /> Pivot Growth ρ
          </button>
          <button type="button" className={`step-btn ${tab === 'qr' ? 'active' : ''}`} onClick={() => setTab('qr')}>
            <ShieldCheck size={13} /> CGS vs. MGS vs. Householder
          </button>
        </div>
      }
    >
      {tab === 'lu' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <button
              type="button"
              className={`step-pill ${matKind === 'wilkinson' ? 'active' : ''}`}
              onClick={() => setMatKind('wilkinson')}
            >
              Wilkinson Matrix (ρ = 2ⁿ⁻¹)
            </button>
            <button
              type="button"
              className={`step-pill ${matKind === 'tiny_pivot' ? 'active' : ''}`}
              onClick={() => setMatKind('tiny_pivot')}
            >
              Tiny Diagonal Pivot (10⁻⁸)
            </button>
            <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem' }}>
              <span>Size n = <strong className="mono">{n}</strong></span>
              <input type="range" min={3} max={16} value={n} onChange={(e) => setN(Number(e.target.value))} />
            </label>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Measured Growth Factor ρ = max|U_ij| / max|A_ij|</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { label: 'No Pivoting (GENP)', val: luRes.none.rho, color: 'var(--danger)' },
                { label: 'Partial Pivoting (GEPP)', val: luRes.partial.rho, color: matKind === 'wilkinson' ? 'var(--warn)' : 'var(--ok)' },
                { label: 'Complete Pivoting (GECP)', val: luRes.complete.rho, color: 'var(--ok)' },
              ].map((row) => {
                const logPct = Math.min(100, Math.max(4, (Math.log10(Math.max(row.val, 1)) / Math.log10(Math.max(maxRho, 10))) * 100));
                return (
                  <div key={row.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                      <strong>{row.label}</strong>
                      <span className="mono">
                        ρ = <strong>{row.val >= 1e5 ? row.val.toExponential(2) : row.val.toFixed(2)}</strong>
                      </span>
                    </div>
                    <div style={{ height: 11, borderRadius: 999, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${logPct}%`, background: row.color, borderRadius: 999, transition }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: '0.6rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              {matKind === 'wilkinson'
                ? `Every pivot in Wilkinson's matrix is already 1 in magnitude, so GEPP performs zero swaps and still suffers exact exponential growth ρ = 2^(${n - 1}) = ${Math.pow(2, n - 1).toLocaleString()}! Complete pivoting keeps ρ bounded.`
                : 'Without pivoting, dividing by 10⁻⁸ blows up entries by 10⁸. Both partial and complete pivoting swap row 0 with a unit entry and restore ρ ≈ O(1).'}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="panel-box">
            <label style={{ fontSize: '0.83rem', display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span>
                Läuchli matrix parameter ε = 10⁻<sup>{epsExp}</sup> → κ₂(A) ≈ <strong className="mono">{qrRes.kappaEst.toExponential(1)}</strong>
              </span>
              <input
                type="range"
                min={2}
                max={9}
                value={epsExp}
                onChange={(e) => setEpsExp(Number(e.target.value))}
                style={{ marginLeft: 'auto', minWidth: 180 }}
              />
            </label>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">Orthogonality Loss ‖QᵀQ − I‖_F (FP64, lower is better)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { label: 'Classical Gram–Schmidt (CGS)', loss: qrRes.cgs, rule: 'scales as ~ κ(A)² · u', color: 'var(--danger)' },
                { label: 'Modified Gram–Schmidt (MGS)', loss: qrRes.mgs, rule: 'scales as ~ κ(A) · u', color: 'var(--warn)' },
                { label: 'Householder QR', loss: qrRes.hh, rule: 'locked near ~ u ≈ 10⁻¹⁶', color: 'var(--ok)' },
              ].map((r) => {
                const digitsLost = Math.min(16, Math.max(0, 16 + Math.log10(Math.max(r.loss, 1e-16))));
                const pct = Math.max(2, (digitsLost / 16) * 100);
                return (
                  <div key={r.label}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.2rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                      <span><strong>{r.label}</strong> <span style={{ color: 'var(--text-faint)' }}>({r.rule})</span></span>
                      <span className="mono" style={{ fontWeight: 700 }}>{r.loss.toExponential(2)}</span>
                    </div>
                    <div style={{ height: 11, borderRadius: 999, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: r.color, borderRadius: 999, transition }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: '0.6rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              At ε = 10⁻⁸ (κ₂ ≈ 10⁸), <strong>CGS</strong> loses <em>all</em> orthogonality (‖QᵀQ − I‖ ≈ 1), <strong>MGS</strong> loses half its digits (≈ 10⁻⁸), and <strong>Householder QR</strong> stays machine-exact (≈ 10⁻¹⁶).
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
