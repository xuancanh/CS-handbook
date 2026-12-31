import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Cloud, Container, HardDrive, Layers, RotateCcw } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type EnvProfileId = 'bare-host' | 'virtiofs-bind' | 'named-volume' | 'nix-direnv' | 'prewarmed-cde';

interface EnvProfile {
  id: EnvProfileId;
  label: string;
  shortTag: string;
  icon: 'host' | 'container' | 'nix' | 'cloud';
  coldStartMin: number;
  gitStatusMs: number;
  incrBuildTestMs: number;
  lspHoverP95Ms: number;
  driftRisk: 'High (OpenSSL/glibc/PATH drift)' | 'Zero (OCI digest pinned)' | 'Zero (flake.lock pinned)' | 'Zero (OCI + prebuild digest)';
  uidGidNote: string;
  ioPathNote: string;
  ciParityScore: string;
  tone: 'danger' | 'warn' | 'accent' | 'ok' | 'teal';
}

const ENV_PROFILES: EnvProfile[] = [
  {
    id: 'bare-host',
    label: 'Bare Laptop (Homebrew / pyenv)',
    shortTag: 'Drift Prone',
    icon: 'host',
    coldStartMin: 95,
    gitStatusMs: 38,
    incrBuildTestMs: 1450,
    lspHoverP95Ms: 65,
    driftRisk: 'High (OpenSSL/glibc/PATH drift)',
    uidGidNote: 'Native host UID 501/1000 (no bind-mount friction), but global /usr/local & brew upgrades silently break builds.',
    ioPathNote: 'Direct APFS / ext4 syscalls (0 VM boundary overhead).',
    ciParityScore: '42% — Linux CI uses glibc/Debian while laptop runs macOS arm64 + mismatched OpenSSL 3.x.',
    tone: 'danger',
  },
  {
    id: 'virtiofs-bind',
    label: 'macOS Docker Bind-Mount (VirtioFS)',
    shortTag: 'Syscall Tax',
    icon: 'container',
    coldStartMin: 14,
    gitStatusMs: 540,
    incrBuildTestMs: 7800,
    lspHoverP95Ms: 380,
    driftRisk: 'Zero (OCI digest pinned)',
    uidGidNote: 'Linux hosts hit root UID 0 artifact ownership on bind mounts unless updateRemoteUserUID / userns is configured.',
    ioPathNote: 'Every stat()/open() across 120k node_modules/target files crosses host <-> Linux VM VirtioFS boundary (~5-12x slower).',
    ciParityScore: '97% — Exact Linux userland/glibc match with CI container, but inner loop blows 2-5s latency budget.',
    tone: 'warn',
  },
  {
    id: 'named-volume',
    label: 'Devcontainer + Named Volume / Overlay',
    shortTag: 'Balanced Local',
    icon: 'container',
    coldStartMin: 11,
    gitStatusMs: 110,
    incrBuildTestMs: 2100,
    lspHoverP95Ms: 95,
    driftRisk: 'Zero (OCI digest pinned)',
    uidGidNote: 'remoteUser "vscode" (UID 1000) + named volume chown avoids root-owned target/ artifacts.',
    ioPathNote: 'Source edits cross VirtioFS, while heavy target/ & node_modules stay inside VM-native ext4/overlayfs volume!',
    ciParityScore: '98% — Reuses exact devcontainer.json + Dockerfile digest in GitHub Actions / GitLab CI.',
    tone: 'accent',
  },
  {
    id: 'nix-direnv',
    label: 'Nix Flakes (flake.lock) + nix-direnv',
    shortTag: 'Hermetic Host',
    icon: 'nix',
    coldStartMin: 6,
    gitStatusMs: 36,
    incrBuildTestMs: 1380,
    lspHoverP95Ms: 58,
    driftRisk: 'Zero (flake.lock pinned)',
    uidGidNote: 'Runs as native host user (UID 501/1000) with zero container UID remapping; /nix/store is read-only & content-addressed.',
    ioPathNote: 'Native kernel filesystem (0 VM tax); nix-direnv caches GC-rooted devShell env vars in <40 ms on cd.',
    ciParityScore: '99% (Linux/Darwin inputs pinned in flake.lock; binary substituter cache shared with CI).',
    tone: 'ok',
  },
  {
    id: 'prewarmed-cde',
    label: 'Pre-warmed Cloud CDE (CoW + Index)',
    shortTag: 'O(1) Ready',
    icon: 'cloud',
    coldStartMin: 0.4,
    gitStatusMs: 42,
    incrBuildTestMs: 920,
    lspHoverP95Ms: 85,
    driftRisk: 'Zero (OCI + prebuild digest)',
    uidGidNote: 'Runs natively on Linux kernel with CoW ZFS/overlayfs clone from continuous main prebuild snapshot.',
    ioPathNote: 'Native Linux NVMe + page cache warm; client only pays network RTT (~25-45 ms) for LSP/keystrokes.',
    ciParityScore: '100% — Same Linux kernel arch, OCI image, and remote Bazel/sccache cluster as CI.',
    tone: 'teal',
  },
];

export function DevEnvInnerLoopParityLab() {
  const { reducedMotion } = useSlidePlayback();
  const [selectedId, setSelectedId] = useState<EnvProfileId>('virtiofs-bind');
  const [repoFileCountK, setRepoFileCountK] = useState<number>(120);
  const [networkRttMs, setNetworkRttMs] = useState<number>(30);
  const [cowDirtyMb, setCowDirtyMb] = useState<number>(64);
  const rootRef = useRef<HTMLDivElement>(null);

  const profile = ENV_PROFILES.find((p) => p.id === selectedId) ?? ENV_PROFILES[0];
  const scaleFactor = repoFileCountK / 120;
  const effectiveGitMs = Math.round(profile.gitStatusMs * scaleFactor);
  const effectiveBuildMs = Math.round(
    profile.incrBuildTestMs * (0.4 + 0.6 * scaleFactor) + (profile.id === 'prewarmed-cde' ? networkRttMs : 0)
  );
  const effectiveLspP95 = Math.round(
    profile.lspHoverP95Ms * (0.6 + 0.4 * scaleFactor) + (profile.id === 'prewarmed-cde' ? networkRttMs : 0)
  );

  // CoW snapshot clone vs full git clone + build copy
  const cowCloneMs = profile.id === 'prewarmed-cde' ? 18 : profile.id === 'nix-direnv' ? 45 : 220;
  const overlayCopyUpPenaltyMs = Math.round(cowDirtyMb * 1.4);
  const withinBudget = effectiveBuildMs <= 2500 && effectiveLspP95 <= 150;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-env-card]',
        { opacity: 0.78, y: 4 },
        { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [selectedId, repoFileCountK, networkRttMs, cowDirtyMb, reducedMotion]);

  const toneColor = `var(--${profile.tone})`;
  const toneSoft = `var(--${profile.tone}-soft)`;

  return (
    <CustomLab
      title="Interactive Lab: Dev Environment Inner-Loop Latency, VirtioFS Tax & Local-CI Parity"
      badge="Ch 8 Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => {
            setSelectedId('virtiofs-bind');
            setRepoFileCountK(120);
            setNetworkRttMs(30);
            setCowDirtyMb(64);
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {ENV_PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`step-pill ${p.id === selectedId ? 'active' : ''}`}
              onClick={() => setSelectedId(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0.6rem',
            padding: '0.6rem 0.75rem',
            borderRadius: 8,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            fontSize: '0.77rem',
          }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span>
              Workspace Files (<code>stat()</code> scan): <strong className="mono">{repoFileCountK}k files</strong>
            </span>
            <input
              type="range"
              min={20}
              max={300}
              step={20}
              value={repoFileCountK}
              onChange={(e) => setRepoFileCountK(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span>
              Remote CDE Network RTT: <strong className="mono">{networkRttMs} ms</strong>
            </span>
            <input
              type="range"
              min={10}
              max={140}
              step={5}
              value={networkRttMs}
              onChange={(e) => setNetworkRttMs(Number(e.target.value))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span>
              First-Write Copy-Up File Size: <strong className="mono">{cowDirtyMb} MB</strong>
            </span>
            <input
              type="range"
              min={4}
              max={256}
              step={12}
              value={cowDirtyMb}
              onChange={(e) => setCowDirtyMb(Number(e.target.value))}
            />
          </label>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.75rem',
          }}
        >
          <div className="panel-box" style={{ minWidth: 0, borderTop: `3px solid ${toneColor}` }} data-env-card="">
            <div className="panel-box-title" style={{ textTransform: 'none', color: toneColor }}>
              {profile.icon === 'cloud' ? (
                <Cloud size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
              ) : profile.icon === 'nix' ? (
                <Layers size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
              ) : profile.icon === 'container' ? (
                <Container size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
              ) : (
                <HardDrive size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
              )}
              {profile.label} ({profile.shortTag})
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', marginBottom: '0.55rem' }}>
              <div style={{ padding: '0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.76rem' }}>
                <div style={{ color: 'var(--text-muted)' }}>Onboarding Cold Start</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {profile.coldStartMin < 1 ? `${Math.round(profile.coldStartMin * 60)} sec` : `${profile.coldStartMin} min`}
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.76rem' }}>
                <div style={{ color: 'var(--text-muted)' }}>git status ({repoFileCountK}k files)</div>
                <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                  {effectiveGitMs} ms
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.76rem' }}>
                <div style={{ color: 'var(--text-muted)' }}>p95 Edit → Compile → Test</div>
                <div
                  className="mono"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: effectiveBuildMs > 2500 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {(effectiveBuildMs / 1000).toFixed(2)} s
                </div>
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 6, background: 'var(--bg-subtle)', fontSize: '0.76rem' }}>
                <div style={{ color: 'var(--text-muted)' }}>p95 LSP Hover / Diag</div>
                <div
                  className="mono"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: effectiveLspP95 > 150 ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {effectiveLspP95} ms
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '0.5rem 0.65rem',
                borderRadius: 6,
                background: withinBudget ? 'var(--ok-soft)' : 'var(--danger-soft)',
                border: `1px solid ${withinBudget ? 'var(--ok-border)' : 'var(--danger-border)'}`,
                fontSize: '0.77rem',
              }}
            >
              <strong>Inner-Loop Budget Check (LSP &le; 150ms, Test &le; 2.5s):</strong>{' '}
              {withinBudget
                ? 'PASS — Engineers stay in cognitive flow state.'
                : 'VIOLATION — Context-switch fatigue kicks in while waiting on I/O or RTT.'}
            </div>
          </div>

          <div className="panel-box" style={{ minWidth: 0, background: toneSoft }} data-env-card="">
            <div className="panel-box-title" style={{ textTransform: 'none' }}>
              Systems Mechanics: UID/GID, Filesystem CoW &amp; CI Parity
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.77rem' }}>
              <div>
                <strong>Toolchain Drift Risk:</strong> <span className="mono">{profile.driftRisk}</span>
              </div>
              <div>
                <strong>Filesystem / Syscall Path:</strong> {profile.ioPathNote}
              </div>
              <div>
                <strong>UID / GID &amp; Permissions:</strong> {profile.uidGidNote}
              </div>
              <div>
                <strong>Local ↔ CI Parity:</strong> {profile.ciParityScore}
              </div>
              <div style={{ padding: '0.45rem', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
                <strong>CoW Snapshot Dynamics:</strong> Ephemeral workspace fork takes{' '}
                <span className="mono">{cowCloneMs} ms</span> (O(1) metadata pointer). Note: on <code>overlayfs</code>, the
                first write to a {cowDirtyMb} MB lower-layer file (e.g., Git pack or SQLite index) triggers a synchronous{' '}
                <span className="mono">+{overlayCopyUpPenaltyMs} ms</span> full-file copy-up into upperdir, whereas ZFS/Btrfs
                block-level CoW copies only the modified 4 KiB/128 KiB extents!
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
