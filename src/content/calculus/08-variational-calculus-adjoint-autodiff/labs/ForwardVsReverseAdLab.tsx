import { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type AdMode = 'forward' | 'reverse';

interface NodeVal {
  id: string;
  label: string;
  op: string;
  val: number;
  fwd: number;
  rev: number;
  x: number;
  y: number;
}

export function ForwardVsReverseAdLab() {
  const { reducedMotion } = useSlidePlayback();
  const [adMode, setAdMode] = useState<AdMode>('reverse');
  const [x1, setX1] = useState<number>(2.0);
  const [x2, setX2] = useState<number>(5.0);
  const [seedIdx, setSeedIdx] = useState<1 | 2>(1);
  const [step, setStep] = useState<number>(6);
  const [nDims, setNDims] = useState<number>(10000);
  const [mDims, setMDims] = useState<number>(1);

  // Classic Baydin et al. benchmark graph: f(x1, x2) = ln(x1) + x1 * x2 - sin(x2)
  const nodes: NodeVal[] = useMemo(() => {
    const v1 = x1;
    const v2 = x2;
    const v3 = Math.log(v1);
    const v4 = v1 * v2;
    const v5 = Math.sin(v2);
    const v6 = v3 + v4;
    const v7 = v6 - v5;

    // Forward tangents (seed dx1=1, dx2=0 OR dx1=0, dx2=1)
    const dv1 = seedIdx === 1 ? 1 : 0;
    const dv2 = seedIdx === 2 ? 1 : 0;
    const dv3 = dv1 / v1;
    const dv4 = dv1 * v2 + v1 * dv2;
    const dv5 = Math.cos(v2) * dv2;
    const dv6 = dv3 + dv4;
    const dv7 = dv6 - dv5;

    // Reverse adjoints (seed df/dv7 = 1)
    const bv7 = 1;
    const bv6 = bv7;
    const bv5 = -bv7;
    const bv4 = bv6;
    const bv3 = bv6;
    const bv2 = bv4 * v1 + bv5 * Math.cos(v2);
    const bv1 = bv3 / v1 + bv4 * v2;

    return [
      { id: 'v1', label: 'v₁ = x₁', op: 'input', val: v1, fwd: dv1, rev: bv1, x: 56, y: 65 },
      { id: 'v2', label: 'v₂ = x₂', op: 'input', val: v2, fwd: dv2, rev: bv2, x: 56, y: 175 },
      { id: 'v3', label: 'v₃ = ln(v₁)', op: 'ln', val: v3, fwd: dv3, rev: bv3, x: 192, y: 38 },
      { id: 'v4', label: 'v₄ = v₁·v₂', op: 'mul', val: v4, fwd: dv4, rev: bv4, x: 192, y: 120 },
      { id: 'v5', label: 'v₅ = sin(v₂)', op: 'sin', val: v5, fwd: dv5, rev: bv5, x: 192, y: 202 },
      { id: 'v6', label: 'v₆ = v₃+v₄', op: 'add', val: v6, fwd: dv6, rev: bv6, x: 332, y: 78 },
      { id: 'v7', label: 'v₇ = v₆−v₅', op: 'sub', val: v7, fwd: dv7, rev: bv7, x: 468, y: 120 },
    ];
  }, [x1, x2, seedIdx]);

  const edges: [number, number][] = [
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 5],
    [3, 5],
    [5, 6],
    [4, 6],
  ];

  const isActive = (idx: number) => {
    if (adMode === 'forward') return idx <= step;
    // reverse sweeps from node 6 down to node 0
    return idx >= 6 - step;
  };

  const transition = reducedMotion ? 'none' : 'all 0.16s ease-out';

  return (
    <CustomLab
      title="Wengert Computational Graph: Forward (JVP) vs. Reverse (VJP) AD Lab"
      badge="Interactive Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setX1(2.0);
            setX2(5.0);
            setAdMode('reverse');
            setStep(6);
            setNDims(10000);
            setMDims(1);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
        <button
          type="button"
          className={`step-btn ${adMode === 'forward' ? 'active' : ''}`}
          onClick={() => {
            setAdMode('forward');
            setStep(6);
          }}
        >
          <ArrowRight size={13} /> Forward Mode (JVP)
        </button>
        <button
          type="button"
          className={`step-btn ${adMode === 'reverse' ? 'active' : ''}`}
          onClick={() => {
            setAdMode('reverse');
            setStep(6);
          }}
        >
          <ArrowLeft size={13} /> Reverse Mode (VJP)
        </button>
        {adMode === 'forward' && (
          <div style={{ display: 'flex', gap: '0.3rem', marginLeft: 'auto' }}>
            <button type="button" className={`step-pill ${seedIdx === 1 ? 'active' : ''}`} onClick={() => setSeedIdx(1)}>
              Seed ∂/∂x₁ (v̇₁=1)
            </button>
            <button type="button" className={`step-pill ${seedIdx === 2 ? 'active' : ''}`} onClick={() => setSeedIdx(2)}>
              Seed ∂/∂x₂ (v̇₂=1)
            </button>
          </div>
        )}
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }} className="mono">
        f(x₁, x₂) = ln(x₁) + x₁·x₂ − sin(x₂) &nbsp;|&nbsp; EXACT: ∂f/∂x₁ = {nodes[0].rev.toFixed(4)}, ∂f/∂x₂ ={' '}
        {nodes[1].rev.toFixed(4)}
      </div>

      <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', background: 'var(--bg-elevated)', padding: '0.45rem' }}>
        <svg viewBox="0 0 536 244" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Wengert computational graph showing forward tangents and reverse adjoints">
          {edges.map(([a, b], i) => {
            const na = nodes[a];
            const nb = nodes[b];
            const active = isActive(a) && isActive(b);
            return (
              <line
                key={i}
                x1={na.x + 48}
                y1={na.y}
                x2={nb.x - 48}
                y2={nb.y}
                stroke={active ? (adMode === 'forward' ? 'var(--accent)' : 'var(--purple)') : 'var(--border-strong)'}
                strokeWidth={active ? 2.1 : 1.2}
                opacity={active ? 1 : 0.45}
                style={{ transition }}
              />
            );
          })}

          {nodes.map((n, idx) => {
            const act = isActive(idx);
            const tone = adMode === 'forward' ? 'accent' : 'purple';
            return (
              <g key={n.id} style={{ transition }} opacity={act ? 1 : 0.42}>
                <rect
                  x={n.x - 48}
                  y={n.y - 28}
                  width="96"
                  height="56"
                  rx="8"
                  fill={act ? `var(--${tone}-soft)` : 'var(--bg-subtle)'}
                  stroke={act ? `var(--${tone})` : 'var(--border-strong)'}
                  strokeWidth={act ? 1.8 : 1.1}
                />
                <text x={n.x} y={n.y - 11} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
                  {n.label}
                </text>
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  v = {n.val.toFixed(2)}
                </text>
                <text
                  x={n.x}
                  y={n.y + 19}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={adMode === 'forward' ? 'var(--accent)' : 'var(--purple)'}
                >
                  {adMode === 'forward' ? `v̇ = ${n.fwd.toFixed(2)}` : `v̄ = ${n.rev.toFixed(2)}`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem', fontSize: '0.8rem' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span>Input x₁ = <strong>{x1.toFixed(1)}</strong></span>
          <input type="range" min={0.5} max={5} step={0.1} value={x1} onChange={(e) => setX1(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span>Input x₂ = <strong>{x2.toFixed(1)}</strong></span>
          <input type="range" min={-2} max={6} step={0.1} value={x2} onChange={(e) => setX2(Number(e.target.value))} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span>Sweep step: <strong>{step + 1} / 7</strong></span>
          <input type="range" min={0} max={6} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} />
        </label>
      </div>

      <div className="lab-banner" style={{ fontSize: '0.8rem' }}>
        <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>Full-Jacobian Pass Calculator: F : ℝⁿ → ℝᵐ</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.6rem', marginBottom: '0.35rem' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span>Input dim n = <strong>{nDims.toLocaleString()}</strong></span>
            <input type="range" min={1} max={10000} step={1} value={nDims} onChange={(e) => setNDims(Number(e.target.value))} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
            <span>Output dim m = <strong>{mDims.toLocaleString()}</strong></span>
            <input type="range" min={1} max={10000} step={1} value={mDims} onChange={(e) => setMDims(Number(e.target.value))} />
          </label>
        </div>
        <div className="mono" style={{ fontSize: '0.78rem' }}>
          Forward JVP passes = <strong>{nDims.toLocaleString()}</strong> &nbsp;|&nbsp; Reverse VJP passes ={' '}
          <strong>{mDims.toLocaleString()}</strong> &nbsp;|&nbsp; Winner:{' '}
          <strong style={{ color: mDims <= nDims ? 'var(--purple)' : 'var(--accent)' }}>
            {mDims <= nDims ? 'Reverse Mode (VJP)' : 'Forward Mode (JVP)'}
          </strong>
        </div>
      </div>
    </CustomLab>
  );
}
