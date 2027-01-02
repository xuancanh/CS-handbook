import { useMemo, useState } from 'react';
import { CheckCircle2, Grid, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'sumcheck' | 'fooling';

// Tiny polynomial over F_11: g(x1, x2) = 2*x1*x2 + 3*x1 + x2 + 1 (mod 11)
// Sum over {0,1}^2:
// g(0,0) = 1
// g(0,1) = 2
// g(1,0) = 4
// g(1,1) = 2 + 3 + 1 + 1 = 7
// True sum H = (1 + 2 + 4 + 7) mod 11 = 14 mod 11 = 3.
const P = 11;
const mod = (x: number) => ((x % P) + P) % P;
const g = (x1: number, x2: number) => mod(2 * x1 * x2 + 3 * x1 + x2 + 1);
const TRUE_SUM = mod(g(0, 0) + g(0, 1) + g(1, 0) + g(1, 1)); // 3

export function SumCheckCommFoolingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('sumcheck');
  const [cheating, setCheating] = useState(false);
  const [r1, setR1] = useState(5);
  const [eqBits, setEqBits] = useState(2); // 2^eqBits = matrix size

  // Round 1: honest g1(X1) = sum_{x2 in {0,1}} g(X1, x2) = (2*X1 + 3*X1 + 1) + (3*X1 + 2) -> let's compute exact coeffs
  // g(X1, 0) = 3*X1 + 1
  // g(X1, 1) = 5*X1 + 2
  // g1(X1) = 8*X1 + 3 (mod 11)
  const g1Honest = (x1: number) => mod(8 * x1 + 3);
  // If cheating prover claims H_fake = 6 (instead of 3), it shifts constant or linear term so s1(0)+s1(1)=6
  // e.g., s1_fake(X1) = 8*X1 + 10 => s1(0)=10, s1(1)=7, sum = 17 = 6 mod 11!
  const g1Cheat = (x1: number) => mod(8 * x1 + 10);

  const s1 = cheating ? g1Cheat : g1Honest;
  const claimedH = cheating ? 6 : TRUE_SUM;
  const round1CheckOk = mod(s1(0) + s1(1)) === claimedH;

  // Verifier picks random r1 in F_11 and asks for g2(X2) = g(r1, X2)
  const targetForRound2 = s1(r1);
  // Honest round 2 polynomial g2(X2) = g(r1, X2)
  const g2True = (x2: number) => g(r1, x2);
  const round2SumTrue = mod(g2True(0) + g2True(1));
  const caughtAtRound2 = round2SumTrue !== targetForRound2;

  // Equality matrix for Communication Complexity fooling set
  const size = 2 ** eqBits;
  const eqMatrix = useMemo(() => {
    const rows: number[][] = [];
    for (let i = 0; i < size; i += 1) {
      const row: number[] = [];
      for (let j = 0; j < size; j += 1) {
        row.push(i === j ? 1 : 0);
      }
      rows.push(row);
    }
    return rows;
  }, [size]);

  const toBin = (v: number) => v.toString(2).padStart(eqBits, '0');

  return (
    <CustomLab
      title="Sum-Check Protocol (F_11) & Communication Fooling Set Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${tab === 'sumcheck' ? 'active' : ''}`}
            onClick={() => setTab('sumcheck')}
          >
            Sum-Check (IP = PSPACE)
          </button>
          <button
            type="button"
            className={`step-btn ${tab === 'fooling' ? 'active' : ''}`}
            onClick={() => setTab('fooling')}
          >
            EQ_n Fooling Set
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setCheating(false);
              setR1(5);
              setEqBits(2);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {tab === 'sumcheck' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="panel-box" style={{ fontSize: '0.83rem' }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Target polynomial over F_11: g(x_1, x_2) = 2*x_1*x_2 + 3*x_1 + x_2 + 1 (mod 11)
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              True sum over {'{0,1}^2'}: g(0,0)=1, g(0,1)=2, g(1,0)=4, g(1,1)=7 -&gt;{' '}
              <strong>H = (1+2+4+7) mod 11 = {TRUE_SUM}</strong>.
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Prover Mode
              </div>
              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.35rem' }}>
                <button
                  type="button"
                  className={`step-btn ${!cheating ? 'active' : ''}`}
                  onClick={() => setCheating(false)}
                >
                  Honest (H = {TRUE_SUM})
                </button>
                <button
                  type="button"
                  className={`step-btn ${cheating ? 'danger-active' : ''}`}
                  onClick={() => setCheating(true)}
                >
                  Cheat (H = 6)
                </button>
              </div>
              <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                Prover sends: s_1(X_1) = {cheating ? '8*X_1 + 10' : '8*X_1 + 3'} (mod 11)
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Verifier random challenge r_1 = {r1} in F_11
              </div>
              <input
                type="range"
                min={0}
                max={10}
                value={r1}
                onChange={(e) => setR1(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="Random field element r1 in F_11"
              />
              <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Slide r_1 across all 11 values in F_11 to check how often a cheating degree-1 polynomial fools the verifier!
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem' }}>
            <div
              className="panel-box"
              style={{
                minWidth: 0,
                borderColor: round1CheckOk ? 'var(--ok-border)' : 'var(--danger-border)',
                background: round1CheckOk ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Round 1 Check: s_1(0) + s_1(1) == H?
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                {s1(0)} + {s1(1)} = {mod(s1(0) + s1(1))} (mod 11) vs. H = {claimedH}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                {cheating
                  ? 'Cheater crafts s_1 so Round 1 PASSES — the lie is now pushed to r_1.'
                  : 'Honest polynomial matches the true sum.'}
              </div>
            </div>

            <div
              className="panel-box"
              style={{
                minWidth: 0,
                borderColor: !caughtAtRound2 ? 'var(--ok-border)' : 'var(--danger-border)',
                background: !caughtAtRound2 ? 'var(--ok-soft)' : 'var(--danger-soft)',
              }}
            >
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Round 2 Check at r_1 = {r1}
              </div>
              <div className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                True g_2(0)+g_2(1) = {round2SumTrue} vs. s_1({r1}) = {targetForRound2}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem', fontSize: '0.8rem', fontWeight: 700, color: !caughtAtRound2 ? 'var(--ok)' : 'var(--danger)' }}>
                {!caughtAtRound2 ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                <span>
                  {!caughtAtRound2
                    ? cheating
                      ? 'LUCKY COLLISION (would happen at most d/|F| = 1/11!)'
                      : 'ACCEPT — honest proof verified!'
                    : 'REJECT — cheater caught red-handed!'}
                </span>
              </div>
            </div>
          </div>

          <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
            <ShieldCheck size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
            <strong>Soundness intuition:</strong> Notice that for <span className="mono">s_1(X) = 8X + 10</span> vs. <span className="mono">8X + 3</span>, their difference is constant 7 mod 11 — they agree at <strong>0 out of 11</strong> points! In general, two distinct degree-d univariate polynomials can agree on at most d points, bounding cheating probability per round by <span className="mono">d / |F|</span>.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Bit width n (Alice &amp; Bob each hold n bits):
            </span>
            {[2, 3].map((b) => (
              <button
                key={b}
                type="button"
                className={`step-pill ${eqBits === b ? 'active' : ''}`}
                onClick={() => setEqBits(b)}
              >
                n = {b} ({2 ** b}x{2 ** b} matrix)
              </button>
            ))}
          </div>

          <div className="panel-box" style={{ overflowX: 'auto' }}>
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              <Grid size={13} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: '-2px' }} />
              Communication Matrix M(x, y) = EQ_{eqBits}(x, y) (Diagonal = Fooling Set!)
            </div>
            <table style={{ borderCollapse: 'collapse', margin: '0.4rem auto', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>
              <thead>
                <tr>
                  <th style={{ padding: '0.28rem 0.5rem', color: 'var(--text-faint)' }}>x \ y</th>
                  {eqMatrix.map((_, j) => (
                    <th key={j} style={{ padding: '0.28rem 0.5rem', color: 'var(--text-muted)' }}>
                      {toBin(j)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eqMatrix.map((row, i) => (
                  <tr key={i}>
                    <th style={{ padding: '0.28rem 0.5rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                      {toBin(i)}
                    </th>
                    {row.map((val, j) => (
                      <td
                        key={j}
                        style={{
                          padding: '0.32rem 0.58rem',
                          textAlign: 'center',
                          border: '1px solid var(--border)',
                          fontWeight: val === 1 ? 800 : 400,
                          background: val === 1 ? 'var(--accent-soft)' : 'transparent',
                          color: val === 1 ? 'var(--accent)' : 'var(--text-faint)',
                          transition: reducedMotion ? 'none' : 'background 180ms ease',
                        }}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>Fooling set size |S|</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent)' }}>
                2^{eqBits} = {size}
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>Matrix rank(I_{size})</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--purple)' }}>
                {size} (full rank)
              </div>
            </div>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>Det. lower bound D(EQ_{eqBits})</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--ok)' }}>
                &gt;= log_2({size}) = {eqBits} bits
              </div>
            </div>
          </div>

          <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
            <strong>Why no two diagonal 1s can share a monochromatic rectangle:</strong> Pick any two distinct diagonal pairs (x, x) and (y, y). The cross-corner (x, y) has <span className="mono">EQ(x, y) = 0</span>! So a deterministic protocol tree needs at least 2^n distinct leaves, forcing depth <span className="mono">D(EQ_n) &gt;= n</span> (yet randomized hashing drops <span className="mono">R(EQ_n)</span> to just <span className="mono">O(log n)</span> bits!).
          </div>
        </div>
      )}
    </CustomLab>
  );
}
