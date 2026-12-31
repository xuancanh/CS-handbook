import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertOctagon,
  CheckCircle2,
  CloudLightning,
  Cpu,
  HardDriveDownload,
  Scissors,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type BuildEngine = 'make_mtime' | 'buck2_cutoff' | 'bazel_reapi_bwob';
type EditScenario = 'comment_edit' | 'api_change' | 'clock_skew';

type NodeStatus =
  | 'cached'
  | 'rebuilt'
  | 'cutoff'
  | 'stale_bug'
  | 'remote_hit'
  | 'bwob_skipped';

interface DagNodeState {
  id: string;
  label: string;
  artifactSizeMb: number;
  status: NodeStatus;
  digestNote: string;
}

function evaluateBuild(
  engine: BuildEngine,
  scenario: EditScenario
): {
  nodes: DagNodeState[];
  bannerTone: 'ok' | 'warn' | 'danger';
  headline: string;
  detail: string;
  wanMb: number;
  rebuiltCount: number;
} {
  if (scenario === 'clock_skew' && engine === 'make_mtime') {
    return {
      nodes: [
        { id: 'h', label: 'types.h (edited)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'mtime=10:00 (git checkout)' },
        { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'stale_bug', digestNote: 'mtime=10:05 > 10:00 → SKIPPED!' },
        { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'stale_bug', digestNote: 'stale archive reused' },
        { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'stale_bug', digestNote: 'ABI mismatch crash!' },
        { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'stale_bug', digestNote: 'corrupt artifact' },
      ],
      bannerTone: 'danger',
      headline: 'Silent Stale-Build Corruption (Make mtime Trap)',
      detail:
        'After `git checkout` or NFS clock skew, `types.h` has mtime 10:00 < `libmath.o` mtime 10:05. Make assumes `libmath.o` is up-to-date and skips recompiling—producing a silent ABI crash at runtime!',
      wanMb: 0,
      rebuiltCount: 0,
    };
  }

  if (scenario === 'comment_edit') {
    if (engine === 'make_mtime') {
      return {
        nodes: [
          { id: 'h', label: 'types.h (comment)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'mtime=10:12 (newer)' },
          { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'rebuilt', digestNote: 'recompiled (same bytes!)' },
          { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'rebuilt', digestNote: 're-archived unnecessarily' },
          { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-linked unnecessarily' },
          { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-packed unnecessarily' },
        ],
        bannerTone: 'warn',
        headline: 'Make Rebuilds All 4 Downstream Targets (Zero Early Cutoff)',
        detail:
          'Even though preprocessing `types.h` strips comments and `libmath.o` emits identical bytes, Make sees `mtime(libmath.o) > mtime(libmath.a)` and cascades rebuilds through the entire DAG.',
        wanMb: 0,
        rebuiltCount: 4,
      };
    }

    if (engine === 'buck2_cutoff') {
      return {
        nodes: [
          { id: 'h', label: 'types.h (comment)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'sha256 changed' },
          { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'rebuilt', digestNote: 'recompiled → sha256=a9f2 (SAME!)' },
          { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'cutoff', digestNote: 'EARLY CUTOFF (input digest unchanged)' },
          { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'cutoff', digestNote: 'EARLY CUTOFF' },
          { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'cutoff', digestNote: 'EARLY CUTOFF' },
        ],
        bannerTone: 'ok',
        headline: 'Early Cutoff Halts Propagation at libmath.o!',
        detail:
          'Buck2/Shake recompiles `libmath.o`, hashes its output (`sha256:a9f2`), sees it matches the previous constructive trace digest, and stops propagation—saving 3 downstream link/archive actions.',
        wanMb: 0,
        rebuiltCount: 1,
      };
    }

    return {
      nodes: [
        { id: 'h', label: 'types.h (comment)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'sha256 changed' },
        { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'remote_hit', digestNote: 'REAPI AC Hit (remote worker)' },
        { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'bwob_skipped', digestNote: 'BwoB: digest kept, 0 MB fetched' },
        { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'bwob_skipped', digestNote: 'BwoB: intermediate skipped' },
        { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'remote_hit', digestNote: 'Top-level output fetched (14 MB)' },
      ],
      bannerTone: 'ok',
      headline: 'Bazel REAPI + BwoB: Early Cutoff + Top-Level-Only Fetch (14 MB vs. 74 MB)',
      detail:
        'Remote CAS Action Cache supplies the unchanged `libmath.o` digest (`a9f2`), triggering early cutoff across the remote graph. With Build-Without-the-Bytes (`--remote_download_toplevel`), CI downloads only `pkg.tar.gz` (14 MB) instead of fetching 60 MB of intermediate `.o`/`.a` blobs.',
      wanMb: 14,
      rebuiltCount: 0,
    };
  }

  // api_change or clock_skew on digest-based engines
  if (engine === 'make_mtime') {
    return {
      nodes: [
        { id: 'h', label: 'types.h (API v2)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'struct layout changed' },
        { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'rebuilt', digestNote: 'recompiled locally' },
        { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'rebuilt', digestNote: 're-archived locally' },
        { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-linked locally' },
        { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-packed locally' },
      ],
      bannerTone: 'warn',
      headline: 'Full Local Rebuild (All 4 Actions Run on Developer Laptop)',
      detail:
        'API change genuinely alters downstream binaries; local Make rebuilds every action sequentially/locally without shared remote cache.',
      wanMb: 0,
      rebuiltCount: 4,
    };
  }

  if (engine === 'buck2_cutoff') {
    return {
      nodes: [
        { id: 'h', label: 'types.h (API v2)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'input digest changed' },
        { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'rebuilt', digestNote: 'digest changed → propagate' },
        { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'rebuilt', digestNote: 're-archived' },
        { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-linked' },
        { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'rebuilt', digestNote: 're-packed' },
      ],
      bannerTone: 'ok',
      headline:
        scenario === 'clock_skew'
          ? 'Clock Skew Defeated! Digest Graph Rebuilds Cleanly'
          : 'True API Change: Constructive Trace Propagates Cleanly',
      detail:
        scenario === 'clock_skew'
          ? 'Because Buck2 keys actions on cryptographic input digests (not mtimes), backward timestamps from `git checkout` or NFS skew never cause stale builds.'
          : 'New `libmath.o` output hash differs from the previous trace, so downstream targets rebuild in exact topological dependency order.',
      wanMb: 0,
      rebuiltCount: 4,
    };
  }

  return {
    nodes: [
      { id: 'h', label: 'types.h (API v2)', artifactSizeMb: 0.02, status: 'rebuilt', digestNote: 'CAS uploaded (0.02 MB)' },
      { id: 'o', label: 'libmath.o', artifactSizeMb: 18, status: 'remote_hit', digestNote: 'Remote Linux sandbox → CAS' },
      { id: 'a', label: 'libmath.a', artifactSizeMb: 42, status: 'bwob_skipped', digestNote: 'Remote CAS only (0 MB WAN)' },
      { id: 'bin', label: 'app_bin', artifactSizeMb: 14, status: 'bwob_skipped', digestNote: 'Remote CAS only (0 MB WAN)' },
      { id: 'pkg', label: 'pkg.tar.gz', artifactSizeMb: 14, status: 'remote_hit', digestNote: 'Fetched top-level (14 MB)' },
    ],
    bannerTone: 'ok',
    headline: 'REAPI Remote Execution + BwoB: Intermediates Stay in Remote CAS',
    detail:
      'All heavy compilation & linking run on remote CAS workers; the laptop receives tiny ActionResult digest pointers (~4 KB) and streams only the requested top-level `pkg.tar.gz` (14 MB instead of 88 MB).',
    wanMb: 14.02,
    rebuiltCount: 0,
  };
}

const STATUS_STYLE: Record<
  NodeStatus,
  { badge: string; border: string; bg: string; fg: string }
> = {
  cached: { badge: 'CACHED', border: 'var(--border-strong)', bg: 'var(--bg-subtle)', fg: 'var(--text-muted)' },
  rebuilt: { badge: 'REBUILT', border: 'var(--warn)', bg: 'var(--warn-soft)', fg: 'var(--warn)' },
  cutoff: { badge: 'EARLY CUTOFF', border: 'var(--ok)', bg: 'var(--ok-soft)', fg: 'var(--ok)' },
  stale_bug: { badge: 'STALE BUG!', border: 'var(--danger)', bg: 'var(--danger-soft)', fg: 'var(--danger)' },
  remote_hit: { badge: 'REAPI / TOP', border: 'var(--accent)', bg: 'var(--accent-soft)', fg: 'var(--accent)' },
  bwob_skipped: { badge: 'BwoB (0 MB)', border: 'var(--teal)', bg: 'var(--teal-soft)', fg: 'var(--teal)' },
};

export function BuildGraphEarlyCutoffLab() {
  const { reducedMotion } = useSlidePlayback();
  const [engine, setEngine] = useState<BuildEngine>('buck2_cutoff');
  const [scenario, setScenario] = useState<EditScenario>('comment_edit');
  const dagRef = useRef<HTMLDivElement>(null);

  const sim = evaluateBuild(engine, scenario);

  useEffect(() => {
    if (reducedMotion || !dagRef.current) return;
    gsap.fromTo(
      dagRef.current,
      { opacity: 0.72, y: 4 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [engine, scenario, reducedMotion]);

  return (
    <CustomLab
      title="Incremental Build DAG, Early Cutoff & REAPI BwoB Simulator"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${engine === 'make_mtime' ? 'active' : ''}`}
            onClick={() => setEngine('make_mtime')}
          >
            <Cpu size={13} /> Make (mtime)
          </button>
          <button
            type="button"
            className={`step-btn ${engine === 'buck2_cutoff' ? 'active' : ''}`}
            onClick={() => setEngine('buck2_cutoff')}
          >
            <Scissors size={13} /> Buck2 (Early Cutoff)
          </button>
          <button
            type="button"
            className={`step-btn ${engine === 'bazel_reapi_bwob' ? 'active' : ''}`}
            onClick={() => setEngine('bazel_reapi_bwob')}
          >
            <CloudLightning size={13} /> Bazel REAPI + BwoB
          </button>
        </div>
      }
    >
      <div className="step-pills">
        {[
          { id: 'comment_edit' as const, label: '1. Comment-Only Edit (types.h)' },
          { id: 'api_change' as const, label: '2. Public Struct ABI Change' },
          { id: 'clock_skew' as const, label: '3. Backward mtime / Clock Skew' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`step-pill ${scenario === item.id ? 'active' : ''}`}
            onClick={() => setScenario(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={`lab-banner ${
          sim.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : sim.bannerTone === 'warn'
            ? 'lab-banner--warn'
            : 'lab-banner--ok'
        }`}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.82rem' }}>
          {sim.bannerTone === 'danger' ? (
            <AlertOctagon size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
          ) : (
            <CheckCircle2
              size={17}
              style={{
                color: sim.bannerTone === 'warn' ? 'var(--warn)' : 'var(--ok)',
                flexShrink: 0,
                marginTop: 2,
              }}
            />
          )}
          <div>
            <strong>{sim.headline}</strong>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{sim.detail}</div>
          </div>
        </div>
      </div>

      <div ref={dagRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '0.55rem' }}>
        {sim.nodes.map((node) => {
          const st = STATUS_STYLE[node.status];
          return (
            <div
              key={node.id}
              className="panel-box"
              style={{
                minWidth: 0,
                padding: '0.65rem 0.7rem',
                borderColor: st.border,
                background: st.bg,
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: st.fg,
                  marginBottom: '0.25rem',
                }}
              >
                {st.badge}
              </div>
              <div className="mono" style={{ fontSize: '0.79rem', fontWeight: 700, color: 'var(--text)' }}>
                {node.label}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {node.digestNote}
              </div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-faint)', marginTop: '0.2rem' }}>
                {node.artifactSizeMb} MB
              </div>
            </div>
          );
        })}
      </div>

      <div className="lab-grid-2">
        <div className="panel-box kv-row" style={{ fontSize: '0.82rem' }}>
          <span>Local Actions Executed</span>
          <strong className="mono">{sim.rebuiltCount} / 4</strong>
        </div>
        <div className="panel-box kv-row" style={{ fontSize: '0.82rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <HardDriveDownload size={14} /> WAN Artifacts Downloaded
          </span>
          <strong className="mono">
            {engine === 'bazel_reapi_bwob' ? `${sim.wanMb} MB (vs. 88 MB w/o BwoB)` : 'Local disk'}
          </strong>
        </div>
      </div>
    </CustomLab>
  );
}
