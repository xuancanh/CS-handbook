import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Cloud,
  CloudOff,
  Database,
  GitMerge,
  RefreshCw,
  RotateCcw,
  Smartphone,
  Tablet,
  TriangleAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type Strategy = 'lww' | 'vc' | 'crdt';

interface OutboxOp {
  opId: string;
  device: 'A' | 'B';
  kind: 'set_title' | 'add_tag' | 'remove_tag';
  value: string;
  wallMs: number;
  vclock: { A: number; B: number };
  dot?: string;
}

interface DocState {
  title: string;
  titleWallMs: number;
  titleClock: { A: number; B: number };
  titleWriter: 'init' | 'A' | 'B';
  /** Active OR-Set entries: tag -> Set of unique add dots */
  tagDots: Record<string, string[]>;
  /** LWW-style plain tag list for LWW mode */
  plainTags: string[];
  rev: number;
}

interface DeviceState {
  online: boolean;
  doc: DocState;
  clock: { A: number; B: number };
  walFrames: number;
  outbox: OutboxOp[];
  lastCursor: number;
  clockSkewMs: number;
}

function cloneDoc(d: DocState): DocState {
  const tagDots: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(d.tagDots)) {
    tagDots[k] = [...v];
  }
  return {
    title: d.title,
    titleWallMs: d.titleWallMs,
    titleClock: { ...d.titleClock },
    titleWriter: d.titleWriter,
    tagDots,
    plainTags: [...d.plainTags],
    rev: d.rev,
  };
}

function mergeClock(a: { A: number; B: number }, b: { A: number; B: number }) {
  return { A: Math.max(a.A, b.A), B: Math.max(a.B, b.B) };
}

function happensBefore(a: { A: number; B: number }, b: { A: number; B: number }): boolean {
  return a.A <= b.A && a.B <= b.B && (a.A < b.A || a.B < b.B);
}

function isConcurrent(a: { A: number; B: number }, b: { A: number; B: number }): boolean {
  return !happensBefore(a, b) && !happensBefore(b, a) && (a.A !== b.A || a.B !== b.B);
}

function activeTags(doc: DocState, strategy: Strategy): string[] {
  if (strategy === 'lww') return doc.plainTags;
  return Object.entries(doc.tagDots)
    .filter(([, dots]) => dots.length > 0)
    .map(([tag]) => tag)
    .sort();
}

function initialDoc(): DocState {
  return {
    title: 'Launch Checklist',
    titleWallMs: 1000,
    titleClock: { A: 0, B: 0 },
    titleWriter: 'init',
    tagDots: { release: ['init-0'] },
    plainTags: ['release'],
    rev: 1,
  };
}

function initialState() {
  return {
    devA: {
      online: false,
      doc: initialDoc(),
      clock: { A: 0, B: 0 },
      walFrames: 2,
      outbox: [],
      lastCursor: 1,
      clockSkewMs: 0,
    } as DeviceState,
    devB: {
      online: false,
      doc: initialDoc(),
      clock: { A: 0, B: 0 },
      walFrames: 2,
      outbox: [],
      lastCursor: 1,
      clockSkewMs: 900_000, // +15 min skew on B by default to illustrate LWW bug
    } as DeviceState,
    server: {
      doc: initialDoc(),
      seenOpIds: [] as string[],
      log: [] as string[],
    },
    tick: 1200,
    conflicts: 0,
    lostUpdates: 0,
    banner: 'Both devices start offline at rev 1. Edit the same note on A and B, then sync to compare LWW vs. Vector Clock vs. OR-Set CRDT.',
    bannerTone: 'default' as 'default' | 'ok' | 'warn' | 'danger',
  };
}

function applyOpToDoc(doc: DocState, op: OutboxOp, strategy: Strategy): {
  next: DocState;
  conflict?: boolean;
  lostUpdate?: boolean;
  note: string;
} {
  const next = cloneDoc(doc);
  let conflict = false;
  let lostUpdate = false;
  let note = `${op.device}: ${op.kind}(${op.value})`;

  if (op.kind === 'set_title') {
    const incomingConcurrent = isConcurrent(op.vclock, doc.titleClock);
    const incomingNewerClock = happensBefore(doc.titleClock, op.vclock);

    if (strategy === 'lww') {
      if (op.wallMs >= doc.titleWallMs) {
        if (incomingConcurrent) {
          lostUpdate = true;
          note = `LWW overwrote "${doc.title}" with "${op.value}" solely by wall clock (lost update!)`;
        }
        next.title = op.value;
        next.titleWallMs = op.wallMs;
        next.titleClock = mergeClock(doc.titleClock, op.vclock);
        next.titleWriter = op.device;
      } else {
        lostUpdate = incomingConcurrent;
        note = `LWW dropped "${op.value}" because ${op.wallMs} < ${doc.titleWallMs} (clock skew!)`;
      }
    } else if (strategy === 'vc') {
      if (incomingNewerClock || doc.titleWriter === 'init') {
        next.title = op.value;
        next.titleWallMs = op.wallMs;
        next.titleClock = mergeClock(doc.titleClock, op.vclock);
        next.titleWriter = op.device;
        note = `Vector clock proved causal dominance — updated title to "${op.value}"`;
      } else if (incomingConcurrent) {
        conflict = true;
        next.title = `${doc.title} / ${op.value}`;
        next.titleClock = mergeClock(doc.titleClock, op.vclock);
        next.titleWallMs = Math.max(doc.titleWallMs, op.wallMs);
        next.titleWriter = op.device;
        note = `Concurrent title edit detected [${op.vclock.A},${op.vclock.B}] ∥ [${doc.titleClock.A},${doc.titleClock.B}] — preserved both for merge`;
      }
    } else {
      // CRDT mode keeps deterministic tie-break on title (HLC/device) and merges tags via OR-Set
      if (incomingConcurrent) {
        conflict = true;
        const winner =
          op.wallMs > doc.titleWallMs || (op.wallMs === doc.titleWallMs && op.device > doc.titleWriter)
            ? op.value
            : doc.title;
        next.title = winner;
        note = `Title tie-break picked "${winner}"; tags will still converge losslessly via OR-Set`;
      } else if (incomingNewerClock || doc.titleWriter === 'init') {
        next.title = op.value;
      }
      next.titleClock = mergeClock(doc.titleClock, op.vclock);
      next.titleWallMs = Math.max(doc.titleWallMs, op.wallMs);
      next.titleWriter = op.device;
    }
  } else if (op.kind === 'add_tag') {
    if (strategy === 'lww') {
      if (!next.plainTags.includes(op.value)) {
        next.plainTags.push(op.value);
      }
      next.plainTags.sort();
      note = `Plain array appended tag "#${op.value}"`;
    } else {
      const dot = op.dot ?? `${op.device}-${op.vclock[op.device]}`;
      const existing = next.tagDots[op.value] ?? [];
      if (!existing.includes(dot)) {
        next.tagDots[op.value] = [...existing, dot];
      }
      note = `OR-Set added ("#${op.value}", dot=${dot})`;
    }
  } else if (op.kind === 'remove_tag') {
    if (strategy === 'lww') {
      next.plainTags = next.plainTags.filter((t) => t !== op.value);
      note = `Plain array deleted "#${op.value}" (no dot tracking — concurrent add may be clobbered)`;
    } else {
      // Remove only dots observed before this op (for demo, dots from the writer's prior observed state)
      const existing = next.tagDots[op.value] ?? [];
      const kept = existing.filter((d) => d.startsWith(`${op.device}-`) || d.startsWith('init-'));
      // Remove observed dots (writer removes init and its own dots, leaving unseen concurrent dots)
      const surviving = existing.filter((d) => !kept.includes(d));
      next.tagDots[op.value] = surviving;
      if (surviving.length > 0) {
        conflict = true;
        note = `OR-Set add-wins! Concurrent add dot [${surviving.join(', ')}] survived remove of "#${op.value}"`;
      } else {
        note = `OR-Set tombstoned all observed dots for "#${op.value}"`;
      }
    }
  }

  return { next, conflict, lostUpdate, note };
}

export function OfflineOutboxCrdtSyncLab() {
  const { reducedMotion } = useSlidePlayback();
  const [strategy, setStrategy] = useState<Strategy>('lww');
  const [sim, setSim] = useState(initialState);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !pulseRef.current) return;
    gsap.fromTo(
      pulseRef.current,
      { opacity: 0.65, y: -3 },
      { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }
    );
  }, [sim.banner, reducedMotion]);

  const enqueue = (device: 'A' | 'B', kind: OutboxOp['kind'], value: string) => {
    setSim((prev) => {
      const targetKey = device === 'A' ? 'devA' : 'devB';
      const dev = prev[targetKey];
      const nextTick = prev.tick + 100;
      const nextClock = { ...dev.clock, [device]: dev.clock[device] + 1 };
      const op: OutboxOp = {
        opId: `${device}-${nextClock[device]}-${kind}`,
        device,
        kind,
        value,
        wallMs: nextTick + dev.clockSkewMs,
        vclock: nextClock,
        dot: `${device}-${nextClock[device]}`,
      };
      const applied = applyOpToDoc(dev.doc, op, strategy);
      const nextDev: DeviceState = {
        ...dev,
        doc: applied.next,
        clock: nextClock,
        walFrames: dev.walFrames + 1,
        outbox: [...dev.outbox, op],
      };
      return {
        ...prev,
        [targetKey]: nextDev,
        tick: nextTick,
        banner: `Optimistic local write on Device ${device} committed to SQLite WAL (frame #${nextDev.walFrames}). Outbox pending: ${nextDev.outbox.length}.`,
        bannerTone: 'default',
      };
    });
  };

  const syncDevice = (device: 'A' | 'B') => {
    setSim((prev) => {
      const targetKey = device === 'A' ? 'devA' : 'devB';
      const dev = prev[targetKey];
      if (!dev.online) {
        return {
          ...prev,
          banner: `Device ${device} is offline — toggle Online before draining outbox (${dev.outbox.length} queued).`,
          bannerTone: 'warn',
        };
      }
      let srvDoc = cloneDoc(prev.server.doc);
      const seen = new Set(prev.server.seenOpIds);
      const notes: string[] = [];
      let newConflicts = 0;
      let newLost = 0;
      let deduped = 0;

      for (const op of dev.outbox) {
        if (seen.has(op.opId)) {
          deduped += 1;
          notes.push(`Skipped duplicate ${op.opId} (idempotency hit)`);
          continue;
        }
        seen.add(op.opId);
        const res = applyOpToDoc(srvDoc, op, strategy);
        srvDoc = res.next;
        srvDoc.rev += 1;
        if (res.conflict) newConflicts += 1;
        if (res.lostUpdate) newLost += 1;
        notes.push(res.note);
      }

      const nextDev: DeviceState = {
        ...dev,
        doc: cloneDoc(srvDoc),
        clock: mergeClock(dev.clock, srvDoc.titleClock),
        outbox: [],
        lastCursor: srvDoc.rev,
        walFrames: dev.walFrames + 1,
      };

      const logTail = [...prev.server.log, ...notes].slice(-5);
      const tone: 'ok' | 'warn' | 'danger' =
        newLost > 0 ? 'danger' : newConflicts > 0 ? 'warn' : 'ok';

      return {
        ...prev,
        [targetKey]: nextDev,
        server: {
          doc: srvDoc,
          seenOpIds: Array.from(seen),
          log: logTail,
        },
        conflicts: prev.conflicts + newConflicts,
        lostUpdates: prev.lostUpdates + newLost,
        banner:
          dev.outbox.length === 0
            ? `Device ${device} pulled delta cursor rev ${srvDoc.rev} — state now matches server.`
            : `Synced ${dev.outbox.length} op(s) from Device ${device}${deduped ? ` (${deduped} deduped)` : ''} → server rev ${srvDoc.rev}. ${notes[notes.length - 1] ?? ''}`,
        bannerTone: tone,
      };
    });
  };

  const simulateCrashRetry = (device: 'A' | 'B') => {
    setSim((prev) => {
      const targetKey = device === 'A' ? 'devA' : 'devB';
      const dev = prev[targetKey];
      const lastSrvOp = prev.server.seenOpIds.find((id) => id.startsWith(`${device}-`));
      if (!lastSrvOp) {
        return {
          ...prev,
          banner: `Crash retry test: sync at least one edit from Device ${device} first so the server records an idempotency key.`,
          bannerTone: 'warn',
        };
      }
      const dupOp: OutboxOp = {
        opId: lastSrvOp,
        device,
        kind: 'add_tag',
        value: 'urgent',
        wallMs: prev.tick,
        vclock: dev.clock,
      };
      return {
        ...prev,
        [targetKey]: {
          ...dev,
          outbox: [dupOp, ...dev.outbox],
          walFrames: dev.walFrames,
        },
        banner: `Simulated mid-sync crash! Device ${device} restarted from SQLite WAL and re-queued ${lastSrvOp}. Sync now to see server idempotency dedup it.`,
        bannerTone: 'warn',
      };
    });
  };

  const toggleOnline = (device: 'A' | 'B') => {
    setSim((prev) => {
      const targetKey = device === 'A' ? 'devA' : 'devB';
      return {
        ...prev,
        [targetKey]: { ...prev[targetKey], online: !prev[targetKey].online },
      };
    });
  };

  const toggleSkew = () => {
    setSim((prev) => ({
      ...prev,
      devB: { ...prev.devB, clockSkewMs: prev.devB.clockSkewMs === 0 ? 900_000 : 0 },
    }));
  };

  const reset = (nextStrategy?: Strategy) => {
    if (nextStrategy) setStrategy(nextStrategy);
    setSim(initialState());
  };

  const renderDeviceCard = (label: string, key: 'A' | 'B', dev: DeviceState) => {
    const tags = activeTags(dev.doc, strategy);
    const Icon = key === 'A' ? Smartphone : Tablet;
    return (
      <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem' }}>
            <Icon size={15} style={{ color: key === 'A' ? 'var(--accent)' : 'var(--purple)' }} />
            <span>{label}</span>
          </div>
          <button
            type="button"
            className={`step-btn ${dev.online ? 'active' : ''}`}
            style={{
              fontSize: '0.74rem',
              padding: '0.2rem 0.45rem',
              color: dev.online ? 'var(--ok)' : 'var(--warn)',
              borderColor: dev.online ? 'var(--ok-border)' : 'var(--warn-border)',
              background: dev.online ? 'var(--ok-soft)' : 'var(--warn-soft)',
            }}
            onClick={() => toggleOnline(key)}
          >
            {dev.online ? <Cloud size={12} /> : <CloudOff size={12} />}
            {dev.online ? 'Online' : 'Offline'}
          </button>
        </div>

        <div style={{ fontSize: '0.78rem', padding: '0.45rem 0.55rem', borderRadius: 'var(--radius-xs)', background: 'var(--bg-subtle)', border: '1px solid var(--border)' }}>
          <div><strong>title:</strong> <span className="mono">{dev.doc.title}</span></div>
          <div><strong>tags:</strong> <span className="mono">[{tags.join(', ')}]</span></div>
          <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            clock <span className="mono">[{dev.clock.A},{dev.clock.B}]</span> · cursor <span className="mono">rev {dev.lastCursor}</span> · WAL <span className="mono">{dev.walFrames}f</span>
          </div>
          {key === 'B' && (
            <div style={{ color: dev.clockSkewMs > 0 ? 'var(--danger)' : 'var(--ok)', marginTop: '0.15rem', fontSize: '0.73rem' }}>
              Wall clock skew: {dev.clockSkewMs > 0 ? '+15m (fast)' : '0s (synced)'}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
          <button
            type="button"
            className="step-btn"
            style={{ fontSize: '0.72rem', padding: '0.22rem 0.45rem' }}
            onClick={() => enqueue(key, 'set_title', key === 'A' ? 'Q4 Launch Plan' : 'Mobile Beta Plan')}
          >
            Edit title
          </button>
          <button
            type="button"
            className="step-btn"
            style={{ fontSize: '0.72rem', padding: '0.22rem 0.45rem' }}
            onClick={() => enqueue(key, 'add_tag', key === 'A' ? 'urgent' : 'ios')}
          >
            + #{key === 'A' ? 'urgent' : 'ios'}
          </button>
          <button
            type="button"
            className="step-btn"
            style={{ fontSize: '0.72rem', padding: '0.22rem 0.45rem' }}
            onClick={() => enqueue(key, 'remove_tag', 'release')}
          >
            − #release
          </button>
        </div>

        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
          <strong>Outbox ({dev.outbox.length}):</strong>{' '}
          {dev.outbox.length === 0 ? (
            <span>clean</span>
          ) : (
            <span className="mono">{dev.outbox.map((o) => o.opId).join(', ')}</span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', marginTop: 'auto' }}>
          <button
            type="button"
            className="step-btn primary"
            style={{ flex: 1, justifyContent: 'center', fontSize: '0.75rem' }}
            onClick={() => syncDevice(key)}
          >
            <RefreshCw size={12} /> Sync {key}
          </button>
          <button
            type="button"
            className="step-btn"
            style={{ fontSize: '0.73rem' }}
            onClick={() => simulateCrashRetry(key)}
            title="Re-queue an already-acked opId to test idempotent retry"
          >
            Crash Retry
          </button>
        </div>
      </div>
    );
  };

  const srvTags = activeTags(sim.server.doc, strategy);

  return (
    <CustomLab
      title="Local-First Outbox, Delta Sync & Conflict Resolution Lab"
      badge="Interactive Simulator"
      actions={
        <>
          <button
            type="button"
            className={`step-btn ${sim.devB.clockSkewMs > 0 ? 'active' : ''}`}
            onClick={toggleSkew}
          >
            B Skew: {sim.devB.clockSkewMs > 0 ? '+15m' : '0s'}
          </button>
          <button type="button" className="step-btn" onClick={() => reset()}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="step-pills" style={{ margin: 0 }}>
          {(
            [
              ['lww', 'LWW (Wall Clock)'],
              ['vc', 'Vector Clock + Field Merge'],
              ['crdt', 'CRDT OR-Set (Add-Wins)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`step-pill ${strategy === id ? 'active' : ''}`}
              onClick={() => reset(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', fontSize: '0.78rem' }} className="mono">
          <span style={{ color: 'var(--warn)' }}>Conflicts: {sim.conflicts}</span>
          <span style={{ color: sim.lostUpdates > 0 ? 'var(--danger)' : 'var(--ok)' }}>
            Lost updates: {sim.lostUpdates}
          </span>
        </div>
      </div>

      <div
        ref={pulseRef}
        className={`lab-banner ${
          sim.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : sim.bannerTone === 'warn'
            ? 'lab-banner--warn'
            : sim.bannerTone === 'ok'
            ? 'lab-banner--ok'
            : ''
        }`}
        style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}
      >
        {sim.bannerTone === 'danger' ? <TriangleAlert size={15} /> : <GitMerge size={15} />}
        <span>{sim.banner}</span>
      </div>

      <div className="lab-grid-3">
        {renderDeviceCard('Device A (Phone)', 'A', sim.devA)}

        <div className="panel-box" style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem', background: 'var(--bg-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem' }}>
              <Database size={15} style={{ color: 'var(--ok)' }} />
              <span>Cloud Sync Server</span>
            </div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              rev {sim.server.doc.rev}
            </span>
          </div>

          <div style={{ fontSize: '0.78rem', padding: '0.45rem 0.55rem', borderRadius: 'var(--radius-xs)', background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}>
            <div><strong>title:</strong> <span className="mono">{sim.server.doc.title}</span></div>
            <div><strong>tags:</strong> <span className="mono">[{srvTags.join(', ')}]</span></div>
            <div style={{ color: 'var(--text-muted)', marginTop: '0.15rem' }}>
              titleClock <span className="mono">[{sim.server.doc.titleClock.A},{sim.server.doc.titleClock.B}]</span> · idempKeys <span className="mono">{sim.server.seenOpIds.length}</span>
            </div>
          </div>

          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <strong>Merge Event Log:</strong>
            {sim.server.log.length === 0 ? (
              <span>No sync requests received yet.</span>
            ) : (
              sim.server.log.map((entry, idx) => (
                <div key={`${entry}-${idx}`} className="mono" style={{ fontSize: '0.7rem', lineHeight: 1.35 }}>
                  • {entry}
                </div>
              ))
            )}
          </div>
        </div>

        {renderDeviceCard('Device B (Tablet)', 'B', sim.devB)}
      </div>
    </CustomLab>
  );
}
