import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Camera,
  CheckCircle2,
  Cpu,
  Flame,
  HardDrive,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'zfs' | 'f2fs';

/* ============================================================================
 * Mode 1: OpenZFS Merkle CoW & Atomic Uberblock Commit State
 * ============================================================================ */

interface DiskSlot {
  slot: number;
  label: string;
  txg: number;
  checksum: string;
  status: 'free' | 'live' | 'shadow' | 'snapshot' | 'corrupt';
}

interface ZfsSnapshotState {
  txg: number;
  pinnedSlots: number[];
  label: string;
}

interface ZfsState {
  committedTxg: number;
  stagedTxg: number | null;
  uberSlot: number; // 0..3
  liveD2Slot: number;
  liveL1RightSlot: number;
  liveRootSlot: number;
  stagedD2Slot: number | null;
  stagedL1RightSlot: number | null;
  stagedRootSlot: number | null;
  d1Corrupted: boolean;
  d1HealedCount: number;
  snapshot: ZfsSnapshotState | null;
  slots: DiskSlot[];
  banner: string;
  bannerTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

function makeHash(seed: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 6);
}

function createInitialZfs(): ZfsState {
  const slots: DiskSlot[] = Array.from({ length: 12 }, (_, i) => ({
    slot: i,
    label: 'Free',
    txg: 0,
    checksum: '------',
    status: 'free',
  }));
  slots[0] = { slot: 0, label: 'Root (MOS)', txg: 41, checksum: makeHash('root-41'), status: 'live' };
  slots[1] = { slot: 1, label: 'L1-Left', txg: 41, checksum: makeHash('l1L-41'), status: 'live' };
  slots[2] = { slot: 2, label: 'L1-Right', txg: 41, checksum: makeHash('l1R-41'), status: 'live' };
  slots[3] = { slot: 3, label: 'Data D0', txg: 41, checksum: makeHash('d0-41'), status: 'live' };
  slots[4] = { slot: 4, label: 'Data D1', txg: 41, checksum: makeHash('d1-41'), status: 'live' };
  slots[5] = { slot: 5, label: 'Data D2', txg: 41, checksum: makeHash('d2-41'), status: 'live' };

  return {
    committedTxg: 41,
    stagedTxg: null,
    uberSlot: 1,
    liveD2Slot: 5,
    liveL1RightSlot: 2,
    liveRootSlot: 0,
    stagedD2Slot: null,
    stagedL1RightSlot: null,
    stagedRootSlot: null,
    d1Corrupted: false,
    d1HealedCount: 0,
    snapshot: null,
    slots,
    banner:
      'Committed TXG 41: Uberblock[1] points to Root@S0. Every parent blkptr_t stores the child’s Fletcher4/SHA-256 checksum (Merkle tree).',
    bannerTone: 'default',
    revision: 0,
  };
}

/* ============================================================================
 * Mode 2: F2FS NAT & 6-Log Temperature Separation State
 * ============================================================================ */

type TempClass = 'hot-data' | 'cold-data' | 'hot-node';

interface F2fsBlock {
  temp: TempClass | 'empty' | 'stale';
  label: string;
  valid: boolean;
}

interface F2fsSegment {
  id: number;
  assignedTo: TempClass | 'free';
  blocks: F2fsBlock[];
}

interface NatEntry {
  nid: number;
  role: string;
  segId: number;
  blkIdx: number;
  version: number;
}

interface F2fsState {
  segments: F2fsSegment[];
  nat: NatEntry[];
  logicalWrites: number;
  flashWrites: number;
  erasedSegs: number;
  nextDataVer: number;
  banner: string;
  bannerTone: 'default' | 'ok' | 'warn' | 'danger';
  revision: number;
}

const SEG_CAP = 6;

function makeEmptySegment(id: number): F2fsSegment {
  return {
    id,
    assignedTo: 'free',
    blocks: Array.from({ length: SEG_CAP }, () => ({
      temp: 'empty',
      label: '—',
      valid: false,
    })),
  };
}

function createInitialF2fs(): F2fsState {
  const segments = Array.from({ length: 6 }, (_, i) => makeEmptySegment(i));
  segments[0].assignedTo = 'hot-data';
  segments[0].blocks[0] = { temp: 'hot-data', label: 'WAL#1', valid: true };
  segments[0].blocks[1] = { temp: 'hot-data', label: 'Tmp#1', valid: true };

  segments[1].assignedTo = 'cold-data';
  segments[1].blocks[0] = { temp: 'cold-data', label: 'Vid#1', valid: true };
  segments[1].blocks[1] = { temp: 'cold-data', label: 'Model#1', valid: true };

  segments[2].assignedTo = 'hot-node';
  segments[2].blocks[0] = { temp: 'hot-node', label: 'dnode10', valid: true };

  return {
    segments,
    nat: [
      { nid: 10, role: 'Direct Node (dnode10)', segId: 2, blkIdx: 0, version: 1 },
      { nid: 11, role: 'Inode (file.db)', segId: 2, blkIdx: 0, version: 1 },
    ],
    logicalWrites: 5,
    flashWrites: 5,
    erasedSegs: 0,
    nextDataVer: 2,
    banner:
      'F2FS separates Hot Data (Seg 0), Cold Data (Seg 1), and Hot Nodes (Seg 2). NAT translates stable NIDs → physical blocks so leaf updates never trigger a wandering tree.',
    bannerTone: 'default',
    revision: 0,
  };
}

export function CowZfsF2fsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('zfs');
  const [zfs, setZfs] = useState<ZfsState>(createInitialZfs);
  const [f2fs, setF2fs] = useState<F2fsState>(createInitialF2fs);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rev = mode === 'zfs' ? zfs.revision : f2fs.revision;
    if (reducedMotion || rev === 0 || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-lab-pulse="true"]',
        { boxShadow: '0 0 0 2px var(--accent)' },
        { boxShadow: '0 0 0 0px transparent', duration: 0.45, ease: 'power2.out' }
      );
    }, rootRef);
    return () => ctx.revert();
  }, [mode, zfs.revision, f2fs.revision, reducedMotion]);

  /* ---------------- ZFS Handlers ---------------- */
  const findFreeSlots = (slots: DiskSlot[], count: number): number[] => {
    const free = slots.filter((s) => s.status === 'free').map((s) => s.slot);
    return free.slice(0, count);
  };

  const handleZfsStageWrite = () => {
    setZfs((prev) => {
      if (prev.stagedTxg !== null) {
        return {
          ...prev,
          banner: `TXG ${prev.stagedTxg} is already staged in shadow blocks! Commit Uberblock or simulate power loss first.`,
          bannerTone: 'warn',
        };
      }
      const free = findFreeSlots(prev.slots, 3);
      if (free.length < 3) {
        return {
          ...prev,
          banner: 'Need 3 free slab blocks for CoW propagation (D2′ + L1-Right′ + Root′). Release snapshot or Reset.',
          bannerTone: 'danger',
        };
      }
      const nextTxg = prev.committedTxg + 1;
      const [sD2, sL1, sRoot] = free;
      const nextSlots = prev.slots.map((s) => {
        if (s.slot === sD2) {
          return { slot: sD2, label: 'Data D2′', txg: nextTxg, checksum: makeHash(`d2-${nextTxg}`), status: 'shadow' as const };
        }
        if (s.slot === sL1) {
          return { slot: sL1, label: 'L1-Right′', txg: nextTxg, checksum: makeHash(`l1R-${nextTxg}`), status: 'shadow' as const };
        }
        if (s.slot === sRoot) {
          return { slot: sRoot, label: 'Root′ (MOS)', txg: nextTxg, checksum: makeHash(`root-${nextTxg}`), status: 'shadow' as const };
        }
        return s;
      });
      return {
        ...prev,
        stagedTxg: nextTxg,
        stagedD2Slot: sD2,
        stagedL1RightSlot: sL1,
        stagedRootSlot: sRoot,
        slots: nextSlots,
        banner: `CoW Staged TXG ${nextTxg}: Wrote D2′→S${sD2}, bubbled L1-Right′→S${sL1}, Root′→S${sRoot}. Live Uberblock[${prev.uberSlot}] STILL points safely to TXG ${prev.committedTxg}!`,
        bannerTone: 'warn',
        revision: prev.revision + 1,
      };
    });
  };

  const handleZfsCommit = () => {
    setZfs((prev) => {
      if (prev.stagedTxg === null || prev.stagedD2Slot === null || prev.stagedL1RightSlot === null || prev.stagedRootSlot === null) {
        return {
          ...prev,
          banner: 'No staged CoW writes to commit. Click "Write D2 (Stage TXG)" first.',
          bannerTone: 'warn',
        };
      }
      const pinnedSet = new Set(prev.snapshot?.pinnedSlots ?? []);
      const oldReplaced = [prev.liveD2Slot, prev.liveL1RightSlot, prev.liveRootSlot];

      const nextSlots = prev.slots.map((s) => {
        if (s.slot === prev.stagedD2Slot || s.slot === prev.stagedL1RightSlot || s.slot === prev.stagedRootSlot) {
          return { ...s, status: 'live' as const };
        }
        if (oldReplaced.includes(s.slot)) {
          if (pinnedSet.has(s.slot)) {
            return { ...s, status: 'snapshot' as const };
          }
          return { slot: s.slot, label: 'Free', txg: 0, checksum: '------', status: 'free' as const };
        }
        return s;
      });

      const nextUber = (prev.uberSlot + 1) % 4;
      const freedCount = oldReplaced.filter((idx) => !pinnedSet.has(idx)).length;
      const snapNote =
        pinnedSet.size > 0 && freedCount < 3
          ? ` Snapshot "${prev.snapshot?.label}" pinned ${3 - freedCount} old blocks (zero-copy CoW retention).`
          : ` Reclaimed ${freedCount} superseded blocks immediately.`;

      return {
        ...prev,
        committedTxg: prev.stagedTxg,
        stagedTxg: null,
        uberSlot: nextUber,
        liveD2Slot: prev.stagedD2Slot,
        liveL1RightSlot: prev.stagedL1RightSlot,
        liveRootSlot: prev.stagedRootSlot,
        stagedD2Slot: null,
        stagedL1RightSlot: null,
        stagedRootSlot: null,
        slots: nextSlots,
        banner: `Atomic Uberblock[${nextUber}] swap → TXG ${prev.stagedTxg} committed!${snapNote}`,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleZfsSnapshot = () => {
    setZfs((prev) => {
      if (prev.snapshot) {
        // Release snapshot & reclaim snapshot-only blocks
        const nextSlots = prev.slots.map((s) =>
          s.status === 'snapshot'
            ? { slot: s.slot, label: 'Free', txg: 0, checksum: '------', status: 'free' as const }
            : s
        );
        return {
          ...prev,
          snapshot: null,
          slots: nextSlots,
          banner: `Destroyed snapshot "${prev.snapshot.label}". Reclaimed any blocks no longer referenced by the live root.`,
          bannerTone: 'default',
          revision: prev.revision + 1,
        };
      }
      const pinnedSlots = [prev.liveRootSlot, 1, prev.liveL1RightSlot, 3, 4, prev.liveD2Slot];
      return {
        ...prev,
        snapshot: {
          txg: prev.committedTxg,
          pinnedSlots,
          label: `@snap_txg${prev.committedTxg}`,
        },
        banner: `Created zero-copy snapshot "@snap_txg${prev.committedTxg}" in O(1) time (0 bytes copied; pinned ${pinnedSlots.length} blocks).`,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleZfsBitRot = () => {
    setZfs((prev) => {
      if (!prev.d1Corrupted) {
        const nextSlots = prev.slots.map((s) =>
          s.slot === 4 ? { ...s, status: 'corrupt' as const, label: 'D1 [ROT]' } : s
        );
        return {
          ...prev,
          d1Corrupted: true,
          slots: nextSlots,
          banner:
            'Silent bit-rot injected into Data D1 (S4)! Disk payload changed without updating L1-Left parent checksum. Click "Read & Scrub D1" to test ZFS self-healing.',
          bannerTone: 'danger',
          revision: prev.revision + 1,
        };
      }
      const nextSlots = prev.slots.map((s) =>
        s.slot === 4 ? { ...s, status: 'live' as const, label: 'Data D1' } : s
      );
      return {
        ...prev,
        d1Corrupted: false,
        d1HealedCount: prev.d1HealedCount + 1,
        slots: nextSlots,
        banner: `ZFS Scrub verified Merkle parent L1-Left: expected csum=${makeHash('d1-41')}, read mismatch! Fetched mirror/parity copy, healed S4, and returned clean data.`,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleZfsCrash = () => {
    setZfs((prev) => {
      if (prev.stagedTxg === null) {
        return {
          ...prev,
          banner: `Power loss at clean TXG ${prev.committedTxg}: Uberblock[${prev.uberSlot}] checksum valid, zero uncommitted shadow blocks, mount time <1ms (no fsck!).`,
          bannerTone: 'ok',
        };
      }
      const nextSlots = prev.slots.map((s) =>
        s.status === 'shadow'
          ? { slot: s.slot, label: 'Free', txg: 0, checksum: '------', status: 'free' as const }
          : s
      );
      return {
        ...prev,
        stagedTxg: null,
        stagedD2Slot: null,
        stagedL1RightSlot: null,
        stagedRootSlot: null,
        slots: nextSlots,
        banner: `Power loss mid-TXG! Uncommitted shadow blocks abandoned; Uberblock[${prev.uberSlot}] boots cleanly into TXG ${prev.committedTxg} with ZERO torn metadata and ZERO fsck.`,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  /* ---------------- F2FS Handlers ---------------- */
  const appendToTempSeg = (
    segments: F2fsSegment[],
    temp: TempClass,
    label: string
  ): { segments: F2fsSegment[]; segId: number; blkIdx: number } | null => {
    const next = segments.map((s) => ({ ...s, blocks: s.blocks.map((b) => ({ ...b })) }));
    let seg = next.find((s) => s.assignedTo === temp && s.blocks.some((b) => b.temp === 'empty'));
    if (!seg) {
      seg = next.find((s) => s.assignedTo === 'free');
      if (!seg) return null;
      seg.assignedTo = temp;
    }
    const blkIdx = seg.blocks.findIndex((b) => b.temp === 'empty');
    if (blkIdx < 0) return null;
    seg.blocks[blkIdx] = { temp, label, valid: true };
    return { segments: next, segId: seg.id, blkIdx };
  };

  const handleF2fsAppend = (temp: TempClass) => {
    setF2fs((prev) => {
      const prefix = temp === 'hot-data' ? 'WAL' : temp === 'cold-data' ? 'Asset' : 'dnode';
      const label = `${prefix}#${prev.nextDataVer}`;
      const res = appendToTempSeg(prev.segments, temp, label);
      if (!res) {
        return {
          ...prev,
          banner: 'No free segment space left! Run "F2FS Segment Cleaner (GC)" to reclaim stale blocks.',
          bannerTone: 'danger',
        };
      }
      let nextNat = prev.nat;
      let note = `Appended ${label} sequentially to ${temp} Seg ${res.segId}[${res.blkIdx}].`;
      if (temp === 'hot-node') {
        nextNat = prev.nat.map((n) =>
          n.nid === 10 ? { ...n, segId: res.segId, blkIdx: res.blkIdx, version: n.version + 1 } : n
        );
        // Invalidate previous dnode block
        const oldNat = prev.nat.find((n) => n.nid === 10);
        if (oldNat) {
          const oldBlk = res.segments[oldNat.segId]?.blocks[oldNat.blkIdx];
          if (oldBlk && oldBlk.valid) {
            oldBlk.valid = false;
            oldBlk.temp = 'stale';
          }
        }
        note = `Wrote new dnode10 → Seg ${res.segId}[${res.blkIdx}] and updated NAT[nid=10] in-place. Inode (nid=11) did NOT move — wandering tree avoided!`;
      }
      return {
        ...prev,
        segments: res.segments,
        nat: nextNat,
        logicalWrites: prev.logicalWrites + 1,
        flashWrites: prev.flashWrites + 1,
        nextDataVer: prev.nextDataVer + 1,
        banner: note,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const handleF2fsOverwriteHot = () => {
    setF2fs((prev) => {
      const segments = prev.segments.map((s) => ({ ...s, blocks: s.blocks.map((b) => ({ ...b })) }));
      const hotValidPositions: { segId: number; blkIdx: number; label: string }[] = [];
      segments.forEach((s) => {
        s.blocks.forEach((b, idx) => {
          if (b.valid && b.temp === 'hot-data') {
            hotValidPositions.push({ segId: s.id, blkIdx: idx, label: b.label });
          }
        });
      });
      if (hotValidPositions.length === 0) {
        return {
          ...prev,
          banner: 'No live Hot Data blocks to overwrite. Click "Append Hot Data" first.',
          bannerTone: 'warn',
        };
      }
      const victim = hotValidPositions[0];
      segments[victim.segId].blocks[victim.blkIdx] = {
        temp: 'stale',
        label: `${victim.label}×`,
        valid: false,
      };
      const res = appendToTempSeg(segments, 'hot-data', `WAL#${prev.nextDataVer}`);
      if (!res) {
        return {
          ...prev,
          banner: 'Segments full! Run "F2FS Segment Cleaner (GC)" first.',
          bannerTone: 'danger',
        };
      }
      return {
        ...prev,
        segments: res.segments,
        logicalWrites: prev.logicalWrites + 1,
        flashWrites: prev.flashWrites + 1,
        nextDataVer: prev.nextDataVer + 1,
        banner: `Overwrote hot block ${victim.label} out-of-place → invalidated Seg ${victim.segId}[${victim.blkIdx}], wrote WAL#${prev.nextDataVer} to Seg ${res.segId}[${res.blkIdx}]. Cold segments stayed 100% intact!`,
        bannerTone: 'warn',
        revision: prev.revision + 1,
      };
    });
  };

  const handleF2fsClean = () => {
    setF2fs((prev) => {
      const candidates = prev.segments
        .map((s) => ({
          seg: s,
          staleCount: s.blocks.filter((b) => b.temp === 'stale').length,
          validBlocks: s.blocks.filter((b) => b.valid),
        }))
        .filter((c) => c.seg.assignedTo !== 'free' && c.staleCount > 0)
        .sort((a, b) => a.validBlocks.length - b.validBlocks.length || b.staleCount - a.staleCount);

      if (candidates.length === 0) {
        return {
          ...prev,
          banner: 'No dirty segments with stale blocks to clean! Overwrite some Hot Data first.',
          bannerTone: 'warn',
        };
      }

      const victim = candidates[0];
      let nextSegs = prev.segments.map((s) => ({ ...s, blocks: s.blocks.map((b) => ({ ...b })) }));
      let nextNat = [...prev.nat];
      let migrated = 0;

      // Clear victim first? Wait: migrate valid blocks into another segment of same temp, then erase victim
      nextSegs[victim.seg.id] = makeEmptySegment(victim.seg.id);

      for (const vb of victim.validBlocks) {
        const temp: TempClass = vb.temp === 'cold-data' ? 'cold-data' : vb.temp === 'hot-node' ? 'hot-node' : 'hot-data';
        const res = appendToTempSeg(nextSegs, temp, vb.label);
        if (res) {
          nextSegs = res.segments;
          migrated++;
          if (temp === 'hot-node') {
            nextNat = nextNat.map((n) =>
              n.nid === 10 ? { ...n, segId: res.segId, blkIdx: res.blkIdx } : n
            );
          }
        }
      }

      const newFlash = prev.flashWrites + migrated;
      const waf = (newFlash / Math.max(1, prev.logicalWrites)).toFixed(2);
      return {
        ...prev,
        segments: nextSegs,
        nat: nextNat,
        flashWrites: newFlash,
        erasedSegs: prev.erasedSegs + 1,
        banner: `F2FS Cleaner chose Seg ${victim.seg.id} (${victim.staleCount} stale, ${migrated} valid migrated). Issued blkdiscard/TRIM on Seg ${victim.seg.id}. Cumulative WAF = ${waf}×!`,
        bannerTone: 'ok',
        revision: prev.revision + 1,
      };
    });
  };

  const waf = (f2fs.flashWrites / Math.max(1, f2fs.logicalWrites)).toFixed(2);

  return (
    <CustomLab
      title="CoW Merkle Commit (OpenZFS) & Flash-Friendly Log Cleaner (F2FS)"
      badge="Interactive Lab"
      actions={
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`step-btn ${mode === 'zfs' ? 'primary' : ''}`}
            onClick={() => setMode('zfs')}
          >
            <Cpu size={13} /> OpenZFS CoW Merkle
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'f2fs' ? 'primary' : ''}`}
            onClick={() => setMode('f2fs')}
          >
            <Flame size={13} /> F2FS NAT &amp; 6-Log GC
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              if (mode === 'zfs') setZfs(createInitialZfs());
              else setF2fs(createInitialF2fs());
            }}
          >
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mode === 'zfs' ? (
          <>
            <div
              className={`lab-banner ${
                zfs.bannerTone === 'ok'
                  ? 'lab-banner--ok'
                  : zfs.bannerTone === 'warn'
                  ? 'lab-banner--warn'
                  : zfs.bannerTone === 'danger'
                  ? 'lab-banner--danger'
                  : ''
              }`}
            >
              <span style={{ fontSize: '0.83rem' }}>{zfs.banner}</span>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                TXG={zfs.committedTxg} · Healed={zfs.d1HealedCount}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button type="button" className="step-btn primary" onClick={handleZfsStageWrite}>
                1. Write D2 (Stage CoW TXG)
              </button>
              <button type="button" className="step-btn" onClick={handleZfsCommit}>
                <CheckCircle2 size={13} /> 2. Commit Uberblock (Atomic Swap)
              </button>
              <button type="button" className="step-btn" onClick={handleZfsSnapshot}>
                <Camera size={13} /> {zfs.snapshot ? 'Release @snap' : 'Take @snap (O(1))'}
              </button>
              <button type="button" className="step-btn" onClick={handleZfsBitRot}>
                <ShieldAlert size={13} /> {zfs.d1Corrupted ? 'Read & Scrub D1 (Heal!)' : 'Inject Bit-Rot on D1'}
              </button>
              <button type="button" className="step-btn" onClick={handleZfsCrash}>
                <Zap size={13} /> Simulate Power Loss
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Uberblock Ring (4 Atomic Slots) + Active Merkle Root</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.4rem', marginBottom: '0.65rem' }}>
                  {[0, 1, 2, 3].map((idx) => {
                    const active = idx === zfs.uberSlot;
                    return (
                      <div
                        key={idx}
                        data-lab-pulse={active ? 'true' : undefined}
                        style={{
                          padding: '0.45rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${active ? 'var(--ok)' : 'var(--border)'}`,
                          background: active ? 'var(--ok-soft)' : 'var(--bg-subtle)',
                          textAlign: 'center',
                          fontSize: '0.73rem',
                        }}
                      >
                        <div className="mono" style={{ fontWeight: 700, color: active ? 'var(--ok)' : 'var(--text-muted)' }}>
                          UB[{idx}]
                        </div>
                        <div className="mono" style={{ fontSize: '0.69rem' }}>
                          {active ? `TXG ${zfs.committedTxg}` : idx < zfs.uberSlot ? `TXG ${zfs.committedTxg - (zfs.uberSlot - idx)}` : 'stale'}
                        </div>
                        <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-faint)' }}>
                          {active ? `root→S${zfs.liveRootSlot}` : 'inactive'}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="kv-list" style={{ fontSize: '0.78rem' }}>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Live Root blkptr_t</span>
                    <span className="mono">
                      DVA=S{zfs.liveRootSlot} · csum={zfs.slots[zfs.liveRootSlot]?.checksum}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Live L1-Right blkptr_t</span>
                    <span className="mono">
                      DVA=S{zfs.liveL1RightSlot} · csum={zfs.slots[zfs.liveL1RightSlot]?.checksum}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Staged CoW Root′</span>
                    <span className="mono" style={{ color: zfs.stagedTxg ? 'var(--warn)' : 'var(--text-faint)' }}>
                      {zfs.stagedTxg ? `TXG ${zfs.stagedTxg} → S${zfs.stagedRootSlot} (uncommitted)` : 'none'}
                    </span>
                  </div>
                  <div className="kv-row">
                    <span style={{ color: 'var(--text-muted)' }}>Active Snapshot</span>
                    <span className="mono" style={{ color: zfs.snapshot ? 'var(--purple)' : 'var(--text-faint)' }}>
                      {zfs.snapshot ? `${zfs.snapshot.label} (${zfs.snapshot.pinnedSlots.length} blocks pinned)` : 'none'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Physical Disk Slab Blocks (S0..S11)</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.4rem' }}>
                  {zfs.slots.map((s) => {
                    const palette =
                      s.status === 'live'
                        ? { bg: 'var(--accent-soft)', bd: 'var(--accent)', fg: 'var(--accent)' }
                        : s.status === 'shadow'
                        ? { bg: 'var(--warn-soft)', bd: 'var(--warn)', fg: 'var(--warn)' }
                        : s.status === 'snapshot'
                        ? { bg: 'var(--purple-soft)', bd: 'var(--purple)', fg: 'var(--purple)' }
                        : s.status === 'corrupt'
                        ? { bg: 'var(--danger-soft)', bd: 'var(--danger)', fg: 'var(--danger)' }
                        : { bg: 'var(--bg-subtle)', bd: 'var(--border)', fg: 'var(--text-faint)' };
                    return (
                      <div
                        key={s.slot}
                        data-lab-pulse={s.status === 'shadow' || s.status === 'corrupt' ? 'true' : undefined}
                        style={{
                          padding: '0.4rem 0.45rem',
                          borderRadius: 'var(--radius-sm)',
                          border: `1.5px solid ${palette.bd}`,
                          background: palette.bg,
                          fontSize: '0.7rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: palette.fg }}>
                          <span className="mono">S{s.slot}</span>
                          <span className="mono">{s.txg > 0 ? `t${s.txg}` : 'free'}</span>
                        </div>
                        <div style={{ fontWeight: 600, color: 'var(--text)', marginTop: '0.1rem' }}>{s.label}</div>
                        <div className="mono" style={{ fontSize: '0.64rem', color: 'var(--text-muted)' }}>
                          {s.checksum}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div
              className={`lab-banner ${
                f2fs.bannerTone === 'ok'
                  ? 'lab-banner--ok'
                  : f2fs.bannerTone === 'warn'
                  ? 'lab-banner--warn'
                  : f2fs.bannerTone === 'danger'
                  ? 'lab-banner--danger'
                  : ''
              }`}
            >
              <span style={{ fontSize: '0.83rem' }}>{f2fs.banner}</span>
              <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                Logical={f2fs.logicalWrites} · Flash={f2fs.flashWrites} · WAF={waf}× · Erased={f2fs.erasedSegs}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button type="button" className="step-btn primary" onClick={() => handleF2fsAppend('hot-data')}>
                + Append Hot Data (WAL)
              </button>
              <button type="button" className="step-btn" onClick={() => handleF2fsAppend('cold-data')}>
                + Append Cold Data (Media)
              </button>
              <button type="button" className="step-btn" onClick={() => handleF2fsAppend('hot-node')}>
                + Update dnode10 (NAT)
              </button>
              <button type="button" className="step-btn" onClick={handleF2fsOverwriteHot}>
                Overwrite Hot Block
              </button>
              <button type="button" className="step-btn" onClick={handleF2fsClean}>
                <Sparkles size={13} /> Run F2FS Segment Cleaner (GC)
              </button>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box">
                <div className="panel-box-title">Node Address Table (NAT) — Stops Wandering Trees</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>NID</th>
                      <th>Node Role</th>
                      <th>Physical Block</th>
                      <th>Rev</th>
                    </tr>
                  </thead>
                  <tbody>
                    {f2fs.nat.map((n) => (
                      <tr key={n.nid}>
                        <td className="mono" style={{ fontWeight: 700 }}>
                          {n.nid}
                        </td>
                        <td>{n.role}</td>
                        <td className="mono">
                          Seg {n.segId} [{n.blkIdx}]
                        </td>
                        <td className="mono">v{n.version}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ marginTop: '0.55rem', fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                  Notice: when <code>dnode10</code> moves to a new flash segment, <code>NAT[10]</code> updates in place — the parent inode (<code>nid=11</code>) never needs to be rewritten!
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">
                  <HardDrive size={13} style={{ display: 'inline', marginRight: 4 }} />
                  SSD Erase Segments (Temperature-Separated Logs)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {f2fs.segments.map((seg) => (
                    <div
                      key={seg.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '108px 1fr',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                        Seg {seg.id}{' '}
                        <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>({seg.assignedTo})</span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SEG_CAP}, minmax(0, 1fr))`, gap: '0.25rem' }}>
                        {seg.blocks.map((b, i) => {
                          const style =
                            b.temp === 'hot-data'
                              ? { bg: 'var(--warn-soft)', bd: 'var(--warn)', fg: 'var(--warn)' }
                              : b.temp === 'cold-data'
                              ? { bg: 'var(--teal-soft)', bd: 'var(--teal)', fg: 'var(--teal)' }
                              : b.temp === 'hot-node'
                              ? { bg: 'var(--purple-soft)', bd: 'var(--purple)', fg: 'var(--purple)' }
                              : b.temp === 'stale'
                              ? { bg: 'var(--danger-soft)', bd: 'var(--danger-border)', fg: 'var(--danger)' }
                              : { bg: 'var(--bg-subtle)', bd: 'var(--border)', fg: 'var(--text-faint)' };
                          return (
                            <div
                              key={i}
                              style={{
                                padding: '0.22rem 0.15rem',
                                borderRadius: 4,
                                border: `1px solid ${style.bd}`,
                                background: style.bg,
                                color: style.fg,
                                textAlign: 'center',
                                fontSize: '0.65rem',
                                fontFamily: 'var(--font-mono)',
                                fontWeight: 600,
                                textDecoration: b.temp === 'stale' ? 'line-through' : 'none',
                              }}
                            >
                              {b.label}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
