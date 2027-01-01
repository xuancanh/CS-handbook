import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Dices, GitBranch, Play, RotateCcw, Scissors, ShieldCheck } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type NodeId = 'C' | 'S' | 'R' | 'W' | 'L';
type ObsState = 'unknown' | 'true' | 'false';

interface NodeMeta {
  id: NodeId;
  name: string;
  x: number;
  y: number;
  parents: NodeId[];
}

const NODES: NodeMeta[] = [
  { id: 'C', name: 'Cloudy', x: 250, y: 42, parents: [] },
  { id: 'S', name: 'Sprinkler', x: 115, y: 128, parents: ['C'] },
  { id: 'R', name: 'Rain', x: 385, y: 128, parents: ['C'] },
  { id: 'W', name: 'WetGrass', x: 250, y: 214, parents: ['S', 'R'] },
  { id: 'L', name: 'Slippery', x: 250, y: 292, parents: ['W'] },
];

const EDGES: Array<[NodeId, NodeId]> = [
  ['C', 'S'],
  ['C', 'R'],
  ['S', 'W'],
  ['R', 'W'],
  ['W', 'L'],
];

const NODE_MAP: Record<NodeId, NodeMeta> = Object.fromEntries(
  NODES.map((n) => [n.id, n])
) as Record<NodeId, NodeMeta>;

// Conditional probability P(node = true | assignment)
function probTrue(
  node: NodeId,
  a: Record<NodeId, boolean>,
  doSprinkler: ObsState
): number {
  if (node === 'S' && doSprinkler !== 'unknown') {
    return doSprinkler === 'true' ? 1 : 0;
  }
  switch (node) {
    case 'C':
      return 0.5;
    case 'S':
      return a.C ? 0.1 : 0.5;
    case 'R':
      return a.C ? 0.8 : 0.2;
    case 'W':
      if (a.S && a.R) return 0.99;
      if (a.S && !a.R) return 0.9;
      if (!a.S && a.R) return 0.9;
      return 0.05;
    case 'L':
      return a.W ? 0.8 : 0.05;
  }
}

// Check d-separation via active-trail BFS (Bayes Ball) on DAG (respecting graph surgery for do(S))
function findActivePaths(
  src: NodeId,
  dst: NodeId,
  observed: Set<NodeId>,
  doSprinkler: ObsState
): { dSeparated: boolean; activePaths: NodeId[][] } {
  const activeEdges = doSprinkler === 'unknown'
    ? EDGES
    : EDGES.filter(([u, v]) => !(u === 'C' && v === 'S'));

  const childrenOf: Record<NodeId, NodeId[]> = { C: [], S: [], R: [], W: [], L: [] };
  const parentsOf: Record<NodeId, NodeId[]> = { C: [], S: [], R: [], W: [], L: [] };
  for (const [u, v] of activeEdges) {
    childrenOf[u].push(v);
    parentsOf[v].push(u);
  }

  // Ancestors of observed nodes (needed for collider opening)
  const hasObservedDescendant = new Set<NodeId>();
  const ancQueue: NodeId[] = Array.from(observed);
  for (const o of ancQueue) hasObservedDescendant.add(o);
  while (ancQueue.length > 0) {
    const cur = ancQueue.shift()!;
    for (const p of parentsOf[cur]) {
      if (!hasObservedDescendant.has(p)) {
        hasObservedDescendant.add(p);
        ancQueue.push(p);
      }
    }
  }

  // Enumerate all simple undirected paths from src to dst and test each triple
  const foundActive: NodeId[][] = [];

  function dfs(curr: NodeId, path: NodeId[]) {
    if (curr === dst && path.length >= 2) {
      // Check if every interior triple is active
      let open = true;
      for (let i = 1; i < path.length - 1; i++) {
        const prev = path[i - 1];
        const mid = path[i];
        const next = path[i + 1];
        const prevToMid = activeEdges.some(([u, v]) => u === prev && v === mid);
        const nextToMid = activeEdges.some(([u, v]) => u === next && v === mid);
        const isCollider = prevToMid && nextToMid;
        if (isCollider) {
          if (!hasObservedDescendant.has(mid)) {
            open = false;
            break;
          }
        } else {
          // Chain or Fork: blocked if mid is observed
          if (observed.has(mid)) {
            open = false;
            break;
          }
        }
      }
      if (open) foundActive.push([...path]);
      return;
    }

    const neighbors = [...childrenOf[curr], ...parentsOf[curr]];
    for (const nxt of neighbors) {
      if (!path.includes(nxt)) {
        path.push(nxt);
        dfs(nxt, path);
        path.pop();
      }
    }
  }

  dfs(src, [src]);
  return { dSeparated: foundActive.length === 0, activePaths: foundActive };
}

interface PresetSpec {
  id: string;
  label: string;
  pair: [NodeId, NodeId];
  obs: Record<NodeId, ObsState>;
  doS: ObsState;
  caption: string;
}

const PRESETS: PresetSpec[] = [
  {
    id: 'fork-open',
    label: 'Fork Open (S ⊥̸ R)',
    pair: ['S', 'R'],
    obs: { C: 'unknown', S: 'unknown', R: 'unknown', W: 'unknown', L: 'unknown' },
    doS: 'unknown',
    caption: 'Unobserved common cause Cloudy (S ← C → R) leaks correlation between Sprinkler and Rain.',
  },
  {
    id: 'fork-blocked',
    label: 'Fork Blocked (S ⊥ R | C)',
    pair: ['S', 'R'],
    obs: { C: 'true', S: 'unknown', R: 'unknown', W: 'unknown', L: 'unknown' },
    doS: 'unknown',
    caption: 'Observing Cloudy = True blocks the fork S ← C → R: Sprinkler and Rain become conditionally independent!',
  },
  {
    id: 'collider-explain',
    label: 'Explaining Away (W=T, S=T)',
    pair: ['S', 'R'],
    obs: { C: 'true', S: 'true', R: 'unknown', W: 'true', L: 'unknown' },
    doS: 'unknown',
    caption: 'WetGrass = True opens collider S → W ← R. Seeing Sprinkler = True explains away WetGrass and drops P(Rain)!',
  },
  {
    id: 'descendant-open',
    label: 'Descendant Opens Collider',
    pair: ['S', 'R'],
    obs: { C: 'true', S: 'unknown', R: 'unknown', W: 'unknown', L: 'true' },
    doS: 'unknown',
    caption: 'Even without observing W directly, observing its descendant Slippery = True opens the collider S → W ← R!',
  },
  {
    id: 'do-intervention',
    label: 'Causal Surgery do(S=T)',
    pair: ['C', 'R'],
    obs: { C: 'unknown', S: 'unknown', R: 'unknown', W: 'unknown', L: 'unknown' },
    doS: 'true',
    caption: 'Intervention do(S=T) cuts the incoming arrow C → S: turning on the sprinkler cannot change P(Cloudy) or P(Rain)!',
  },
];

export function BayesNetDsepInferenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [obs, setObs] = useState<Record<NodeId, ObsState>>({
    C: 'unknown',
    S: 'unknown',
    R: 'unknown',
    W: 'true',
    L: 'unknown',
  });
  const [doSprinkler, setDoSprinkler] = useState<ObsState>('unknown');
  const [pair, setPair] = useState<[NodeId, NodeId]>(['S', 'R']);
  const [lwStats, setLwStats] = useState<{ totalN: number; sumW: number; sumWRain: number }>({
    totalN: 0,
    sumW: 0,
    sumWRain: 0,
  });
  const [banner, setBanner] = useState<string>(
    'Click any node to cycle Observed state (Unknown → True → False), or test a preset motif below.'
  );
  const svgRef = useRef<SVGSVGElement>(null);

  const observedSet = useMemo(() => {
    const s = new Set<NodeId>();
    (Object.keys(obs) as NodeId[]).forEach((k) => {
      if (obs[k] !== 'unknown') s.add(k);
    });
    if (doSprinkler !== 'unknown') s.add('S');
    return s;
  }, [obs, doSprinkler]);

  const dsepResult = useMemo(
    () => findActivePaths(pair[0], pair[1], observedSet, doSprinkler),
    [pair, observedSet, doSprinkler]
  );

  // Exact Variable Elimination / Enumeration over 2^5 = 32 world states
  const exactPosteriors = useMemo(() => {
    const totals: Record<NodeId, number> = { C: 0, S: 0, R: 0, W: 0, L: 0 };
    let z = 0;

    for (let mask = 0; mask < 32; mask++) {
      const a: Record<NodeId, boolean> = {
        C: Boolean(mask & 1),
        S: Boolean(mask & 2),
        R: Boolean(mask & 4),
        W: Boolean(mask & 8),
        L: Boolean(mask & 16),
      };

      // Check consistency with observations & intervention
      let consistent = true;
      for (const nid of ['C', 'S', 'R', 'W', 'L'] as NodeId[]) {
        if (obs[nid] === 'true' && !a[nid]) consistent = false;
        if (obs[nid] === 'false' && a[nid]) consistent = false;
      }
      if (doSprinkler === 'true' && !a.S) consistent = false;
      if (doSprinkler === 'false' && a.S) consistent = false;
      if (!consistent) continue;

      let p = 1;
      for (const nid of ['C', 'S', 'R', 'W', 'L'] as NodeId[]) {
        const pt = probTrue(nid, a, doSprinkler);
        p *= a[nid] ? pt : 1 - pt;
      }
      z += p;
      for (const nid of ['C', 'S', 'R', 'W', 'L'] as NodeId[]) {
        if (a[nid]) totals[nid] += p;
      }
    }

    const posteriors: Record<NodeId, number> = { C: 0, S: 0, R: 0, W: 0, L: 0 };
    for (const nid of ['C', 'S', 'R', 'W', 'L'] as NodeId[]) {
      posteriors[nid] = z > 0 ? totals[nid] / z : 0;
    }
    return { posteriors, evidenceProb: z };
  }, [obs, doSprinkler]);

  useEffect(() => {
    setLwStats({ totalN: 0, sumW: 0, sumWRain: 0 });
  }, [obs, doSprinkler]);

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return;
    gsap.fromTo(
      svgRef.current.querySelectorAll('.dsep-active-edge'),
      { strokeDashoffset: 18 },
      { strokeDashoffset: 0, duration: 0.4, ease: 'power1.out', stagger: 0.04 }
    );
  }, [dsepResult, reducedMotion]);

  const cycleObs = (nid: NodeId) => {
    if (nid === 'S' && doSprinkler !== 'unknown') {
      setBanner('Sprinkler is intervened via do(S). Clear do(S) first to treat S as an ordinary observation.');
      return;
    }
    setObs((prev) => {
      const next: ObsState =
        prev[nid] === 'unknown' ? 'true' : prev[nid] === 'true' ? 'false' : 'unknown';
      return { ...prev, [nid]: next };
    });
  };

  const applyPreset = (p: PresetSpec) => {
    setPair(p.pair);
    setObs(p.obs);
    setDoSprinkler(p.doS);
    setBanner(p.caption);
  };

  const runLikelihoodWeighting = (batchSize: number) => {
    let addW = 0;
    let addWRain = 0;
    const topo: NodeId[] = ['C', 'S', 'R', 'W', 'L'];

    for (let i = 0; i < batchSize; i++) {
      const sample: Record<NodeId, boolean> = { C: false, S: false, R: false, W: false, L: false };
      let weight = 1.0;

      for (const nid of topo) {
        const pt = probTrue(nid, sample, doSprinkler);
        if (nid === 'S' && doSprinkler !== 'unknown') {
          sample.S = doSprinkler === 'true';
          continue;
        }
        if (obs[nid] !== 'unknown') {
          const val = obs[nid] === 'true';
          sample[nid] = val;
          weight *= val ? pt : 1 - pt;
        } else {
          sample[nid] = Math.random() < pt;
        }
      }

      addW += weight;
      if (sample.R) addWRain += weight;
    }

    setLwStats((prev) => ({
      totalN: prev.totalN + batchSize,
      sumW: prev.sumW + addW,
      sumWRain: prev.sumWRain + addWRain,
    }));
  };

  const activeEdgeSet = useMemo(() => {
    const set = new Set<string>();
    for (const path of dsepResult.activePaths) {
      for (let i = 0; i < path.length - 1; i++) {
        set.add(`${path[i]}-${path[i + 1]}`);
        set.add(`${path[i + 1]}-${path[i]}`);
      }
    }
    return set;
  }, [dsepResult]);

  const lwEstimate = lwStats.sumW > 0 ? lwStats.sumWRain / lwStats.sumW : null;

  return (
    <CustomLab
      title="Bayesian Network, d-Separation, Exact VE & Causal do(X) Lab"
      badge="Interactive DAG Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setObs({ C: 'unknown', S: 'unknown', R: 'unknown', W: 'unknown', L: 'unknown' });
              setDoSprinkler('unknown');
              setPair(['S', 'R']);
              setBanner('Reset all evidence and interventions.');
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div
        className={`lab-banner ${
          dsepResult.dSeparated ? 'lab-banner--ok' : 'lab-banner--warn'
        }`}
      >
        <div style={{ fontSize: '0.82rem', color: 'var(--text)' }}>
          <strong>{dsepResult.dSeparated ? 'd-Separated (Blocked): ' : 'd-Connected (Active Trail): '}</strong>
          {banner}
        </div>
        <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
          P(evidence) = {exactPosteriors.evidenceProb.toFixed(4)}
        </span>
      </div>

      {/* Presets */}
      <div className="step-pills">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="step-pill"
            onClick={() => applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="lab-grid-2">
        {/* Left: Interactive DAG */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
            <div className="panel-box-title" style={{ marginBottom: 0 }}>
              1. 5-Node DAG (Click Node to Condition)
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', fontSize: '0.74rem' }}>
              <Scissors size={13} style={{ color: 'var(--purple)' }} />
              <button
                type="button"
                className={`step-btn ${doSprinkler === 'true' ? 'active' : ''}`}
                onClick={() => {
                  setDoSprinkler((d) => (d === 'true' ? 'unknown' : 'true'));
                  setObs((o) => ({ ...o, S: 'unknown' }));
                  setBanner('Causal graph surgery do(S=True): incoming edge C → S severed!');
                }}
              >
                do(S=T)
              </button>
              <button
                type="button"
                className={`step-btn ${doSprinkler === 'false' ? 'active' : ''}`}
                onClick={() => {
                  setDoSprinkler((d) => (d === 'false' ? 'unknown' : 'false'));
                  setObs((o) => ({ ...o, S: 'unknown' }));
                  setBanner('Causal graph surgery do(S=False): incoming edge C → S severed!');
                }}
              >
                do(S=F)
              </button>
            </div>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 500 335"
            style={{ width: '100%', height: 'auto', display: 'block', background: 'var(--bg-subtle)', borderRadius: 8 }}
            role="img"
            aria-label="5-node Bayesian Network DAG with Cloudy, Sprinkler, Rain, WetGrass, and Slippery"
          >
            <defs>
              <marker id="bnArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
              <marker id="bnArrowActive" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
              </marker>
            </defs>

            {EDGES.map(([u, v]) => {
              const nu = NODE_MAP[u];
              const nv = NODE_MAP[v];
              const isCut = doSprinkler !== 'unknown' && u === 'C' && v === 'S';
              const isActive = !isCut && activeEdgeSet.has(`${u}-${v}`);
              const dx = nv.x - nu.x;
              const dy = nv.y - nu.y;
              const len = Math.hypot(dx, dy);
              const ux = dx / len;
              const uy = dy / len;
              const x1 = nu.x + ux * 36;
              const y1 = nu.y + uy * 24;
              const x2 = nv.x - ux * 38;
              const y2 = nv.y - uy * 26;

              return (
                <g key={`${u}-${v}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    className={isActive ? 'dsep-active-edge' : undefined}
                    stroke={isCut ? 'var(--danger)' : isActive ? 'var(--warn)' : 'var(--border-strong)'}
                    strokeWidth={isActive ? 2.8 : 1.8}
                    strokeDasharray={isCut ? '4 4' : isActive ? '6 3' : undefined}
                    opacity={isCut ? 0.35 : 1}
                    markerEnd={isCut ? undefined : isActive ? 'url(#bnArrowActive)' : 'url(#bnArrow)'}
                  />
                  {isCut && (
                    <text
                      x={(x1 + x2) / 2 - 14}
                      y={(y1 + y2) / 2 - 4}
                      fontSize="11"
                      fontWeight="700"
                      fill="var(--danger)"
                    >
                      ✂ cut
                    </text>
                  )}
                </g>
              );
            })}

            {NODES.map((n) => {
              const state = n.id === 'S' && doSprinkler !== 'unknown' ? doSprinkler : obs[n.id];
              const isIntervened = n.id === 'S' && doSprinkler !== 'unknown';
              const isEndpoint = pair[0] === n.id || pair[1] === n.id;
              const pT = exactPosteriors.posteriors[n.id];
              const fill = isIntervened
                ? 'var(--purple-soft)'
                : state === 'true'
                ? 'var(--ok-soft)'
                : state === 'false'
                ? 'var(--danger-soft)'
                : 'var(--bg-elevated)';
              const stroke = isIntervened
                ? 'var(--purple)'
                : state === 'true'
                ? 'var(--ok)'
                : state === 'false'
                ? 'var(--danger)'
                : isEndpoint
                ? 'var(--accent)'
                : 'var(--border-strong)';

              return (
                <g
                  key={n.id}
                  style={{ cursor: 'pointer' }}
                  onClick={() => cycleObs(n.id)}
                >
                  <rect
                    x={n.x - 62}
                    y={n.y - 23}
                    width={124}
                    height={46}
                    rx={9}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isEndpoint || state !== 'unknown' ? 2.2 : 1.4}
                  />
                  <text
                    x={n.x}
                    y={n.y - 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="var(--text)"
                  >
                    {n.name} ({n.id})
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 13}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fill={isIntervened ? 'var(--purple)' : 'var(--text-muted)'}
                  >
                    {isIntervened
                      ? `do(${n.id}=${doSprinkler === 'true' ? 'T' : 'F'})`
                      : state === 'unknown'
                      ? `P(T)=${(pT * 100).toFixed(1)}%`
                      : `Obs: ${state.toUpperCase()}`}
                  </text>
                </g>
              );
            })}
          </svg>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>
              <GitBranch size={12} style={{ verticalAlign: 'middle' }} /> Test pair:
            </span>
            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {([
                ['S', 'R'],
                ['C', 'W'],
                ['C', 'L'],
                ['S', 'L'],
              ] as Array<[NodeId, NodeId]>).map(([a, b]) => {
                const active = pair[0] === a && pair[1] === b;
                return (
                  <button
                    key={`${a}-${b}`}
                    type="button"
                    className={`step-btn ${active ? 'active' : ''}`}
                    onClick={() => setPair([a, b])}
                  >
                    {a} ⊥ {b}?
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: d-Sep Diagnostics + Exact VE vs Likelihood Weighting */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="panel-box">
            <div className="panel-box-title">
              2. d-Separation Trail Inspector ({pair[0]} vs {pair[1]})
            </div>
            <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
              {dsepResult.dSeparated ? (
                <span style={{ color: 'var(--ok)', fontWeight: 650 }}>
                  <ShieldCheck size={14} style={{ verticalAlign: 'middle' }} /> Every undirected trail between {pair[0]} and {pair[1]} is blocked. Thus {pair[0]} ⊥ {pair[1]} | E holds in all distributions faithful to the DAG.
                </span>
              ) : (
                <div>
                  <span style={{ color: 'var(--warn)', fontWeight: 650 }}>
                    Active (unblocked) trails found — correlation can flow:
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.35rem' }}>
                    {dsepResult.activePaths.map((path, idx) => (
                      <div key={idx} className="mono" style={{ fontSize: '0.77rem', padding: '0.25rem 0.5rem', background: 'var(--warn-soft)', borderRadius: 5, border: '1px solid var(--warn-border)' }}>
                        {path.join(' — ')}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="panel-box">
            <div className="panel-box-title">3. Exact Posterior (Variable Elimination)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {NODES.map((n) => {
                const pT = exactPosteriors.posteriors[n.id];
                const isObs = obs[n.id] !== 'unknown' || (n.id === 'S' && doSprinkler !== 'unknown');
                return (
                  <div key={n.id} style={{ display: 'grid', gridTemplateColumns: '98px 1fr 56px', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem' }}>
                    <span style={{ fontWeight: isObs ? 700 : 500, color: isObs ? 'var(--accent)' : 'var(--text)' }}>
                      {n.name} ({n.id})
                    </span>
                    <div style={{ height: 10, borderRadius: 5, background: 'var(--bg-subtle)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${Math.max(2, pT * 100)}%`,
                          height: '100%',
                          background: n.id === 'R' ? 'var(--accent)' : n.id === 'S' ? 'var(--purple)' : 'var(--teal)',
                          transition: reducedMotion ? 'none' : 'width 0.25s ease',
                        }}
                      />
                    </div>
                    <span className="mono" style={{ textAlign: 'right', fontWeight: 600 }}>
                      {(pT * 100).toFixed(1)}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', flexWrap: 'wrap', gap: '0.4rem' }}>
              <div className="panel-box-title" style={{ marginBottom: 0 }}>
                4. Likelihood Weighting Estimator for P(Rain=T | E)
              </div>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button type="button" className="step-btn primary" onClick={() => runLikelihoodWeighting(200)}>
                  <Dices size={13} /> +200 Samples
                </button>
                <button type="button" className="step-btn" onClick={() => runLikelihoodWeighting(2000)}>
                  <Play size={13} /> +2,000
                </button>
              </div>
            </div>
            <div className="kv-list" style={{ fontSize: '0.78rem' }}>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Total LW samples drawn</span>
                <span className="mono">{lwStats.totalN.toLocaleString()}</span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Exact VE P(Rain=T | E)</span>
                <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                  {(exactPosteriors.posteriors.R * 100).toFixed(2)}%
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>LW estimate (weighted ratio)</span>
                <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                  {lwEstimate === null ? '— (click +200)' : `${(lwEstimate * 100).toFixed(2)}%`}
                </span>
              </div>
              <div className="kv-row">
                <span style={{ color: 'var(--text-muted)' }}>Avg sample weight (P(e) proxy)</span>
                <span className="mono">
                  {lwStats.totalN > 0 ? (lwStats.sumW / lwStats.totalN).toFixed(4) : '—'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
