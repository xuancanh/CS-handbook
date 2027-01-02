import { useMemo, useState } from 'react';
import { Cpu, GitBranch, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabView = 'savitch' | 'circuit';

const CIRCUIT_PRESETS = [
  {
    id: 'parity-ac0',
    label: 'PARITY in AC^0 (fails!)',
    className: 'AC^0 (const depth, poly size, unbounded fan-in)',
    formula: 'Size must be exp(Omega(n^(1/(d-1))))',
    verdict: 'NOT in AC^0 (Håstad 1986)',
    tone: 'danger' as const,
    depth: () => 'O(1) = fixed d',
    size: (n: number) => `2^Omega(n^(1/(d-1))) ~ ${Math.round(2 ** Math.max(2, n ** 0.5))}`,
    desc: 'Unbounded-fan-in AND/OR gates of constant depth cannot compute PARITY(x_1..x_n) in polynomial size. Random restrictions kill high-degree behavior (Switching Lemma).',
  },
  {
    id: 'parity-nc1',
    label: 'PARITY in NC^1 (succeeds!)',
    className: 'NC^1 (O(log n) depth, poly size, fan-in 2)',
    formula: 'Binary XOR tree of depth ceil(log_2 n)',
    verdict: 'IN NC^1',
    tone: 'ok' as const,
    depth: (n: number) => `${Math.ceil(Math.log2(Math.max(2, n)))} levels`,
    size: (n: number) => `${Math.max(1, n - 1)} XOR gates`,
    desc: 'Arranging 2-input XOR gates as a balanced binary tree cuts parallel depth from n to ceil(log_2 n) with only n - 1 gates total.',
  },
  {
    id: 'reach-nc2',
    label: 'Graph REACH in NC^2',
    className: 'NC^2 (O(log^2 n) depth, poly size)',
    formula: 'log_2(n) repeated squarings of adjacency matrix A',
    verdict: 'IN NC^2 (implies NL subset NC^2)',
    tone: 'accent' as const,
    depth: (n: number) => `O(log^2 n) ~ ${Math.ceil(Math.log2(Math.max(2, n))) ** 2}`,
    size: (n: number) => `O(n^3 log n) ~ ${(n ** 3 * Math.ceil(Math.log2(Math.max(2, n)))).toLocaleString()}`,
    desc: 'Repeatedly squaring the Boolean matrix (I + A) reaches paths of length 2^k in k parallel rounds, matching Savitch recursion depth.',
  },
  {
    id: 'add-ac0',
    label: 'n-bit Addition in AC^0',
    className: 'AC^0 (constant depth carry-lookahead)',
    formula: 'c_i = G_i OR (P_i AND G_{i-1}) OR ...',
    verdict: 'IN AC^0!',
    tone: 'ok' as const,
    depth: () => '3–4 levels (constant!)',
    size: (n: number) => `O(n^2) ~ ${n * n} gates`,
    desc: 'Unlike PARITY, carry-lookahead addition computes all carries in parallel with unbounded fan-in in constant depth and polynomial size.',
  },
];

export function TimeSpaceHierarchyCircuitLab() {
  const { reducedMotion } = useSlidePlayback();
  const [view, setView] = useState<LabView>('savitch');
  const [stepsExp, setStepsExp] = useState(4); // path length k = 2^stepsExp
  const [spaceS, setSpaceS] = useState(8); // space s(n) in bits
  const [nInputs, setNInputs] = useState(16);
  const [circuitId, setCircuitId] = useState(CIRCUIT_PRESETS[0].id);

  const savitchStats = useMemo(() => {
    const k = 2 ** stepsExp;
    const recursionDepth = stepsExp; // log2(k)
    const frameBits = spaceS; // one midpoint configuration c_mid
    const totalSavitchBits = recursionDepth * frameBits;
    const naiveDfsBits = k * frameBits;
    const worstCaseBound = spaceS * spaceS;
    return { k, recursionDepth, frameBits, totalSavitchBits, naiveDfsBits, worstCaseBound };
  }, [stepsExp, spaceS]);

  const preset = CIRCUIT_PRESETS.find((c) => c.id === circuitId) ?? CIRCUIT_PRESETS[0];

  return (
    <CustomLab
      title="Savitch Space Recursion & Circuit Complexity Lab"
      badge="Interactive Lab"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${view === 'savitch' ? 'active' : ''}`}
            onClick={() => setView('savitch')}
          >
            Savitch O(s^2) Simulator
          </button>
          <button
            type="button"
            className={`step-btn ${view === 'circuit' ? 'active' : ''}`}
            onClick={() => setView('circuit')}
          >
            AC^0 / NC Circuit Explorer
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStepsExp(4);
              setSpaceS(8);
              setNInputs(16);
              setCircuitId(CIRCUIT_PRESETS[0].id);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {view === 'savitch' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Target path length k = 2^{stepsExp} = {savitchStats.k} steps
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={stepsExp}
                onChange={(e) => setStepsExp(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="Log2 of target path length"
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Halving k each call yields recursion depth log_2(k) = {savitchStats.recursionDepth}.
              </div>
            </div>

            <div className="panel-box" style={{ minWidth: 0 }}>
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                NTM space s(n) = {spaceS} bits per configuration
              </div>
              <input
                type="range"
                min={4}
                max={16}
                step={2}
                value={spaceS}
                onChange={(e) => setSpaceS(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="NTM configuration space in bits"
              />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Each stack frame holds one guessed midpoint c_mid ({spaceS} bits).
              </div>
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Recursion Stack Visualization: CANYIELD(c_1, c_2, t)
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.6rem' }}>
              {Array.from({ length: savitchStats.recursionDepth }).map((_, i) => {
                const subLen = 2 ** (savitchStats.recursionDepth - i);
                return (
                  <div
                    key={i}
                    style={{
                      padding: '0.32rem 0.55rem',
                      borderRadius: 6,
                      border: '1px solid var(--accent-border)',
                      background: 'var(--accent-soft)',
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      transition: reducedMotion ? 'none' : 'all 180ms ease',
                    }}
                  >
                    d={i + 1}: t={subLen} -&gt; guess c_mid ({spaceS}b)
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>Naive path storage</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--danger)' }}>
                  {savitchStats.naiveDfsBits.toLocaleString()} bits
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>Savitch stack usage</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--ok)' }}>
                  {savitchStats.totalSavitchBits} bits
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>O(s^2) bound (s^2)</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--accent)' }}>
                  {savitchStats.worstCaseBound} bits
                </div>
              </div>
            </div>
          </div>

          <div className="lab-banner lab-banner--ok" style={{ fontSize: '0.81rem' }}>
            <GitBranch size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
            <strong>Why it fits in O(s^2):</strong> The second recursive call{' '}
            <span className="mono">CANYIELD(c_mid, c_2, t/2)</span> <em>reuses</em> the same stack space freed by the first call! Time explodes to{' '}
            <span className="mono">2^(O(s^2))</span>, yet space stays quadratic — proving <span className="mono">PSPACE = NPSPACE</span>.
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {CIRCUIT_PRESETS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`step-pill ${preset.id === c.id ? 'active' : ''}`}
                onClick={() => setCircuitId(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="panel-box">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Input width n = {nInputs} bits
            </div>
            <input
              type="range"
              min={4}
              max={64}
              step={4}
              value={nInputs}
              onChange={(e) => setNInputs(Number(e.target.value))}
              style={{ width: '100%' }}
              aria-label="Number of Boolean input bits"
            />
          </div>

          <div className="panel-box">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.45rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Cpu size={15} style={{ color: 'var(--accent)' }} />
                <span>{preset.label}</span>
              </div>
              <span
                className="mono"
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  padding: '0.18rem 0.5rem',
                  borderRadius: 999,
                  background: preset.tone === 'danger' ? 'var(--danger-soft)' : preset.tone === 'ok' ? 'var(--ok-soft)' : 'var(--accent-soft)',
                  color: preset.tone === 'danger' ? 'var(--danger)' : preset.tone === 'ok' ? 'var(--ok)' : 'var(--accent)',
                  border: `1px solid ${preset.tone === 'danger' ? 'var(--danger-border)' : preset.tone === 'ok' ? 'var(--ok-border)' : 'var(--accent-border)'}`,
                }}
              >
                {preset.verdict}
              </span>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.55rem' }}>
              {preset.desc}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.8rem' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Circuit Class</div>
                <div className="mono" style={{ fontWeight: 600 }}>{preset.className}</div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Depth at n={nInputs}</div>
                <div className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>{preset.depth(nInputs)}</div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ color: 'var(--text-faint)', fontSize: '0.72rem' }}>Size at n={nInputs}</div>
                <div className="mono" style={{ fontWeight: 700, color: preset.tone === 'danger' ? 'var(--danger)' : 'var(--ok)' }}>{preset.size(nInputs)}</div>
              </div>
            </div>
          </div>

          <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
            <Zap size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
            <strong>Key insight:</strong> Depth models <em>parallel time</em>; size models <em>total hardware gates</em>. <span className="mono">AC^0 subsetneq NC^1 subseteq L subseteq NL subseteq NC^2 subseteq NC subseteq P</span>.
          </div>
        </div>
      )}
    </CustomLab>
  );
}
