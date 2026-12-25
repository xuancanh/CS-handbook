import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownToLine, ArrowUpFromLine, Cpu, Layers, RotateCcw, Zap } from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

const CAPACITY = 8; // Power-of-2 capacity N = 8
const MASK = CAPACITY - 1; // 7 (0b111)

type LayoutMode = 'padded' | 'unpadded';

interface RingState {
  slots: (string | null)[];
  head: number; // Monotonic producer counter
  tail: number; // Monotonic consumer counter
  cachedTail: number; // Producer-local shadow copy of tail (padded mode only)
  cachedHead: number; // Consumer-local shadow copy of head (padded mode only)
  nextMsgId: number;
  mesiBounces: number;
  lastWriterCore: 'producer' | 'consumer' | null; // Tracks current MESI M-state owner of Cache Line #0 in unpadded mode
  lastCore: 'producer' | 'consumer' | null;
  lastSlot: number | null;
  lastBounce: boolean;
  lastEvent: string;
  eventTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function createInitialRing(): RingState {
  return {
    slots: ['M1', 'M2', 'M3', null, null, null, null, null],
    head: 3,
    tail: 0,
    cachedTail: 0,
    cachedHead: 3,
    nextMsgId: 4,
    mesiBounces: 0,
    lastWriterCore: 'producer',
    lastCore: null,
    lastSlot: null,
    lastBounce: false,
    lastEvent:
      'Ring initialized with N = 8 (mask = N - 1 = 7). Monotonic counters head = 3, tail = 0 → occupancy = 3. Alternate Enqueue (Core 0) & Dequeue (Core 1) in Unpadded vs. alignas(64) mode to compare MESI RFO bounces.',
    eventTone: 'default',
    revision: 0,
  };
}

export function SpscRingBufferLab() {
  const { reducedMotion } = useSlidePlayback();
  const [layout, setLayout] = useState<LayoutMode>('unpadded');
  const [ring, setRing] = useState<RingState>(createInitialRing);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || ring.revision === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      if (ring.lastSlot !== null) {
        gsap.fromTo(
          `[data-ring-slot="${ring.lastSlot}"]`,
          { scale: 1.08, boxShadow: '0 0 0 2.5px var(--accent)' },
          { scale: 1, boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
        );
      }
      if (ring.lastBounce) {
        gsap.fromTo(
          '[data-cacheline="shared"]',
          { boxShadow: '0 0 0 3px var(--danger)' },
          { boxShadow: '0 0 0 0px transparent', duration: 0.55, ease: 'power2.out' }
        );
      } else if (ring.lastCore) {
        const cl = ring.lastCore === 'producer' ? 'cl0' : 'cl1';
        gsap.fromTo(
          `[data-cacheline="${cl}"]`,
          { boxShadow: '0 0 0 3px var(--ok)' },
          { boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
        );
      }
    }, rootRef);
    return () => ctx.revert();
  }, [ring.revision, ring.lastSlot, ring.lastBounce, ring.lastCore, reducedMotion]);

  const occupancy = ring.head - ring.tail;
  const isFull = occupancy === CAPACITY;
  const isEmpty = occupancy === 0;

  const enqueueOne = (prev: RingState, mode: LayoutMode): RingState => {
    let cachedTail = prev.cachedTail;
    let bounced = false;
    let bounceReason = '';

    if (mode === 'padded') {
      // Check fullness using producer-local shadow index in padded mode
      if (prev.head - cachedTail === CAPACITY) {
        cachedTail = prev.tail; // Cross-core acquire load of consumer's tail
        bounced = true;
        bounceReason = 'Producer shadow cached_tail looked full → reloaded Core 1’s tail (1 acquire cache miss).';
      }

      if (prev.head - cachedTail === CAPACITY) {
        return {
          ...prev,
          cachedTail,
          mesiBounces: prev.mesiBounces + (bounced ? 1 : 0),
          lastCore: 'producer',
          lastSlot: null,
          lastBounce: bounced,
          lastEvent: `Ring FULL (head - tail = ${prev.head} - ${prev.tail} = ${CAPACITY})! Producer applies backpressure (returns EAGAIN / spins).`,
          eventTone: 'warn',
          revision: prev.revision + 1,
        };
      }
    } else {
      // Unpadded mode: directly reads tail from shared Cache Line #0 (no shadow index)
      if (prev.head - prev.tail === CAPACITY) {
        return {
          ...prev,
          lastCore: 'producer',
          lastSlot: null,
          lastBounce: false,
          lastEvent: `Ring FULL (head - tail = ${prev.head} - ${prev.tail} = ${CAPACITY})! Producer applies backpressure (returns EAGAIN / spins).`,
          eventTone: 'warn',
          revision: prev.revision + 1,
        };
      }
    }

    const slotIdx = prev.head & MASK;
    const msg = `M${prev.nextMsgId}`;
    const nextSlots = [...prev.slots];
    nextSlots[slotIdx] = msg;
    const nextHead = prev.head + 1;

    if (mode === 'unpadded') {
      if (prev.lastWriterCore === 'consumer') {
        bounced = true;
        bounceReason =
          'FALSE SHARING! Core 1 owned Cache Line #0 (tail); Core 0’s write to head issued a MESI RFO (Read-For-Ownership) invalidating Core 1’s L1!';
      } else {
        bounced = false;
        bounceReason =
          'Same-core burst: Core 0 already owned Cache Line #0 in M state (0 cross-core bounce). Now click Dequeue (Core 1) to watch Core 1 steal the line via MESI RFO!';
      }
    } else if (!bounced) {
      bounceReason =
        'L1 HIT on Core 0! Producer wrote head inside private Cache Line #0 and checked local cached_tail — zero cross-core invalidation!';
    }

    return {
      ...prev,
      slots: nextSlots,
      head: nextHead,
      cachedTail,
      nextMsgId: prev.nextMsgId + 1,
      mesiBounces: prev.mesiBounces + (bounced ? 1 : 0),
      lastWriterCore: 'producer',
      lastCore: 'producer',
      lastSlot: slotIdx,
      lastBounce: bounced,
      lastEvent: `Core 0 Enqueued ${msg} → slot[${prev.head} & 7 = ${slotIdx}], store_release(head = ${nextHead}). ${bounceReason}`,
      eventTone: mode === 'unpadded' && bounced ? 'danger' : 'ok',
      revision: prev.revision + 1,
    };
  };

  const dequeueOne = (prev: RingState, mode: LayoutMode): RingState => {
    let cachedHead = prev.cachedHead;
    let bounced = false;
    let bounceReason = '';

    if (mode === 'padded') {
      if (cachedHead === prev.tail) {
        cachedHead = prev.head; // Cross-core acquire load of producer's head
        bounced = true;
        bounceReason = 'Consumer shadow cached_head looked empty → reloaded Core 0’s head (1 acquire cache miss).';
      }

      if (cachedHead === prev.tail) {
        return {
          ...prev,
          cachedHead,
          mesiBounces: prev.mesiBounces + (bounced ? 1 : 0),
          lastCore: 'consumer',
          lastSlot: null,
          lastBounce: bounced,
          lastEvent: `Ring EMPTY (head == tail == ${prev.tail}). Consumer yields or polls.`,
          eventTone: 'warn',
          revision: prev.revision + 1,
        };
      }
    } else {
      // Unpadded mode: directly reads head from shared Cache Line #0 (no shadow index)
      if (prev.head === prev.tail) {
        return {
          ...prev,
          lastCore: 'consumer',
          lastSlot: null,
          lastBounce: false,
          lastEvent: `Ring EMPTY (head == tail == ${prev.tail}). Consumer yields or polls.`,
          eventTone: 'warn',
          revision: prev.revision + 1,
        };
      }
    }

    const slotIdx = prev.tail & MASK;
    const msg = prev.slots[slotIdx] ?? '?';
    const nextSlots = [...prev.slots];
    nextSlots[slotIdx] = null;
    const nextTail = prev.tail + 1;

    if (mode === 'unpadded') {
      if (prev.lastWriterCore === 'producer') {
        bounced = true;
        bounceReason =
          'FALSE SHARING! Core 0 owned Cache Line #0 (head); Core 1’s write to tail issued a MESI RFO (Read-For-Ownership) invalidating Core 0’s L1!';
      } else {
        bounced = false;
        bounceReason =
          'Same-core burst: Core 1 already owned Cache Line #0 in M state (0 cross-core bounce). Now click Enqueue (Core 0) to watch Core 0 steal the line via MESI RFO!';
      }
    } else if (!bounced) {
      bounceReason =
        'L1 HIT on Core 1! Consumer updated tail inside private Cache Line #1 and checked local cached_head — zero cross-core invalidation!';
    }

    return {
      ...prev,
      slots: nextSlots,
      tail: nextTail,
      cachedHead,
      mesiBounces: prev.mesiBounces + (bounced ? 1 : 0),
      lastWriterCore: 'consumer',
      lastCore: 'consumer',
      lastSlot: slotIdx,
      lastBounce: bounced,
      lastEvent: `Core 1 Dequeued ${msg} ← slot[${prev.tail} & 7 = ${slotIdx}], store_release(tail = ${nextTail}). ${bounceReason}`,
      eventTone: mode === 'unpadded' && bounced ? 'danger' : 'ok',
      revision: prev.revision + 1,
    };
  };

  const handleEnqueue = (count = 1) => {
    setRing((prev) => {
      let cur = prev;
      for (let i = 0; i < count; i++) {
        cur = enqueueOne(cur, layout);
        if (cur.head - cur.tail === CAPACITY && i < count - 1) break;
      }
      return cur;
    });
  };

  const handleDequeue = (count = 1) => {
    setRing((prev) => {
      let cur = prev;
      for (let i = 0; i < count; i++) {
        cur = dequeueOne(cur, layout);
        if (cur.head === cur.tail && i < count - 1) break;
      }
      return cur;
    });
  };

  const handleModeSwitch = (nextMode: LayoutMode) => {
    setLayout(nextMode);
    setRing((prev) => ({
      ...prev,
      cachedTail: prev.tail,
      cachedHead: prev.head,
      mesiBounces: 0,
      lastWriterCore: prev.lastWriterCore ?? 'producer',
      lastBounce: false,
      lastEvent:
        nextMode === 'padded'
          ? 'Switched to alignas(64) padded layout + shadow indices! Producer (Line #0) and Consumer (Line #1) no longer share a cache line. Reset MESI counter to 0 — now Enqueue & Dequeue!'
          : 'Switched to Unpadded packed layout! head and tail now collide inside Cache Line #0 (bytes 0..63). Reset MESI counter to 0 — alternate Enqueue & Dequeue to watch cross-core MESI RFO bounces!',
      eventTone: nextMode === 'padded' ? 'ok' : 'warn',
      revision: prev.revision + 1,
    }));
  };

  const headSlot = ring.head & MASK;
  const tailSlot = ring.tail & MASK;

  return (
    <CustomLab
      title="Lock-Free SPSC Shared-Memory Ring Buffer (N = 8, Power-of-2)"
      badge="Shared Memory Lab"
      actions={
        <button
          type="button"
          className="step-btn"
          onClick={() => setRing(createInitialRing())}
        >
          <RotateCcw size={13} /> Reset
        </button>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        {/* Controls & Cache-Line Mode Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
          }}
        >
          <div className="prim-controls">
            <button
              type="button"
              className="step-btn primary"
              onClick={() => handleEnqueue(1)}
              disabled={isFull}
            >
              <ArrowDownToLine size={13} /> Enqueue (Core 0)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => handleEnqueue(4)}
              disabled={isFull}
            >
              <Zap size={13} /> Burst ×4
            </button>
            <button
              type="button"
              className="step-btn active"
              onClick={() => handleDequeue(1)}
              disabled={isEmpty}
            >
              <ArrowUpFromLine size={13} /> Dequeue (Core 1)
            </button>
            <button
              type="button"
              className="step-btn"
              onClick={() => handleDequeue(4)}
              disabled={isEmpty}
            >
              Drain ×4
            </button>
          </div>

          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${layout === 'unpadded' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('unpadded')}
            >
              Unpadded (False Sharing)
            </button>
            <button
              type="button"
              className={`step-pill ${layout === 'padded' ? 'active' : ''}`}
              onClick={() => handleModeSwitch('padded')}
            >
              alignas(64) + Shadow Indices
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div
          className={`lab-banner ${
            ring.eventTone === 'ok'
              ? 'lab-banner--ok'
              : ring.eventTone === 'warn'
              ? 'lab-banner--warn'
              : ring.eventTone === 'danger'
              ? 'lab-banner--danger'
              : ''
          }`}
          style={{ fontSize: '0.79rem', lineHeight: 1.45 }}
        >
          <span>{ring.lastEvent}</span>
        </div>

        {/* Ring Buffer 8-Slot Strip */}
        <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.55rem',
            }}
          >
            <div className="panel-box-title" style={{ margin: 0 }}>
              Shared Memory Payload Array — slots[idx &amp; 7]
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span>
                head=<strong style={{ color: 'var(--accent)' }}>{ring.head}</strong> (slot {headSlot})
              </span>
              <span>
                tail=<strong style={{ color: 'var(--purple)' }}>{ring.tail}</strong> (slot {tailSlot})
              </span>
              <span>
                used=<strong>{occupancy}/{CAPACITY}</strong>
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
              gap: '0.4rem',
            }}
          >
            {ring.slots.map((val, idx) => {
              const isHead = headSlot === idx;
              const isTail = tailSlot === idx;
              const occupied = val !== null;
              return (
                <div
                  key={idx}
                  data-ring-slot={idx}
                  style={{
                    border: `1.5px solid ${
                      occupied ? 'var(--accent-border)' : 'var(--border)'
                    }`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.45rem 0.25rem',
                    background: occupied ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.22rem',
                    minHeight: 74,
                  }}
                >
                  <span className="mono" style={{ fontSize: '0.67rem', color: 'var(--text-faint)' }}>
                    [{idx}]
                  </span>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 750,
                      color: occupied ? 'var(--text)' : 'var(--text-faint)',
                    }}
                  >
                    {val ?? '·'}
                  </span>
                  <div style={{ display: 'flex', gap: '0.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {isHead && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          color: '#fff',
                          background: 'var(--accent)',
                          padding: '0.04rem 0.28rem',
                          borderRadius: 3,
                        }}
                      >
                        H
                      </span>
                    )}
                    {isTail && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          color: '#fff',
                          background: 'var(--purple)',
                          padding: '0.04rem 0.28rem',
                          borderRadius: 3,
                        }}
                      >
                        T
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cache-Line Layout & Coherence Visualizer */}
        <div className="lab-grid-2">
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div
              className="panel-box-title"
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}
            >
              <Layers size={13} />
              <span>64-Byte Hardware Cache-Line Layout</span>
            </div>

            {layout === 'unpadded' ? (
              <div
                data-cacheline="shared"
                style={{
                  border: '2px solid var(--danger)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem 0.7rem',
                  background: 'var(--danger-soft)',
                }}
              >
                <div
                  className="mono"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--danger)',
                    marginBottom: '0.4rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Cache Line #0 (Bytes 0..63)</span>
                  <span>SHARED → PING-PONG!</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: '0.35rem' }}>
                  <div
                    className="mono"
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--accent-border)',
                      borderRadius: 4,
                      padding: '0.3rem 0.4rem',
                      fontSize: '0.72rem',
                    }}
                  >
                    <div style={{ color: 'var(--accent)', fontWeight: 700 }}>head = {ring.head}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-faint)' }}>0..7 B (Core 0 W)</div>
                  </div>
                  <div
                    className="mono"
                    style={{
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--purple-border)',
                      borderRadius: 4,
                      padding: '0.3rem 0.4rem',
                      fontSize: '0.72rem',
                    }}
                  >
                    <div style={{ color: 'var(--purple)', fontWeight: 700 }}>tail = {ring.tail}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-faint)' }}>8..15 B (Core 1 W)</div>
                  </div>
                  <div
                    className="mono"
                    style={{
                      background: 'var(--bg-subtle)',
                      border: '1px dashed var(--border-strong)',
                      borderRadius: 4,
                      padding: '0.3rem 0.4rem',
                      fontSize: '0.68rem',
                      color: 'var(--text-faint)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    16..63 B (other fields)
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <div
                  data-cacheline="cl0"
                  style={{
                    border: '1.5px solid var(--accent-border)',
                    borderLeft: '4px solid var(--accent)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.42rem 0.6rem',
                    background: 'var(--accent-soft)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.71rem', fontWeight: 700, color: 'var(--accent)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Cache Line #0 (Bytes 0..63) — Core 0 Owned</span>
                    <span>alignas(64)</span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.2rem' }}>
                    head = <strong>{ring.head}</strong> · cached_tail = <strong>{ring.cachedTail}</strong> · [48 B pad]
                  </div>
                </div>

                <div
                  data-cacheline="cl1"
                  style={{
                    border: '1.5px solid var(--purple-border)',
                    borderLeft: '4px solid var(--purple)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.42rem 0.6rem',
                    background: 'var(--purple-soft)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.71rem', fontWeight: 700, color: 'var(--purple)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Cache Line #1 (Bytes 64..127) — Core 1 Owned</span>
                    <span>alignas(64)</span>
                  </div>
                  <div className="mono" style={{ fontSize: '0.73rem', marginTop: '0.2rem' }}>
                    tail = <strong>{ring.tail}</strong> · cached_head = <strong>{ring.cachedHead}</strong> · [48 B pad]
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Coherence Metrics & Memory Ordering */}
          <div className="panel-box" style={{ padding: '0.75rem 0.9rem' }}>
            <div
              className="panel-box-title"
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem' }}
            >
              <Cpu size={13} />
              <span>Coherence Traffic &amp; Invariants</span>
            </div>
            <div className="kv-list" style={{ fontSize: '0.77rem' }}>
              <div className="kv-row">
                <span>Cross-Core MESI Line Bounces</span>
                <strong
                  className="mono"
                  style={{
                    fontSize: '0.95rem',
                    color: ring.mesiBounces > 0 && layout === 'unpadded' ? 'var(--danger)' : 'var(--ok)',
                  }}
                >
                  {ring.mesiBounces}
                </strong>
              </div>
              <div className="kv-row">
                <span>Producer Publish Order</span>
                <span className="mono" style={{ color: 'var(--accent)' }}>
                  write slot → store_release(head)
                </span>
              </div>
              <div className="kv-row">
                <span>Consumer Observe Order</span>
                <span className="mono" style={{ color: 'var(--purple)' }}>
                  load_acquire(head) → read slot
                </span>
              </div>
              <div className="kv-row">
                <span>Slot Formula / Occupancy</span>
                <span className="mono">
                  idx &amp; 7 · (head - tail) ∈ [0..8]
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
