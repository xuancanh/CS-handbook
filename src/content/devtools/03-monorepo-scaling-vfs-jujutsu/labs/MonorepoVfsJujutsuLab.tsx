import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Layers, GitCommitHorizontal, RotateCcw, AlertTriangle, Undo2, Edit3 } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabTab = 'monorepo-cost' | 'jj-simulator';
type WorkloadCmd = 'clone' | 'status' | 'log-s';

const SCALE_FILES = [
  { label: '10k files', n: 10_000, histGb: 0.25 },
  { label: '100k files', n: 100_000, histGb: 2.8 },
  { label: '1M files', n: 1_000_000, histGb: 38 },
  { label: '10M files', n: 10_000_000, histGb: 320 },
];

export function MonorepoVfsJujutsuLab() {
  const { reducedMotion } = useSlidePlayback();
  const [tab, setTab] = useState<LabTab>('monorepo-cost');

  // Tab 1: Monorepo Cost Model
  const [scaleIdx, setScaleIdx] = useState(2); // 1M files default
  const [partialBlobNone, setPartialBlobNone] = useState(true);
  const [coneSparse, setConeSparse] = useState(true);
  const [fsmonitor, setFsmonitor] = useState(true);
  const [edenVfs, setEdenVfs] = useState(false);
  const [cmd, setCmd] = useState<WorkloadCmd>('status');

  // Tab 2: Jujutsu Simulator
  const [vcsMode, setVcsMode] = useState<'jj' | 'git'>('jj');
  const [jjPhase, setJjPhase] = useState<'clean' | 'edited-c1' | 'undone'>('clean');
  const [opLog, setOpLog] = useState<string[]>([
    'op #10: snapshot working copy @ (change tslw)',
  ]);

  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !panelRef.current) return;
    gsap.fromTo(panelRef.current, { opacity: 0.75, y: 5 }, { opacity: 1, y: 0, duration: 0.2 });
  }, [tab, scaleIdx, partialBlobNone, coneSparse, fsmonitor, edenVfs, cmd, vcsMode, jjPhase, reducedMotion]);

  const scale = SCALE_FILES[scaleIdx];
  const activeRatio = edenVfs ? 0.004 : coneSparse ? 0.03 : 1.0;
  const materializedFiles = Math.round(scale.n * activeRatio);

  // Compute representative metrics
  const lstatCalls =
    cmd === 'status'
      ? fsmonitor
        ? 12 // O(changed)
        : materializedFiles
      : 0;

  const cloneGb = partialBlobNone
    ? Number((scale.histGb * (edenVfs ? 0.015 : coneSparse ? 0.04 : 0.14)).toFixed(2))
    : scale.histGb;

  const latencyLabel = (() => {
    if (cmd === 'clone') {
      return cloneGb < 1 ? `~${Math.max(2, Math.round(cloneGb * 18))} s` : `~${Math.round(cloneGb * 0.45)} min`;
    }
    if (cmd === 'status') {
      if (fsmonitor && coneSparse) return '~18 ms (O(Δ) + sparse index)';
      if (fsmonitor) return '~45 ms (O(Δ) events, full index read)';
      if (coneSparse) return `~${Math.max(25, Math.round(materializedFiles * 0.008))} ms`;
      return `~${(materializedFiles / 65000).toFixed(1)} s (O(N) lstat)`;
    }
    // log -S
    return partialBlobNone
      ? 'CLIFF: Triggers N+1 promisor blob fetches over network!'
      : 'Local pack scan (fast CPU, zero promisor RPCs)';
  })();

  const triggerEditAncestor = () => {
    setJjPhase('edited-c1');
    setOpLog((prev) => [
      vcsMode === 'jj'
        ? 'op #11: edit kqvz -> auto-rebased mpxr (conflict stored in tree) & tslw'
        : 'git rebase -i: HALTED at C2 with working-tree conflict markers!',
      ...prev.slice(0, 3),
    ]);
  };

  const triggerUndo = () => {
    setJjPhase('undone');
    setOpLog((prev) => [
      'op #12: jj undo -> atomically restored op #10 (all commits + @ + bookmarks)',
      ...prev.slice(0, 3),
    ]);
  };

  const resetAll = () => {
    setScaleIdx(2);
    setPartialBlobNone(true);
    setConeSparse(true);
    setFsmonitor(true);
    setEdenVfs(false);
    setCmd('status');
    setVcsMode('jj');
    setJjPhase('clean');
    setOpLog(['op #10: snapshot working copy @ (change tslw)']);
  };

  return (
    <CustomLab
      title="Monorepo Scaling (VFS / Cone Mode / fsmonitor) & Jujutsu (jj) Lab"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={resetAll}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.85rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <button
            type="button"
            className={`step-pill ${tab === 'monorepo-cost' ? 'active' : ''}`}
            onClick={() => setTab('monorepo-cost')}
          >
            <Layers size={13} /> 1. Monorepo Scaling &amp; VFS Simulator
          </button>
          <button
            type="button"
            className={`step-pill ${tab === 'jj-simulator' ? 'active' : ''}`}
            onClick={() => setTab('jj-simulator')}
          >
            <GitCommitHorizontal size={13} /> 2. Jujutsu (jj) vs Git DAG Workflow
          </button>
        </div>

        <div ref={panelRef}>
          {tab === 'monorepo-cost' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>Repo Size:</span>
                {SCALE_FILES.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    className={`step-pill ${idx === scaleIdx ? 'active' : ''}`}
                    onClick={() => setScaleIdx(idx)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>Layers:</span>
                <button
                  type="button"
                  className={`step-btn ${partialBlobNone ? 'primary' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setPartialBlobNone((v) => !v)}
                >
                  --filter=blob:none
                </button>
                <button
                  type="button"
                  className={`step-btn ${coneSparse ? 'primary' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setConeSparse((v) => !v)}
                >
                  sparse-checkout --cone + sparse index
                </button>
                <button
                  type="button"
                  className={`step-btn ${fsmonitor ? 'primary' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setFsmonitor((v) => !v)}
                >
                  fsmonitor (OS events)
                </button>
                <button
                  type="button"
                  className={`step-btn ${edenVfs ? 'primary' : ''}`}
                  style={{ fontSize: '0.72rem' }}
                  onClick={() => setEdenVfs((v) => !v)}
                >
                  EdenFS (FUSE on-demand)
                </button>
              </div>

              <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--text-muted)' }}>Command:</span>
                {(
                  [
                    ['status', 'git status'],
                    ['clone', 'git clone'],
                    ['log-s', 'git log -S "secret"'],
                  ] as const
                ).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    className={`step-pill ${cmd === id ? 'active' : ''}`}
                    onClick={() => setCmd(id)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Materialized Disk Files</div>
                  <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent)' }}>
                    {materializedFiles.toLocaleString()}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    of {scale.n.toLocaleString()} total ({(activeRatio * 100).toFixed(1)}%)
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Clone Wire Size / lstat()</div>
                  <div className="mono" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--purple)' }}>
                    {cloneGb} GB · {lstatCalls.toLocaleString()} lstat()
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {edenVfs ? 'FUSE materializes only opened files' : coneSparse ? 'Cone prefix O(dirs) match' : 'Full worktree materialization'}
                  </div>
                </div>

                <div
                  className="panel-box"
                  style={{
                    minWidth: 0,
                    borderTop: `3px solid ${cmd === 'log-s' && partialBlobNone ? 'var(--danger)' : 'var(--ok)'}`,
                  }}
                >
                  <div className="panel-box-title">Estimated Latency</div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: cmd === 'log-s' && partialBlobNone ? 'var(--danger)' : 'var(--ok)',
                    }}
                  >
                    {latencyLabel}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'jj-simulator' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
                <button
                  type="button"
                  className={`step-pill ${vcsMode === 'jj' ? 'active' : ''}`}
                  onClick={() => {
                    setVcsMode('jj');
                    setJjPhase('clean');
                  }}
                >
                  Mode: jj (Jujutsu)
                </button>
                <button
                  type="button"
                  className={`step-pill ${vcsMode === 'git' ? 'active' : ''}`}
                  onClick={() => {
                    setVcsMode('git');
                    setJjPhase('clean');
                  }}
                >
                  Mode: Git Rebase
                </button>
                <button
                  type="button"
                  className="step-btn primary"
                  onClick={triggerEditAncestor}
                  disabled={jjPhase === 'edited-c1'}
                  style={{ marginLeft: 'auto' }}
                >
                  <Edit3 size={13} /> Edit Ancestor C1 (`auth.ts`)
                </button>
                {vcsMode === 'jj' && (
                  <button
                    type="button"
                    className="step-btn"
                    onClick={triggerUndo}
                    disabled={jjPhase !== 'edited-c1'}
                  >
                    <Undo2 size={13} /> jj undo
                  </button>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Commit Stack State</div>
                  <div className="mono" style={{ fontSize: '0.74rem', display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
                    <div style={{ padding: '0.35rem', borderRadius: 5, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                      C1 · change_id=<strong>kqvz</strong> · commit={jjPhase === 'edited-c1' ? '9f11a2 (amended)' : '3a04c1'}
                    </div>
                    <div
                      style={{
                        padding: '0.35rem',
                        borderRadius: 5,
                        background: jjPhase === 'edited-c1' ? 'var(--warn-soft)' : 'var(--bg-elevated)',
                        border: `1px solid ${jjPhase === 'edited-c1' ? 'var(--warn)' : 'var(--border)'}`,
                      }}
                    >
                      C2 · change_id=<strong>mpxr</strong> ·{' '}
                      {jjPhase === 'edited-c1'
                        ? vcsMode === 'jj'
                          ? 'commit=b822d0 (AUTO-REBASED; first-class CONFLICT object stored in tree!)'
                          : 'REBASE HALTED! Working tree blocked by <<<<<<< markers'
                        : 'commit=7c21e0 (clean)'}
                    </div>
                    <div
                      style={{
                        padding: '0.35rem',
                        borderRadius: 5,
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                      }}
                    >
                      @ (Working Copy) · change_id=<strong>tslw</strong> ·{' '}
                      {jjPhase === 'edited-c1' && vcsMode === 'git'
                        ? 'FROZEN until rebase --continue / --abort'
                        : 'Auto-snapshotted commit (no staging area!)'}
                    </div>
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">
                    {vcsMode === 'jj' ? 'jj op log (Atomic Transaction Log)' : 'Why Git Halts Here'}
                  </div>
                  {vcsMode === 'jj' ? (
                    <div className="mono" style={{ fontSize: '0.72rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      {opLog.map((line, i) => (
                        <div key={i} style={{ color: i === 0 ? 'var(--accent)' : 'var(--text-secondary)' }}>
                          {line}
                        </div>
                      ))}
                      {jjPhase === 'edited-c1' && (
                        <div style={{ color: 'var(--ok)', marginTop: '0.25rem' }}>
                          Because conflicts are first-class tree objects, you can still run `jj new`, switch bookmarks, or inspect `@`—and resolve `mpxr` whenever you want!
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ fontSize: '0.76rem', color: 'var(--danger)', display: 'flex', gap: '0.4rem' }}>
                      <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>
                        Git cannot represent a conflict inside a commit object. Rebase aborts into detached <code>REBASE_HEAD</code> state, writes textual markers into disk files, and cannot undo cleanly once <code>rebase --continue</code> or dirty-tree ops mutate the index.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
