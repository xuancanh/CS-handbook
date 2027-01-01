import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, StepForward, CheckCircle2, AlertTriangle } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ColorVal = 'R' | 'G' | 'B';
type ScenarioId = 'australia_solvable' | 'unsat_triangle';

interface CspNode {
  id: string;
  label: string;
  x: number;
  y: number;
  initDomain: ColorVal[];
}

interface ScenarioConfig {
  label: string;
  desc: string;
  nodes: CspNode[];
  edges: [string, string][];
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  australia_solvable: {
    label: 'Map 3-Coloring (WA=R, NT=G, Q=R)',
    desc: 'Pinning WA=R, Q=R, NT=G triggers a clean AC-3 cascade that solves SA and NSW without backtracking.',
    nodes: [
      { id: 'WA', label: 'WA', x: 75, y: 125, initDomain: ['R'] },
      { id: 'NT', label: 'NT', x: 185, y: 55, initDomain: ['G'] },
      { id: 'SA', label: 'SA', x: 225, y: 155, initDomain: ['R', 'G', 'B'] },
      { id: 'Q', label: 'Q', x: 335, y: 65, initDomain: ['R'] },
      { id: 'NSW', label: 'NSW', x: 375, y: 165, initDomain: ['R', 'G', 'B'] },
    ],
    edges: [
      ['WA', 'NT'],
      ['WA', 'SA'],
      ['NT', 'SA'],
      ['NT', 'Q'],
      ['SA', 'Q'],
      ['SA', 'NSW'],
      ['Q', 'NSW'],
    ],
  },
  unsat_triangle: {
    label: '4-Clique Trap (X1=R, X4=G → UNSAT)',
    desc: 'X2 and X3 share neighbors X1(R) and X4(G) plus edge (X2,X3). AC-3 detects domain wipeout (∅) before search!',
    nodes: [
      { id: 'X1', label: 'X1', x: 80, y: 120, initDomain: ['R'] },
      { id: 'X2', label: 'X2', x: 215, y: 55, initDomain: ['R', 'G', 'B'] },
      { id: 'X3', label: 'X3', x: 215, y: 185, initDomain: ['R', 'G', 'B'] },
      { id: 'X4', label: 'X4', x: 360, y: 120, initDomain: ['G'] },
    ],
    edges: [
      ['X1', 'X2'],
      ['X1', 'X3'],
      ['X2', 'X3'],
      ['X2', 'X4'],
      ['X3', 'X4'],
    ],
  },
};

const COLOR_STYLE: Record<ColorVal, { bg: string; fg: string; bd: string; name: string }> = {
  R: { bg: 'var(--danger-soft)', fg: 'var(--danger)', bd: 'var(--danger-border)', name: 'Red' },
  G: { bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'var(--ok-border)', name: 'Green' },
  B: { bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'var(--accent-border)', name: 'Blue' },
};

interface Ac3Frame {
  step: number;
  activeArc: [string, string] | null;
  domains: Record<string, ColorVal[]>;
  queue: [string, string][];
  prunedInfo: string | null;
  status: 'running' | 'consistent' | 'wipeout';
  banner: string;
  revisionCount: number;
}

function cloneDomains(d: Record<string, ColorVal[]>): Record<string, ColorVal[]> {
  const out: Record<string, ColorVal[]> = {};
  for (const k of Object.keys(d)) out[k] = [...d[k]];
  return out;
}

function buildAc3Trace(scenarioId: ScenarioId): Ac3Frame[] {
  const cfg = SCENARIOS[scenarioId];
  const domains: Record<string, ColorVal[]> = {};
  for (const n of cfg.nodes) domains[n.id] = [...n.initDomain];

  const neighbors: Record<string, string[]> = {};
  for (const n of cfg.nodes) neighbors[n.id] = [];
  const queue: [string, string][] = [];
  for (const [u, v] of cfg.edges) {
    neighbors[u].push(v);
    neighbors[v].push(u);
    queue.push([u, v], [v, u]);
  }

  const frames: Ac3Frame[] = [
    {
      step: 0,
      activeArc: null,
      domains: cloneDomains(domains),
      queue: queue.map((a) => [...a] as [string, string]),
      prunedInfo: null,
      status: 'running',
      banner: `Initialized AC-3 worklist with ${queue.length} directed arcs (2 per undirected edge).`,
      revisionCount: 0,
    },
  ];

  let revisionCount = 0;

  while (queue.length > 0 && frames.length < 40) {
    const [xi, xj] = queue.shift()!;
    revisionCount++;
    const domI = domains[xi];
    const domJ = domains[xj];
    const removed: ColorVal[] = [];

    const nextDomI = domI.filter((valI) => {
      const hasSupport = domJ.some((valJ) => valJ !== valI);
      if (!hasSupport) removed.push(valI);
      return hasSupport;
    });

    if (removed.length > 0) {
      domains[xi] = nextDomI;

      if (nextDomI.length === 0) {
        frames.push({
          step: frames.length,
          activeArc: [xi, xj],
          domains: cloneDomains(domains),
          queue: queue.map((a) => [...a] as [string, string]),
          prunedInfo: `Removed {${removed.join(',')}} from ${xi}`,
          status: 'wipeout',
          banner: `Revise(${xi} → ${xj}): removed ${removed.join(', ')}. Domain D[${xi}] = ∅! UNSATISFIABLE proved without backtracking.`,
          revisionCount,
        });
        return frames;
      }

      const requeued: string[] = [];
      for (const xk of neighbors[xi]) {
        if (xk !== xj) {
          if (!queue.some(([a, b]) => a === xk && b === xi)) {
            queue.push([xk, xi]);
            requeued.push(`${xk}→${xi}`);
          }
        }
      }

      frames.push({
        step: frames.length,
        activeArc: [xi, xj],
        domains: cloneDomains(domains),
        queue: queue.map((a) => [...a] as [string, string]),
        prunedInfo: `Pruned {${removed.join(',')}} from ${xi}`,
        status: 'running',
        banner: `Revise(${xi} → ${xj}): removed ${removed.join(', ')} (no != support in ${xj}={${domJ.join(',')}}). Re-queued: ${requeued.join(', ') || 'none'}.`,
        revisionCount,
      });
    } else {
      frames.push({
        step: frames.length,
        activeArc: [xi, xj],
        domains: cloneDomains(domains),
        queue: queue.map((a) => [...a] as [string, string]),
        prunedInfo: null,
        status: 'running',
        banner: `Revise(${xi} → ${xj}): every value in ${xi}={${domI.join(',')}} has != support in ${xj}={${domJ.join(',')}}. No pruning.`,
        revisionCount,
      });
    }
  }

  frames.push({
    step: frames.length,
    activeArc: null,
    domains: cloneDomains(domains),
    queue: [],
    prunedInfo: null,
    status: 'consistent',
    banner: `AC-3 queue empty after ${revisionCount} arc checks! All domains are arc-consistent.`,
    revisionCount,
  });

  return frames;
}

export function CspArcConsistencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [scenario, setScenario] = useState<ScenarioId>('australia_solvable');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const cfg = SCENARIOS[scenario];
  const trace = useMemo(() => buildAc3Trace(scenario), [scenario]);
  const frame = trace[Math.min(stepIdx, trace.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [scenario]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= trace.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => Math.min(trace.length - 1, s + 1)), 750);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, trace.length]);

  useEffect(() => {
    if (reducedMotion || !svgRef.current || !frame.activeArc) return;
    const targetNode = svgRef.current.querySelector(`[data-csp-node="${frame.activeArc[0]}"]`);
    if (targetNode) {
      gsap.fromTo(
        targetNode,
        { scale: 0.92, transformOrigin: 'center center' },
        { scale: 1, duration: 0.25, ease: 'back.out(1.6)' }
      );
    }
  }, [frame.activeArc, stepIdx, reducedMotion]);

  return (
    <CustomLab
      title="AC-3 Arc Consistency & Domain Wipeout Visualizer"
      badge="Propagation Trace"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button type="button" className="step-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className="step-btn primary"
            disabled={stepIdx >= trace.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(trace.length - 1, s + 1));
            }}
          >
            <StepForward size={13} /> Step Arc
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div className="step-pills">
        {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${scenario === id ? 'active' : ''}`}
            onClick={() => setScenario(id)}
          >
            {SCENARIOS[id].label}
          </button>
        ))}
      </div>

      <div
        className={`lab-banner ${
          frame.status === 'wipeout'
            ? 'lab-banner--danger'
            : frame.status === 'consistent'
            ? 'lab-banner--ok'
            : frame.prunedInfo
            ? 'lab-banner--warn'
            : ''
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
          {frame.status === 'wipeout' && <AlertTriangle size={16} style={{ color: 'var(--danger)', flexShrink: 0 }} />}
          {frame.status === 'consistent' && <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
          <span>{frame.banner}</span>
        </div>
        <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Step {stepIdx + 1}/{trace.length}
        </span>
      </div>

      <div className="lab-grid-2">
        <div className="panel-box" style={{ padding: '0.6rem' }}>
          <div className="panel-box-title">Constraint Graph (!= Inequality Edges)</div>
          <svg
            ref={svgRef}
            viewBox="0 0 445 235"
            style={{ width: '100%', height: 'auto', display: 'block' }}
            role="img"
            aria-label="CSP constraint graph showing variable domains and active AC-3 arc"
          >
            <defs>
              <marker id="ac3Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {cfg.edges.map(([u, v]) => {
              const nu = cfg.nodes.find((n) => n.id === u)!;
              const nv = cfg.nodes.find((n) => n.id === v)!;
              const isArc =
                frame.activeArc &&
                ((frame.activeArc[0] === u && frame.activeArc[1] === v) ||
                  (frame.activeArc[0] === v && frame.activeArc[1] === u));
              return (
                <line
                  key={`${u}-${v}`}
                  x1={nu.x}
                  y1={nu.y}
                  x2={nv.x}
                  y2={nv.y}
                  stroke={isArc ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isArc ? 3 : 1.7}
                />
              );
            })}

            {frame.activeArc && (() => {
              const fromNode = cfg.nodes.find((n) => n.id === frame.activeArc![0])!;
              const toNode = cfg.nodes.find((n) => n.id === frame.activeArc![1])!;
              const dx = toNode.x - fromNode.x;
              const dy = toNode.y - fromNode.y;
              const len = Math.hypot(dx, dy);
              const x1 = fromNode.x + (dx / len) * 28;
              const y1 = fromNode.y + (dy / len) * 28;
              const x2 = toNode.x - (dx / len) * 29;
              const y2 = toNode.y - (dy / len) * 29;
              return (
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="var(--accent)"
                  strokeWidth={2.5}
                  strokeDasharray="4 3"
                  markerEnd="url(#ac3Arrow)"
                />
              );
            })()}

            {cfg.nodes.map((n) => {
              const dom = frame.domains[n.id];
              const isTail = frame.activeArc?.[0] === n.id;
              const isWipeout = dom.length === 0;
              const isSingleton = dom.length === 1;
              const cStyle = isSingleton ? COLOR_STYLE[dom[0]] : null;

              return (
                <g key={n.id} data-csp-node={n.id}>
                  <rect
                    x={n.x - 32}
                    y={n.y - 24}
                    width={64}
                    height={48}
                    rx={8}
                    fill={
                      isWipeout
                        ? 'var(--danger-soft)'
                        : cStyle
                        ? cStyle.bg
                        : 'var(--bg-elevated)'
                    }
                    stroke={
                      isWipeout
                        ? 'var(--danger)'
                        : isTail
                        ? 'var(--accent)'
                        : cStyle
                        ? cStyle.fg
                        : 'var(--border-strong)'
                    }
                    strokeWidth={isTail || isWipeout ? 2.6 : 1.6}
                  />
                  <text
                    x={n.x}
                    y={n.y - 5}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 13}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={isWipeout ? 'var(--danger)' : cStyle ? cStyle.fg : 'var(--text-muted)'}
                  >
                    {isWipeout ? '∅ (UNSAT)' : `{${dom.join(',')}}`}
                  </text>
                </g>
              );
            })}
          </svg>
          <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            {cfg.desc}
          </div>
        </div>

        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div className="panel-box-title" style={{ marginBottom: 0 }}>
            Live Domains &amp; AC-3 Arc Queue
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem' }}>
            {cfg.nodes.map((n) => {
              const dom = frame.domains[n.id];
              return (
                <div
                  key={n.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.78rem',
                    padding: '0.22rem 0.45rem',
                    borderRadius: 5,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <strong className="mono">{n.label}</strong>
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    {dom.length === 0 ? (
                      <span className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        ∅ WIPEOUT
                      </span>
                    ) : (
                      dom.map((c) => (
                        <span
                          key={c}
                          className="mono"
                          style={{
                            padding: '0.05rem 0.4rem',
                            borderRadius: 4,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: COLOR_STYLE[c].bg,
                            color: COLOR_STYLE[c].fg,
                            border: `1px solid ${COLOR_STYLE[c].bd}`,
                          }}
                        >
                          {COLOR_STYLE[c].name}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.45rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
              <span>Remaining Queue ({frame.queue.length} arcs)</span>
              <span className="mono">Revisions: {frame.revisionCount}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', maxHeight: 88, overflowY: 'auto' }}>
              {frame.queue.length === 0 ? (
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-faint)' }}>
                  [ empty ]
                </span>
              ) : (
                frame.queue.map(([a, b], idx) => (
                  <span
                    key={`${a}-${b}-${idx}`}
                    className="mono"
                    style={{
                      fontSize: '0.71rem',
                      padding: '0.12rem 0.36rem',
                      borderRadius: 4,
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {a}→{b}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
