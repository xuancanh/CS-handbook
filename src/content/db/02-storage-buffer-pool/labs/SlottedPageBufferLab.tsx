import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  ArrowDownUp,
  Database,
  HardDrive,
  Layers,
  Lock,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  StepForward,
  Trash2,
  Unlock,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'slotted' | 'buffer';

/* ============================================================
   Mode A: 8 KiB Slotted Page Simulator
   ============================================================ */

const PAGE_SIZE = 8192;
const HEADER_SIZE = 24;
const SLOT_SIZE = 4; // 4-byte line pointer (offset + length)

interface SlotRecord {
  slotId: number;
  name: string;
  offset: number;
  length: number;
  status: 'live' | 'dead';
  tone: 'accent' | 'ok' | 'purple' | 'teal' | 'warn';
}

interface TuplePreset {
  name: string;
  length: number;
  tone: SlotRecord['tone'];
}

const TUPLE_POOL: TuplePreset[] = [
  { name: 'Alice', length: 920, tone: 'accent' },
  { name: 'Bob', length: 1360, tone: 'warn' },
  { name: 'Charlie', length: 1080, tone: 'ok' },
  { name: 'Diana', length: 1240, tone: 'purple' },
  { name: 'Evan', length: 980, tone: 'teal' },
  { name: 'Farah', length: 1120, tone: 'accent' },
];

function makeInitialSlots(): SlotRecord[] {
  let cursor = PAGE_SIZE;
  return TUPLE_POOL.slice(0, 3).map((tpl, idx) => {
    cursor -= tpl.length;
    return {
      slotId: idx,
      name: tpl.name,
      offset: cursor,
      length: tpl.length,
      status: 'live',
      tone: tpl.tone,
    };
  });
}

function toneVars(tone: SlotRecord['tone']): { bg: string; border: string; fg: string } {
  switch (tone) {
    case 'ok':
      return { bg: 'var(--ok-soft)', border: 'var(--ok)', fg: 'var(--ok)' };
    case 'warn':
      return { bg: 'var(--warn-soft)', border: 'var(--warn)', fg: 'var(--warn)' };
    case 'purple':
      return { bg: 'var(--purple-soft)', border: 'var(--purple)', fg: 'var(--purple)' };
    case 'teal':
      return { bg: 'var(--teal-soft)', border: 'var(--teal)', fg: 'var(--teal)' };
    default:
      return { bg: 'var(--accent-soft)', border: 'var(--accent)', fg: 'var(--accent)' };
  }
}

/* ============================================================
   Mode B: 4-Frame Buffer Pool Eviction Simulator
   ============================================================ */

type EvictionPolicy = 'clock' | 'ring';

interface BufferFrame {
  frameId: number;
  pageId: string;
  isHotOltp: boolean;
  pinCount: number;
  dirty: boolean;
  refBit: 0 | 1;
}

const HOT_PAGES = new Set(['P101', 'P102', 'P103', 'P104']);

function makeInitialFrames(): BufferFrame[] {
  return [
    { frameId: 0, pageId: 'P101', isHotOltp: true, pinCount: 0, dirty: false, refBit: 1 },
    { frameId: 1, pageId: 'P102', isHotOltp: true, pinCount: 0, dirty: true, refBit: 1 },
    { frameId: 2, pageId: 'P103', isHotOltp: true, pinCount: 0, dirty: false, refBit: 1 },
    { frameId: 3, pageId: 'P104', isHotOltp: true, pinCount: 0, dirty: false, refBit: 1 },
  ];
}

export function SlottedPageBufferLab({
  initialMode = 'slotted',
  allowModeSwitch = true,
}: {
  initialMode?: LabMode;
  allowModeSwitch?: boolean;
}) {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>(initialMode);

  /* ---- Mode A State ---- */
  const [slots, setSlots] = useState<SlotRecord[]>(makeInitialSlots);
  const [nextPresetIdx, setNextPresetIdx] = useState(3);
  const [compactedCount, setCompactedCount] = useState(0);
  const [lastSlotEvent, setLastSlotEvent] = useState<{
    tone: 'ok' | 'warn' | 'danger' | 'neutral';
    text: string;
  }>({
    tone: 'neutral',
    text: 'Page 7 starts with Alice (Slot 0), Bob (Slot 1), and Charlie (Slot 2). Delete Bob to create a hole, then click Compact Page.',
  });
  const [animSeqA, setAnimSeqA] = useState(0);
  const pageBarRef = useRef<HTMLDivElement>(null);

  const lower = HEADER_SIZE + slots.length * SLOT_SIZE;
  const upper = slots.length > 0 ? Math.min(...slots.map((s) => s.offset)) : PAGE_SIZE;
  const contiguousFree = Math.max(0, upper - lower);
  const deadHoleBytes = slots
    .filter((s) => s.status === 'dead')
    .reduce((acc, s) => acc + s.length, 0);
  const liveTuples = slots.filter((s) => s.status === 'live');
  const charlieSlot = slots.find((s) => s.name === 'Charlie' && s.status === 'live');

  useGSAP(
    () => {
      if (mode !== 'slotted' || !pageBarRef.current || reducedMotion || animSeqA === 0) return;
      gsap.fromTo(
        pageBarRef.current.querySelectorAll('.sp-tuple-block'),
        { x: -10, opacity: 0.72 },
        { x: 0, opacity: 1, duration: 0.3, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [animSeqA, mode, reducedMotion] }
  );

  const handleInsertTuple = () => {
    const preset = TUPLE_POOL[nextPresetIdx % TUPLE_POOL.length];
    const needed = preset.length + SLOT_SIZE;
    if (contiguousFree < needed) {
      setLastSlotEvent({
        tone: 'danger',
        text:
          deadHoleBytes >= preset.length
            ? `Cannot insert ${preset.name} (${preset.length} B): only ${contiguousFree} B contiguous free! ${deadHoleBytes} B is trapped in dead holes — click Compact Page first.`
            : `Page 7 is full! Only ${contiguousFree} B free, but ${preset.name} needs ${needed} B.`,
      });
      return;
    }

    const newOffset = upper - preset.length;
    const newSlotId = slots.length;
    const newRecord: SlotRecord = {
      slotId: newSlotId,
      name: `${preset.name}${nextPresetIdx >= TUPLE_POOL.length ? `#${nextPresetIdx - 2}` : ''}`,
      offset: newOffset,
      length: preset.length,
      status: 'live',
      tone: preset.tone,
    };
    setSlots((prev) => [...prev, newRecord]);
    setNextPresetIdx((i) => i + 1);
    setAnimSeqA((c) => c + 1);
    setLastSlotEvent({
      tone: 'ok',
      text: `Inserted ${newRecord.name} (${newRecord.length} B) at offset ${newOffset}..${newOffset + newRecord.length}. Assigned RID = (7, ${newSlotId}).`,
    });
  };

  const handleDeleteSlot = (slotId: number) => {
    const target = slots.find((s) => s.slotId === slotId);
    if (!target || target.status === 'dead') return;
    setSlots((prev) =>
      prev.map((s) => (s.slotId === slotId ? { ...s, status: 'dead' } : s))
    );
    setAnimSeqA((c) => c + 1);
    setLastSlotEvent({
      tone: 'warn',
      text: `Deleted ${target.name} at RID (7, ${slotId}). Slot ${slotId} is now a DEAD tombstone, leaving a ${target.length} B fragmented hole at offset ${target.offset}.`,
    });
  };

  const handleDeleteMiddle = () => {
    if (liveTuples.length === 0) return;
    const mid = liveTuples[Math.floor(liveTuples.length / 2)];
    handleDeleteSlot(mid.slotId);
  };

  const handleCompactPage = () => {
    if (deadHoleBytes === 0) {
      setLastSlotEvent({
        tone: 'neutral',
        text: 'No fragmented dead holes to reclaim — live tuples are already packed tightly against offset 8192.',
      });
      return;
    }

    // Repack all live tuples tightly toward PAGE_SIZE while keeping EVERY live slotId unchanged!
    const liveOrdered = [...slots]
      .filter((s) => s.status === 'live')
      .sort((a, b) => b.offset - a.offset);

    let cursor = PAGE_SIZE;
    const newOffsetMap = new Map<number, number>();
    for (const rec of liveOrdered) {
      cursor -= rec.length;
      newOffsetMap.set(rec.slotId, cursor);
    }

    const reclaimed = deadHoleBytes;
    const stillCharlie = liveOrdered.find((r) => r.name === 'Charlie');
    const exampleLive = stillCharlie ?? liveOrdered[0];
    setSlots((prev) =>
      prev.map((s) => {
        if (s.status === 'dead') {
          return { ...s, offset: PAGE_SIZE, length: 0 };
        }
        return { ...s, offset: newOffsetMap.get(s.slotId) ?? s.offset };
      })
    );
    setCompactedCount((c) => c + 1);
    setAnimSeqA((c) => c + 1);
    setLastSlotEvent({
      tone: 'ok',
      text: exampleLive
        ? `Compacted Page 7! Reclaimed ${reclaimed} B into contiguous free space. Every live RID (including ${exampleLive.name} at (7, ${exampleLive.slotId})) stayed 100% unchanged — 0 external index updates!`
        : `Compacted Page 7! Reclaimed ${reclaimed} B of dead holes back into contiguous free space.`,
    });
  };

  const handleResetSlotted = () => {
    setSlots(makeInitialSlots());
    setNextPresetIdx(3);
    setCompactedCount(0);
    setAnimSeqA((c) => c + 1);
    setLastSlotEvent({
      tone: 'neutral',
      text: 'Reset Page 7 to initial state: Alice (Slot 0), Bob (Slot 1), Charlie (Slot 2).',
    });
  };

  /* ---- Mode B State ---- */
  const [policy, setPolicy] = useState<EvictionPolicy>('clock');
  const [frames, setFrames] = useState<BufferFrame[]>(makeInitialFrames);
  const [clockHand, setClockHand] = useState(0);
  const [selectedFrame, setSelectedFrame] = useState(1);
  const [nextFetchNum, setNextFetchNum] = useState(201);
  const [nextScanNum, setNextScanNum] = useState(1);
  const [isScanning, setIsScanning] = useState(false);
  const [stats, setStats] = useState({ hits: 0, diskReads: 0, dirtyFlushes: 0 });
  const [lastBufEvent, setLastBufEvent] = useState<{
    tone: 'ok' | 'warn' | 'danger' | 'neutral';
    text: string;
  }>({
    tone: 'neutral',
    text: '4 frames hold hot OLTP pages P101–P104 (P102 is dirty). Step 1 scan page at a time or run a 10-page Sequential Scan to compare Clock-Sweep vs. Ring-Buffer protection.',
  });
  const [animSeqB, setAnimSeqB] = useState(0);
  const framesWrapRef = useRef<HTMLDivElement>(null);
  const scanTimerRef = useRef<number | null>(null);

  const stopScanAnimation = () => {
    if (scanTimerRef.current !== null) {
      window.clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      if (scanTimerRef.current !== null) {
        window.clearInterval(scanTimerRef.current);
      }
    };
  }, []);

  useGSAP(
    () => {
      if (mode !== 'buffer' || !framesWrapRef.current || reducedMotion || animSeqB === 0) return;
      gsap.fromTo(
        framesWrapRef.current.querySelectorAll('.bp-frame-card'),
        { scale: 0.97 },
        { scale: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out' }
      );
    },
    { dependencies: [animSeqB, mode, reducedMotion] }
  );

  const simulateFetchStep = (
    curFrames: BufferFrame[],
    curHand: number,
    pid: string,
    isSeqScan: boolean,
    currentPolicy: EvictionPolicy
  ) => {
    const nextFrames = curFrames.map((f) => ({ ...f }));
    let hand = curHand;

    const existing = nextFrames.find((f) => f.pageId === pid);
    if (existing) {
      existing.refBit = 1;
      return {
        nextFrames,
        hand,
        hit: true,
        read: false,
        flushed: false,
        blockedByPin: false,
        evicted: '',
        victimIdx: existing.frameId,
        clearedRefFrames: [] as number[],
      };
    }

    if (isSeqScan && currentPolicy === 'ring') {
      const ringIdx = nextFrames[3].pinCount === 0 ? 3 : nextFrames.findIndex((f) => f.pinCount === 0);
      if (ringIdx === -1) {
        return {
          nextFrames,
          hand,
          hit: false,
          read: false,
          flushed: false,
          blockedByPin: true,
          evicted: '',
          victimIdx: -1,
          clearedRefFrames: [] as number[],
        };
      }
      const victim = nextFrames[ringIdx];
      const flushed = victim.dirty;
      nextFrames[ringIdx] = {
        frameId: ringIdx,
        pageId: pid,
        isHotOltp: HOT_PAGES.has(pid),
        pinCount: 0,
        dirty: false,
        refBit: 0,
      };
      return {
        nextFrames,
        hand,
        hit: false,
        read: true,
        flushed,
        blockedByPin: false,
        evicted: victim.pageId,
        victimIdx: ringIdx,
        clearedRefFrames: [] as number[],
      };
    }

    // Standard Clock-Sweep: scan up to 2 full rotations skipping pinned frames
    let victimIdx = -1;
    const clearedRefFrames: number[] = [];
    for (let tries = 0; tries < nextFrames.length * 3; tries++) {
      const cand = nextFrames[hand];
      if (cand.pinCount > 0) {
        hand = (hand + 1) % nextFrames.length;
        continue;
      }
      if (cand.refBit === 1) {
        cand.refBit = 0; // Second chance: clear ref bit and advance hand
        clearedRefFrames.push(hand);
        hand = (hand + 1) % nextFrames.length;
      } else {
        victimIdx = hand;
        hand = (hand + 1) % nextFrames.length;
        break;
      }
    }

    if (victimIdx === -1) {
      return {
        nextFrames,
        hand,
        hit: false,
        read: false,
        flushed: false,
        blockedByPin: true,
        evicted: '',
        victimIdx: -1,
        clearedRefFrames,
      };
    }

    const victim = nextFrames[victimIdx];
    const flushed = victim.dirty;
    nextFrames[victimIdx] = {
      frameId: victimIdx,
      pageId: pid,
      isHotOltp: HOT_PAGES.has(pid),
      pinCount: 0,
      dirty: false,
      refBit: 1,
    };
    return {
      nextFrames,
      hand,
      hit: false,
      read: true,
      flushed,
      blockedByPin: false,
      evicted: victim.pageId,
      victimIdx,
      clearedRefFrames,
    };
  };

  const fetchPagesIntoPool = (
    pageIds: string[],
    isSeqScan: boolean,
    currentPolicy: EvictionPolicy
  ) => {
    let curFrames = frames.map((f) => ({ ...f }));
    let hand = clockHand;
    let hits = 0;
    let reads = 0;
    let flushes = 0;
    const evictedNames: string[] = [];
    const ringFramesUsed = new Set<number>();
    let lastClearedRefs: number[] = [];
    let lastVictimIdx = -1;
    let blockedByPin = false;

    for (const pid of pageIds) {
      const res = simulateFetchStep(curFrames, hand, pid, isSeqScan, currentPolicy);
      curFrames = res.nextFrames;
      hand = res.hand;
      if (res.blockedByPin) {
        blockedByPin = true;
        break;
      }
      if (res.hit) hits += 1;
      if (res.read) reads += 1;
      if (res.flushed) flushes += 1;
      if (res.evicted) evictedNames.push(res.evicted);
      if (isSeqScan && currentPolicy === 'ring' && res.victimIdx >= 0) {
        ringFramesUsed.add(res.victimIdx);
      }
      lastClearedRefs = res.clearedRefFrames;
      lastVictimIdx = res.victimIdx;
    }

    setFrames(curFrames);
    setClockHand(hand);
    setStats((s) => ({
      hits: s.hits + hits,
      diskReads: s.diskReads + reads,
      dirtyFlushes: s.dirtyFlushes + flushes,
    }));
    setAnimSeqB((c) => c + 1);

    if (blockedByPin) {
      setLastBufEvent({
        tone: 'danger',
        text: 'Buffer Pool Exhausted! Every frame has pin_count > 0 — unpin at least one frame before fetching a new page.',
      });
      return;
    }

    if (isSeqScan && pageIds.length > 1) {
      const survivingHot = curFrames.filter((f) => f.isHotOltp).length;
      if (currentPolicy === 'clock') {
        setLastBufEvent({
          tone: survivingHot === 0 ? 'danger' : 'warn',
          text: `Sequential Flooding! ${pageIds.length}-page scan (${pageIds[0]}..${pageIds[pageIds.length - 1]}) swept all frames via Clock-Sweep (${reads} reads, ${flushes} dirty flushes). Surviving hot OLTP pages: ${survivingHot} / 4.`,
        });
      } else {
        const ringFrameList = Array.from(ringFramesUsed)
          .sort((a, b) => a - b)
          .map((idx) => `Frame ${idx}`)
          .join(', ');
        setLastBufEvent({
          tone: 'ok',
          text: `Ring-Buffer Protected! ${pageIds.length}-page scan recycled exclusively inside ${ringFrameList || 'Frame 3'} (${reads} reads, ${flushes} flushes). ${survivingHot} / 4 hot OLTP pages remained cached (resident) in RAM!`,
        });
      }
    } else if (isSeqScan && pageIds.length === 1) {
      const pid = pageIds[0];
      const evicted = evictedNames[0] ?? '';
      const survivingHot = curFrames.filter((f) => f.isHotOltp).length;
      if (currentPolicy === 'ring') {
        setLastBufEvent({
          tone: 'ok',
          text: `Scan step ${pid}: confined to ring slot Frame ${lastVictimIdx} (evicted ${evicted}${flushes > 0 ? ', dirty flushed' : ''}). ${survivingHot} / 4 hot OLTP pages remain cached in RAM.`,
        });
      } else {
        const clearNote =
          lastClearedRefs.length > 0
            ? ` Clock cleared ref_bit 1→0 on F${lastClearedRefs.join(', F')} before evicting ${evicted} from Frame ${lastVictimIdx}.`
            : ` Clock evicted ${evicted} (ref_bit=0) from Frame ${lastVictimIdx}.`;
        setLastBufEvent({
          tone: survivingHot < 3 ? 'danger' : 'warn',
          text: `Scan step ${pid}:${clearNote}${flushes > 0 ? ' (Dirty page flushed first!)' : ''} Hot OLTP resident: ${survivingHot}/4.`,
        });
      }
    } else if (hits > 0) {
      setLastBufEvent({
        tone: 'ok',
        text: `Buffer Hit on ${pageIds[0]}! Page Table returned frame immediately (ref_bit set to 1, 0 disk I/O).`,
      });
    } else {
      const evicted = evictedNames[0] ?? '';
      const clearNote =
        lastClearedRefs.length > 0
          ? ` (cleared ref_bit on F${lastClearedRefs.join(', F')} first)`
          : '';
      setLastBufEvent({
        tone: flushes > 0 ? 'warn' : 'ok',
        text: `Fetched ${pageIds[0]} from disk into Frame ${lastVictimIdx}. Clock hand evicted ${evicted}${clearNote}${flushes > 0 ? ' — flushed dirty page to disk first!' : ''}.`,
      });
    }
  };

  const handleFetchSingle = (pid?: string) => {
    stopScanAnimation();
    const target = pid ?? `P${nextFetchNum}`;
    if (!pid) setNextFetchNum((n) => n + 1);
    fetchPagesIntoPool([target], false, policy);
  };

  const handleStepScanPage = () => {
    stopScanAnimation();
    const pid = `S${nextScanNum}`;
    setNextScanNum((n) => n + 1);
    fetchPagesIntoPool([pid], true, policy);
  };

  const handleTogglePin = () => {
    stopScanAnimation();
    const f = frames[selectedFrame];
    const nextPin = f.pinCount === 0 ? 1 : 0;
    setFrames((prev) =>
      prev.map((fr) => (fr.frameId === selectedFrame ? { ...fr, pinCount: nextPin } : fr))
    );
    setAnimSeqB((c) => c + 1);
    setLastBufEvent({
      tone: nextPin > 0 ? 'ok' : 'neutral',
      text:
        nextPin > 0
          ? `Pinned Frame ${selectedFrame} (${f.pageId}): pin_count = 1. Replacement policy MUST skip this frame until unpinned.`
          : `Unpinned Frame ${selectedFrame} (${f.pageId}): pin_count = 0. Frame is now eligible for eviction.`,
    });
  };

  const handleSetDirty = () => {
    stopScanAnimation();
    const f = frames[selectedFrame];
    setFrames((prev) =>
      prev.map((fr) =>
        fr.frameId === selectedFrame ? { ...fr, dirty: true, refBit: 1 } : fr
      )
    );
    setAnimSeqB((c) => c + 1);
    setLastBufEvent({
      tone: 'warn',
      text: `Modified tuple on Frame ${selectedFrame} (${f.pageId}): dirty = 1. Must flush to disk before eviction.`,
    });
  };

  const handleSeqScan = () => {
    stopScanAnimation();
    const scanPages = Array.from({ length: 10 }, (_, i) => `S${i + 1}`);
    if (reducedMotion) {
      fetchPagesIntoPool(scanPages, true, policy);
      setNextScanNum(11);
      return;
    }

    // Animated stepped playback so readers watch Clock-Sweep clear ref_bits & advance
    let curFrames = frames.map((f) => ({ ...f }));
    let hand = clockHand;
    let stepIdx = 0;
    let totalReads = 0;
    let totalFlushes = 0;
    const ringFramesUsed = new Set<number>();
    const activePolicy = policy;

    setIsScanning(true);
    const runOneStep = () => {
      if (stepIdx >= scanPages.length) {
        stopScanAnimation();
        const survivingHot = curFrames.filter((f) => f.isHotOltp).length;
        if (activePolicy === 'clock') {
          setLastBufEvent({
            tone: survivingHot === 0 ? 'danger' : 'warn',
            text: `Sequential Flooding complete! 10-page scan (S1..S10) swept frames via Clock-Sweep (${totalReads} reads, ${totalFlushes} dirty flushes). Surviving hot OLTP pages: ${survivingHot} / 4.`,
          });
        } else {
          const ringFrameList = Array.from(ringFramesUsed)
            .sort((a, b) => a - b)
            .map((idx) => `Frame ${idx}`)
            .join(', ');
          setLastBufEvent({
            tone: 'ok',
            text: `Ring-Buffer Protected! 10-page scan recycled exclusively inside ${ringFrameList || 'Frame 3'} (${totalReads} reads, ${totalFlushes} flushes). ${survivingHot} / 4 hot OLTP pages remained cached (resident) in RAM!`,
          });
        }
        return;
      }

      const pid = scanPages[stepIdx];
      stepIdx += 1;
      const res = simulateFetchStep(curFrames, hand, pid, true, activePolicy);
      curFrames = res.nextFrames;
      hand = res.hand;

      if (res.blockedByPin) {
        stopScanAnimation();
        setLastBufEvent({
          tone: 'danger',
          text: 'Buffer Pool Exhausted! Every frame has pin_count > 0 — unpin at least one frame before scanning.',
        });
        return;
      }

      if (res.read) totalReads += 1;
      if (res.flushed) totalFlushes += 1;
      if (activePolicy === 'ring' && res.victimIdx >= 0) ringFramesUsed.add(res.victimIdx);

      setFrames(curFrames.map((f) => ({ ...f })));
      setClockHand(hand);
      setNextScanNum(stepIdx + 1);
      setStats((s) => ({
        hits: s.hits + (res.hit ? 1 : 0),
        diskReads: s.diskReads + (res.read ? 1 : 0),
        dirtyFlushes: s.dirtyFlushes + (res.flushed ? 1 : 0),
      }));
      setAnimSeqB((c) => c + 1);

      const survivingHot = curFrames.filter((f) => f.isHotOltp).length;
      if (activePolicy === 'ring') {
        setLastBufEvent({
          tone: 'ok',
          text: `Scanning ${pid} (${stepIdx}/10) into ring Frame ${res.victimIdx} (evicted ${res.evicted}). ${survivingHot}/4 hot OLTP pages remain cached in RAM.`,
        });
      } else {
        const clearNote =
          res.clearedRefFrames.length > 0
            ? ` cleared ref_bit on F${res.clearedRefFrames.join(', F')} →`
            : '';
        setLastBufEvent({
          tone: survivingHot < 3 ? 'danger' : 'warn',
          text: `Scanning ${pid} (${stepIdx}/10):${clearNote} evicted ${res.evicted} from Frame ${res.victimIdx}${res.flushed ? ' (dirty flushed!)' : ''}. Hot OLTP resident: ${survivingHot}/4.`,
        });
      }
    };

    runOneStep();
    scanTimerRef.current = window.setInterval(runOneStep, 220);
  };

  const handleResetBuffer = (nextPol?: EvictionPolicy) => {
    stopScanAnimation();
    if (nextPol) setPolicy(nextPol);
    setFrames(makeInitialFrames());
    setClockHand(0);
    setSelectedFrame(1);
    setNextFetchNum(201);
    setNextScanNum(1);
    setStats({ hits: 0, diskReads: 0, dirtyFlushes: 0 });
    setAnimSeqB((c) => c + 1);
    setLastBufEvent({
      tone: 'neutral',
      text: `Reset 4-frame pool with hot OLTP pages P101–P104 (${(nextPol ?? policy) === 'ring' ? 'Ring-Buffer Scan Protection' : 'Standard Clock-Sweep'} active).`,
    });
  };

  // Ordered physical segments inside the 8 KiB page for Mode A rendering
  const sortedPhysicalSlots = [...slots]
    .filter((s) => s.length > 0)
    .sort((a, b) => a.offset - b.offset);

  const survivingHotCount = frames.filter((f) => f.isHotOltp).length;

  return (
    <CustomLab
      title={
        mode === 'slotted'
          ? 'Slotted Page Layout & Compaction Lab (8 KiB Page 7)'
          : 'Buffer Pool Eviction & Sequential-Scan Lab (4 Frames)'
      }
      badge={mode === 'slotted' ? 'Mode A · Storage Page' : 'Mode B · Buffer Pool'}
      actions={
        allowModeSwitch ? (
          <div className="prim-controls">
            <button
              type="button"
              className={`step-btn ${mode === 'slotted' ? 'active' : ''}`}
              onClick={() => {
                stopScanAnimation();
                setMode('slotted');
              }}
            >
              <Layers size={13} /> Slotted Page
            </button>
            <button
              type="button"
              className={`step-btn ${mode === 'buffer' ? 'active' : ''}`}
              onClick={() => setMode('buffer')}
            >
              <Database size={13} /> Buffer Pool Eviction
            </button>
          </div>
        ) : undefined
      }
    >
      {mode === 'slotted' ? (
        <>
          {/* Mode A Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="prim-controls">
              <button type="button" className="step-btn primary" onClick={handleInsertTuple}>
                <Plus size={13} /> Insert Tuple ({TUPLE_POOL[nextPresetIdx % TUPLE_POOL.length].name})
              </button>
              <button
                type="button"
                className="step-btn"
                disabled={liveTuples.length === 0}
                onClick={handleDeleteMiddle}
              >
                <Trash2 size={13} /> Delete Middle Tuple
              </button>
              <button
                type="button"
                className={`step-btn ${deadHoleBytes > 0 ? 'active' : ''}`}
                disabled={deadHoleBytes === 0}
                onClick={handleCompactPage}
              >
                <ArrowDownUp size={13} /> Compact Page
              </button>
              <button type="button" className="step-btn" onClick={handleResetSlotted}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              lower={lower} B · upper={upper} B · free={contiguousFree} B · holes={deadHoleBytes} B
            </div>
          </div>

          {/* 8 KiB Physical Byte Bar */}
          <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', marginBottom: '0.35rem' }}>
              <span className="mono" style={{ fontWeight: 700, color: 'var(--text)' }}>
                0 B (Page Header + Slot Directory →)
              </span>
              <span className="mono" style={{ color: 'var(--text-muted)' }}>
                8,192 B (← Variable-Length Tuples)
              </span>
            </div>

            <div
              ref={pageBarRef}
              style={{
                display: 'flex',
                width: '100%',
                height: '54px',
                borderRadius: 'var(--radius-sm)',
                border: '1.5px solid var(--border-strong)',
                overflow: 'hidden',
                background: 'var(--bg-subtle)',
              }}
            >
              {/* Header */}
              <div
                style={{
                  width: '7%',
                  minWidth: '48px',
                  background: 'var(--bg-muted)',
                  borderRight: '1px solid var(--border-strong)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                }}
                title="Page Header (24 B)"
              >
                <span>HDR</span>
                <span className="mono" style={{ fontSize: '0.63rem', color: 'var(--text-muted)' }}>24B</span>
              </div>

              {/* Slot Directory */}
              <div
                style={{
                  width: `${Math.max(14, Math.min(28, slots.length * 4.5))}%`,
                  background: 'var(--accent-soft)',
                  borderRight: '2px dashed var(--accent)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '2px',
                  padding: '2px 4px',
                  overflowY: 'auto',
                }}
                title="Slot Directory (4 bytes per slot)"
              >
                {slots.map((s) => (
                  <span
                    key={s.slotId}
                    className="mono"
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      padding: '1px 3px',
                      borderRadius: '3px',
                      background: s.status === 'dead' ? 'var(--danger-soft)' : 'var(--bg-elevated)',
                      color: s.status === 'dead' ? 'var(--danger)' : 'var(--accent)',
                      border: `1px solid ${s.status === 'dead' ? 'var(--danger-border)' : 'var(--accent-border)'}`,
                    }}
                  >
                    S{s.slotId}
                  </span>
                ))}
              </div>

              {/* Contiguous Free Space */}
              <div
                style={{
                  flex: Math.max(contiguousFree, 450),
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  padding: '0 6px',
                  minWidth: '72px',
                }}
              >
                <span style={{ fontWeight: 600 }}>Free Space</span>
                <span className="mono" style={{ fontSize: '0.69rem' }}>{contiguousFree} B</span>
              </div>

              {/* Tuple Data Region (from upper to 8192) */}
              {sortedPhysicalSlots.map((rec) => {
                const tv = toneVars(rec.tone);
                const isDead = rec.status === 'dead';
                return (
                  <div
                    key={`phys-${rec.slotId}`}
                    className="sp-tuple-block"
                    style={{
                      flex: rec.length,
                      minWidth: '58px',
                      background: isDead ? 'var(--danger-soft)' : tv.bg,
                      borderLeft: isDead
                        ? '1.5px dashed var(--danger)'
                        : `1.5px solid ${tv.border}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 4px',
                      color: isDead ? 'var(--danger)' : tv.fg,
                      fontSize: '0.7rem',
                    }}
                    title={`${rec.name}: offset ${rec.offset}..${rec.offset + rec.length} (${rec.length} B)`}
                  >
                    <span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {isDead ? `HOLE` : rec.name}
                    </span>
                    <span className="mono" style={{ fontSize: '0.64rem', opacity: 0.9 }}>
                      {isDead ? `${rec.length}B` : `@${rec.offset}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Slot Directory Table + External Index View */}
          <div className="lab-grid-2">
            <div className="panel-box" style={{ padding: '0.7rem 0.85rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                Slot Directory ({slots.length} slots — Click Del to Tombstone)
              </div>
              <div style={{ maxHeight: '162px', overflowY: 'auto' }}>
                <table className="state-trace-table" style={{ fontSize: '0.77rem' }}>
                <thead>
                  <tr>
                    <th>RID</th>
                    <th>Tuple</th>
                    <th>Offset</th>
                    <th>Len</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {slots.map((s) => (
                    <tr key={s.slotId}>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        (7, {s.slotId})
                      </td>
                      <td>
                        <span
                          style={{
                            fontWeight: 600,
                            color: s.status === 'dead' ? 'var(--danger)' : 'var(--text)',
                            textDecoration: s.status === 'dead' ? 'line-through' : 'none',
                          }}
                        >
                          {s.name}
                        </span>{' '}
                        <span
                          className="mono"
                          style={{
                            fontSize: '0.68rem',
                            color: s.status === 'dead' ? 'var(--danger)' : 'var(--ok)',
                          }}
                        >
                          [{s.status === 'dead' ? 'DEAD' : 'LIVE'}]
                        </span>
                      </td>
                      <td className="mono">{s.status === 'dead' ? '—' : s.offset}</td>
                      <td className="mono">{s.status === 'dead' ? '0' : `${s.length}B`}</td>
                      <td>
                        <button
                          type="button"
                          className="step-btn"
                          style={{ padding: '0.12rem 0.4rem', fontSize: '0.7rem' }}
                          disabled={s.status === 'dead'}
                          onClick={() => handleDeleteSlot(s.slotId)}
                        >
                          Del
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.7rem 0.85rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.5rem' }}>
              <div>
                <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                  External Secondary Index (On Disk)
                </div>
                <div className="kv-list" style={{ fontSize: '0.79rem' }}>
                  <div className="kv-row">
                    <span>Index Entry Key</span>
                    <strong className="mono">&quot;Charlie&quot;</strong>
                  </div>
                  <div className="kv-row">
                    <span>Stored Record Pointer (RID)</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      (page 7, slot 2)
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Current Byte Offset on Page 7</span>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {charlieSlot ? `offset ${charlieSlot.offset}` : 'deleted'}
                    </strong>
                  </div>
                  <div className="kv-row">
                    <span>Index Pages Rewritten by Compaction</span>
                    <strong className="mono" style={{ color: 'var(--ok)' }}>
                      0 writes ({compactedCount} compactions)
                    </strong>
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--ok-soft)',
                  border: '1px solid var(--ok-border)',
                  borderRadius: 'var(--radius-xs)',
                  padding: '0.45rem 0.6rem',
                }}
              >
                <strong>Invariant:</strong> External indexes point to <code className="mono">(page_id, slot_num)</code> — never raw byte offsets. Compaction only rewrites the 4-byte slot offset inside Page 7.
              </div>
            </div>
          </div>

          <div
            className={`lab-banner ${
              lastSlotEvent.tone === 'ok'
                ? 'lab-banner--ok'
                : lastSlotEvent.tone === 'warn'
                ? 'lab-banner--warn'
                : lastSlotEvent.tone === 'danger'
                ? 'lab-banner--danger'
                : ''
            }`}
            style={{ fontSize: '0.8rem' }}
          >
            <span>{lastSlotEvent.text}</span>
          </div>
        </>
      ) : (
        <>
          {/* Mode B Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="step-pills">
              <button
                type="button"
                className={`step-pill ${policy === 'clock' ? 'active' : ''}`}
                onClick={() => handleResetBuffer('clock')}
              >
                Standard Clock-Sweep
              </button>
              <button
                type="button"
                className={`step-pill ${policy === 'ring' ? 'active' : ''}`}
                onClick={() => handleResetBuffer('ring')}
              >
                Clock + Ring-Buffer Scan Protection
              </button>
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Hits: {stats.hits} · Disk Reads: {stats.diskReads} · Dirty Flushes: {stats.dirtyFlushes} · Hot OLTP Alive:{' '}
              <strong style={{ color: survivingHotCount >= 3 ? 'var(--ok)' : 'var(--danger)' }}>
                {survivingHotCount}/4
              </strong>
            </div>
          </div>

          <div className="prim-controls">
            <button type="button" className="step-btn primary" onClick={() => handleFetchSingle()}>
              <HardDrive size={13} /> Fetch New Page (P{nextFetchNum})
            </button>
            <button type="button" className="step-btn" onClick={() => handleFetchSingle('P101')}>
              Hit Hot P101
            </button>
            <button type="button" className="step-btn" onClick={handleTogglePin}>
              {frames[selectedFrame].pinCount > 0 ? <Unlock size={13} /> : <Lock size={13} />}{' '}
              {frames[selectedFrame].pinCount > 0 ? 'Unpin' : 'Pin'} Frame {selectedFrame}
            </button>
            <button type="button" className="step-btn" onClick={handleSetDirty}>
              <Pencil size={13} /> Modify (Dirty) F{selectedFrame}
            </button>
            <button type="button" className="step-btn" onClick={handleStepScanPage}>
              <StepForward size={13} /> Step Scan (S{nextScanNum})
            </button>
            <button
              type="button"
              className="step-btn danger-active"
              disabled={isScanning}
              onClick={handleSeqScan}
            >
              <Play size={13} /> {isScanning ? 'Scanning…' : 'Sequential Scan (10 pages)'}
            </button>
            <button type="button" className="step-btn" onClick={() => handleResetBuffer()}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          {/* 4-Frame Buffer Pool Grid */}
          <div ref={framesWrapRef} className="lab-grid-4">
            {frames.map((f) => {
              const isSelected = f.frameId === selectedFrame;
              const isHand = clockHand === f.frameId;
              const isRingSlot = policy === 'ring' && f.frameId === 3;
              return (
                <button
                  key={f.frameId}
                  type="button"
                  className="bp-frame-card panel-box"
                  onClick={() => setSelectedFrame(f.frameId)}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: '0.7rem 0.8rem',
                    borderWidth: isSelected ? '2px' : '1px',
                    borderColor: isSelected
                      ? 'var(--accent)'
                      : f.isHotOltp
                      ? 'var(--ok-border)'
                      : 'var(--border-strong)',
                    background: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      FRAME {f.frameId}
                    </span>
                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                      {isRingSlot && (
                        <span className="mono" style={{ fontSize: '0.64rem', fontWeight: 700, color: 'var(--purple)', background: 'var(--purple-soft)', padding: '1px 5px', borderRadius: '4px' }}>
                          RING
                        </span>
                      )}
                      {isHand && (
                        <span className="mono" style={{ fontSize: '0.64rem', fontWeight: 700, color: 'var(--accent)', background: 'var(--bg-subtle)', padding: '1px 5px', borderRadius: '4px', border: '1px solid var(--accent-border)' }}>
                          ◀ HAND
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mono" style={{ fontSize: '1.15rem', fontWeight: 750, color: f.isHotOltp ? 'var(--ok)' : 'var(--warn)' }}>
                    {f.pageId}
                  </div>
                  <div style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                    {f.isHotOltp ? 'Hot OLTP Page' : f.pageId.startsWith('S') ? 'Seq Scan Page' : 'Ad-hoc Page'}
                  </div>

                  <div className="kv-list" style={{ fontSize: '0.74rem', gap: '0.2rem' }}>
                    <div className="kv-row">
                      <span>pin_count</span>
                      <strong className="mono" style={{ color: f.pinCount > 0 ? 'var(--purple)' : 'var(--text)' }}>
                        {f.pinCount} {f.pinCount > 0 ? '(PINNED)' : ''}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>dirty</span>
                      <strong className="mono" style={{ color: f.dirty ? 'var(--danger)' : 'var(--ok)' }}>
                        {f.dirty ? '1 (DIRTY)' : '0 (clean)'}
                      </strong>
                    </div>
                    <div className="kv-row">
                      <span>clock ref</span>
                      <strong className="mono" style={{ color: f.refBit ? 'var(--accent)' : 'var(--text-muted)' }}>
                        {f.refBit}
                      </strong>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className={`lab-banner ${
              lastBufEvent.tone === 'ok'
                ? 'lab-banner--ok'
                : lastBufEvent.tone === 'warn'
                ? 'lab-banner--warn'
                : lastBufEvent.tone === 'danger'
                ? 'lab-banner--danger'
                : ''
            }`}
            style={{ fontSize: '0.8rem' }}
          >
            <span>{lastBufEvent.text}</span>
          </div>
        </>
      )}
    </CustomLab>
  );
}
