import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowDownUp,
  ChevronRight,
  Cpu,
  Database,
  Flame,
  Play,
  RotateCcw,
  Square,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type MesiState = 'M' | 'E' | 'S' | 'I';
type CoreId = 0 | 1 | 2;
type WordSlot = 'arr0' | 'arr1';

interface CacheLineCopy {
  state: MesiState;
  arr0: number;
  arr1: number;
}

interface BusEvent {
  id: number;
  actor: string;
  op: string;
  busTx: 'NONE (Silent Hit)' | 'NONE (Silent E→M)' | 'BusRd' | 'BusUpgr' | 'BusRdX (RFO)';
  extraTx?: 'Flush + DRAM Writeback' | 'Cache-to-Cache + Writeback' | 'DRAM Fill' | 'Invalidate Sharers';
  transitions: string[];
  detail: string;
  isHotTraffic: boolean;
}

interface SimState {
  cores: [CacheLineCopy, CacheLineCopy, CacheLineCopy];
  dram: { arr0: number; arr1: number; stale: boolean };
  stats: {
    busTx: number;
    rfoInvalidations: number;
    flushes: number;
    silentHits: number;
  };
  lastEvent: BusEvent | null;
  history: BusEvent[];
  nextVal: number;
}

const STATE_META: Record<
  MesiState,
  { name: string; color: string; bg: string; border: string; desc: string }
> = {
  M: {
    name: 'Modified',
    color: 'var(--danger)',
    bg: 'var(--danger-soft)',
    border: 'var(--danger-border)',
    desc: 'Dirty & exclusive — DRAM is stale',
  },
  E: {
    name: 'Exclusive',
    color: 'var(--ok)',
    bg: 'var(--ok-soft)',
    border: 'var(--ok-border)',
    desc: 'Clean & only copy — silent E→M allowed',
  },
  S: {
    name: 'Shared',
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
    border: 'var(--accent-border)',
    desc: 'Clean, possibly replicated in ≥1 peer',
  },
  I: {
    name: 'Invalid',
    color: 'var(--text-faint)',
    bg: 'var(--bg-subtle)',
    border: 'var(--border)',
    desc: 'Not present (or invalidated by snoop)',
  },
};

function makeInitialState(): SimState {
  return {
    cores: [
      { state: 'I', arr0: 0, arr1: 0 },
      { state: 'I', arr0: 0, arr1: 0 },
      { state: 'I', arr0: 0, arr1: 0 },
    ],
    dram: { arr0: 0, arr1: 0, stale: false },
    stats: {
      busTx: 0,
      rfoInvalidations: 0,
      flushes: 0,
      silentHits: 0,
    },
    lastEvent: null,
    history: [],
    nextVal: 1,
  };
}

function applyMesiAction(
  prev: SimState,
  coreId: CoreId,
  action: 'read' | 'write',
  slot: WordSlot = coreId === 1 ? 'arr1' : 'arr0'
): SimState {
  const cores: [CacheLineCopy, CacheLineCopy, CacheLineCopy] = [
    { ...prev.cores[0] },
    { ...prev.cores[1] },
    { ...prev.cores[2] },
  ];
  const dram = { ...prev.dram };
  const stats = { ...prev.stats };
  const transitions: string[] = [];
  const actor = `Core ${coreId}`;
  const slotLabel = slot === 'arr0' ? 'arr[0]' : 'arr[1]';

  const me = cores[coreId];
  const peers = ([0, 1, 2] as CoreId[]).filter((id) => id !== coreId);
  const eventId = prev.history.length + 1;

  if (action === 'read') {
    if (me.state !== 'I') {
      stats.silentHits += 1;
      const ev: BusEvent = {
        id: eventId,
        actor,
        op: `PrRd(${slotLabel})`,
        busTx: 'NONE (Silent Hit)',
        transitions: [`C${coreId}: ${me.state} → ${me.state} (L1 hit)`],
        detail: `${actor} hits in private L1 (${me.state}) and reads ${slotLabel}=${me[slot]} in ~4 cycles with zero coherent-bus traffic.`,
        isHotTraffic: false,
      };
      return {
        ...prev,
        cores,
        dram,
        stats,
        lastEvent: ev,
        history: [ev, ...prev.history].slice(0, 8),
      };
    }

    // Core is Invalid -> broadcast BusRd
    stats.busTx += 1;
    const ownerM = peers.find((id) => cores[id].state === 'M');
    const sharedPeers = peers.filter((id) => cores[id].state === 'E' || cores[id].state === 'S');

    if (ownerM !== undefined) {
      // Dirty owner must intervene: Flush + Writeback to DRAM, M -> S
      const dirty = cores[ownerM];
      dram.arr0 = dirty.arr0;
      dram.arr1 = dirty.arr1;
      dram.stale = false;
      dirty.state = 'S';
      me.arr0 = dirty.arr0;
      me.arr1 = dirty.arr1;
      me.state = 'S';
      stats.flushes += 1;
      transitions.push(`C${ownerM}: M → S (Flush)`, `C${coreId}: I → S`);

      const ev: BusEvent = {
        id: eventId,
        actor,
        op: `PrRd(${slotLabel})`,
        busTx: 'BusRd',
        extraTx: 'Flush + DRAM Writeback',
        transitions,
        detail: `${actor} misses (I) and broadcasts BusRd. Core ${ownerM} snoops BusRd in M, flushes dirty line {${dirty.arr0}, ${dirty.arr1}} to DRAM & ${actor}, and downgrades M → S.`,
        isHotTraffic: true,
      };
      return {
        ...prev,
        cores,
        dram,
        stats,
        lastEvent: ev,
        history: [ev, ...prev.history].slice(0, 8),
      };
    }

    if (sharedPeers.length > 0) {
      for (const pid of sharedPeers) {
        if (cores[pid].state === 'E') {
          cores[pid].state = 'S';
          transitions.push(`C${pid}: E → S`);
        }
      }
      me.arr0 = dram.arr0;
      me.arr1 = dram.arr1;
      me.state = 'S';
      transitions.push(`C${coreId}: I → S`);

      const ev: BusEvent = {
        id: eventId,
        actor,
        op: `PrRd(${slotLabel})`,
        busTx: 'BusRd',
        extraTx: 'DRAM Fill',
        transitions,
        detail: `${actor} broadcasts BusRd. Peer(s) assert the Shared wire (any E downgrades E → S), so ${actor} loads clean line {${me.arr0}, ${me.arr1}} into state S.`,
        isHotTraffic: false,
      };
      return {
        ...prev,
        cores,
        dram,
        stats,
        lastEvent: ev,
        history: [ev, ...prev.history].slice(0, 8),
      };
    }

    // No other core caches line -> load into Exclusive (E)!
    me.arr0 = dram.arr0;
    me.arr1 = dram.arr1;
    me.state = 'E';
    transitions.push(`C${coreId}: I → E`);

    const ev: BusEvent = {
      id: eventId,
      actor,
      op: `PrRd(${slotLabel})`,
      busTx: 'BusRd',
      extraTx: 'DRAM Fill',
      transitions,
      detail: `${actor} broadcasts BusRd. No peer caches line X (Shared wire stays low), so DRAM supplies {${me.arr0}, ${me.arr1}} directly into Exclusive (E).`,
      isHotTraffic: false,
    };
    return {
      ...prev,
      cores,
      dram,
      stats,
      lastEvent: ev,
      history: [ev, ...prev.history].slice(0, 8),
    };
  }

  // action === 'write'
  const newVal = prev.nextVal;

  if (me.state === 'M') {
    me[slot] = newVal;
    dram.stale = true;
    stats.silentHits += 1;
    const ev: BusEvent = {
      id: eventId,
      actor,
      op: `PrWr(${slotLabel}=${newVal})`,
      busTx: 'NONE (Silent Hit)',
      transitions: [`C${coreId}: M → M (silent write)`],
      detail: `${actor} already owns line X exclusively in M. Write ${slotLabel}=${newVal} completes locally in L1 with zero bus traffic.`,
      isHotTraffic: false,
    };
    return {
      ...prev,
      cores,
      dram,
      stats,
      nextVal: newVal + 1,
      lastEvent: ev,
      history: [ev, ...prev.history].slice(0, 8),
    };
  }

  if (me.state === 'E') {
    me[slot] = newVal;
    me.state = 'M';
    dram.stale = true;
    stats.silentHits += 1;
    const ev: BusEvent = {
      id: eventId,
      actor,
      op: `PrWr(${slotLabel}=${newVal})`,
      busTx: 'NONE (Silent E→M)',
      transitions: [`C${coreId}: E → M (0 bus tx!)`],
      detail: `MESI win! ${actor} holds the sole clean copy (E), so writing ${slotLabel}=${newVal} upgrades E → M silently with ZERO bus transactions (unlike MSI).`,
      isHotTraffic: false,
    };
    return {
      ...prev,
      cores,
      dram,
      stats,
      nextVal: newVal + 1,
      lastEvent: ev,
      history: [ev, ...prev.history].slice(0, 8),
    };
  }

  if (me.state === 'S') {
    stats.busTx += 1;
    stats.rfoInvalidations += 1;
    for (const pid of peers) {
      if (cores[pid].state !== 'I') {
        const old = cores[pid].state;
        cores[pid].state = 'I';
        transitions.push(`C${pid}: ${old} → I (Inv)`);
      }
    }
    me[slot] = newVal;
    me.state = 'M';
    dram.stale = true;
    transitions.push(`C${coreId}: S → M`);

    const ev: BusEvent = {
      id: eventId,
      actor,
      op: `PrWr(${slotLabel}=${newVal})`,
      busTx: 'BusUpgr',
      extraTx: 'Invalidate Sharers',
      transitions,
      detail: `${actor} already has clean data in S, so it broadcasts BusUpgr (ownership-only RFO) to invalidate all peer copies before transitioning S → M and writing ${slotLabel}=${newVal}.`,
      isHotTraffic: true,
    };
    return {
      ...prev,
      cores,
      dram,
      stats,
      nextVal: newVal + 1,
      lastEvent: ev,
      history: [ev, ...prev.history].slice(0, 8),
    };
  }

  // me.state === 'I' -> broadcast BusRdX (RFO: Read-For-Ownership)
  stats.busTx += 1;
  stats.rfoInvalidations += 1;
  const ownerM = peers.find((id) => cores[id].state === 'M');

  if (ownerM !== undefined) {
    const dirty = cores[ownerM];
    dram.arr0 = dirty.arr0;
    dram.arr1 = dirty.arr1;
    me.arr0 = dirty.arr0;
    me.arr1 = dirty.arr1;
    dirty.state = 'I';
    me[slot] = newVal;
    me.state = 'M';
    dram.stale = true;
    stats.flushes += 1;
    transitions.push(`C${ownerM}: M → I (Flush+Inv)`, `C${coreId}: I → M`);

    const ev: BusEvent = {
      id: eventId,
      actor,
      op: `PrWr(${slotLabel}=${newVal})`,
      busTx: 'BusRdX (RFO)',
      extraTx: 'Cache-to-Cache + Writeback',
      transitions,
      detail: `Coherence ping-pong! ${actor} broadcasts BusRdX (RFO). Core ${ownerM} must flush dirty line X, invalidate itself (M → I), and transfer ownership so ${actor} can write ${slotLabel}=${newVal}.`,
      isHotTraffic: true,
    };
    return {
      ...prev,
      cores,
      dram,
      stats,
      nextVal: newVal + 1,
      lastEvent: ev,
      history: [ev, ...prev.history].slice(0, 8),
    };
  }

  // Otherwise invalidate any E/S peers and fetch from DRAM
  for (const pid of peers) {
    if (cores[pid].state !== 'I') {
      const old = cores[pid].state;
      cores[pid].state = 'I';
      transitions.push(`C${pid}: ${old} → I (Inv)`);
    }
  }
  me.arr0 = dram.arr0;
  me.arr1 = dram.arr1;
  me[slot] = newVal;
  me.state = 'M';
  dram.stale = true;
  transitions.push(`C${coreId}: I → M`);

  const ev: BusEvent = {
    id: eventId,
    actor,
    op: `PrWr(${slotLabel}=${newVal})`,
    busTx: 'BusRdX (RFO)',
    extraTx: transitions.length > 1 ? 'Invalidate Sharers' : 'DRAM Fill',
    transitions,
    detail: `${actor} misses on write (I) and issues BusRdX (Read-For-Ownership), invalidating any clean sharers, fetching line X, and installing ${slotLabel}=${newVal} in state M.`,
    isHotTraffic: true,
  };
  return {
    ...prev,
    cores,
    dram,
    stats,
    nextVal: newVal + 1,
    lastEvent: ev,
    history: [ev, ...prev.history].slice(0, 8),
  };
}

const FALSE_SHARING_SCRIPT: Array<{ core: CoreId; action: 'read' | 'write'; slot: WordSlot }> = [
  { core: 0, action: 'write', slot: 'arr0' },
  { core: 1, action: 'write', slot: 'arr1' },
  { core: 0, action: 'write', slot: 'arr0' },
  { core: 1, action: 'write', slot: 'arr1' },
  { core: 0, action: 'write', slot: 'arr0' },
  { core: 1, action: 'write', slot: 'arr1' },
];

const SILENT_UPGRADE_SCRIPT: Array<{ core: CoreId; action: 'read' | 'write'; slot: WordSlot }> = [
  { core: 0, action: 'read', slot: 'arr0' },
  { core: 0, action: 'write', slot: 'arr0' },
];

export function MesiCoherenceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [sim, setSim] = useState<SimState>(() => makeInitialState());
  const [presetRunning, setPresetRunning] = useState(false);
  const [activePreset, setActivePreset] = useState<'false-sharing' | 'silent-upgrade' | null>(null);
  const [presetStep, setPresetStep] = useState(0);
  const [presetTotal, setPresetTotal] = useState(FALSE_SHARING_SCRIPT.length);
  const timerRef = useRef<number | null>(null);

  const stopPreset = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPresetRunning(false);
  };

  useEffect(() => {
    if (reducedMotion && presetRunning) stopPreset();
  }, [reducedMotion, presetRunning]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const triggerOp = (core: CoreId, action: 'read' | 'write', slot?: WordSlot) => {
    stopPreset();
    setActivePreset(null);
    setSim((prev) => applyMesiAction(prev, core, action, slot));
  };

  const resetAll = () => {
    stopPreset();
    setActivePreset(null);
    setPresetStep(0);
    setSim(makeInitialState());
  };

  const getScript = (kind: 'false-sharing' | 'silent-upgrade') =>
    kind === 'false-sharing' ? FALSE_SHARING_SCRIPT : SILENT_UPGRADE_SCRIPT;

  const startScriptPreset = (
    kind: 'false-sharing' | 'silent-upgrade',
    stepDelayMs: number
  ) => {
    stopPreset();
    const script = getScript(kind);
    const initial = makeInitialState();
    setActivePreset(kind);
    setPresetTotal(script.length);

    // Execute step 0 immediately so the learner sees instant feedback
    const first = script[0];
    setSim(applyMesiAction(initial, first.core, first.action, first.slot));
    let idx = 1;
    setPresetStep(1);

    if (reducedMotion) {
      setPresetRunning(false);
      return;
    }

    setPresetRunning(true);
    timerRef.current = window.setInterval(() => {
      if (idx >= script.length) {
        stopPreset();
        return;
      }
      const next = script[idx];
      setSim((prev) => applyMesiAction(prev, next.core, next.action, next.slot));
      idx += 1;
      setPresetStep(idx);
    }, stepDelayMs);
  };

  const stepActivePreset = () => {
    if (!activePreset) return;
    stopPreset();
    const script = getScript(activePreset);
    if (presetStep >= script.length) return;
    const next = script[presetStep];
    setSim((prev) => applyMesiAction(prev, next.core, next.action, next.slot));
    setPresetStep((s) => s + 1);
  };

  const runFalseSharingPreset = () => {
    startScriptPreset('false-sharing', 850);
  };

  const runSilentUpgradePreset = () => {
    startScriptPreset('silent-upgrade', 950);
  };

  return (
    <CustomLab
      title="3-Core MESI Cache Coherence Protocol Simulator (Line X = 0x7f00_0040)"
      badge="Interactive Simulator"
      actions={
        <>
          {presetRunning ? (
            <button type="button" className="step-btn danger-active" onClick={stopPreset}>
              <Square size={12} /> Stop ({presetStep}/{presetTotal})
            </button>
          ) : (
            <button
              type="button"
              className="step-btn primary"
              onClick={runFalseSharingPreset}
              title="Core 0 writes arr[0] while Core 1 writes arr[1] on the same 64B cache line"
            >
              <Flame size={13} /> False Sharing Ping-Pong
            </button>
          )}
          <button
            type="button"
            className="step-btn"
            onClick={runSilentUpgradePreset}
            title="Core 0 Read (I→E) followed by Core 0 Write (silent E→M)"
          >
            <Zap size={13} /> Demo E→M
          </button>
          {activePreset && presetStep < presetTotal && (
            <button
              type="button"
              className="step-btn primary"
              onClick={stepActivePreset}
              title="Manually advance one step of the active demo scenario"
            >
              Step Demo ({presetStep}/{presetTotal}) <ChevronRight size={13} />
            </button>
          )}
          <button type="button" className="step-btn" onClick={resetAll}>
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      {/* Compact Notation Key */}
      <div
        className="mono"
        style={{
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          padding: '0.3rem 0.6rem',
          borderRadius: 'var(--radius-xs)',
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border)',
        }}
      >
        <span><strong>PrRd</strong> = Processor Read</span>
        <span><strong>PrWr</strong> = Processor Write</span>
        <span><strong>BusRd</strong> = Shared Read Miss</span>
        <span><strong>BusUpgr</strong> = S→M Invalidate</span>
        <span><strong>BusRdX (RFO)</strong> = Write Miss / Read-For-Ownership</span>
      </div>

      {/* 3 Private L1 Core Cards */}
      <div className="lab-grid-3">
        {([0, 1, 2] as CoreId[]).map((coreId) => {
          const line = sim.cores[coreId];
          const meta = STATE_META[line.state];
          const isActor = sim.lastEvent?.actor === `Core ${coreId}`;
          const targetSlot: WordSlot = coreId === 1 ? 'arr1' : 'arr0';
          const slotName = targetSlot === 'arr0' ? 'arr[0]' : 'arr[1]';

          return (
            <div
              key={coreId}
              className="panel-box"
              style={{
                borderColor: isActor ? meta.color : 'var(--border)',
                borderWidth: isActor ? 2 : 1,
                background: line.state === 'I' ? 'var(--bg-elevated)' : meta.bg,
                transition: reducedMotion ? 'none' : 'border-color 0.18s, background 0.18s',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.86rem' }}>
                  <Cpu size={14} style={{ color: meta.color }} />
                  <span>Core {coreId} · L1d</span>
                </div>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    padding: '0.12rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    color: meta.color,
                    background: 'var(--bg-elevated)',
                    border: `1px solid ${meta.border}`,
                  }}
                >
                  {line.state} · {meta.name}
                </span>
              </div>

              {/* 64B Cache Line X Visualization */}
              <div
                style={{
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-xs)',
                  background: 'var(--bg-elevated)',
                  padding: '0.45rem 0.55rem',
                  marginBottom: '0.55rem',
                  opacity: line.state === 'I' ? 0.5 : 1,
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: '0.7rem',
                    color: 'var(--text-faint)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.3rem',
                  }}
                >
                  <span>Line X (64 B)</span>
                  <span>0x7f00_0040</span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.35rem',
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      padding: '0.25rem 0.4rem',
                      borderRadius: 4,
                      background: coreId === 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      fontSize: '0.77rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>arr[0] (+0B)</div>
                    <strong>{line.state === 'I' ? '—' : line.arr0}</strong>
                  </div>
                  <div
                    className="mono"
                    style={{
                      padding: '0.25rem 0.4rem',
                      borderRadius: 4,
                      background: coreId === 1 ? 'var(--purple-soft)' : 'var(--bg-subtle)',
                      fontSize: '0.77rem',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '0.67rem', color: 'var(--text-muted)' }}>arr[1] (+8B)</div>
                    <strong>{line.state === 'I' ? '—' : line.arr1}</strong>
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                {meta.desc}
              </div>

              <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="step-btn"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => triggerOp(coreId, 'read', targetSlot)}
                >
                  <Play size={11} /> Core {coreId} Read
                </button>
                <button
                  type="button"
                  className="step-btn active"
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => triggerOp(coreId, 'write', targetSlot)}
                  title={`Core ${coreId} writes to ${slotName} on Line X`}
                >
                  Core {coreId} Write ({slotName})
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Coherent Shared Bus & DRAM Bar */}
      <div className="lab-grid-2">
        <div
          className={`lab-banner ${
            sim.lastEvent?.isHotTraffic
              ? 'lab-banner--danger'
              : sim.lastEvent
              ? 'lab-banner--ok'
              : ''
          }`}
          style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.4rem' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.82rem' }}>
              <ArrowDownUp size={14} />
              <span>Coherent Interconnect / Snoop Bus</span>
            </div>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                padding: '0.12rem 0.5rem',
                borderRadius: 4,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {sim.lastEvent ? sim.lastEvent.busTx : 'IDLE'}
            </span>
          </div>

          <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {sim.lastEvent ? (
              <>
                <strong>{sim.lastEvent.actor} · {sim.lastEvent.op}:</strong> {sim.lastEvent.detail}
              </>
            ) : (
              'Click any Core Read/Write button above — or click "False Sharing Ping-Pong" to watch Core 0 (arr[0]) and Core 1 (arr[1]) thrash the same 64-byte cache line.'
            )}
          </div>

          {sim.lastEvent && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.1rem' }}>
              {sim.lastEvent.transitions.map((t) => (
                <span
                  key={t}
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    padding: '0.1rem 0.42rem',
                    borderRadius: 4,
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {t}
                </span>
              ))}
              {sim.lastEvent.extraTx && (
                <span
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 650,
                    padding: '0.1rem 0.42rem',
                    borderRadius: 4,
                    background: 'var(--warn-soft)',
                    border: '1px solid var(--warn-border)',
                    color: 'var(--warn)',
                  }}
                >
                  + {sim.lastEvent.extraTx}
                </span>
              )}
            </div>
          )}
        </div>

        {/* DRAM + Interconnect Traffic Counters */}
        <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.82rem' }}>
              <Database size={14} style={{ color: 'var(--teal)' }} />
              <span>Main Memory (DRAM · 0x7f00_0040)</span>
            </div>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                fontWeight: 700,
                color: sim.dram.stale ? 'var(--warn)' : 'var(--ok)',
              }}
            >
              {sim.dram.stale ? 'STALE (Owner in M)' : 'UP-TO-DATE'}
            </span>
          </div>

          <div
            className="mono"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0.35rem 0.55rem',
              borderRadius: 'var(--radius-xs)',
              background: 'var(--bg-subtle)',
              fontSize: '0.79rem',
            }}
          >
            <span>arr[0] = {sim.dram.arr0}</span>
            <span>arr[1] = {sim.dram.arr1}</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '0.4rem',
              textAlign: 'center',
            }}
          >
            <div style={{ padding: '0.3rem', borderRadius: 4, background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Bus Tx</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: sim.stats.busTx > 4 ? 'var(--danger)' : 'var(--text)' }}>
                {sim.stats.busTx}
              </div>
            </div>
            <div style={{ padding: '0.3rem', borderRadius: 4, background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>RFO / Inv</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: sim.stats.rfoInvalidations > 2 ? 'var(--danger)' : 'var(--warn)' }}>
                {sim.stats.rfoInvalidations}
              </div>
            </div>
            <div style={{ padding: '0.3rem', borderRadius: 4, background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Flushes</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--purple)' }}>
                {sim.stats.flushes}
              </div>
            </div>
            <div style={{ padding: '0.3rem', borderRadius: 4, background: 'var(--bg-subtle)' }}>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)' }}>Silent Hits</div>
              <div className="mono" style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--ok)' }}>
                {sim.stats.silentHits}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rolling Transaction Log */}
      {sim.history.length > 0 && (
        <div className="panel-box" style={{ padding: '0.65rem 0.85rem' }}>
          <div
            className="panel-box-title"
            style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.4rem' }}
          >
            <Activity size={13} />
            <span>Interconnect Transaction Trace (Most Recent First)</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.28rem', maxHeight: 130, overflowY: 'auto' }}>
            {sim.history.map((ev) => (
              <div
                key={ev.id}
                className="mono"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.45rem',
                  fontSize: '0.73rem',
                  padding: '0.22rem 0.45rem',
                  borderRadius: 4,
                  background: ev.isHotTraffic ? 'var(--danger-soft)' : 'var(--bg-subtle)',
                }}
              >
                <span>
                  #{ev.id} <strong>{ev.actor}</strong> {ev.op} → <strong>{ev.busTx}</strong>
                  {ev.extraTx ? ` + ${ev.extraTx}` : ''}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{ev.transitions.join(' · ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </CustomLab>
  );
}
