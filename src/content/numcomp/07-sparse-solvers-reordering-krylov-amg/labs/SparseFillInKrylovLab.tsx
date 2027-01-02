import { useMemo, useState } from 'react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'fillin' | 'krylov' | 'formats';
type GraphPreset = 'grid' | 'arrow';
type OrderMode = 'natural' | 'rcm' | 'nd';

function buildGridAdj(k: number): number[][] {
  const n = k * k;
  const adj = Array.from({ length: n }, () => [] as number[]);
  for (let r = 0; r < k; r++) {
    for (let c = 0; c < k; c++) {
      const id = r * k + c;
      if (r > 0) adj[id].push((r - 1) * k + c);
      if (r + 1 < k) adj[id].push((r + 1) * k + c);
      if (c > 0) adj[id].push(r * k + (c - 1));
      if (c + 1 < k) adj[id].push(r * k + (c + 1));
    }
  }
  return adj;
}

function buildArrowAdj(n: number): number[][] {
  const adj = Array.from({ length: n }, () => [] as number[]);
  for (let i = 1; i < n; i++) {
    adj[0].push(i);
    adj[i].push(0);
  }
  return adj;
}

function rcmOrder(adj: number[][]): number[] {
  const n = adj.length;
  const visited = new Array<boolean>(n).fill(false);
  const order: number[] = [];
  for (let start = 0; start < n; start++) {
    if (visited[start]) continue;
    // Start at min-degree unvisited node
    let s = start;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && adj[i].length < adj[s].length) s = i;
    }
    const q: number[] = [s];
    visited[s] = true;
    while (q.length > 0) {
      const u = q.shift()!;
      order.push(u);
      const nbrs = adj[u].filter((v) => !visited[v]).sort((a, b) => adj[a].length - adj[b].length);
      for (const v of nbrs) {
        visited[v] = true;
        q.push(v);
      }
    }
  }
  return order.reverse();
}

function gridNdOrder(k: number): number[] {
  const out: number[] = [];
  function rec(r0: number, r1: number, c0: number, c1: number) {
    if (r0 > r1 || c0 > c1) return;
    const h = r1 - r0 + 1;
    const w = c1 - c0 + 1;
    if (h <= 2 && w <= 2) {
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) out.push(r * k + c);
      }
      return;
    }
    if (w >= h) {
      const mid = Math.floor((c0 + c1) / 2);
      rec(r0, r1, c0, mid - 1);
      rec(r0, r1, mid + 1, c1);
      for (let r = r0; r <= r1; r++) out.push(r * k + mid);
    } else {
      const mid = Math.floor((r0 + r1) / 2);
      rec(r0, mid - 1, c0, c1);
      rec(mid + 1, r1, c0, c1);
      for (let c = c0; c <= c1; c++) out.push(mid * k + c);
    }
  }
  rec(0, k - 1, 0, k - 1);
  return out;
}

// Symbolic Cholesky fill-in for lower triangle under permutation perm[newIdx] = oldIdx
function symbolicCholesky(adj: number[][], perm: number[]) {
  const n = adj.length;
  const inv = new Array<number>(n);
  perm.forEach((oldIdx, newIdx) => {
    inv[oldIdx] = newIdx;
  });

  // Undirected filled adjacency
  const rows: Set<number>[] = Array.from({ length: n }, () => new Set<number>());
  let origNnz = n;
  let bw = 0;
  for (let u = 0; u < n; u++) {
    const nu = inv[u];
    for (const v of adj[u]) {
      const nv = inv[v];
      if (nv > nu) {
        rows[nu].add(nv);
        origNnz++;
        bw = Math.max(bw, nv - nu);
      }
    }
  }

  const origEdges = new Set<string>();
  const fillEdges = new Set<string>();
  for (let i = 0; i < n; i++) {
    rows[i].forEach((j) => origEdges.add(`${i},${j}`));
  }

  const work: Set<number>[] = rows.map((s) => new Set(s));
  for (let k = 0; k < n; k++) {
    const nbrs = Array.from(work[k]).sort((a, b) => a - b);
    for (let a = 0; a < nbrs.length; a++) {
      const i = nbrs[a];
      for (let b = a + 1; b < nbrs.length; b++) {
        const j = nbrs[b];
        if (!work[i].has(j)) {
          work[i].add(j);
          if (!origEdges.has(`${i},${j}`)) fillEdges.add(`${i},${j}`);
        }
      }
    }
  }

  const filledNnz = origNnz + fillEdges.size;
  return { n, origNnz, filledNnz, fillCount: fillEdges.size, bw, origEdges, fillEdges };
}

// Measure ||Q^T Q - I||_F for Arnoldi using CGS, MGS, or CGS2 on an ill-conditioned matrix
function runArnoldiOrthTest(n: number, logCond: number) {
  const kappa = Math.pow(10, logCond);
  // Diagonal matrix with geometric spectrum [1/kappa, 1]
  const diag = Array.from({ length: n }, (_, i) => Math.pow(kappa, -i / Math.max(1, n - 1)));
  const b = Array.from({ length: n }, (_, i) => 1 + 0.1 * Math.sin(i + 1));

  const dot = (a: number[], c: number[]) => a.reduce((s, v, i) => s + v * c[i], 0);
  const norm = (a: number[]) => Math.sqrt(Math.max(1e-300, dot(a, a)));
  const scale = (a: number[], s: number) => a.map((v) => v * s);

  const runMethod = (mode: 'cgs' | 'mgs' | 'cgs2'): number[] => {
    const Q: number[][] = [scale(b, 1 / norm(b))];
    const loss: number[] = [];
    for (let k = 0; k < n; k++) {
      let w = Q[k].map((v, i) => diag[i] * v);
      if (mode === 'cgs') {
        const h = Q.map((q) => dot(q, w));
        for (let j = 0; j < Q.length; j++) {
          for (let i = 0; i < n; i++) w[i] -= h[j] * Q[j][i];
        }
      } else if (mode === 'mgs') {
        for (let j = 0; j < Q.length; j++) {
          const h = dot(Q[j], w);
          for (let i = 0; i < n; i++) w[i] -= h * Q[j][i];
        }
      } else {
        // Two passes of CGS (DGKS / CGS2)
        for (let pass = 0; pass < 2; pass++) {
          const h = Q.map((q) => dot(q, w));
          for (let j = 0; j < Q.length; j++) {
            for (let i = 0; i < n; i++) w[i] -= h[j] * Q[j][i];
          }
        }
      }
      const nw = norm(w);
      if (nw > 1e-15 && k + 1 < n) Q.push(scale(w, 1 / nw));
      // Frobenius norm of Q^T Q - I
      let err2 = 0;
      for (let i = 0; i < Q.length; i++) {
        for (let j = 0; j < Q.length; j++) {
          const d = dot(Q[i], Q[j]) - (i === j ? 1 : 0);
          err2 += d * d;
        }
      }
      loss.push(Math.max(1e-16, Math.sqrt(err2)));
    }
    return loss;
  };

  return {
    cgs: runMethod('cgs'),
    mgs: runMethod('mgs'),
    cgs2: runMethod('cgs2'),
  };
}

export function SparseFillInKrylovLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('fillin');

  // Tab 1
  const [preset, setPreset] = useState<GraphPreset>('arrow');
  const [order, setOrder] = useState<OrderMode>('natural');

  // Tab 2
  const [logCond, setLogCond] = useState<number>(8);

  // Tab 3
  const [rowsN, setRowsN] = useState<number>(100000);
  const [avgNnz, setAvgNnz] = useState<number>(12);
  const [maxNnz, setMaxNnz] = useState<number>(64);
  const [blockDim, setBlockDim] = useState<number>(4);

  const spy = useMemo(() => {
    const k = 4;
    const adj = preset === 'grid' ? buildGridAdj(k) : buildArrowAdj(14);
    const n = adj.length;
    let perm = Array.from({ length: n }, (_, i) => i);
    if (order === 'rcm') {
      perm = rcmOrder(adj);
    } else if (order === 'nd') {
      perm = preset === 'grid' ? gridNdOrder(k) : [...Array.from({ length: n - 1 }, (_, i) => i + 1), 0];
    }
    return symbolicCholesky(adj, perm);
  }, [preset, order]);

  const orth = useMemo(() => runArnoldiOrthTest(14, logCond), [logCond]);

  const formatBytes = useMemo(() => {
    const valBytes = 8; // FP64
    const idxBytes = 4; // int32
    const nnz = rowsN * avgNnz;
    const coo = nnz * (valBytes + 2 * idxBytes);
    const csr = nnz * (valBytes + idxBytes) + (rowsN + 1) * idxBytes;
    const ell = rowsN * maxNnz * (valBytes + idxBytes);
    const bsrBlocks = Math.ceil(nnz / (blockDim * blockDim));
    const bsr =
      bsrBlocks * (blockDim * blockDim * valBytes + idxBytes) +
      (Math.ceil(rowsN / blockDim) + 1) * idxBytes;
    return [
      { name: 'COO (Triplets)', bytes: coo, tone: 'var(--warn)' },
      { name: 'CSR / CSC', bytes: csr, tone: 'var(--ok)' },
      { name: `BSR (${blockDim}×${blockDim} ideal dense blocks)`, bytes: bsr, tone: 'var(--teal)' },
      { name: `ELL (padded to max=${maxNnz})`, bytes: ell, tone: maxNnz > avgNnz * 2.5 ? 'var(--danger)' : 'var(--accent)' },
    ];
  }, [rowsN, avgNnz, maxNnz, blockDim]);

  const cell = Math.floor(210 / spy.n);
  const maxBytes = Math.max(...formatBytes.map((f) => f.bytes), 1);

  const orthPath = (arr: number[]) =>
    arr
      .map((v, i) => {
        const x = 55 + (i / (arr.length - 1)) * 600;
        const lv = Math.max(-16, Math.min(1, Math.log10(v)));
        const y = 20 + ((1 - lv) / 17) * 180;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <CustomLab
      title="Sparse Fill-In, Krylov Orthogonality & Format Lab"
      badge="Live Symbolic + FP64"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className={`step-btn ${tab === 'fillin' ? 'active' : ''}`} onClick={() => setTab('fillin')}>
            1. Fill-In Spy Plot
          </button>
          <button type="button" className={`step-btn ${tab === 'krylov' ? 'active' : ''}`} onClick={() => setTab('krylov')}>
            2. Orthogonality Loss
          </button>
          <button type="button" className={`step-btn ${tab === 'formats' ? 'active' : ''}`} onClick={() => setTab('formats')}>
            3. Layout Memory
          </button>
        </div>
      }
    >
      {tab === 'fillin' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button type="button" className={`step-btn ${preset === 'arrow' ? 'active' : ''}`} onClick={() => setPreset('arrow')}>
                Arrow Matrix (14×14)
              </button>
              <button type="button" className={`step-btn ${preset === 'grid' ? 'active' : ''}`} onClick={() => setPreset('grid')}>
                2D 5-Point Grid (4×4)
              </button>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {(['natural', 'rcm', 'nd'] as OrderMode[]).map((m) => (
                <button key={m} type="button" className={`step-btn ${order === m ? 'active' : ''}`} onClick={() => setOrder(m)}>
                  {m === 'natural' ? 'Natural Order' : m === 'rcm' ? 'RCM' : 'Nested Dissection'}
                </button>
              ))}
            </div>
          </div>

          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">Cholesky Factor L Sparsity (Lower Triangle)</div>
              <svg viewBox="0 0 240 240" style={{ width: '100%', maxWidth: 250, margin: '0 auto', display: 'block' }} role="img" aria-label="Spy plot comparing original nonzeros and Cholesky fill-in entries">
                <rect x="15" y="15" width={spy.n * cell} height={spy.n * cell} fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                {Array.from({ length: spy.n }).map((_, i) => (
                  <rect key={`d-${i}`} x={15 + i * cell + 1} y={15 + i * cell + 1} width={cell - 2} height={cell - 2} rx="2" fill="var(--accent)" />
                ))}
                {Array.from(spy.origEdges).map((key) => {
                  const [i, j] = key.split(',').map(Number);
                  return (
                    <rect key={`o-${key}`} x={15 + i * cell + 1} y={15 + j * cell + 1} width={cell - 2} height={cell - 2} rx="2" fill="var(--teal)" />
                  );
                })}
                {Array.from(spy.fillEdges).map((key) => {
                  const [i, j] = key.split(',').map(Number);
                  return (
                    <rect
                      key={`f-${key}`}
                      x={15 + i * cell + 1}
                      y={15 + j * cell + 1}
                      width={cell - 2}
                      height={cell - 2}
                      rx="2"
                      fill="var(--danger)"
                      style={reducedMotion ? undefined : { transition: 'all 0.15s' }}
                    />
                  );
                })}
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Symbolic Factorization Metrics</div>
                <div className="kv-list">
                  <div className="kv-row"><span>Original lower nnz(A)</span><strong className="mono">{spy.origNnz}</strong></div>
                  <div className="kv-row"><span>Fill-in entries (red)</span><strong className="mono" style={{ color: spy.fillCount > 0 ? 'var(--danger)' : 'var(--ok)' }}>{spy.fillCount}</strong></div>
                  <div className="kv-row"><span>Factor nnz(L)</span><strong className="mono">{spy.filledNnz}</strong></div>
                  <div className="kv-row"><span>Half-bandwidth max(j−i)</span><strong className="mono">{spy.bw}</strong></div>
                </div>
              </div>
              <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
                {preset === 'arrow'
                  ? 'Eliminating the hub node (row 0) FIRST turns the entire arrow into a dense triangle (78 fill-ins). Putting it LAST (ND/RCM) achieves ZERO fill-in!'
                  : 'On a 2D grid, Natural order creates a wide band, RCM minimizes bandwidth, and Nested Dissection pushes separator rows last to minimize asymptotic fill-in.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'krylov' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-2" style={{ alignItems: 'center' }}>
            <label className="slider-control">
              <span>Matrix condition number <span className="mono">κ(A) = 10^{logCond}</span></span>
              <input type="range" min={1} max={14} step={1} value={logCond} onChange={(e) => setLogCond(Number(e.target.value))} />
            </label>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Measures Frobenius orthogonality loss <span className="mono">‖QᵀQ − I‖_F</span> after 14 Arnoldi iterations in IEEE 754 float64.
            </div>
          </div>
          <div className="panel-box">
            <svg viewBox="0 0 690 235" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Arnoldi orthogonality loss for CGS, MGS, and CGS2 reorthogonalization">
              {[0, -4, -8, -12, -16].map((lv) => {
                const y = 20 + ((1 - lv) / 17) * 180;
                return (
                  <g key={lv}>
                    <line x1="55" y1={y} x2="655" y2={y} stroke="var(--border)" strokeDasharray="3 3" />
                    <text x="48" y={y + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      10^{lv}
                    </text>
                  </g>
                );
              })}
              <path d={orthPath(orth.cgs)} fill="none" stroke="var(--danger)" strokeWidth="2.3" />
              <path d={orthPath(orth.mgs)} fill="none" stroke="var(--warn)" strokeWidth="2.3" />
              <path d={orthPath(orth.cgs2)} fill="none" stroke="var(--ok)" strokeWidth="2.6" />
              <rect x="72" y="16" width="235" height="60" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="84" y="32" fontSize="10.5" fill="var(--danger)">— CGS (1-pass): loses orthogonality fast</text>
              <text x="84" y="48" fontSize="10.5" fill="var(--warn)">— MGS: scales like O(ε·κ(A))</text>
              <text x="84" y="64" fontSize="10.5" fill="var(--ok)">— CGS2 (reorth.): flat at ~10⁻¹⁵</text>
              <text x="355" y="224" textAnchor="middle" fontSize="11" fill="var(--text-muted)">Arnoldi / GMRES iteration k</text>
            </svg>
          </div>
        </div>
      )}

      {tab === 'formats' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="lab-grid-4">
            <label className="slider-control">
              <span>Rows N = <span className="mono">{(rowsN / 1000).toFixed(0)}k</span></span>
              <input type="range" min={20000} max={500000} step={20000} value={rowsN} onChange={(e) => setRowsN(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Avg nnz/row = <span className="mono">{avgNnz}</span></span>
              <input type="range" min={4} max={48} step={4} value={avgNnz} onChange={(e) => setAvgNnz(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>Max nnz/row = <span className="mono">{maxNnz}</span></span>
              <input type="range" min={avgNnz} max={256} step={8} value={Math.max(avgNnz, maxNnz)} onChange={(e) => setMaxNnz(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <span>BSR block = <span className="mono">{blockDim}×{blockDim}</span></span>
              <input type="range" min={2} max={4} step={2} value={blockDim} onChange={(e) => setBlockDim(Number(e.target.value))} />
            </label>
          </div>

          <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {formatBytes.map((f) => (
              <div key={f.name} style={{ display: 'grid', gridTemplateColumns: '235px 1fr 95px', gap: '0.75rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{f.name}</span>
                <div style={{ height: 14, background: 'var(--bg-subtle)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${Math.max(4, (f.bytes / maxBytes) * 100)}%`,
                      background: f.tone,
                      borderRadius: 99,
                      transition: reducedMotion ? undefined : 'width 0.18s',
                    }}
                  />
                </div>
                <span className="mono" style={{ textAlign: 'right', fontSize: '0.8rem' }}>
                  {(f.bytes / (1024 * 1024)).toFixed(1)} MB
                </span>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            FP64 values (8 B) + int32 indices (4 B). Notice how a single power-law hub row blows up ELL padding across all {rowsN.toLocaleString()} rows.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
