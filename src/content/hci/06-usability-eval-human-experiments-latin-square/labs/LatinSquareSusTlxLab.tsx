import { useMemo, useState } from 'react';
import { Grid3X3, RotateCcw, ClipboardCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const LABELS = ['A', 'B', 'C', 'D', 'E', 'F'];

const SUS_ITEMS = [
  'I think that I would like to use this system frequently.',
  'I found the system unnecessarily complex.',
  'I thought the system was easy to use.',
  'I think that I would need support of a technical person.',
  'I found the various functions were well integrated.',
  'I thought there was too much inconsistency in this system.',
  'I would imagine most people would learn this very quickly.',
  'I found the system very cumbersome to use.',
  'I felt very confident using the system.',
  'I needed to learn a lot before I could get going.',
];

const TLX_SCALES = [
  { key: 'mental', label: 'Mental Demand', defaultVal: 55, defaultWeight: 4 },
  { key: 'physical', label: 'Physical Demand', defaultVal: 15, defaultWeight: 1 },
  { key: 'temporal', label: 'Temporal Demand', defaultVal: 45, defaultWeight: 3 },
  { key: 'performance', label: 'Failure / Effort Gap', defaultVal: 30, defaultWeight: 3 },
  { key: 'effort', label: 'Effort', defaultVal: 50, defaultWeight: 3 },
  { key: 'frustration', label: 'Frustration', defaultVal: 40, defaultWeight: 1 },
] as const;

function buildCyclicSquare(k: number): number[][] {
  return Array.from({ length: k }, (_, r) =>
    Array.from({ length: k }, (_, c) => (r + c) % k)
  );
}

/** Williams Balanced Latin Square: for even k, k rows; for odd k, 2k rows balance every immediate transition A->B. */
function buildWilliamsSquare(k: number): number[][] {
  const firstRow: number[] = [];
  for (let i = 0; i < k; i++) {
    if (i === 0) firstRow.push(0);
    else if (i === 1) firstRow.push(1);
    else if (i % 2 === 0) firstRow.push(k - i / 2);
    else firstRow.push((i + 1) / 2);
  }
  const baseRows = Array.from({ length: k }, (_, r) =>
    firstRow.map((val) => (val + r) % k)
  );
  if (k % 2 === 0) return baseRows;
  const reversed = baseRows.map((row) => [...row].reverse());
  return [...baseRows, ...reversed];
}

function susGrade(score: number): { grade: string; adj: string; tone: 'ok' | 'accent' | 'warn' | 'danger' } {
  if (score >= 80.3) return { grade: 'A', adj: 'Excellent', tone: 'ok' };
  if (score >= 68) return { grade: 'B / C+', adj: 'Above Avg / Good', tone: 'accent' };
  if (score >= 51) return { grade: 'D', adj: 'OK / Needs Work', tone: 'warn' };
  return { grade: 'F', adj: 'Poor / Unacceptable', tone: 'danger' };
}

export function LatinSquareSusTlxLab() {
  useSlidePlayback(); // keeps hook contract consistent across labs

  const [tab, setTab] = useState<'latin' | 'sus' | 'tlx'>('latin');

  // Latin square state
  const [k, setK] = useState(4);
  const [squareMode, setSquareMode] = useState<'cyclic' | 'williams'>('williams');

  // SUS state (1-5)
  const [susResponses, setSusResponses] = useState<number[]>([4, 2, 4, 1, 4, 2, 4, 2, 4, 2]);

  // NASA-TLX state (0-100)
  const [tlxVals, setTlxVals] = useState<number[]>(TLX_SCALES.map((s) => s.defaultVal));
  const [tlxWeights, setTlxWeights] = useState<number[]>(TLX_SCALES.map((s) => s.defaultWeight));

  const square = useMemo(
    () => (squareMode === 'cyclic' ? buildCyclicSquare(k) : buildWilliamsSquare(k)),
    [k, squareMode]
  );

  // Carryover adjacency matrix: counts[i][j] = how many times condition i immediately precedes j
  const carryover = useMemo(() => {
    const counts = Array.from({ length: k }, () => Array(k).fill(0) as number[]);
    for (const row of square) {
      for (let c = 0; c < row.length - 1; c++) {
        counts[row[c]][row[c + 1]] += 1;
      }
    }
    const offDiag: number[] = [];
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) {
        if (i !== j) offDiag.push(counts[i][j]);
      }
    }
    const minC = Math.min(...offDiag);
    const maxC = Math.max(...offDiag);
    return { counts, minC, maxC, balanced: minC === maxC };
  }, [square, k]);

  const susCalc = useMemo(() => {
    let rawSum = 0;
    const contribs = susResponses.map((val, idx) => {
      const c = idx % 2 === 0 ? val - 1 : 5 - val;
      rawSum += c;
      return c;
    });
    const score = rawSum * 2.5;
    return { contribs, rawSum, score, ...susGrade(score) };
  }, [susResponses]);

  const tlxCalc = useMemo(() => {
    const rawTlx = tlxVals.reduce((a, b) => a + b, 0) / tlxVals.length;
    const weightSum = tlxWeights.reduce((a, b) => a + b, 0);
    const weightedTlx =
      weightSum > 0
        ? tlxVals.reduce((acc, val, idx) => acc + val * tlxWeights[idx], 0) / weightSum
        : rawTlx;
    return { rawTlx, weightedTlx, weightSum };
  }, [tlxVals, tlxWeights]);

  const resetAll = () => {
    setK(4);
    setSquareMode('williams');
    setSusResponses([4, 2, 4, 1, 4, 2, 4, 2, 4, 2]);
    setTlxVals(TLX_SCALES.map((s) => s.defaultVal));
    setTlxWeights(TLX_SCALES.map((s) => s.defaultWeight));
  };

  return (
    <CustomLab
      title="Experimental Design, SUS & NASA-TLX Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        <button type="button" className={`step-pill ${tab === 'latin' ? 'active' : ''}`} onClick={() => setTab('latin')}>
          <Grid3X3 size={12} style={{ marginRight: 4, verticalAlign: -1 }} />
          Latin-Square Counterbalancing
        </button>
        <button type="button" className={`step-pill ${tab === 'sus' ? 'active' : ''}`} onClick={() => setTab('sus')}>
          <ClipboardCheck size={12} style={{ marginRight: 4, verticalAlign: -1 }} />
          SUS Calculator (0–100)
        </button>
        <button type="button" className={`step-pill ${tab === 'tlx' ? 'active' : ''}`} onClick={() => setTab('tlx')}>
          NASA-TLX Workload
        </button>
      </div>

      {tab === 'latin' && (
        <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Order Schedule Matrix</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10, alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Conditions (k):</span>
              {[2, 3, 4, 5, 6].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`step-btn ${k === val ? 'primary' : ''}`}
                  onClick={() => setK(val)}
                >
                  {val}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
              <button
                type="button"
                className={`step-pill ${squareMode === 'cyclic' ? 'active' : ''}`}
                onClick={() => setSquareMode('cyclic')}
              >
                Simple Cyclic
              </button>
              <button
                type="button"
                className={`step-pill ${squareMode === 'williams' ? 'active' : ''}`}
                onClick={() => setSquareMode('williams')}
              >
                Balanced Williams
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', textAlign: 'center' }}>
                <thead>
                  <tr>
                    <th style={{ padding: 6, textAlign: 'left', color: 'var(--text-faint)' }}>Seq</th>
                    {Array.from({ length: k }, (_, c) => (
                      <th key={c} style={{ padding: 6, color: 'var(--text-faint)' }}>Pos {c + 1}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {square.map((row, r) => (
                    <tr key={r}>
                      <td style={{ padding: 6, textAlign: 'left', fontWeight: 650, color: 'var(--text-muted)' }}>
                        S{r + 1}
                      </td>
                      {row.map((val, c) => {
                        const colors = [
                          { bg: 'var(--accent-soft)', fg: 'var(--accent)' },
                          { bg: 'var(--ok-soft)', fg: 'var(--ok)' },
                          { bg: 'var(--purple-soft)', fg: 'var(--purple)' },
                          { bg: 'var(--warn-soft)', fg: 'var(--warn)' },
                          { bg: 'var(--teal-soft)', fg: 'var(--teal)' },
                          { bg: 'var(--danger-soft)', fg: 'var(--danger)' },
                        ][val % 6];
                        return (
                          <td
                            key={c}
                            style={{
                              padding: '6px 8px',
                              border: '1px solid var(--border)',
                              background: colors.bg,
                              color: colors.fg,
                              fontWeight: 700,
                              fontFamily: 'var(--font-mono)',
                            }}
                          >
                            {LABELS[val]}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 8 }}>
              Min participants per full cycle: <strong>{square.length}</strong> (odd k requires 2k rows for Williams balance).
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Immediate Carryover Count (Row → Col)</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', textAlign: 'center' }}>
                <thead>
                  <tr>
                    <th style={{ padding: 6, color: 'var(--text-faint)' }}>From \ To</th>
                    {Array.from({ length: k }, (_, j) => (
                      <th key={j} style={{ padding: 6, color: 'var(--text-faint)' }}>{LABELS[j]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {carryover.counts.map((row, i) => (
                    <tr key={i}>
                      <td style={{ padding: 6, fontWeight: 700, color: 'var(--text-muted)' }}>{LABELS[i]}</td>
                      {row.map((cnt, j) => (
                        <td
                          key={j}
                          style={{
                            padding: 6,
                            border: '1px solid var(--border)',
                            fontFamily: 'var(--font-mono)',
                            background:
                              i === j
                                ? 'var(--bg-subtle)'
                                : carryover.balanced
                                  ? 'var(--ok-soft)'
                                  : cnt === carryover.maxC
                                    ? 'var(--danger-soft)'
                                    : 'var(--warn-soft)',
                            color: i === j ? 'var(--text-faint)' : 'var(--text)',
                            fontWeight: i === j ? 400 : 700,
                          }}
                        >
                          {i === j ? '—' : cnt}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              style={{
                marginTop: 10,
                padding: '8px 10px',
                borderRadius: 6,
                background: carryover.balanced ? 'var(--ok-soft)' : 'var(--danger-soft)',
                border: `1px solid ${carryover.balanced ? 'var(--ok)' : 'var(--danger)'}`,
                fontSize: '0.78rem',
              }}
            >
              <strong style={{ color: carryover.balanced ? 'var(--ok)' : 'var(--danger)' }}>
                {carryover.balanced ? 'Carryover Balanced!' : 'Carryover Bias Detected!'}
              </strong>{' '}
              Off-diagonal immediate transitions range from <strong>{carryover.minC}</strong> to{' '}
              <strong>{carryover.maxC}</strong>.
              {!carryover.balanced && ' Switch to Balanced Williams so no pair dominates learning/fatigue spillover.'}
            </div>
          </div>
        </div>
      )}

      {tab === 'sus' && (
        <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
          <div className="panel-box" style={{ minWidth: 0, maxHeight: 360, overflowY: 'auto' }}>
            <div className="panel-box-title">10 SUS Likert Items (1 = Strongly Disagree, 5 = Strongly Agree)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SUS_ITEMS.map((q, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 3, borderBottom: '1px solid var(--border)', paddingBottom: 6 }}>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                    <strong>Q{idx + 1} ({idx % 2 === 0 ? '+odd' : '−even'}):</strong> {q}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`step-btn ${susResponses[idx] === val ? 'primary' : ''}`}
                        style={{ padding: '2px 8px', fontSize: '0.72rem' }}
                        onClick={() => {
                          const next = [...susResponses];
                          next[idx] = val;
                          setSusResponses(next);
                        }}
                      >
                        {val}
                      </button>
                    ))}
                    <span style={{ marginLeft: 'auto', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-faint)' }}>
                      +{susCalc.contribs[idx]} pts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Computed SUS Score & Benchmark</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
              <span
                style={{
                  fontSize: '2.4rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)',
                  color:
                    susCalc.tone === 'ok'
                      ? 'var(--ok)'
                      : susCalc.tone === 'accent'
                        ? 'var(--accent)'
                        : susCalc.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--danger)',
                }}
              >
                {susCalc.score.toFixed(1)}
              </span>
              <span style={{ fontSize: '0.88rem', fontWeight: 650, color: 'var(--text-secondary)' }}>
                Grade {susCalc.grade} · {susCalc.adj}
              </span>
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginBottom: 10 }}>
              Formula: (∑ odd (xᵢ − 1) + ∑ even (5 − xᵢ)) × 2.5 = <strong>{susCalc.rawSum} × 2.5 = {susCalc.score.toFixed(1)}</strong>
            </div>
            <div style={{ height: 14, borderRadius: 999, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden', position: 'relative', marginBottom: 8 }}>
              <div style={{ position: 'absolute', left: '68%', top: 0, bottom: 0, width: 2, background: 'var(--text)' }} title="Industry mean: 68" />
              <div
                style={{
                  width: `${Math.min(100, susCalc.score)}%`,
                  height: '100%',
                  background:
                    susCalc.tone === 'ok'
                      ? 'var(--ok)'
                      : susCalc.tone === 'accent'
                        ? 'var(--accent)'
                        : susCalc.tone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--danger)',
                }}
              />
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>
              Vertical marker = 68.0 global average across 5,000+ studies (Sauro & Lewis).
            </div>
          </div>
        </div>
      )}

      {tab === 'tlx' && (
        <div className="lab-grid-2" style={{ gap: '1rem', alignItems: 'start' }}>
          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">6 NASA-TLX Subscales (0–100) & Pairwise Weights (0–5)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {TLX_SCALES.map((s, idx) => (
                <div key={s.key} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 80px', gap: 10, alignItems: 'center' }}>
                  <label className="slider-control">
                    <span>{s.label}: <strong>{tlxVals[idx]}</strong></span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={tlxVals[idx]}
                      onChange={(e) => {
                        const next = [...tlxVals];
                        next[idx] = Number(e.target.value);
                        setTlxVals(next);
                      }}
                    />
                  </label>
                  <label className="slider-control">
                    <span>W: <strong>{tlxWeights[idx]}</strong></span>
                    <input
                      type="range"
                      min={0}
                      max={5}
                      step={1}
                      value={tlxWeights[idx]}
                      onChange={(e) => {
                        const next = [...tlxWeights];
                        next[idx] = Number(e.target.value);
                        setTlxWeights(next);
                      }}
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0 }}>
            <div className="panel-box-title">Workload Score Comparison</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginBottom: 12 }}>
              <div style={{ padding: 10, borderRadius: 8, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}>
                <div style={{ fontSize: '0.73rem', color: 'var(--accent)' }}>Raw TLX (Unweighted)</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                  {tlxCalc.rawTlx.toFixed(1)}
                </div>
              </div>
              <div style={{ padding: 10, borderRadius: 8, background: 'var(--purple-soft)', border: '1px solid var(--purple-border)' }}>
                <div style={{ fontSize: '0.73rem', color: 'var(--purple)' }}>Weighted TLX (∑ wᵢsᵢ / ∑ wᵢ)</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>
                  {tlxCalc.weightedTlx.toFixed(1)}
                </div>
              </div>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Active weight sum = <strong>{tlxCalc.weightSum}</strong> (standard pairwise deck sums to 15).
              When one subscale dominates task difficulty (e.g., Mental Demand = 85, Physical = 10),
              Weighted TLX separates cognitive overload from low physical demand, whereas Raw TLX is faster to administer in production studies.
            </div>
          </div>
        </div>
      )}
    </CustomLab>
  );
}
