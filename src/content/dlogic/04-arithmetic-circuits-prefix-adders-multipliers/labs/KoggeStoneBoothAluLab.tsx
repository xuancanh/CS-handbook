import { useMemo, useState } from 'react';
import { Cpu, GitBranch, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'prefix' | 'booth';
type AdderTopo = 'rca' | 'bk' | 'ks';

interface PrefixEdge {
  stage: number;
  src: number;
  dst: number;
  valG: number;
  valP: number;
}

function toBin(n: number, bits: number): string {
  return ((n >>> 0) & ((1 << bits) - 1)).toString(2).padStart(bits, '0');
}

function buildPrefixTrace(aVal: number, bVal: number, cin: number, isSub: boolean, topo: AdderTopo) {
  const N = 8;
  const mask = (1 << N) - 1;
  const A = aVal & mask;
  const rawB = bVal & mask;
  const B = isSub ? (~rawB & mask) : rawB;
  const c0 = isSub ? 1 : cin & 1;

  // Initial bit-level generate/propagate
  const initG = Array.from({ length: N }, (_, i) => ((A >> i) & 1) & ((B >> i) & 1));
  const initP = Array.from({ length: N }, (_, i) => ((A >> i) & 1) ^ ((B >> i) & 1));

  // Fold c0 into bit 0 as effective generate (g0' = g0 | (p0 & c0))
  let curG = [...initG];
  let curP = [...initP];
  curG[0] = initG[0] | (initP[0] & c0);

  const stages: PrefixEdge[][] = [];

  const applyPairs = (pairs: Array<[number, number]>) => {
    const nextG = [...curG];
    const nextP = [...curP];
    const edges: PrefixEdge[] = [];
    for (const [src, dst] of pairs) {
      const gOut = curG[dst] | (curP[dst] & curG[src]);
      const pOut = curP[dst] & curP[src];
      nextG[dst] = gOut;
      nextP[dst] = pOut;
      edges.push({ stage: stages.length, src, dst, valG: gOut, valP: pOut });
    }
    curG = nextG;
    curP = nextP;
    stages.push(edges);
  };

  if (topo === 'rca') {
    for (let i = 1; i < N; i++) {
      applyPairs([[i - 1, i]]);
    }
  } else if (topo === 'ks') {
    // Kogge-Stone 8-bit: depth = 3 (strides 1, 2, 4)
    for (const stride of [1, 2, 4]) {
      const pairs: Array<[number, number]> = [];
      for (let i = stride; i < N; i++) {
        pairs.push([i - stride, i]);
      }
      applyPairs(pairs);
    }
  } else {
    // Brent-Kung 8-bit: depth = 5 (up-sweep 3 stages, down-sweep 2 stages)
    applyPairs([[0, 1], [2, 3], [4, 5], [6, 7]]);
    applyPairs([[1, 3], [5, 7]]);
    applyPairs([[3, 7]]);
    applyPairs([[3, 5]]);
    applyPairs([[1, 2], [3, 4], [5, 6]]);
  }

  // Exact arithmetic verification
  const carries = Array(N + 1).fill(0);
  carries[0] = c0;
  for (let i = 0; i < N; i++) {
    carries[i + 1] = curG[i];
  }
  let sum = 0;
  for (let i = 0; i < N; i++) {
    const sBit = initP[i] ^ carries[i];
    sum |= sBit << i;
  }

  const Z = sum === 0 ? 1 : 0;
  const Nflag = (sum >> 7) & 1;
  const Cflag = carries[8];
  const Vflag = carries[7] ^ carries[8];
  const signedA = A >= 128 ? A - 256 : A;
  const signedOrigB = rawB >= 128 ? rawB - 256 : rawB;
  const signedSum = sum >= 128 ? sum - 256 : sum;
  const totalCells = stages.reduce((acc, s) => acc + s.length, 0);

  return {
    A,
    rawB,
    B,
    c0,
    initG,
    initP,
    carries,
    stages,
    sum,
    Z,
    Nflag,
    Cflag,
    Vflag,
    signedA,
    signedOrigB,
    signedSum,
    depth: stages.length,
    totalCells,
    maxFanout: topo === 'ks' ? 2 : topo === 'bk' ? 3 : 1,
    wireTracks: topo === 'ks' ? 4 : topo === 'bk' ? 2 : 1,
  };
}

function buildBoothRadix4(mRaw: number, qRaw: number) {
  const M = Math.max(-32, Math.min(31, mRaw));
  const Q = Math.max(-32, Math.min(31, qRaw));
  const q6 = Q & 0x3f; // 6-bit two's complement

  const rows: Array<{
    group: number;
    bits: string;
    factor: number;
    label: string;
    shift: number;
    contrib: number;
  }> = [];

  for (let i = 0; i < 3; i++) {
    const bLow = i === 0 ? 0 : (q6 >> (2 * i - 1)) & 1;
    const bMid = (q6 >> (2 * i)) & 1;
    const bHigh = (q6 >> (2 * i + 1)) & 1;
    const code = (bHigh << 2) | (bMid << 1) | bLow;
    let factor = 0;
    let label = '0 × M';
    if (code === 1 || code === 2) {
      factor = 1;
      label = '+1 × M';
    } else if (code === 3) {
      factor = 2;
      label = '+2 × M';
    } else if (code === 4) {
      factor = -2;
      label = '−2 × M';
    } else if (code === 5 || code === 6) {
      factor = -1;
      label = '−1 × M';
    }
    const shift = 2 * i;
    const contrib = factor * M * (1 << shift);
    rows.push({
      group: i,
      bits: `${bHigh}${bMid}${bLow}`,
      factor,
      label,
      shift,
      contrib,
    });
  }

  return {
    M,
    Q,
    rows,
    product: M * Q,
    sumCheck: rows.reduce((s, r) => s + r.contrib, 0),
  };
}

export function KoggeStoneBoothAluLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('prefix');

  // Prefix state
  const [topo, setTopo] = useState<AdderTopo>('ks');
  const [aVal, setAVal] = useState(0x7f); // +127
  const [bVal, setBVal] = useState(0x01); // +1 (overflow showcase!)
  const [isSub, setIsSub] = useState(false);

  // Booth state
  const [mVal, setMVal] = useState(-13);
  const [qVal, setQVal] = useState(11);

  const trace = useMemo(
    () => buildPrefixTrace(aVal, bVal, 0, isSub, topo),
    [aVal, bVal, isSub, topo]
  );

  const booth = useMemo(() => buildBoothRadix4(mVal, qVal), [mVal, qVal]);

  const svgW = 600;
  const stageH = topo === 'rca' ? 28 : 38;
  const topY = 44;
  const svgH = topY + (trace.stages.length + 1) * stageH + 34;
  // Display MSB bit 7 on the left, LSB bit 0 on the right (standard hardware order)
  const xOfBit = (bit: number) => 70 + (7 - bit) * 68;
  const transitionStyle = reducedMotion ? 'none' : 'all 0.16s ease';

  return (
    <CustomLab
      title="Parallel-Prefix Adder (Kogge–Stone vs. Brent–Kung) & Radix-4 Booth Lab"
      badge="Architecture Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'prefix' ? 'active' : ''}`}
            onClick={() => setTab('prefix')}
          >
            <GitBranch size={13} /> Prefix Adder &amp; ALU Flags
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'booth' ? 'active' : ''}`}
            onClick={() => setTab('booth')}
          >
            <Cpu size={13} /> Radix-4 Booth Multiplier
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setTopo('ks');
              setAVal(0x7f);
              setBVal(0x01);
              setIsSub(false);
              setMVal(-13);
              setQVal(11);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {tab === 'prefix' ? (
        <>
          <div className="lab-banner" style={{ fontSize: '0.84rem' }}>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {([
                { id: 'rca', lbl: 'Ripple-Carry (RCA)' },
                { id: 'bk', lbl: 'Brent–Kung (BK)' },
                { id: 'ks', lbl: 'Kogge–Stone (KS)' },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`step-btn ${topo === t.id ? 'active' : ''}`}
                  onClick={() => setTopo(t.id)}
                >
                  {t.lbl}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setAVal(0x7f);
                  setBVal(0x01);
                  setIsSub(false);
                }}
              >
                +127 + 1 (V=1!)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setAVal(0xff);
                  setBVal(0x01);
                  setIsSub(false);
                }}
              >
                Full Ripple 0xFF+1 (Z=1, C=1)
              </button>
              <button
                type="button"
                className="step-btn"
                onClick={() => {
                  setAVal(0x05);
                  setBVal(0x09);
                  setIsSub(true);
                }}
              >
                Sub: 5 − 9
              </button>
            </div>
          </div>

          <div className="lab-grid-2">
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title">
                8-Bit Prefix Graph ({topo === 'ks' ? 'Kogge–Stone' : topo === 'bk' ? 'Brent–Kung' : 'Ripple-Carry'})
              </div>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                style={{ width: '100%', height: 'auto', display: 'block' }}
                role="img"
                aria-label="8-bit parallel prefix adder carry graph showing black cells and carry propagation depth"
              >
                {/* Column bit headers */}
                {[7, 6, 5, 4, 3, 2, 1, 0].map((b) => (
                  <g key={`h-${b}`}>
                    <text x={xOfBit(b)} y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      b{b}
                    </text>
                    <text x={xOfBit(b)} y="33" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                      {trace.initG[b]}{trace.initP[b]}
                    </text>
                    <line
                      x1={xOfBit(b)}
                      y1={topY}
                      x2={xOfBit(b)}
                      y2={topY + trace.stages.length * stageH}
                      stroke="var(--border)"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}

                {/* Prefix edges and black/gray nodes */}
                {trace.stages.map((edges, sIdx) => {
                  const yPrev = topY + sIdx * stageH;
                  const yCur = yPrev + stageH;
                  return (
                    <g key={`s-${sIdx}`}>
                      <text x="20" y={yCur + 4} fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        S{sIdx + 1}
                      </text>
                      {edges.map((e) => {
                        const xSrc = xOfBit(e.src);
                        const xDst = xOfBit(e.dst);
                        const isCarryOne = e.valG === 1;
                        return (
                          <g key={`${sIdx}-${e.src}-${e.dst}`}>
                            <line
                              x1={xSrc}
                              y1={yPrev}
                              x2={xDst}
                              y2={yCur}
                              stroke={isCarryOne ? 'var(--accent)' : 'var(--border-strong)'}
                              strokeWidth={isCarryOne ? 2.1 : 1.3}
                              style={{ transition: transitionStyle }}
                            />
                            <circle
                              cx={xDst}
                              cy={yCur}
                              r="6.5"
                              fill={isCarryOne ? 'var(--accent)' : 'var(--bg-elevated)'}
                              stroke={isCarryOne ? 'var(--accent)' : 'var(--text-muted)'}
                              strokeWidth="1.8"
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}

                {/* Final Sum bits */}
                {[7, 6, 5, 4, 3, 2, 1, 0].map((b) => {
                  const sBit = (trace.sum >> b) & 1;
                  const yOut = topY + trace.stages.length * stageH + 22;
                  return (
                    <text
                      key={`sum-${b}`}
                      x={xOfBit(b)}
                      y={yOut}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fontFamily="var(--font-mono)"
                      fill={sBit ? 'var(--ok)' : 'var(--text-faint)'}
                    >
                      {sBit}
                    </text>
                  );
                })}
              </svg>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                Top digits show initial <code>(G,P)</code>. Blue dots indicate a generated/propagated carry (<code>G=1</code>).
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box-title">Operands, Metrics &amp; ALU Flags</div>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Operand A</span>
                  <span className="mono">0x{trace.A.toString(16).toUpperCase().padStart(2, '0')} ({trace.A}u / {trace.signedA}s)</span>
                </div>
                <input type="range" min="0" max="255" value={aVal} onChange={(e) => setAVal(Number(e.target.value))} />
              </label>
              <label className="slider-control">
                <div className="kv-row">
                  <span>Operand B</span>
                  <span className="mono">0x{trace.rawB.toString(16).toUpperCase().padStart(2, '0')} ({trace.rawB}u / {trace.signedOrigB}s)</span>
                </div>
                <input type="range" min="0" max="255" value={bVal} onChange={(e) => setBVal(Number(e.target.value))} />
              </label>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button type="button" className={`step-btn ${!isSub ? 'active' : ''}`} onClick={() => setIsSub(false)}>
                  ADD (A + B)
                </button>
                <button type="button" className={`step-btn ${isSub ? 'active' : ''}`} onClick={() => setIsSub(true)}>
                  SUB (A + ~B + 1)
                </button>
              </div>

              <div className="lab-grid-4">
                {[
                  { flag: 'Z', label: 'Zero', val: trace.Z, tone: 'ok' },
                  { flag: 'N', label: 'Neg', val: trace.Nflag, tone: 'purple' },
                  { flag: 'C', label: 'Carry', val: trace.Cflag, tone: 'accent' },
                  { flag: 'V', label: 'Ovfl', val: trace.Vflag, tone: 'danger' },
                ].map((f) => (
                  <div
                    key={f.flag}
                    className="panel-box"
                    style={{
                      padding: '0.45rem',
                      textAlign: 'center',
                      borderColor: f.val ? `var(--${f.tone})` : 'var(--border)',
                      background: f.val ? `var(--${f.tone}-soft)` : 'var(--bg-subtle)',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.95rem', fontWeight: 800, color: f.val ? `var(--${f.tone})` : 'var(--text-faint)' }}>
                      {f.flag} = {f.val}
                    </div>
                    <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>{f.label}</div>
                  </div>
                ))}
              </div>

              <div className="kv-list" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
                <div className="kv-row">
                  <span>Result</span>
                  <span className="mono" style={{ fontWeight: 700, color: 'var(--ok)' }}>
                    {toBin(trace.sum, 8)} ({trace.sum}u / {trace.signedSum}s)
                  </span>
                </div>
                <div className="kv-row"><span>Logic Depth (Stages)</span><span className="mono" style={{ fontWeight: 700 }}>{trace.depth} stages</span></div>
                <div className="kv-row"><span>Prefix Cells (Area)</span><span className="mono">{trace.totalCells} cells</span></div>
                <div className="kv-row"><span>Max Fan-out / Wire Tracks</span><span className="mono">{trace.maxFanout} / {trace.wireTracks}</span></div>
              </div>

              {trace.Vflag === 1 && (
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.78rem' }}>
                  <strong>Signed Overflow (V = C₇ ⊕ C₈ = 1)!</strong> Two same-sign numbers produced the opposite sign bit!
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="lab-grid-2">
          <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="panel-box-title">6-Bit Signed Radix-4 Booth Controls</div>
            <label className="slider-control">
              <div className="kv-row"><span>Multiplicand M (−32..+31)</span><span className="mono">{booth.M} ({toBin(booth.M, 6)})</span></div>
              <input type="range" min="-32" max="31" value={mVal} onChange={(e) => setMVal(Number(e.target.value))} />
            </label>
            <label className="slider-control">
              <div className="kv-row"><span>Multiplier Q (−32..+31)</span><span className="mono">{booth.Q} ({toBin(booth.Q, 6)})</span></div>
              <input type="range" min="-32" max="31" value={qVal} onChange={(e) => setQVal(Number(e.target.value))} />
            </label>
            <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.84rem' }}>
              <span className="mono">
                <strong>{booth.M} × {booth.Q} = {booth.product}</strong> (Partial product sum: {booth.sumCheck})
              </span>
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              Naive 6×6 multiplication generates <strong>6 partial products</strong>. Radix-4 Booth inspects overlapping
              3-bit windows <span className="mono">(q_{'{2i+1}'}, q_{'{2i}'}, q_{'{2i-1}'})</span> to cut partial products
              in <strong>HALF</strong> (just 3 rows → one single 3:2 carry-save compressor reduces them to 2 rows!).
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Overlapping 3-Bit Booth Recoding Windows</div>
            <table className="state-trace-table">
              <thead>
                <tr>
                  <th>Row</th>
                  <th>Window</th>
                  <th>Action</th>
                  <th>Shift</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {booth.rows.map((r) => (
                  <tr key={r.group} className={r.factor !== 0 ? 'state-trace-row changed' : ''}>
                    <td className="mono">PP{r.group}</td>
                    <td className="mono" style={{ fontWeight: 700, color: 'var(--purple)' }}>{r.bits}</td>
                    <td className="mono" style={{ fontWeight: 700, color: r.factor < 0 ? 'var(--danger)' : r.factor > 0 ? 'var(--accent)' : 'var(--text-faint)' }}>{r.label}</td>
                    <td className="mono">&lt;&lt; {r.shift}</td>
                    <td className="mono" style={{ fontWeight: 700 }}>{r.contrib}</td>
                  </tr>
                ))}
                <tr className="state-trace-row">
                  <td colSpan={4} className="mono" style={{ fontWeight: 700, textAlign: 'right' }}>Exact Sum (12-bit)</td>
                  <td className="mono" style={{ fontWeight: 800, color: 'var(--ok)' }}>{booth.sumCheck}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
