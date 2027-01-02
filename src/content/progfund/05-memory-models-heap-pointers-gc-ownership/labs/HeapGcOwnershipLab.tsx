import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Cpu,
  Link2,
  Plus,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type ModelMode = 'manual' | 'rc' | 'gc' | 'ownership';

interface HeapBlock {
  id: number;
  label: string;
  size: number;
  freed: boolean;
  refCount: number;
  nextId: number | null;
  marked: boolean;
  poisoned?: boolean;
  tone: 'accent' | 'purple' | 'teal' | 'warn';
}

interface StackRoot {
  name: string;
  targetId: number | null;
  mode: 'owner' | 'borrow' | 'alias' | 'moved' | 'dangling';
}

const TONE_STYLE: Record<HeapBlock['tone'], { bg: string; bd: string; fg: string }> = {
  accent: { bg: 'var(--accent-soft)', bd: 'var(--accent-border)', fg: 'var(--accent)' },
  purple: { bg: 'var(--purple-soft)', bd: 'var(--purple-border)', fg: 'var(--purple)' },
  teal: { bg: 'var(--teal-soft)', bd: 'var(--teal-border)', fg: 'var(--teal)' },
  warn: { bg: 'var(--warn-soft)', bd: 'var(--warn-border)', fg: 'var(--warn)' },
};

const TONES: HeapBlock['tone'][] = ['accent', 'teal', 'purple', 'warn'];

const MODE_LABELS: Record<ModelMode, { title: string; subtitle: string }> = {
  manual: {
    title: 'Manual C',
    subtitle: 'malloc / free — fast, zero runtime metadata, but you own every lifetime',
  },
  rc: {
    title: 'RefCount (Rc)',
    subtitle: 'Deterministic drop at rc = 0 — leaks silently when objects form a cycle',
  },
  gc: {
    title: 'Tracing GC',
    subtitle: 'Mark-Sweep from stack roots — collects cycles, trades pause/RAM headroom',
  },
  ownership: {
    title: 'Ownership (Rust)',
    subtitle: 'Single owner + move/borrow checks at compile time — zero-cost deterministic Drop',
  },
};

interface LabState {
  blocks: HeapBlock[];
  roots: StackRoot[];
  nextId: number;
  banner: string;
  bannerTone: 'default' | 'ok' | 'warn' | 'danger';
  leakedBytes: number;
  faults: number;
}

function makeInitialState(): LabState {
  return {
    blocks: [
      { id: 1, label: 'buf_A', size: 64, freed: false, refCount: 1, nextId: null, marked: false, tone: 'accent' },
    ],
    roots: [{ name: 'p', targetId: 1, mode: 'owner' }],
    nextId: 2,
    banner: 'Allocated buf_A (64 B) on the heap with stack root p pointing to 0x1000.',
    bannerTone: 'default',
    leakedBytes: 0,
    faults: 0,
  };
}

export function HeapGcOwnershipLab() {
  const { reducedMotion } = useSlidePlayback();
  const [model, setModel] = useState<ModelMode>('manual');
  const [state, setState] = useState(makeInitialState);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !gridRef.current) return;
    gsap.fromTo(
      gridRef.current.querySelectorAll('.heap-slot-anim'),
      { scale: 0.97, opacity: 0.78 },
      { scale: 1, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [state.blocks.length, state.roots.length, model, reducedMotion]);

  const recomputeReachable = (roots: StackRoot[], blocks: HeapBlock[]) => {
    const map = new Map(blocks.map((b) => [b.id, b]));
    const seen = new Set<number>();
    const stack: number[] = [];
    for (const r of roots) {
      if (r.targetId !== null && r.mode !== 'moved' && r.mode !== 'dangling') {
        stack.push(r.targetId);
      }
    }
    while (stack.length > 0) {
      const id = stack.pop()!;
      if (seen.has(id)) continue;
      const b = map.get(id);
      if (!b || b.freed) continue;
      seen.add(id);
      if (b.nextId !== null) stack.push(b.nextId);
    }
    return seen;
  };

  const resetForMode = (nextMode: ModelMode) => {
    setModel(nextMode);
    setState(makeInitialState());
  };

  const handleAlloc = () => {
    setState((prev) => {
      if (prev.blocks.length >= 6) {
        return {
          ...prev,
          banner: 'Arena view capped at 6 blocks — free, sweep, or reset to allocate more.',
          bannerTone: 'warn',
        };
      }
      const id = prev.nextId;
      const name = `r${id}`;
      const label = `obj_${String.fromCharCode(64 + id)}`;
      const block: HeapBlock = {
        id,
        label,
        size: id % 2 === 0 ? 128 : 64,
        freed: false,
        refCount: 1,
        nextId: null,
        marked: false,
        tone: TONES[(id - 1) % TONES.length],
      };
      return {
        ...prev,
        blocks: [...prev.blocks, block],
        roots: [...prev.roots, { name, targetId: id, mode: 'owner' }],
        nextId: id + 1,
        banner: `Allocated ${label} (${block.size} B) at 0x${(0x1000 + (id - 1) * 0x80).toString(16)}; stack root ${name} holds it.`,
        bannerTone: 'ok',
      };
    });
  };

  const handleAlias = () => {
    setState((prev) => {
      const targetRoot = prev.roots.find((r) => r.targetId !== null && r.mode === 'owner');
      if (!targetRoot || targetRoot.targetId === null) {
        return { ...prev, banner: 'No live owner root to alias or move.', bannerTone: 'warn' };
      }
      const targetId = targetRoot.targetId;
      if (model === 'ownership') {
        const alreadyMoved = prev.roots.some((r) => r.name === `${targetRoot.name}_mv`);
        if (alreadyMoved) {
          return {
            ...prev,
            banner: 'Borrow checker: cannot move twice or create a second &mut alias simultaneously (aliasing XOR mutability).',
            bannerTone: 'danger',
          };
        }
        return {
          ...prev,
          roots: [
            ...prev.roots.map((r) =>
              r.name === targetRoot.name ? { ...r, mode: 'moved' as const } : r
            ),
            { name: `${targetRoot.name}_mv`, targetId, mode: 'owner' as const },
          ],
          banner: `Move semantics: ownership moved from ${targetRoot.name} to ${targetRoot.name}_mv. Using ${targetRoot.name} now is a compile-time error!`,
          bannerTone: 'ok',
        };
      }
      const aliasName = `q_${targetRoot.name}`;
      if (prev.roots.some((r) => r.name === aliasName)) {
        return { ...prev, banner: `Alias ${aliasName} already exists for block #${targetId}.`, bannerTone: 'warn' };
      }
      return {
        ...prev,
        roots: [...prev.roots, { name: aliasName, targetId, mode: 'alias' }],
        blocks: prev.blocks.map((b) =>
          b.id === targetId ? { ...b, refCount: b.refCount + 1 } : b
        ),
        banner:
          model === 'rc'
            ? `Cloned handle ${aliasName} -> block #${targetId}. refCount incremented.`
            : `Created alias ${aliasName} pointing to the same heap address as ${targetRoot.name}.`,
        bannerTone: 'warn',
      };
    });
  };

  const handleMakeCycle = () => {
    setState((prev) => {
      const live = prev.blocks.filter((b) => !b.freed);
      if (live.length < 2) {
        return { ...prev, banner: 'Allocate at least 2 live blocks first to wire a reference cycle.', bannerTone: 'warn' };
      }
      const a = live[0];
      const b = live[1];
      if (a.nextId === b.id && b.nextId === a.id) {
        return { ...prev, banner: `${a.label} ↔ ${b.label} already form a cycle.`, bannerTone: 'warn' };
      }
      return {
        ...prev,
        blocks: prev.blocks.map((blk) => {
          if (blk.id === a.id) return { ...blk, nextId: b.id, refCount: blk.refCount + 1 };
          if (blk.id === b.id) return { ...blk, nextId: a.id, refCount: blk.refCount + 1 };
          return blk;
        }),
        banner:
          model === 'rc'
            ? `Wired cycle ${a.label} ↔ ${b.label}. Each block now has an extra incoming edge (+1 rc). Drop both roots to see the cycle leak!`
            : model === 'ownership'
            ? 'Rust prevents strong Rc cycles from auto-freeing too: you must break one edge with Weak<T> (non-owning pointer).'
            : `Wired cycle ${a.label} ↔ ${b.label}. Tracing GC will still reclaim both if neither is reachable from a stack root.`,
        bannerTone: 'warn',
      };
    });
  };

  const handleDropRoot = (rootName: string) => {
    setState((prev) => {
      const root = prev.roots.find((r) => r.name === rootName);
      if (!root) return prev;
      const nextRoots = prev.roots.filter((r) => r.name !== rootName);
      if (root.targetId === null || root.mode === 'moved' || root.mode === 'dangling') {
        return {
          ...prev,
          roots: nextRoots,
          banner: `Dropped inactive stack slot ${rootName}. Heap untouched.`,
          bannerTone: 'default',
        };
      }
      const targetId = root.targetId;
      if (model === 'ownership') {
        const nextBlocks = prev.blocks.map((b) =>
          b.id === targetId ? { ...b, freed: true, refCount: 0, nextId: null } : b
        );
        return {
          ...prev,
          roots: nextRoots.map((r) =>
            r.targetId === targetId && r.mode === 'borrow' ? { ...r, mode: 'dangling' as const } : r
          ),
          blocks: nextBlocks,
          banner: `Owner ${rootName} exited scope -> compiler inserted deterministic Drop() for block #${targetId}. Zero leaks, zero GC pause.`,
          bannerTone: 'ok',
        };
      }
      if (model === 'rc') {
        const nextBlocks = prev.blocks.map((b) => {
          if (b.id !== targetId || b.freed) return b;
          const nextRc = Math.max(0, b.refCount - 1);
          if (nextRc === 0) {
            return { ...b, refCount: 0, freed: true, nextId: null };
          }
          return { ...b, refCount: nextRc };
        });
        const freedNow = nextBlocks.find((b) => b.id === targetId)?.freed;
        const reach = recomputeReachable(nextRoots, nextBlocks);
        const leaked = nextBlocks
          .filter((b) => !b.freed && !reach.has(b.id))
          .reduce((acc, b) => acc + b.size, 0);
        return {
          ...prev,
          roots: nextRoots,
          blocks: nextBlocks,
          leakedBytes: leaked,
          banner: freedNow
            ? `Dropped ${rootName}: rc hit 0, so block #${targetId} was freed immediately.`
            : leaked > 0
            ? `Dropped ${rootName}, but block #${targetId} still has rc > 0! Unreachable memory leaked (${leaked} B) due to alias or cycle.`
            : `Dropped ${rootName}: rc decremented, block #${targetId} remains alive via another handle.`,
          bannerTone: freedNow ? 'ok' : leaked > 0 ? 'danger' : 'warn',
        };
      }
      const reach = recomputeReachable(nextRoots, prev.blocks);
      const leaked = prev.blocks
        .filter((b) => !b.freed && !reach.has(b.id))
        .reduce((acc, b) => acc + b.size, 0);
      return {
        ...prev,
        roots: nextRoots,
        leakedBytes: leaked,
        banner:
          model === 'manual'
            ? `Stack frame popped ${rootName} without free()! ${leaked > 0 ? `${leaked} B is now permanently unreachable (memory leak).` : 'Another alias still points there.'}`
            : `Dropped root ${rootName}. ${leaked > 0 ? `${leaked} B is now garbage waiting for the next Mark-Sweep cycle.` : 'Block still reachable.'}`,
        bannerTone: model === 'manual' && leaked > 0 ? 'danger' : 'warn',
      };
    });
  };

  const handleManualFree = (blockId: number) => {
    setState((prev) => {
      const target = prev.blocks.find((b) => b.id === blockId);
      if (!target) return prev;
      if (target.freed) {
        return {
          ...prev,
          faults: prev.faults + 1,
          banner: `DOUBLE FREE on ${target.label}! Corrupts allocator freelist metadata (undefined behavior / security exploit).`,
          bannerTone: 'danger',
        };
      }
      const danglingRoots = prev.roots.filter(
        (r) => r.targetId === blockId && r.mode !== 'moved' && r.mode !== 'dangling'
      );
      const nextRoots = prev.roots.map((r) =>
        r.targetId === blockId && r.mode !== 'moved' ? { ...r, mode: 'dangling' as const } : r
      );
      const nextBlocks = prev.blocks.map((b) =>
        b.id === blockId ? { ...b, freed: true, poisoned: true, refCount: 0, nextId: null } : b
      );
      const reach = recomputeReachable(nextRoots, nextBlocks);
      const leaked = nextBlocks
        .filter((b) => !b.freed && !reach.has(b.id))
        .reduce((acc, b) => acc + b.size, 0);
      return {
        ...prev,
        roots: nextRoots,
        blocks: nextBlocks,
        leakedBytes: leaked,
        faults: prev.faults + (danglingRoots.length > 0 ? 1 : 0),
        banner:
          danglingRoots.length > 0
            ? `freed ${target.label}, leaving ${danglingRoots.map((r) => r.name).join(', ')} dangling! Dereferencing it causes Use-After-Free (UAF).`
            : `Safely freed ${target.label} (${target.size} B) with zero dangling pointers.`,
        bannerTone: danglingRoots.length > 0 ? 'danger' : 'ok',
      };
    });
  };

  const handleDerefDangling = (rootName: string) => {
    setState((prev) => ({
      ...prev,
      faults: prev.faults + 1,
      banner: `USE-AFTER-FREE! Dereferenced dangling pointer ${rootName}. In C this reads stale bytes or attacker-controlled data after slot reuse; ASan aborts immediately.`,
      bannerTone: 'danger',
    }));
  };

  const handleMarkSweep = () => {
    setState((prev) => {
      const reach = recomputeReachable(prev.roots, prev.blocks);
      let collectedBytes = 0;
      const nextBlocks = prev.blocks.map((b) => {
        if (!b.freed && !reach.has(b.id)) {
          collectedBytes += b.size;
          return { ...b, freed: true, marked: false, nextId: null, refCount: 0 };
        }
        return { ...b, marked: reach.has(b.id) };
      });
      return {
        ...prev,
        blocks: nextBlocks,
        leakedBytes: 0,
        banner:
          collectedBytes > 0
            ? `Mark-Sweep GC complete: traced ${reach.size} live object(s) from stack roots and reclaimed ${collectedBytes} B (including any cycles!).`
            : 'Mark-Sweep GC complete: all live heap objects are reachable; 0 B reclaimed.',
        bannerTone: 'ok',
      };
    });
  };

  const reachableIds = recomputeReachable(state.roots, state.blocks);
  const liveBytes = state.blocks.filter((b) => !b.freed).reduce((a, b) => a + b.size, 0);

  return (
    <CustomLab
      title="Heap, Pointer, GC & Ownership Sandbox"
      badge="Interactive Lab"
      actions={
        <button type="button" className="step-btn" onClick={() => resetForMode(model)}>
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.65rem' }}>
        {(Object.keys(MODE_LABELS) as ModelMode[]).map((m) => (
          <button
            key={m}
            type="button"
            className={`step-btn ${model === m ? 'active' : ''}`}
            onClick={() => resetForMode(m)}
          >
            {MODE_LABELS[m].title}
          </button>
        ))}
      </div>

      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
        {MODE_LABELS[model].subtitle}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.75rem' }}>
        <button type="button" className="step-btn primary" onClick={handleAlloc}>
          <Plus size={13} /> Allocate
        </button>
        <button type="button" className="step-btn" onClick={handleAlias}>
          <Link2 size={13} /> {model === 'ownership' ? 'Move Owner' : 'Create Alias'}
        </button>
        <button type="button" className="step-btn" onClick={handleMakeCycle}>
          <RefreshCw size={13} /> Wire 2-Node Cycle
        </button>
        {model === 'gc' && (
          <button type="button" className="step-btn" onClick={handleMarkSweep}>
            <Cpu size={13} /> Run Mark-Sweep GC
          </button>
        )}
      </div>

      <div
        className={`lab-banner ${
          state.bannerTone === 'ok'
            ? 'lab-banner--ok'
            : state.bannerTone === 'danger'
            ? 'lab-banner--danger'
            : state.bannerTone === 'warn'
            ? 'lab-banner--warn'
            : ''
        }`}
        style={{ marginBottom: '0.8rem', fontSize: '0.83rem' }}
      >
        {state.bannerTone === 'danger' ? (
          <AlertTriangle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
        ) : state.bannerTone === 'ok' ? (
          <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
        ) : null}
        {state.banner}
      </div>

      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.5fr)',
          gap: '0.85rem',
        }}
      >
        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">Stack Frame (Roots)</div>
          {state.roots.length === 0 ? (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-faint)' }}>
              No active stack variables.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {state.roots.map((r) => (
                <div
                  key={r.name}
                  className="heap-slot-anim"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.4rem',
                    padding: '0.42rem 0.6rem',
                    borderRadius: 6,
                    border: `1px solid ${
                      r.mode === 'dangling'
                        ? 'var(--danger-border)'
                        : r.mode === 'moved'
                        ? 'var(--border)'
                        : 'var(--border-strong)'
                    }`,
                    background:
                      r.mode === 'dangling'
                        ? 'var(--danger-soft)'
                        : r.mode === 'moved'
                        ? 'var(--bg-subtle)'
                        : 'var(--bg-elevated)',
                    fontSize: '0.8rem',
                  }}
                >
                  <div className="mono" style={{ minWidth: 0 }}>
                    <strong>{r.name}</strong> → {r.targetId ? `0x${(0x1000 + (r.targetId - 1) * 0x80).toString(16)}` : 'null'}{' '}
                    <span
                      style={{
                        fontSize: '0.7rem',
                        color:
                          r.mode === 'dangling'
                            ? 'var(--danger)'
                            : r.mode === 'moved'
                            ? 'var(--text-faint)'
                            : 'var(--text-muted)',
                      }}
                    >
                      [{r.mode}]
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
                    {r.mode === 'dangling' && (
                      <button
                        type="button"
                        className="step-btn danger-active"
                        style={{ padding: '0.18rem 0.45rem', fontSize: '0.72rem' }}
                        onClick={() => handleDerefDangling(r.name)}
                      >
                        *deref
                      </button>
                    )}
                    <button
                      type="button"
                      className="step-btn"
                      style={{ padding: '0.18rem 0.45rem', fontSize: '0.72rem' }}
                      onClick={() => handleDropRoot(r.name)}
                    >
                      drop
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel-box" style={{ minWidth: 0 }}>
          <div className="panel-box-title">
            Heap Arena ({liveBytes} B live · {state.leakedBytes} B unreachable · {state.faults} fault{state.faults === 1 ? '' : 's'})
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.5rem',
            }}
          >
            {state.blocks.map((b) => {
              const t = TONE_STYLE[b.tone];
              const isReachable = !b.freed && reachableIds.has(b.id);
              const isGarbage = !b.freed && !isReachable;
              return (
                <div
                  key={b.id}
                  className="heap-slot-anim"
                  style={{
                    minWidth: 0,
                    padding: '0.52rem 0.65rem',
                    borderRadius: 8,
                    border: `1.5px ${b.freed ? 'dashed' : 'solid'} ${
                      b.freed
                        ? 'var(--border-strong)'
                        : isGarbage
                        ? 'var(--danger-border)'
                        : t.bd
                    }`,
                    background: b.freed
                      ? 'var(--bg-subtle)'
                      : isGarbage
                      ? 'var(--danger-soft)'
                      : t.bg,
                    opacity: b.freed ? 0.68 : 1,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.79rem' }}>
                    <span className="mono" style={{ fontWeight: 700, color: b.freed ? 'var(--text-faint)' : isGarbage ? 'var(--danger)' : t.fg }}>
                      {b.label} ({b.size}B)
                    </span>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      0x{(0x1000 + (b.id - 1) * 0x80).toString(16)}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {b.freed
                      ? 'FREED (freelist slot)'
                      : isGarbage
                      ? model === 'gc'
                        ? 'UNREACHABLE (awaiting GC)'
                        : 'LEAKED (unreachable!)'
                      : 'REACHABLE from stack'}
                    {b.nextId !== null && !b.freed ? ` · next → #${b.nextId}` : ''}
                    {model === 'rc' && !b.freed ? ` · rc=${b.refCount}` : ''}
                  </div>
                  {model === 'manual' && (
                    <button
                      type="button"
                      className="step-btn"
                      style={{ marginTop: '0.35rem', padding: '0.16rem 0.45rem', fontSize: '0.7rem' }}
                      onClick={() => handleManualFree(b.id)}
                    >
                      <Trash2 size={11} /> {b.freed ? 'free() again' : 'free()'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
